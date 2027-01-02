import {
  Dumbbell,
  Users,
  Target,
} from "lucide-react";

// Competition history in chronological order; events from the same meet share a card.
// Entries without a url are the coach's own declaration, not yet confirmed in public records.
const achievements: {
  title: string;
  date: string;
  results: { result: string; record: string; note: string; url?: string }[];
}[] = [
  {
    title: "東北総体",
    date: "高校時代",
    results: [
      {
        result: "男子4×400mR ベスト16",
        record: "鶴岡工業高等学校",
        note: "本人申告",
      },
    ],
  },
  {
    title: "第39回酒田地区陸上競技選手権大会",
    date: "2025年10月",
    results: [
      {
        result: "男子100m 優勝",
        record: "10.85",
        note: "鶴岡AC",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2025/sksen25/rel052.html",
      },
    ],
  },
  {
    title: "第79回山形県陸上競技選手権大会",
    date: "2026年7月",
    results: [
      {
        result: "男子100m 予選 自己ベスト",
        record: "10.75",
        note: "鶴岡AC",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2026/kensen26/rel125.html",
      },
      {
        result: "男子100m B決勝 第4位",
        record: "10.77",
        note: "鶴岡AC",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2026/kensen26/rel133.html",
      },
    ],
  },
  {
    title: "やまがたダッシュ王",
    date: "2026年8月",
    results: [
      {
        result: "男子 世代別1位・総合第3位",
        record: "12.13",
        note: "50m×2本合計（6.14／5.99）・鶴岡AC",
        url: "https://yamagata-tfc.org/3_event/dashking/results/2026/kiroku/sougou.html",
      },
    ],
  },
  {
    title: "第40回酒田地区陸上競技選手権大会",
    date: "2026年10月",
    results: [
      {
        result: "男子100m 優勝（2連覇）",
        record: "11.06",
        note: "鶴岡AC",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2026/sksen26/rel047.html",
      },
    ],
  },
];

const profile = [
  ["出身地", "山形県庄内町"],
  ["出身校", "鶴岡工業高等学校"],
  ["現在の所属・職業", "ロボットエンジニア"],
  ["趣味・特技", "アウトドア全般"],
];

export default function CoachPage() {
  return (
    <main className="bg-[#090a0c] text-white">

      <section className="relative overflow-hidden border-b border-white/10 py-32">

        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[180px]" />

        <div className="relative mx-auto max-w-7xl px-6">

          <p className="text-sm font-black tracking-[0.35em] text-orange-500">
            ASSISTANT COACH
          </p>

          <h1 className="mt-6 text-6xl font-black tracking-[-0.06em]">
            SHO IWAKI
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            何事も「やるか、やらないか」。
            まずはやってみよう！
          </p>

        </div>

      </section>

      <section className="py-24">

  <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

    {/* 写真 */}
    <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_80%_10%,rgba(242,109,33,0.16),transparent_55%),linear-gradient(135deg,#0d1b2a,#090a0c)]">
      <p aria-hidden="true" className="pointer-events-none absolute bottom-4 right-5 select-none text-5xl font-black leading-none tracking-[-0.05em] text-white/10">SPRINT</p>
      <div className="text-center">
        <p className="text-xs font-black tracking-[0.35em] text-orange-500">PHOTO COMING SOON</p>
        <p className="mt-3 text-sm font-bold text-white/50">写真は準備中です</p>
      </div>
    </div>

    {/* プロフィール */}
    <div className="flex flex-col justify-center">

      <p className="text-sm font-black tracking-[0.3em] text-orange-500">
        PROFILE
      </p>

      <h2 className="mt-5 text-5xl font-black">
        岩城 湘
      </h2>

      <p className="mt-3 text-lg font-bold text-orange-500">
        SHONAI VAULTEX Assistant Coach
      </p>

      <p className="mt-4 text-sm font-semibold leading-7 text-white/80">
        100m 自己ベスト10.75
      </p>

      <p className="mt-8 leading-8 text-white/70">
        学生時代に輝かしい実績があるわけでもなく、自分が指導者としてふさわしいのか、悩みました。
        中学生の頃に掲げた100m10秒台という目標を、6年越しに達成した私だからこそ伝えたいことは、
        努力のベクトルを間違えないこと、そして最後まで自分を信じ抜くことです。
        努力しても結果が出ない時期が長かったからこそ、理解できる感情や伝えられることがあると思います。
        その経験を、VAULTEXの活動を通じて、これから関わる皆さんに還元していきたいと思っています。
      </p>
      <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">

  <div className="border-r border-white/10 pr-6">
    <Dumbbell
  size={34}
  strokeWidth={1.7}
  className="text-orange-500"
/>

    <h3 className="mt-4 text-lg font-black text-orange-500">
      専門種目
    </h3>

    <p className="mt-3 text-white/70">
      100m
    </p>
  </div>

  <div className="border-r border-white/10 pr-6">
  <Users
  size={34}
  strokeWidth={1.7}
  className="text-orange-500"
/>

    <h3 className="mt-4 text-lg font-black text-orange-500">
      指導可能種目
    </h3>

    <p className="mt-3 text-white/70">
      100m
    </p>
  </div>

  <div>
    <Target
  size={34}
  strokeWidth={1.7}
  className="text-orange-500"
/>

    <h3 className="mt-4 text-lg font-black text-orange-500">
      指導理念
    </h3>

    <p className="mt-3 text-white/70">
      「答えにたどり着く過程を、共に考える」
    </p>
  </div>

</div>

      <dl className="mt-12 space-y-4 border-t border-white/10 pt-10">
        {profile.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[9rem_1fr] gap-4">
            <dt className="text-sm font-bold text-white/50">{label}</dt>
            <dd className="text-white/80">{value}</dd>
          </div>
        ))}
        <div className="grid grid-cols-[9rem_1fr] gap-4">
          <dt className="text-sm font-bold text-white/50">Instagram</dt>
          <dd>
            <a
              href="https://www.instagram.com/ma_ganva/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 underline underline-offset-4 hover:text-orange-300"
            >
              @ma_ganva
            </a>
          </dd>
        </div>
      </dl>

    </div>

  </div>

