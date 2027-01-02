import type { Metadata } from "next";
import Link from "next/link";
import { lineOfficialUrl } from "../components/site";
import { Accordion } from "../components/Accordion";

export const metadata: Metadata = {
  title: "よくある質問",
  description:
    "SHONAI VAULTEXへの参加・体験、対象年齢、費用、活動場所についてのよくある質問をまとめました。",
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "どんな人が参加できますか？",
    answer:
      "2027年度トライアルは中学生以上が対象です。初心者、部活・クラブと両立したい方、再開したい方も歓迎します。小学生年代は準備中で、SRKジュニアクラブへの指導協力から始める予定です。",
  },
  {
    question: "陸上競技の経験がなくても大丈夫ですか？",
    answer:
      "はい。相談で目標や生活リズムを聞き、合う進み方を一緒に考えます。",
  },
  {
    question: "いつ、どこで活動しますか？",
    answer:
      "2027年度は土日中心・不定期開催、事前申込制・各回定員あり。日時と場所はスケジュールと公式LINEでお知らせします。",
  },
  {
    question: "費用はいくらですか？",
    answer:
      "2027年度トライアルの運営体制・費用は、2027年3月中に確定予定です。現在は各回の参加費制（初回体験は無料の予定）を想定していますが、金額は確定次第お知らせします。2028年度の正式運営の費用も、2027年度の活動状況を踏まえて決定します。有料会員へ自動移行しません。",
  },
  {
    question: "参加・体験はどう申し込めばいいですか？",
    answer:
      "初回体験は、①公式LINEで相談するだけで登録不要で参加できます（未成年は保護者と一緒に、保護者の同意が必要です。メール shonaivaultex@gmail.com でも可）。2回目以降も参加したい方は、②LINE認証してお試し登録申請（承認後に公式LINE登録者特典のマイページをお試し利用可。お試し登録で入会が確定したり、費用が発生したりすることはありません）→③開催案内を確認して、公式LINEの「練習会に参加する」ボタンまたはマイページから参加申込み（「申込み済み・参加確定」で完了）→④当日参加、という流れです。",
  },
  {
    question: "未成年ですが、保護者のLINEから申請できますか？",
    answer:
      "はい。選手本人の氏名・生年月日・学校・学年を入力してください。参加には保護者の同意が必要です。承認後は申請に使ったLINEでログインします。",
  },
  {
    question: "大会には出場できますか？",
    answer:
      "大会出場も視野に入れて活動します。登録方法や条件は決まり次第ご案内します。",
  },
  {
    question: "写真や動画が公開されることはありますか？",
    answer:
      "事前に同意を得た範囲でのみ使用します。未成年は保護者の同意が前提で、掲載停止にも対応します。詳しくはプライバシーポリシーをご覧ください。",
  },
  {
    question: "スポンサー・指導依頼の相談はできますか？",
    answer:
      "はい。公式LINEまたはメールからご連絡ください。",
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
            <Accordion key={faq.question} variant="card" title={faq.question}>
              <p className="text-sm leading-8 text-white/65">{faq.answer}</p>
            </Accordion>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0d1b2a] px-6 py-8 text-center">
          <p className="text-sm leading-8 text-white/65">
            その他のご質問は公式LINE・メールへ。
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
