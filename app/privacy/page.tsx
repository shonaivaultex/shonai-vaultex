import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "SHONAI VAULTEXにおける個人情報の取り扱いについてご案内します。",
};

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. 取得する情報",
    body: [
      "当クラブは、活動の運営に必要な範囲で、以下の情報を取得します。",
      "・氏名、学年・年代、連絡先（メールアドレス、電話番号、LINEアカウント情報）",
      "・競技記録、測定結果、トレーニング履歴、目標・振り返り等の活動記録",
      "・練習・イベントへの参加申込、出欠、大会申込に関する情報",
      "・活動中に撮影した写真・動画",
      "・ウェブサイトの利用に伴う技術情報（アクセス解析等）",
    ],
  },
  {
    title: "2. 利用目的",
    body: [
      "取得した情報は、以下の目的の範囲内で利用します。",
      "・クラブ活動の運営、練習・イベントの案内、出欠・申込の管理",
      "・競技記録・測定結果の管理と、選手本人・保護者へのフィードバック",
      "・安全確保、保険手続き、緊急時の連絡",
      "・活動報告、広報（写真・動画の掲載は、事前の同意を得た範囲で行います）",
      "・お問い合わせへの対応",
    ],
  },
  {
    title: "3. 未成年の情報について",
    body: [
      "未成年の選手については、保護者の同意を得たうえで情報を取得・利用します。写真・動画をウェブサイトやSNS等に掲載する場合は、保護者（および本人の意向）を尊重し、同意の範囲内で行います。掲載の停止を希望される場合は、いつでもお申し出ください。",
    ],
  },
  {
    title: "4. 第三者提供",
    body: [
      "法令に基づく場合、大会申込や保険手続きなど活動運営に必要な場合を除き、本人の同意なく個人情報を第三者に提供しません。大会申込等で外部団体へ情報を提供する場合は、その範囲を事前にお知らせします。",
    ],
  },
  {
    title: "5. 外部サービスの利用",
    body: [
      "当クラブは、会員管理・記録管理・連絡のために外部サービス（データベース、LINE、メール配信等）を利用します。各サービスにおける情報の取り扱いは、それぞれの事業者のプライバシーポリシーに従います。当クラブは、利用するサービスを適切に選定し、アクセス権限を必要な範囲に限定します。",
    ],
  },
  {
    title: "6. 安全管理",
    body: [
      "個人情報へのアクセスは、運営上必要な担当者に限定し、権限管理を行います。不要になった情報は、適切な方法で削除します。",
    ],
  },
  {
    title: "7. 開示・訂正・削除の請求",
    body: [
      "本人または保護者は、当クラブが保有する個人情報の開示、訂正、利用停止、削除を請求できます。下記のお問い合わせ窓口までご連絡ください。ご本人であることを確認のうえ、合理的な期間内に対応します。",
    ],
  },
  {
    title: "8. お問い合わせ窓口",
    body: [
      "SHONAI VAULTEX",
      "メール：shonaivaultex@gmail.com（公式LINEからもお問い合わせいただけます）",
    ],
  },
  {
    title: "9. 本ポリシーの変更",
    body: [
      "本ポリシーの内容は、法令の改正や活動内容の変更に応じて見直すことがあります。重要な変更を行う場合は、本ページでお知らせします。",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[#0a1220] text-white">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="text-xs font-black tracking-[0.24em] text-[#f26d21]">
          PRIVACY POLICY
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-wide sm:text-4xl">
          プライバシーポリシー
        </h1>
        <p className="mt-6 text-sm leading-8 text-white/65">
          SHONAI VAULTEX（以下「当クラブ」）は、選手・保護者・関係者の皆さまの個人情報を大切に扱います。本ページでは、当クラブにおける個人情報の取り扱いについてご案内します。
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base font-black tracking-wide">
                {section.title}
              </h2>
              <div className="mt-3 space-y-2">
                {section.body.map((line, index) => (
                  <p
                    key={index}
                    className="text-sm leading-8 text-white/65"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 text-xs leading-6 text-white/40">
          制定日：2026年12月23日
        </p>
        <Link
          href="/"
          className="mt-8 inline-block text-xs font-bold tracking-[0.12em] text-white/65 transition-colors hover:text-[#f26d21]"
        >
          ← トップへ戻る
        </Link>
      </div>
    </main>
  );
}
