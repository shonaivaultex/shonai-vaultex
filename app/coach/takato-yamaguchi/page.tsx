import {
  Dumbbell,
  Users,
  Target,
} from "lucide-react";

// Competition history in chronological order; events from the same meet share a card.
const achievements = [
  {
    title: "第27回東北高等学校新人陸上競技選手権大会",
    date: "2022年9月",
    results: [
      {
        result: "男子八種競技 優勝",
        record: "5231点",
        note: "100m 11.53／走幅跳 6m34／砲丸投 10m18／400m 51.91／110mH 16.01／やり投 43m91／走高跳 1m78／1500m 4:27.99",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2022/tkshin22/rel039.html",
      },
    ],
  },
  {
    title: "インターハイ東北地区大会",
    date: "2023年6月",
    results: [
      {
        result: "男子八種競技 第2位",
        record: "5517点",
        note: "鶴岡工業高校",
        url: "https://www.rikujyokyogi.co.jp/archives/105714/2",
      },
    ],
  },
  {
    title: "山形TFC混成競技記録会",
    date: "2024年10月",
    results: [
      {
        result: "男子十種競技",
        record: "6003点",
        note: "鶴岡AC",
        url: "https://gold.jaic.org/jaic/member/yamagata/kyougi/2024/TFCCB24/results.pdf",
      },
    ],
  },
  {
    title: "男子十種競技",
    date: "2025年8月",
    results: [
      {
        result: "男子十種競技 自己ベスト更新",
        record: "6365点",
        note: "2025年日本ランキング掲載記録（鶴岡AC）",
        url: "https://info-ch.net/ranking-successive-2025-japan-men-decathlon/",
      },
    ],
  },
];

const profile = [
  ["出身地", "山形県鶴岡市藤島"],
  ["出身校", "鶴岡工業"],
  ["現在の所属・職業", "アイアンマン"],
  ["趣味・特技", "ダーツ"],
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
            TAKATO YAMAGUCHI
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            とにかく陸上を楽しむこと。
            友達感覚で接することができる距離感で、一緒に強くなりましょう。
          </p>

        </div>

      </section>

      <section className="py-24">

  <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

    {/* 写真 */}
    <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_80%_10%,rgba(242,109,33,0.16),transparent_55%),linear-gradient(135deg,#0d1b2a,#090a0c)]">
      <p aria-hidden="true" className="pointer-events-none absolute bottom-4 right-5 select-none text-5xl font-black leading-none tracking-[-0.05em] text-white/10">DECATHLON</p>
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
        山口 天翔
      </h2>

      <p className="mt-3 text-lg font-bold text-orange-500">
        SHONAI VAULTEX Assistant Coach
      </p>

      <p className="mt-4 text-sm font-semibold leading-7 text-white/80">
        十種競技 自己ベスト6365pt
      </p>

      <p className="mt-8 leading-8 text-white/70">
        専門分野の違うコーチ陣が揃っているので安心して色々な競技に挑戦できます！
        是非、私達と楽しく強くなりましょう！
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
      十種競技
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
      ハードル・やり投げ・砲丸投げ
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
      「とにかく陸上を楽しむこと」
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
              href="https://www.instagram.com/takatoshankou6/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 underline underline-offset-4 hover:text-orange-300"
            >
              @takatoshankou6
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
        6365<span className="ml-2 text-xl text-white/60">pt</span>
      </p>
      <p className="mt-2 text-sm text-white/60">十種競技</p>
    </div>
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      {[
        ["八種競技", "5517pt"],
        ["やり投げ", "58m08"],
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
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm text-orange-400 underline underline-offset-4 hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label={achievement.date + " " + achievement.title + " " + entry.result + "の出典（別タブ）"}
        >
          出典を見る
        </a>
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
              高校生の指導
            </h3>

            <p className="mt-2 font-semibold text-orange-500">
              Coach
            </p>

            <p className="mt-4 leading-8 text-white/60">
              高校生の指導経験あり。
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
              自分自身選手として活動していて、色々な世代の人と関わりを持つことで、
              選手としても人としても成長できるなと思ったからです。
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
          Enjoy
          <br />
          Athletics
          <br />
          Together.
        </h2>

        <p className="mt-10 leading-8 text-white/70">
          とにかく陸上を楽しむこと。
          友達感覚で接することができる距離感を大切にしています。
        </p>

      </div>

    </div>

  </div>

</section>

    </main>
  );
}
