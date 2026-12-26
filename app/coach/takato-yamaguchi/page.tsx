import Image from "next/image";
import { Dumbbell, Users, Target } from "lucide-react";

const profile = [
  ["出身地", "山形県鶴岡市藤島"],
  ["出身校", "鶴岡工業"],
  ["現在の所属・職業", "アイアンマン"],
  ["専門種目", "十種競技"],
  ["指導可能種目", "ハードル、やり投げ、砲丸投げ"],
  ["指導歴", "高校生の指導経験あり"],
  ["趣味・特技", "ダーツ"],
];

const personalBests = [
  ["十種競技", "6350pt"],
  ["八種競技", "5517pt"],
  ["やり投げ", "58m08"],
];

const achievements = [
  ["2022年", "東北高校新人 男子八種競技 優勝"],
  ["2023年", "東北高校総体 男子八種競技 第二位"],
];

export default function CoachPage() {
  return (
    <main className="bg-[#090a0c] text-white">
      <section className="relative overflow-hidden border-b border-white/10 py-32">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[180px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="text-sm font-black tracking-[0.35em] text-orange-500">
            ASSISTANT COACH<span className="ml-3 tracking-normal text-white/55">アシスタントコーチ</span>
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
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/coming-soon.jpg"
              alt="山口 天翔"
              width={700}
              height={900}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
              quality={95}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-black tracking-[0.3em] text-orange-500">PROFILE</p>
            <h2 className="mt-5 text-5xl font-black">山口 天翔</h2>
            <p className="mt-3 text-lg font-bold text-orange-500">
              やまぐち たかと／SHONAI VAULTEX Assistant Coach
            </p>
            <p className="mt-4 text-sm font-semibold leading-7 text-white/80">
              十種競技 自己ベスト6350pt
            </p>
            <p className="mt-8 leading-8 text-white/70">
              専門分野の違うコーチ陣が揃っているので安心して色々な競技に挑戦できます！
              是非、私達と楽しく強くなりましょう！
            </p>
            <p className="mt-6 leading-8 text-white/70">
              自分自身選手として活動していて、色々な世代の人と関わりを持つことで、
              選手としても人としても成長できるなと思ったからです。
            </p>

            <dl className="mt-10 space-y-4 border-t border-white/10 pt-8">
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

            <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
              <div className="border-r border-white/10 pr-6">
                <Dumbbell size={34} strokeWidth={1.7} className="text-orange-500" />
                <h3 className="mt-4 text-lg font-black text-orange-500">専門種目</h3>
                <p className="mt-3 text-white/70">十種競技</p>
              </div>
              <div className="border-r border-white/10 pr-6">
                <Users size={34} strokeWidth={1.7} className="text-orange-500" />
                <h3 className="mt-4 text-lg font-black text-orange-500">指導可能種目</h3>
                <p className="mt-3 text-white/70">ハードル・やり投げ・砲丸投げ</p>
              </div>
              <div>
                <Target size={34} strokeWidth={1.7} className="text-orange-500" />
                <h3 className="mt-4 text-lg font-black text-orange-500">大切にしていること</h3>
                <p className="mt-3 text-white/70">とにかく陸上を楽しむこと</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-black tracking-[0.35em] text-orange-500">ACHIEVEMENTS</p>
          <h2 className="mt-6 text-5xl font-black tracking-[-0.05em]">Athlete Career</h2>

          <div className="mt-10 grid items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-orange-500">PERSONAL BEST</p>
              <p className="mt-4 text-5xl font-black tracking-tight">
                6350<span className="ml-2 text-xl text-white/60">pt</span>
              </p>
              <p className="mt-2 text-sm text-white/60">十種競技</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {personalBests.map(([event, record]) => (
                <div key={event}>
                  <dt className="text-sm text-white/60">{event}</dt>
                  <dd className="mt-2 text-xl font-bold tabular-nums">{record}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="mt-10 grid gap-4 lg:grid-cols-2">
            {achievements.map(([date, title]) => (
              <li key={date + title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <p className="text-sm font-bold text-orange-500">{date}</p>
                <h3 className="mt-2 font-bold leading-relaxed">{title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
