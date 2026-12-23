import { ProgramCard } from "../components/ProgramCard";
import { programs } from "../components/program-data";
import { SectionLabel } from "../components/ui/SectionLabel";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プログラム",
  description: "SHONAI VAULTEXの年代カテゴリー（JUNIOR／YOUTH／ELITE／MASTERS）をご案内します。2027年度トライアル活動は中学生以上が対象です。",
};

export default function ProgramIndexPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090a0c] text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-20 pt-36 sm:px-8 md:pb-28 lg:px-10">
        <Image
  src="/program-hero.jpg"
  alt="Program Hero"
  fill
  priority
  className="object-cover"
/>

<div className="absolute inset-0 bg-[#090a0c]/65" />

<div className="absolute inset-0 bg-gradient-to-r from-[#090a0c]/95 via-[#090a0c]/70 to-[#090a0c]/40" />

<div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[#090a0c] to-transparent" />
        <div className="pointer-events-none absolute -right-8 top-20 select-none text-[10rem] font-black leading-none tracking-[-0.1em] text-white/[0.025] sm:text-[18rem]">V</div>
        <div className="relative mx-auto max-w-7xl animate-[fade-up_.55s_ease-out_both]">
          <SectionLabel>ATHLETE CATEGORY</SectionLabel>
          <h1 className="mt-7 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-9xl">YOUR GOAL<br /><span className="text-orange-500">COMES FIRST.</span></h1>
          <p className="mt-8 max-w-2xl text-lg font-bold leading-relaxed text-white/75 sm:text-xl">クラスに人を当てはめるのではなく、まず本人の目標から始めます。</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-10 max-w-3xl rounded-2xl border border-orange-500/25 bg-orange-500/[.05] p-6">
          <p className="text-xs font-black tracking-[0.2em] text-orange-400">ABOUT ATHLETE CATEGORY</p>
          <p className="mt-3 text-sm leading-7 text-white/65">JUNIOR / YOUTH / ELITE / MASTERSは、CONTROL TEST条件・安全管理・ランキング・SESSION参加条件などを適切に運用するための年代カテゴリーです。所属先や上下関係、昇格制度を表すものではありません。</p>
          <p className="mt-3 text-sm leading-7 text-white/65">なお、2027年度のトライアル活動は中学生以上が対象です。JUNIOR（小学生）向けの定期コースは今回の募集対象には含みません。今後の開催については、体制が整い次第ご案内します。</p>
        </div>
        <p className="mb-6 text-xs font-black tracking-[0.28em] text-white/45">{programs.length.toString().padStart(2, "0")} CATEGORIES</p>
        <div className="border-y border-white/10">
          {programs.map((program, index) => (
            <div key={program.slug} className="animate-[fade-up_.45s_ease-out_both]" style={{ animationDelay: `${index * 60}ms` }}>
              <ProgramCard program={program} compact />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
