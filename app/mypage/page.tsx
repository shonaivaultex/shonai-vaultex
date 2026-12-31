import Link from "next/link";
import { CalendarDays, ChartNoAxesCombined, MessageCircle, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase-server";

export default async function MyPage({ searchParams }: { searchParams: Promise<{ line?: string }> }) {
  const { line: lineResult } = await searchParams;
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getClaims();
  const userId = authData?.claims.sub;
  let isCoachOrAdmin = false;
  let isLineLinked = false;
  if (userId) {
    const [{ data: roles }, { data: lineConnection }] = await Promise.all([
      supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .in("role", ["coach", "admin"]),
      supabase
        .from("line_account_connections")
        .select("user_id")
        .eq("user_id", userId)
        .eq("portal", "athlete")
        .maybeSingle(),
    ]);
    isCoachOrAdmin = (roles ?? []).length > 0;
    isLineLinked = Boolean(lineConnection);
  }

  return <main className="mx-auto min-h-screen max-w-4xl px-5 pb-28 pt-28 text-white">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-orange-300">VAULTEX</p><h1 className="mt-3 text-3xl font-black">今日は何をしますか？</h1></div><Link href="/mypage/menu" className="rounded-xl border border-white/15 px-4 py-3 text-sm">アカウント・設定</Link></header>
    <p className="mt-4 text-sm leading-7 text-white/60">予定の確認と、練習の振り返り。使いたい方を選んでください。</p>
    {lineResult === "connected" && (
      <p className="mt-6 rounded-2xl border border-emerald-400/35 bg-emerald-400/[.07] px-5 py-4 text-sm font-bold text-emerald-200">LINE連携が完了しました。公式LINEでお知らせを受け取れます。</p>
    )}
    {lineResult === "already_connected" && (
      <p className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[.07] px-5 py-4 text-sm font-bold leading-7 text-red-200">このLINEは別のアカウントに連携済みのため、連携できませんでした。心当たりがない場合は公式LINEでご相談ください。</p>
    )}
    {lineResult === "line_only" && (
      <p className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[.07] px-5 py-4 text-sm font-bold leading-7 text-red-200">このアカウントはLINEで登録済みのため、改めて連携する必要はありません。</p>
    )}
    {lineResult === "invalid_state" && (
      <p className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[.07] px-5 py-4 text-sm font-bold leading-7 text-red-200">LINE認証の途中でブラウザが切り替わったか、時間が空いたため連携できませんでした。同じブラウザで、もう一度「LINE連携する」からお試しください。</p>
    )}
    {lineResult === "cancelled" && (
      <p className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[.07] px-5 py-4 text-sm font-bold leading-7 text-red-200">LINEの許可画面でキャンセルされたため、連携しませんでした。もう一度お試しください。</p>
    )}
    {lineResult === "failed" && (
      <p className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[.07] px-5 py-4 text-sm font-bold leading-7 text-red-200">LINEとの通信でエラーが発生し、連携できませんでした。時間をおいてもう一度お試しください。繰り返す場合は公式LINEでご相談ください。</p>
    )}
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      {userId && !isLineLinked && (
        <a href="/api/line/connect?portal=athlete&next=%2Fmypage" className="rounded-3xl border border-emerald-400/35 bg-emerald-400/[.07] p-7 hover:bg-emerald-400/15 sm:col-span-2"><MessageCircle aria-hidden="true" size={36} className="text-emerald-300"/><h2 className="mt-6 text-2xl font-black">LINE連携</h2><p className="mt-3 leading-7 text-white/70">未連携です。公式LINEでお知らせを受け取り、参加の申込みもできるようになります。</p><p className="mt-8 font-bold text-emerald-300">LINE連携する →</p></a>
      )}
      <Link href="/club-calendar" className="rounded-3xl border border-orange-400/35 bg-orange-400/[.07] p-7 hover:bg-orange-400/15"><CalendarDays aria-hidden="true" size={36} className="text-orange-300"/><h2 className="mt-6 text-2xl font-black">カレンダー</h2><p className="mt-3 leading-7 text-white/70">練習の予定・場所を確認して、参加を回答する。</p><p className="mt-8 font-bold text-orange-300">カレンダーを開く →</p></Link>
      <Link href="/mypage/records" className="rounded-3xl border border-emerald-400/35 bg-emerald-400/[.07] p-7 hover:bg-emerald-400/15"><ChartNoAxesCombined aria-hidden="true" size={36} className="text-emerald-300"/><h2 className="mt-6 text-2xl font-black">記録</h2><p className="mt-3 leading-7 text-white/70">測定記録・過去の推移・届いた動画を確認する。</p><p className="mt-8 font-bold text-emerald-300">記録を開く →</p></Link>
      {isCoachOrAdmin && (
        <Link href="/coach/dashboard/manage" className="rounded-3xl border border-violet-400/35 bg-violet-400/[.07] p-7 hover:bg-violet-400/15 sm:col-span-2"><ShieldCheck aria-hidden="true" size={36} className="text-violet-300"/><h2 className="mt-6 text-2xl font-black">管理メニュー</h2><p className="mt-3 leading-7 text-white/70">LINE入会申請の承認、会員管理、お知らせ投稿などを行う。</p><p className="mt-8 font-bold text-violet-300">管理メニューを開く →</p></Link>
      )}
    </div>
    <p className="mt-6 text-sm leading-7 text-white/45">同じアカウントで利用できます。カレンダーだけの利用でも、記録の入力は不要です。</p>
  </main>;
}
