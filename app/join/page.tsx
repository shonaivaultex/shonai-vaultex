import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase-admin";
import { JoinSteps } from "../components/JoinSteps";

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
    <JoinSteps compact />
    <p className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 text-sm leading-7">初回体験は、公式LINEで相談するだけで登録不要で参加できます。以下の「お試し登録」は、2回目以降も参加したい方や、公式LINE登録者特典のマイページを使ってみたい方のための申請です。お試し登録で入会が確定したり、費用が発生したりすることはありません。</p>
    <h2 className="pt-2 text-lg font-bold">STEP 2：LINEでお試し登録申請</h2>
    {!id ? <>
      <p>LINEで認証し、必要事項を入力してください。承認後は公式LINE登録者特典のマイページをお試し利用でき、LINEでログインできます。</p>
      <a className="block rounded-xl bg-green-700 p-4 text-center font-bold" href="/api/line/connect?mode=login&next=/join">LINEで認証して進む</a>
      <p className="text-sm text-white/70">認証の有効時間は15分です。連携済みの場合はそのままログインします。</p>
      <p className="text-sm text-white/70">未成年の方は保護者のLINEでも申請できます（選手本人の氏名・生年月日・学校・学年を入力）。参加には保護者の同意が必要です。承認後は申請に使ったLINEでログインします。</p>
    </> : pending && pending.error ? <p>申請状況を確認できません。再読み込みしてください。</p> : pending && pending.data ?
      <p>申請を受け付けました。管理者の承認後に「LINEでログイン」を押してください。</p> :
      <form action={apply} className="grid gap-4">
        <p className="text-sm">すでに登録済みの方は申請せず、メールでログインしてLINEを連携してください。</p>
        {(await searchParams).error && <p role="alert">申請できませんでした。入力内容をご確認ください。</p>}
        <label>氏名（フルネーム）<input className={input} name="name" required maxLength={60}/></label>
        <label>生年月日<input className={input} type="date" name="birth_date" required/></label>
        <label>競技区分<select className={input} name="gender" required defaultValue=""><option value="">選択してください</option><option value="male">男子</option><option value="female">女子</option></select></label>
        <label>学校・所属（任意）<input className={input} name="school" maxLength={60}/></label>
        <label>専門種目（任意）<input className={input} name="event" maxLength={60}/></label>
        <p className="text-xs text-white/70">入力内容はお試し登録の確認と会員管理に使用します。お試し登録で入会が確定したり、費用が発生したりすることはありません。ランキングの氏名は初期設定で非公開です。</p>
        <button className="rounded-xl bg-green-700 p-4 font-bold">お試し登録を申請する</button>
      </form>}
    <a className="block text-center text-orange-300 underline" href="/login">既存会員・承認済みの方はログイン</a>
  </main>;
}