</section>
{/* Achievements */}
<section className="border-t border-white/10 py-24">

  <div className="mx-auto max-w-7xl px-6">

    <p className="text-sm font-black tracking-[0.35em] text-orange-500">
      ACHIEVEMENTS
    </p>

    <h2 className="mt-6 text-5xl font-black tracking-[-0.05em]">
      Athlete Career
    </h2>

    <p className="mt-6 max-w-2xl leading-8 text-white/60">
      選手として積み重ねた経験を、
      次世代のアスリート育成へ。
    </p>
    <div className="mt-10 space-y-10">

  {/* Compact personal best strip above the full-width achievements. */}
  <div className="grid items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
    <div>
      <p className="text-xs font-black tracking-[0.25em] text-orange-500">PERSONAL BEST</p>
      <p className="mt-4 text-5xl font-black tracking-tight">
        10.75
      </p>
      <p className="mt-2 text-sm text-white/60">100m</p>
    </div>
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      {[
        ["50m×2本合計", "12.13"],
        ["酒田選手権100m", "優勝（2025・2026）"],
      ].map(([event, record]) => (
        <div key={event}>
          <dt className="text-sm text-white/60">{event}</dt>
          <dd className="mt-2 text-xl font-bold tabular-nums">{record}</dd>
        </div>
      ))}
    </dl>
  </div>

  <div>

  <p className="text-sm font-black tracking-[0.3em] text-orange-500">
    MAJOR ACHIEVEMENTS
  </p>

  <h3 className="mt-4 text-2xl font-black">競技歴</h3>
  <ol className="mt-6 grid gap-4 lg:grid-cols-2">
    {achievements.map((achievement) => (
      <li key={achievement.date + achievement.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <p className="text-sm font-bold text-orange-500">{achievement.date}</p>
        <h4 className="mt-2 font-bold leading-relaxed">{achievement.title}</h4>
        <div className="mt-3 divide-y divide-white/10">
        {achievement.results.map((entry) => (
          <div key={entry.result} className="py-3 first:pt-0 last:pb-0">
        <p className="text-lg font-bold">{entry.result}</p>
        <p className="mt-2 text-white/80">{entry.record}</p>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{entry.note}</p>
        {entry.url && (
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm text-orange-400 underline underline-offset-4 hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label={achievement.date + " " + achievement.title + " " + entry.result + "の出典（別タブ）"}
        >
          出典を見る
        </a>
        )}
          </div>
        ))}
        </div>
      </li>
    ))}
  </ol>
</div>
</div>

  </div>

</section>
{/* Coaching Experience */}
<section className="border-t border-white/10 py-24">

  <div className="mx-auto max-w-7xl px-6">

    <p className="text-sm font-black tracking-[0.35em] text-orange-500">
      COACHING
    </p>

    <h2 className="mt-6 text-5xl font-black tracking-[-0.05em]">
      Coaching Experience
    </h2>

    <p className="mt-6 max-w-2xl leading-8 text-white/60">
      選手として培った経験を活かし、
      次世代アスリートの育成に取り組んでいます。
    </p>

    <div className="mt-16 grid gap-8 lg:grid-cols-2">

      {/* 左 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10">

        <p className="text-sm font-black tracking-[0.3em] text-orange-500">
          EXPERIENCE
        </p>

        <div className="mt-10 space-y-10">

          <div>
            <h3 className="text-2xl font-black">
              小学生・中学生・高校生の指導
            </h3>

            <p className="mt-2 font-semibold text-orange-500">
              Coach
            </p>

            <p className="mt-4 leading-8 text-white/60">
              小学生・中学生・高校生への指導経験あり。
              感覚だけに頼らず、数値や動画を活用して課題を明確にし、
              限られた時間の中でも質の高い練習を提供します。
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-black">
              SHONAI VAULTEX
            </h3>

            <p className="mt-2 font-semibold text-orange-500">
              Assistant Coach
            </p>

            <p className="mt-4 leading-8 text-white/60">
              努力しても結果が出ない時期が長かったからこそ伝えられることを、
              VAULTEXの活動を通じて還元していきたいと思っています。
            </p>
          </div>

        </div>

      </div>

      {/* 右 */}
      <div className="rounded-3xl border border-orange-500/20 bg-orange-500/5 p-10">

        <p className="text-sm font-black tracking-[0.3em] text-orange-500">
          PHILOSOPHY
        </p>

        <h2 className="mt-10 text-4xl font-black leading-tight">
          Think,
          <br />
          Believe,
          <br />
          Run.
        </h2>

        <p className="mt-10 leading-8 text-white/70">
          答えを与えるのではなく、選手自身が答えにたどり着けるよう、
          その過程を共に考え、導くことを大切にしています。
        </p>

      </div>

    </div>

  </div>

</section>

    </main>
  );
}
