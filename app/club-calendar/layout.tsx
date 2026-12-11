import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "VAULTEX CALENDAR" },
  applicationName: "VAULTEX CALENDAR",
  description: "クラブの予定と参加確認に絞ったカレンダー",
  manifest: "/club-calendar/manifest.webmanifest",
  appleWebApp: { capable: true, title: "カレンダー", statusBarStyle: "black-translucent" },
  icons: { icon: "/club-calendar/icon.svg" },
};

export default function CalendarLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-4xl px-4 pb-28 pt-8 text-white">
    <Link href="/mypage" className="mb-4 inline-block py-3 text-sm text-white/60">← アプリを選ぶ</Link>
    <header className="mb-8 border-b border-white/10 pb-5"><p className="text-xs font-bold tracking-widest text-orange-300">VAULTEX CALENDAR · 試作版</p><h1 className="mt-2 text-2xl font-black">みんなの予定</h1></header>
    {children}
    <nav aria-label="カレンダーアプリ" className="fixed inset-x-0 bottom-0 z-50 flex justify-center gap-2 border-t border-white/15 bg-[#111] px-3 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm">
      <Link className="rounded-lg px-5 py-3 hover:bg-white/10" href="/club-calendar">カレンダー</Link>
      <Link className="rounded-lg px-5 py-3 hover:bg-white/10" href="/club-calendar?view=attendance">出欠</Link>
      <Link className="rounded-lg px-5 py-3 hover:bg-white/10" href="/club-calendar/settings">設定</Link>
    </nav>
  </div>;
}
