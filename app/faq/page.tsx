import type { Metadata } from "next";
import Link from "next/link";
import { lineOfficialUrl } from "../components/site";

export const metadata: Metadata = {
  title: "よくある質問",
  description:
    "SHONAI VAULTEXへの参加・体験、対象年齢、会費、活動場所についてのよくある質問をまとめました。",
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "どんな人が参加できますか？",
    answer:
      "2027年度のトライアル活動は中学生以上が対象です。初心者の方、他の部活・クラブと両立したい方、競技を再開したい方も歓迎します。小学生向けの定期コースは今回の募集対象には含みません。今後の開催については、体制が整い次第ご案内します。",
  },
  {
    question: "陸上競技の経験がなくても大丈夫ですか？",
    answer:
      "はい。まずはカウンセリングで、好きなことや挑戦したいこと、生活のリズムを聞きながら、その人に合った目標と進み方を一緒に考えます。決められた型に当てはめる指導はしません。",
  },
  {
    question: "いつ、どこで活動しますか？",
    answer:
      "2027年度はトライアル活動として、土日を中心に不定期で開催予定です。事前申込制で、各回定員があります。開催日と場所はスケジュールページと公式LINEでお知らせします。",
  },
  {
    question: "会費はいくらですか？",
    answer:
      "2027年度のトライアル活動期間中は月会費無料です。施設利用料・保険料などの実費は別途ご案内します。2028年度にクラブとして本格始動する予定ですが、月額会費は未定です。2027年度の活動状況をもとに算定し、正式決定後に改めてご案内します。有料会員へ自動で移行することはありません。",
  },
  {
    question: "参加・体験はどう申し込めばいいですか？",
    answer:
      "参加までの流れは4ステップです。STEP 1：公式LINEで相談（未成年の方は保護者の方と一緒に。LINEを使わない方はメール shonaivaultex@gmail.com でも受け付けています）。STEP 2：ご案内に沿ってLINEで認証し、登録申請。承認後、マイページが使えるようになります。STEP 3：開催案内（日時・場所・定員・申込締切・実費）を確認し、マイページから参加申込み。「申込み済み・参加確定」の表示を確認してください。LINEでの相談だけでは予約は完了しません。STEP 4：当日参加（持ち物などは各回の案内でお知らせします）。",
  },
  {
    question: "未成年ですが、保護者のLINEから申請できますか？",
    answer:
      "はい。保護者のLINEアカウントで認証して申請することもできます。その場合は、選手本人の氏名・生年月日・学校・学年を入力してください。未成年の方の参加には保護者の同意が必要です。承認後は、申請に使ったLINEアカウントでログインする形になりますので、選手本人のLINEで申請するか、保護者のLINEで申請するか、ご家庭でご相談のうえお選びください。",
  },
  {
    question: "大会には出場できますか？",
    answer:
      "競技力向上を目指すカテゴリーでは、大会出場も視野に入れて活動します。登録方法や出場条件は、準備が整い次第ご案内します。",
  },
  {
    question: "写真や動画が公開されることはありますか？",
    answer:
      "活動報告や広報で写真・動画を使用する場合は、事前に同意を得た範囲で行います。未成年の選手については保護者の同意を前提とし、掲載停止のご希望にもいつでも対応します。詳しくはプライバシーポリシーをご覧ください。",
  },
  {
    question: "スポンサー・指導依頼の相談はできますか？",
    answer:
      "はい。地域企業との連携、他競技団体への出張指導（走り方教室など）のご相談も受け付けています。公式LINEまたはメールからご連絡ください。",
  },
];

export default function FaqPage() {
  return (
    <main className="bg-[#0a1220] text-white">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="text-xs font-black tracking-[0.24em] text-[#f26d21]">
          FAQ
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-wide sm:text-4xl">
          よくある質問
        </h1>

        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <section
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-[#0d1b2a] px-6 py-6"
            >
              <h2 className="text-base font-black leading-7">
                {faq.question}
              </h2>
              <p className="mt-3 text-sm leading-8 text-white/65">
                {faq.answer}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0d1b2a] px-6 py-8 text-center">
          <p className="text-sm leading-8 text-white/65">
            その他のご質問は、公式LINEまたはメールでお気軽にどうぞ。
          </p>
          <a
            href={lineOfficialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-[#f26d21] px-7 py-3 text-sm font-black tracking-wide text-white transition-opacity hover:opacity-85"
          >
            公式LINEで相談する
          </a>
          <p className="mt-4 text-xs text-white/45">
            メール：shonaivaultex@gmail.com
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-xs font-bold tracking-[0.12em] text-white/65 transition-colors hover:text-[#f26d21]"
        >
          ← トップへ戻る
        </Link>
      </div>
    </main>
  );
}
