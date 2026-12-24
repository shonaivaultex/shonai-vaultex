import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase-admin";

async function identity() {
  const ticket = (await cookies()).get("line_join")?.value;
  if (!ticket) return null;
  const { data } = await createAdminClient().from("line_join_tickets").select("line_id")
    .eq("token_hash", createHash("sha256").update(ticket).digest("hex")).gt("expires_at", new Date().toISOString()).maybeSingle();
  return data?.line_id as string | undefined;
}

async function apply(form: FormData) {
  "use server";
  const line_id = await identity();
  if (!line_id) redirect("/join");
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const name = read("name"), school = read("school"), event = read("event"), gender = read("gender"), birth_date = read("birth_date");
  if (!name || [name,school,event].some(v => v.length > 60) || !["male","female"].includes(gender)
    || !/^\d{4}-\d\d-\d\d$/.test(birth_date) || !(Date.parse(birth_date) <= Date.now()) || birth_date < "1900-01-01") redirect("/join?error=1");
  const db = createAdminClient();
  const {data, error: lookup} = await db.from("line_account_connections").select("id").eq("line_user_id",line_id).maybeSingle();
  if (lookup || data) redirect("/login");
  const {error} = await db.from("line_join_requests").insert({line_id,name,school,event,gender,birth_date});
  redirect(error && error.code !== "23505" ? "/join?error=1" : "/join");
}

export default async function Join({searchParams}:{searchParams:Promise<{error?:string}>}) {
  const id = await identity();
  const pending = id && await createAdminClient().from("line_join_requests").select("id").eq("line_id",id).maybeSingle();
  const input = "block w-full mt-1 rounded-xl border border-white/20 bg-zinc-900 p-3";
  return <main className="mx-auto max-w-md space-y-5 px-5 py-12 text-white">
    <p className="text-xs font-bold tracking-widest text-orange-400">SHONAI VAULTEX</p>
    <h1 className="text-2xl font-bold">参加までの流れ</h1>
    <ol className="space-y-3 text-sm leading-6">
      <li className="rounded-xl border border-white/10 p-4"><span className="text-xs font-black tracking-widest text-orange-400">STEP 1</span><p className="mt-1 font-bold">公式LINEで相談</p><p className="mt-1 text-white/70">まずは<a className="text-orange-300 underline" href="https://line.me/R/ti/p/@082fhyco">公式LINE</a>で、挑戦したいことや気になることを聞かせてください。未成年の方は、保護者の方と一緒にご相談ください。</p></li>
      <li className="rounded-xl border border-orange-500/40 bg-orange-500/5 p-4"><span className="text-xs font-black tracking-widest text-orange-400">STEP 2</span><p className="mt-1 font-bold">登録申請（このページ）</p><p className="mt-1 text-white/70">ご案内に沿ってLINEで認証し、必要事項を入力してください。承認後、マイページが使えるようになります。</p></li>
      <li className="rounded-xl border border-white/10 p-4"><span className="text-xs font-black tracking-widest text-orange-400">STEP 3</span><p className="mt-1 font-bold">開催案内を確認して参加申込み</p><p className="mt-1 text-white/70">日時・場所・定員・申込締切・必要な実費を確認し、マイページからお申し込みください。「申込み済み・参加確定」の表示を確認して完了です。LINEでの相談だけでは予約は完了しません。</p></li>
      <li className="rounded-xl border border-white/10 p-4"><span className="text-xs font-black tracking-widest text-orange-400">STEP 4</span><p className="mt-1 font-bold">当日参加</p><p className="mt-1 text-white/70">持ち物や集合場所などは、各回の案内でお知らせします。</p></li>
    </ol>
    <h2 className="pt-2 text-lg font-bold">STEP 2：LINEで登録申請</h2>
    {!id ? <>
      <p>選手本人のLINEで認証し、必要事項を入力してください。承認後はLINEでログインできます。</p>
      <a className="block rounded-xl bg-green-700 p-4 text-center font-bold" href="/api/line/connect?mode=login&next=/join">LINEで認証して進む</a>
      <p className="text-sm text-white/70">認証の有効時間は15分です。連携済みの場合はそのままログインします。</p>
      <p className="text-sm text-white/70">未成年の方は、保護者のLINEアカウントで認証して申請することもできます。その場合は選手本人の氏名・生年月日・学校・学年を入力してください。参加には保護者の同意が必要です。承認後は申請に使ったLINEアカウントでログインする形になります。</p>
    </> : pending && pending.error ? <p>申請状況を確認できません。再読み込みしてください。</p> : pending && pending.data ?
      <p>申請を受け付けました。管理者の承認後に「LINEでログイン」を押してください。</p> :
      <form action={apply} className="grid gap-4">
        <p className="text-sm">すでに会員の方は申請せず、メールでログインしてLINEを連携してください。</p>
        {(await searchParams).error && <p role="alert">申請できませんでした。入力内容をご確認ください。</p>}
        <label>氏名（フルネーム）<input className={input} name="name" required maxLength={60}/></label>
        <label>生年月日<input className={input} type="date" name="birth_date" required/></label>
        <label>競技区分<select className={input} name="gender" required defaultValue=""><option value="">選択してください</option><option value="male">男子</option><option value="female">女子</option></select></label>
        <label>学校・所属（任意）<input className={input} name="school" maxLength={60}/></label>
        <label>専門種目（任意）<input className={input} name="event" maxLength={60}/></label>
        <p className="text-xs text-white/70">入力内容は入会確認と会員管理に使用します。ランキングの氏名は初期設定で非公開です。</p>
        <button className="rounded-xl bg-green-700 p-4 font-bold">入会を申請する</button>
      </form>}
    <a className="block text-center text-orange-300 underline" href="/login">既存会員・承認済みの方はログイン</a>
  </main>;
}
