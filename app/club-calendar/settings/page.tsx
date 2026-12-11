import LogoutButton from "@/app/components/LogoutButton";

export default function Settings() {
  return <main className="space-y-6"><h2 className="text-xl font-bold">このアプリについて</h2>
    <p className="leading-7 text-white/70">VAULTEXと同じアカウント・予定を使います。新しい会員登録は不要です。</p>
    <section className="rounded-xl border border-white/15 p-5"><h3 className="font-bold">ホーム画面への追加</h3><p className="mt-2 text-sm leading-7 text-white/65">カレンダーをブラウザで開き、共有メニューまたはブラウザメニューから「ホーム画面に追加」を選びます。機種・ブラウザにより操作は異なります。</p></section>
    <p className="text-sm leading-7 text-white/50">現在は試作版です。AIによる予定の下書き・LINE自動通知は未接続です。練習の参加確認は既存の申込み方式を使用しています。</p>
    <LogoutButton />
  </main>;
}
