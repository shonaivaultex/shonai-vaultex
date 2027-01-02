const steps = [
  { title: "公式LINEで相談", body: "気になることを聞かせてください。初回体験はこの相談だけで、登録不要で参加できます。未成年の方は保護者の方と一緒に（保護者の同意が必要です）。" },
  { title: "お試し登録申請", body: "2回目以降も参加したい方は、公式LINE登録者特典のマイページをお試し登録してください。LINEで認証し、必要事項を入力。承認後、マイページが使えます。お試し登録で入会が確定したり、費用が発生したりすることはありません。未成年の方は保護者のLINEでも申請できます（保護者の同意が必要です）。" },
  { title: "参加申込み", body: "2回目以降は、開催案内（日時・場所・定員・締切・参加費）を確認し、公式LINEの「練習会に参加する」ボタンまたはマイページから申込み。「申込み済み・参加確定」で完了です。" },
  { title: "当日参加", body: "持ち物や集合場所は、各回の案内でお知らせします。" },
] as const;

export function JoinSteps({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={`grid gap-3 text-sm leading-6 ${compact ? "" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-xl border border-white/10 bg-black/20 p-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-black">
            {index + 1}
          </span>
          <p className="mt-3 font-bold text-white">{step.title}</p>
          <p className="mt-1 text-white/65">{step.body}</p>
          {index < steps.length - 1 && (
            <span aria-hidden="true" className={`absolute text-orange-400 ${compact ? "-bottom-3 left-7 rotate-90" : "-right-3 top-6 hidden xl:block"}`}>
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
