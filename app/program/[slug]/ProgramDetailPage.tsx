"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import type { Program } from "../../components/program-data";
import { CtaLink } from "../../components/ui/CtaLink";
import { SectionLabel } from "../../components/ui/SectionLabel";
const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const revealTransition = { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const };
type ProgramSchedule = { id: number; title: string; location: string | null; starts_at: string; ends_at: string | null; all_day: boolean; schedule_type: string; audience: string; program_class: string | null };
const typeLabels: Record<string, string> = { practice: "練習", measurement: "測定", other: "セッション" };
function scheduleDate(value: string) { return new Date(value).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", weekday: "short" }); }
function scheduleTime(item: ProgramSchedule) {
  if (item.all_day) return "終日";
  const options: Intl.DateTimeFormatOptions = { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" };
  const start = new Date(item.starts_at).toLocaleTimeString("ja-JP", options);
  const end = item.ends_at ? new Date(item.ends_at).toLocaleTimeString("ja-JP", options) : null;
  return end ? `${start}〜${end}` : `${start}〜`;
}
export function ProgramDetailPage({ program, schedules }: { program: Program; schedules: ProgramSchedule[] }) {
  const reduceMotion = useReducedMotion();
  const reveal = { initial: reduceMotion ? false : "hidden", whileInView: reduceMotion ? undefined : "visible", viewport: { once: true, amount: 0.2 }, variants: fadeUp, transition: revealTransition };
  return <main className="overflow-hidden bg-[#090a0c] text-white">
    <section className="relative flex min-h-[85svh] items-end overflow-hidden border-b border-white/10">
      <div
  className="absolute inset-0 scale-105 bg-cover bg-center opacity-55"
  style={{
    backgroundImage: `url(${program.image})`,
  }}
/>
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#090a0c]/90 via-[#090a0c]/35 to-transparent md:w-3/4" />
      <div className="absolute bottom-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-500 to-transparent" />
      <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

<div className="absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-orange-400/5 blur-[140px]" />
     <div className="pointer-events-none absolute right-[-40px] top-1/2 -translate-y-1/2 select-none text-[12rem] font-black leading-none tracking-[-0.08em] text-white/[0.03] sm:text-[18rem]">
  {program.name}
</div>
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 sm:px-10 md:pb-28 lg:px-12">
        <Link href="/program" className="inline-flex text-xs font-black tracking-[0.22em] text-white/60 transition-colors hover:text-orange-500">← ALL CATEGORIES｜カテゴリー一覧</Link>
        <p className="mt-12 text-sm font-black tracking-[0.3em] text-orange-500">{program.number} / {program.englishTitle}</p>
        <h1 className="mt-4 text-6xl font-black leading-[0.88] tracking-[-0.065em] sm:text-8xl md:text-9xl">
  {program.name}
</h1>

<h2 className="mt-10 whitespace-pre-line text-4xl font-black leading-tight tracking-[-0.04em] text-white sm:text-6xl">
  {program.heroTitle}
</h2>

<p className="mt-8 max-w-xl whitespace-pre-line text-lg font-bold leading-relaxed text-white/85 sm:text-xl">
  {program.lead}
</p>

<div className="mt-10 inline-flex items-center gap-4 border-t border-white/20 pt-5">
  <span className="text-xs font-black tracking-[0.2em] text-orange-500">
    TARGET｜対象
  </span>

  <span className="text-sm font-bold text-white/80">
    {program.audience}
  </span>
</div>
<div className="mt-5 flex flex-wrap gap-2">
  {program.tags.map((tag) => (
    <span
      key={tag}
      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/70"
    >
      {tag}
    </span>
  ))}
</div>
<div className="mt-7 inline-flex items-end gap-3 rounded-xl border border-orange-500/30 bg-black/30 px-5 py-4">
  <span className="text-xs font-black tracking-[0.16em] text-orange-400">FEE｜費用</span>
  <strong className="text-xl">{program.price}</strong>
  <span className="pb-0.5 text-xs text-white/40">{program.priceNote}</span>
</div>
<div className="mt-12 flex flex-wrap gap-4">
  <CtaLink href="https://line.me/R/ti/p/@082fhyco">
    {program.slug === "junior" ? "公式LINEで相談する" : "初回体験・相談はこちら"}
  </CtaLink>

  <CtaLink href="/schedule" variant="outline">
    開催予定を見る
  </CtaLink>
</div>
      </motion.div>
    </section>
    <section className="border-b border-white/10 py-24 sm:py-32"><motion.div {...reveal} className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10"><div className="lg:col-span-4"><SectionLabel>ABOUT THIS CATEGORY｜このカテゴリーについて</SectionLabel></div><div className="lg:col-span-8"><p className="text-sm font-black tracking-[0.16em] text-orange-500">{program.audience}</p><h2 className="mt-5 text-4xl font-black leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl">このカテゴリーで<br />大切にすること。</h2><p className="mt-9 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{program.description}</p></div></motion.div></section>

{program.slug !== "junior" ? <section className="border-b border-white/10 bg-[#0d0f12] py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><motion.div {...reveal} className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><SectionLabel>UPCOMING SESSIONS｜開催予定</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-0.045em] sm:text-5xl">参加できる開催予定。</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/55">全体スケジュールに登録された、このコース対象の直近予定です。日時や場所は変更になる場合があります。</p></div><CtaLink href="/schedule" variant="outline">全体スケジュールを見る</CtaLink></motion.div>{schedules.length ? <div className="mt-12 grid gap-4 md:grid-cols-2">{schedules.map((item) => <article key={item.id} className="rounded-2xl border border-white/10 bg-[#111317] p-6 sm:p-7"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-orange-400/25 bg-orange-400/10 px-2.5 py-1 text-[10px] font-black text-orange-300">{typeLabels[item.schedule_type] ?? "セッション"}</span><span className="flex items-center gap-1 text-xs font-bold text-white/40"><Users size={13} />{item.audience === "all" ? "全クラス対象" : `${item.program_class}対象`}</span></div><h3 className="mt-4 text-xl font-black">{item.title}</h3><div className="mt-5 grid gap-2 text-sm text-white/60"><p className="flex items-center gap-2"><CalendarDays size={15} className="text-orange-400" />{scheduleDate(item.starts_at)}</p><p className="flex items-center gap-2"><Clock3 size={15} className="text-orange-400" />{scheduleTime(item)}</p><p className="flex items-center gap-2"><MapPin size={15} className="text-orange-400" />{item.location || "場所は調整中"}</p></div></article>)}</div> : <div className="mt-12 rounded-2xl border border-white/10 bg-white/[.025] px-6 py-12 text-center"><CalendarDays className="mx-auto text-white/25" size={32} /><p className="mt-4 font-black">現在、公開中の開催予定はありません。</p><p className="mt-2 text-sm text-white/40">予定が決まり次第、全体スケジュールに掲載します。</p></div>}</div></section> : null}

<section className="bg-[#0d0f12] py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><motion.div {...reveal}><SectionLabel>WHAT WE BUILD｜大切にすること</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-0.045em] sm:text-5xl">OUR APPROACH.</h2></motion.div><div className="mt-14 grid gap-4 md:grid-cols-3">{program.highlights.map((item, index) => <motion.article key={item.title} initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.18 }} variants={fadeUp} transition={{ ...revealTransition, delay: index * 0.1 }}className="group relative min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#111317] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-2xl hover:shadow-orange-500/10"><p className="text-6xl font-black tracking-[-0.06em] text-white/10">0{index + 1}</p><h3 className="mt-10 text-2xl font-black tracking-[-0.04em]">{item.title}</h3><p className="mt-6 text-sm leading-7 text-white/60">{item.description}</p><span className="absolute bottom-0 left-0 h-1 w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" /></motion.article>)}</div></div></section>

<section className="border-y border-white/10 py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><motion.div {...reveal} className="grid gap-8 lg:grid-cols-12"><div className="lg:col-span-4"><SectionLabel>{program.slug === "junior" ? "ROADMAP｜これからの歩み" : "TRAINING FLOW｜練習の流れ"}</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-0.045em] sm:text-5xl">{program.slug === "junior" ? "OUR NEXT STEPS." : "YOUR SESSION."}</h2></div><p className="max-w-md self-end text-sm leading-7 text-white/55 lg:col-span-5">{program.slug === "junior" ? "小学生年代は、SRKジュニアクラブへの指導協力から始める予定です。以下は将来に向けた歩みのイメージです。" : "初めにカウンセリングを行い、一人ひとりの思いや傾向を理解して練習方針を考えます。以下は練習の流れの一例です。人数・時期・会場・体調に合わせて、レクリエーションや同じ種目に取り組む時間も取り入れます。"}</p></motion.div><div className="mt-14 divide-y divide-white/10 border-y border-white/10">{program.flow.map((item) => <div key={item.time} className="grid gap-3 py-7 sm:grid-cols-[5rem_1fr_1.5fr] sm:gap-6"><p className="text-sm font-black text-orange-500">{item.time}</p><h3 className="text-xl font-black tracking-[-0.03em]">{item.title}</h3><p className="text-sm leading-7 text-white/60">{item.description}</p></div>)}</div></div></section>

<section className="py-24 sm:py-32"><motion.div {...reveal} className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10"><div className="lg:col-span-4"><SectionLabel>FAQ｜よくある質問</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-0.045em] sm:text-5xl">QUESTIONS.</h2></div><div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">{program.faq.map((item, index) => <details key={item.question} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold"><span><span className="mr-3 text-sm text-orange-500">0{index + 1}</span>{item.question}</span><span className="text-2xl font-normal text-orange-500 transition-transform group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-5 text-sm leading-7 text-white/60">{item.answer}</p></details>)}</div></motion.div></section>

<section className="relative overflow-hidden bg-orange-500 py-24 text-[#090a0c] sm:py-32"><div className="pointer-events-none absolute -right-4 -top-16 select-none text-[10rem] font-black leading-none tracking-[-0.1em] text-black/10 sm:text-[16rem]">JOIN</div><motion.div {...reveal} className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 sm:px-8 md:flex-row md:items-end lg:px-10"><div><p className="text-xs font-black tracking-[0.28em]">{program.slug === "junior" ? "JUNIOR｜準備中" : `JOIN ${program.name}`}</p><h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl md:text-6xl">LET’S TALK.</h2></div><CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline">公式LINEで相談する</CtaLink></motion.div></section>
  </main>;
}
