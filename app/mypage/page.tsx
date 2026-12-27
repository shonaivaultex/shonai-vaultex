import Link from "next/link";
import { CalendarDays, ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase-server";

export default async function MyPage() {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getClaims();
  const userId = authData?.claims.sub;
  let isCoachOrAdmin = false;
  if (userId) {
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .in("role", ["coach", "admin"]);
    isCoachOrAdmin = (roles ?? []).length > 0;
  }

  return <main className="mx-auto min-h-screen max-w-4xl px-5 pb-28 pt-28 text-white">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-orange-300">VAULTEX</p><h1 className="mt-3 text-3xl font-black">今日は何をしますか？</h1></div><Link href="/mypage/menu" className="rounded-xl border border-white/15 px-4 py-3 text-sm">アカウント・設定</Link></header>
    <p className="mt-4 text-sm leading-7 text-white/60">予定の確認と、練習の振り返り。使いたい方を選んでください。</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <Link href="/club-calendar" className="rounded-3xl border border-orange-400/35 bg-orange-400/[.07] p-7 hover:bg-orange-400/15"><CalendarDays aria-hidden="true" size={36} className="text-orange-300"/><h2 className="mt-6 text-2xl font-black">カレンダー</h2><p className="mt-3 leading-7 text-white/70">練習の予定・場所を確認して、参加を回答する。</p><p className="mt-8 font-bold text-orange-300">カレンダーを開く →</p></Link>
      <Link href="/mypage/records" className="rounded-3xl border border-emerald-400/35 bg-emerald-400/[.07] p-7 hover:bg-emerald-400/15"><ChartNoAxesCombined aria-hidden="true" size={36} className="text-emerald-300"/><h2 className="mt-6 text-2xl font-black">記録</h2><p className="mt-3 leading-7 text-white/70">測定記録・過去の推移・届いた動画を確認する。</p><p className="mt-8 font-bold text-emerald-300">記録を開く →</p></Link>
      {isCoachOrAdmin && (
        <Link href="/coach/dashboard/manage" className="rounded-3xl border border-violet-400/35 bg-violet-400/[.07] p-7 hover:bg-violet-400/15 sm:col-span-2"><ShieldCheck aria-hidden="true" size={36} className="text-violet-300"/><h2 className="mt-6 text-2xl font-black">管理メニュー</h2><p className="mt-3 leading-7 text-white/70">LINE入会申請の承認、会員管理、お知らせ投稿などを行う。</p><p className="mt-8 font-bold text-violet-300">管理メニューを開く →</p></Link>
      )}
    </div>
    <p className="mt-6 text-sm leading-7 text-white/45">同じアカウントで利用できます。カレンダーだけの利用でも、記録の入力は不要です。</p>
  </main>;
}
