import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import { createAdminClient } from "@/lib/supabase-admin";
import { programClasses, type ProgramClass } from "@/lib/program-classes";
import { sendLineMessage } from "@/lib/line";

async function authorized() {
  const client = await createClient();
  const {data:{user}} = await client.auth.getUser();
  if (!user) redirect("/login");
  const {data} = await client.from("user_roles").select("role").eq("user_id",user.id).eq("role","admin").maybeSingle();
  if (!data) redirect("/mypage");
  return createAdminClient();
}
const back = "/coach/dashboard/manage?join=";
async function review(form: FormData) {
  "use server";
  const db = await authorized();
  const id = String(form.get("id"));
  const action = form.get("action");
  const group = String(form.get("group")) as ProgramClass;
  const allowDuplicate = form.get("allow_duplicate") === "on";
  const {data:r} = await db.from("line_join_requests").select("name,line_id").eq("id",id).single();
  if (!r) redirect(back+"failed#invite");
  if (action === "reject") {
    const {error} = await db.from("line_join_requests").delete().eq("id",id);
    redirect(back+(error?"failed":"rejected")+"#invite");
  }
  if (action !== "approve" || !programClasses.includes(group)) redirect(back+"failed#invite");
  const {data,error} = await db.auth.admin.createUser({
    email: "line-"+crypto.randomUUID()+"@members.invalid", email_confirm:true,
    app_metadata:{line_only:true}, user_metadata:{name:r.name,program_class:group}
  });
  if (error || !data.user) redirect(back+"failed#invite");
  const {error:save} = await db.rpc("approve_line_join",{request_id:id,new_user:data.user.id,selected_class:group,...(allowDuplicate?{allow_duplicate:true}:{})});
  if (save) {
    if (save.code && /^[A-Z0-9]{5}$/.test(save.code)) await db.auth.admin.deleteUser(data.user.id);
    redirect(back+(save.message.includes("possible duplicate")?"duplicate":"failed")+"#invite");
  }
  const notice = await sendLineMessage(r.line_id,"入会申請が承認されました","「LINEでログイン」からマイページを開けます。","/login").catch(()=>({sent:false}));
  redirect(back+(notice.sent?"approved":"unsent")+"#invite");
}

const messages: Record<string,string> = {
  approved:"承認し、LINE通知を送信しました。",unsent:"承認済みです。LINE通知は送れなかったため本人にお知らせください。",
  failed:"処理できませんでした。申請状況とクラスを確認してください。",
  duplicate:"同名の会員がいます。本人に既存アカウントを確認してください。新規登録する場合は「同名会員がいても新規登録する」にチェックして承認してください。",rejected:"申請を却下しました。"
};
export default async function LineRequests({status}:{status?:string}) {
  const db = await authorized();
  const {data,error} = await db.from("line_join_requests").select("id,name,birth_date,gender,school,event").order("created_at");
  return <div className="my-5 space-y-3 rounded-xl border border-green-600/40 p-4">
    <h3 className="font-bold">LINE入会申請 {data?.length ?? "—"}件</h3>
    <a href="/join" className="text-sm text-green-300 underline">選手用の登録ページを開く</a>
    {status && Object.hasOwn(messages,status) && <p role="status">{messages[status]}</p>}
    {error && <p>申請を読み込めませんでした。</p>}
    {data?.map(r=><form action={review} key={r.id} className="space-y-3 border-t border-white/15 py-4">
      <input type="hidden" name="id" value={r.id}/>
      <strong>{r.name}</strong>
      <p className="text-sm">{[r.birth_date,r.gender==="male"?"男子":"女子",r.school,r.event].filter(Boolean).join(" ・ ")}</p>
      <select aria-label="クラス" className="rounded-lg bg-zinc-800 p-3" required name="group" defaultValue=""><option value="">クラスを選択</option>{programClasses.map(c=><option key={c}>{c}</option>)}</select>
      <button name="action" value="approve" className="ml-2 rounded-lg bg-green-700 p-3">承認してLINE通知</button>
      <label className="flex items-center gap-2 text-sm text-white/70"><input type="checkbox" name="allow_duplicate" className="h-4 w-4"/>同名会員がいても新規登録する</label>
      <details><summary>却下する</summary><button formNoValidate name="action" value="reject" className="p-3 text-red-300">申請を削除して却下</button></details>
    </form>)}
  </div>;
}
