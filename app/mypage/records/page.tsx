import Link from "next/link";

const destinations = [
  ["/mypage/control-tests", "測定記録", "コントロールテストの入力・測定履歴"],
  ["/mypage/growth-report", "記録の推移", "これまでの変化を振り返る"],
  ["/mypage/videos", "動画", "共有された動画を見る・保存する"],
  ["/mypage/athletics", "大会記録", "大会・記録会の結果を確認する"],
  ["/mypage/ranking", "ランキング", "累計トップ10・学年別トップ5を見る"],
  ["/mypage/unofficial-athletics", "練習記録", "練習で測った記録を確認する"],
];

export default function RecordsHome() {
  return <main className="mx-auto min-h-screen max-w-3xl px-5 pb-28 pt-28 text-white">
    <Link href="/mypage" className="inline-block py-3 text-sm text-white/60">← アプリを選ぶ</Link>
    <p className="mt-4 text-xs font-bold tracking-widest text-emerald-300">VAULTEX RECORDS</p><h1 className="mt-2 text-3xl font-black">記録</h1><p className="mt-3 text-sm leading-7 text-white/60">測定結果や動画を、必要なときに振り返れます。</p>
    <div className="mt-7 grid gap-3 sm:grid-cols-2">{destinations.map(([href, title, description]) => <Link key={href} href={href} className="rounded-2xl border border-white/15 bg-white/[.03] p-5 hover:border-emerald-300/50"><h2 className="font-bold">{title} →</h2><p className="mt-2 text-sm text-white/55">{description}</p></Link>)}</div>
  </main>;
}
