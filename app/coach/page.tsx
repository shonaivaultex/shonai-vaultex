import Image from "next/image";
import Link from "next/link";

const coaches = [
  {
    name: "宮内 勝史",
    display: "COACHES",
    role: "HEAD COACH",
    roleJa: "代表コーチ",
    image: "/coach-large.jpg",
    href: "/coach/masashi-miyauchi",
    specialty: ["走幅跳", "短距離", "投てき"],
    pb: { event: "走幅跳 PB", value: "7m81" },
  },
  {
    name: "山口 天翔",
    display: "DECATHLON",
    role: "ASSISTANT COACH",
    roleJa: "アシスタントコーチ",
    image: null,
    href: "/coach/takato-yamaguchi",
    specialty: ["十種競技", "ハードル", "やり投げ", "砲丸投げ"],
    pb: { event: "十種競技 PB", value: "6365pt" },
  },
  {
    name: "岩城 湘",
    display: "SPRINT",
    role: "ASSISTANT COACH",
    roleJa: "アシスタントコーチ",
    image: null,
    href: "/coach/sho-iwaki",
    specialty: ["100m", "短距離"],
    pb: { event: "100m PB", value: "10.75" },
  },
];


export default function CoachPage() {
  return (
    <main className="bg-[#090a0c] text-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 py-32">
        <div className="relative mx-auto max-w-7xl px-6">

  <p aria-hidden="true" className="pointer-events-none absolute right-6 top-10 hidden select-none text-[8rem] font-black leading-none tracking-[-0.08em] text-white/[0.04] xl:block">
    COACH
  </p>

  <p className="text-sm font-black tracking-[0.35em] text-orange-500">
    COACHES<span className="ml-3 tracking-normal text-white/55">コーチ紹介</span>
  </p>

  <h1 className="mt-6 text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl">
    Beyond
    <br />
    Coaching.
    <span className="mt-3 block text-base font-bold tracking-normal text-white/55 sm:text-lg">指導の、その先へ。</span>
  </h1>

  <p className="mt-8 max-w-2xl text-lg leading-9 text-white/60">
    選手の未来をつくるのは、
    技術だけではありません。
    <br />
    人を育てることを大切にする、
    SHONAI VAULTEXのコーチ陣です。
  </p>

</div>
      </section>


      {/* Coaches */}
      <section className="py-24">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">

          {coaches.map((coach)=>(
            <Link
              key={coach.name}
              href={coach.href}
              className="group relative overflow-hidden border border-white/10 bg-white/[0.02]"
            >

              <div className="relative aspect-[4/3] overflow-hidden">

                {coach.image ? (
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  quality={95}
                  sizes="(min-width: 768px) 50vw, 95vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_80%_10%,rgba(242,109,33,0.16),transparent_55%),linear-gradient(135deg,#0d1b2a,#090a0c)]">
                  <p className="text-xs font-black tracking-[0.35em] text-orange-500">PHOTO COMING SOON</p>
                  <p className="text-sm font-bold text-white/50">写真は準備中です</p>
                </div>
                )}
                <p aria-hidden="true" className="pointer-events-none absolute bottom-3 right-4 select-none text-4xl font-black leading-none tracking-[-0.05em] text-white/25 transition-all duration-700 group-hover:text-white/40 sm:text-5xl">
                  {coach.display}
                </p>
              </div>
              <div className="p-8">

                <p className="text-sm font-black tracking-[0.3em] text-orange-500">
                  {coach.role}<span className="ml-3 tracking-normal text-white/50">{coach.roleJa}</span>
                </p>


                <h2 className="mt-4 text-4xl font-black">
                  {coach.name}
                </h2>
                {coach.pb && (
                  <div className="mt-6 flex items-end gap-3">
                    <p className="text-5xl font-black leading-none tracking-[-0.04em] text-orange-500 sm:text-6xl">{coach.pb.value}</p>
                    <p className="pb-1 text-[10px] font-black tracking-[0.2em] text-white/50">{coach.pb.event}</p>
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-2">

  {coach.specialty.map((item) => (
    <span
      key={item}
      className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white/60 transition-all duration-300 group-hover:border-orange-500/40 group-hover:text-orange-300"
    >
      {item}
    </span>
  ))}

</div>


                <div className="flex items-center justify-between p-8">

  <p className="font-bold tracking-[0.15em] text-white/70 transition-all duration-300 group-hover:text-orange-400">
    プロフィールを見る
  </p>

  <span className="text-2xl text-orange-500 transition-all duration-300 group-hover:translate-x-2">
    →
  </span>

</div>


              </div>

            </Link>
          ))}


        </div>

      </section>

    </main>
  );
}