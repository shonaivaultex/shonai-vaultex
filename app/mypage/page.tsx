import Link from "next/link";
import { CalendarDays, ChartNoAxesCombined } from "lucide-react";

export default function MyPage() {
  return <main className="mx-auto min-h-screen max-w-4xl px-5 pb-28 pt-28 text-white">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-orange-300">VAULTEX</p><h1 className="mt-3 text-3xl font-black">今日は何をしますか？</h1></div><Link href="/mypage/menu" className="rounded-xl border border-white/15 px-4 py-3 text-sm">アカウント・設定</Link></header>
    <p className="mt-4 text-sm leading-7 text-white/60">予定の確認と、練習の振り返り。使いたい方を選んでください。</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <Link href="/club-calendar" className="rounded-3xl border border-orange-400/35 bg-orange-400/[.07] p-7 hover:bg-orange-400/15"><CalendarDays aria-hidden="true" size={36} className="text-orange-300"/><h2 className="mt-6 text-2xl font-black">カレンダー</h2><p className="mt-3 leading-7 text-white/70">練習の予定・場所を確認して、参加を回答する。</p><p className="mt-8 font-bold text-orange-300">カレンダーを開く →</p></Link>
      <Link href="/mypage/records" className="rounded-3xl border border-emerald-400/35 bg-emerald-400/[.07] p-7 hover:bg-emerald-400/15"><ChartNoAxesCombined aria-hidden="true" size={36} className="text-emerald-300"/><h2 className="mt-6 text-2xl font-black">記録</h2><p className="mt-3 leading-7 text-white/70">測定記録・過去の推移・届いた動画を確認する。</p><p className="mt-8 font-bold text-emerald-300">記録を開く →</p></Link>
    </div>
    <p className="mt-6 text-sm leading-7 text-white/45">同じアカウントで利用できます。カレンダーだけの利用でも、記録の入力は不要です。</p>
  </main>;
}
