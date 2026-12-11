import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import ScheduleCalendar from "@/app/components/ScheduleCalendar";
import { ScheduleCard, type ScheduleItem } from "@/app/components/SchedulePanel";

export default async function ClubCalendar({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  const supabase = await createClient();
  const { data: auth, error: authError } = await supabase.auth.getClaims();
  if (authError || !auth?.claims.sub) redirect("/login?next=%2Fclub-calendar");
  const userId = auth.claims.sub;
  const [profile, role] = await Promise.all([
    supabase.from("players").select("program_class,member_status").eq("user_id", userId).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "coach").maybeSingle(),
  ]);
  if (profile.error || role.error) throw new Error("会員情報を確認できませんでした。");
  if (!profile.data) redirect("/profile/create");
  if (profile.data.member_status && profile.data.member_status !== "active") redirect("/account-inactive");
  const now = new Date();
  const start = new Date(now); start.setUTCMonth(start.getUTCMonth() - 3);
  const end = new Date(now); end.setUTCMonth(end.getUTCMonth() + 12);
  const items: ScheduleItem[] = [];
  for (let offset = 0; ; offset += 500) {
    const result = await supabase.from("schedules").select("*").eq("is_personal_slot", false).gte("starts_at", start.toISOString()).lt("starts_at", end.toISOString()).order("starts_at").order("id").range(offset, offset + 499);
    if (result.error) throw new Error("予定を取得できませんでした。");
    items.push(...(result.data ?? []) as ScheduleItem[]);
    if (!result.data || result.data.length < 500) break;
  }
  const visible = items.filter((item) => item.audience === "all" || (profile.data?.program_class && item.program_class === profile.data.program_class));
  const upcoming = visible.filter((item) => new Date(item.ends_at ?? item.starts_at) >= now);
  return <main>
    {role.data && <Link href="/mypage/schedules" className="mb-5 block rounded-xl bg-orange-500 p-4 font-bold text-black">コーチ用：予定の作成・参加者の確認 →</Link>}
    <p className="text-sm leading-6 text-white/65">クラブの予定を共有しています。個人の予定は含みません。予定の登録・変更は既存の管理画面と共通です。</p>
    {view === "attendance" ? <section className="mt-6 space-y-4"><h2 className="text-xl font-bold">これからの予定・参加確認</h2>{upcoming.length ? upcoming.map((item) => <ScheduleCard key={item.id} item={item} />) : <p>対象の予定はありません。</p>}</section> : <ScheduleCalendar items={visible} periods={[]} applications={[]} currentTime={now.toISOString()} />}
  </main>;
}
