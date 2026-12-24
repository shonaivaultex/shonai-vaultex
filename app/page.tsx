"use client";

import { Dumbbell, Mail, MapPin, Phone, Trophy, Users } from "lucide-react";
import Hero from "./components/Hero";
import { useEffect, useState } from "react";
import { ContactLine } from "./components/ui/ContactLine";
import { CtaLink } from "./components/ui/CtaLink";
import { SectionLabel } from "./components/ui/SectionLabel";
import { JoinSteps } from "./components/JoinSteps";
const features = [
  { icon: Trophy, title: "まずは、あなたを知ることから", text: "公式LINEで、挑戦したいことや不安を聞かせてください。合った関わり方を一緒に考えます。面談もできます。" },
  { icon: Users, title: "仲間と一緒に成長する", text: "準備や計測も分担しながら、自分のペースで。お互いを応援できる関係を育てます。" },
  { icon: Dumbbell, title: "根拠を知り、納得して取り組む", text: "測定データや動作分析、研究知見をもとに、理由を伝えて納得して取り組める指導を。" },
] as const;

type HomeNewsItem = {
  id?: number | string;
  date: string;
  tag: string;
  title: string;
  body?: string;
};


export default function HomePage() {
  const [news, setNews] = useState<HomeNewsItem[]>([]);

  useEffect(() => {
    fetch("/api/public-news")
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: Array<{ id: number; title: string; body?: string | null; priority?: string | null; created_at: string }>) => {
        setNews(rows.map((row) => ({ id: row.id, date: new Date(row.created_at).toLocaleDateString("ja-JP"), tag: row.priority === "important" ? "IMPORTANT" : "NEWS", title: row.title, body: row.body ?? "" })));
      })
      .catch(() => setNews([]));

  }, []);
  return (
    <>
    <main className="overflow-x-hidden bg-[#090a0c] text-white">
      <Hero />


      <section id="about" className="border-t border-white/10 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
          <div className="lg:col-span-4"><SectionLabel index="01">ABOUT US</SectionLabel></div>
          <div className="lg:col-span-8">
            <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-[-0.045em] sm:text-5xl">
              YOUR PLACE.
            </h2>
            <p className="mt-6 max-w-3xl text-base font-bold leading-8 text-white/85">環境が合わないことで、やりたいことを諦めてほしくない。</p>
            <div className="mt-9 grid max-w-3xl gap-6 text-sm leading-8 text-white/65 sm:grid-cols-2">
              <p>環境が合わない、新しい輪に入りづらい。そんな人が、自分らしく挑戦を続けられる場所をつくります。</p>
              <p>上を目指すことも、仲間と体を動かすことも。どちらも歓迎します。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="feature" className="bg-[#101216] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel index="02">OUR APPROACH</SectionLabel>
          <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><h2 className="text-3xl font-black tracking-[-0.045em] sm:text-5xl">OUR APPROACH.</h2><p className="max-w-sm text-sm leading-7 text-white/60">VAULTEXが大切にしていること。</p></div>
          <div className="mt-10 grid gap-5 border-y border-orange-500/35 bg-[linear-gradient(90deg,rgba(249,115,22,.1),transparent)] px-5 py-7 sm:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)] sm:items-center sm:px-7">
            <div>
              <p className="text-[10px] font-black tracking-[.2em] text-orange-400">PERFORMANCE APPROACH</p>
              <h3 className="mt-2 text-2xl font-black tracking-[-.035em] sm:text-3xl">ENJOY. MOVE. GROW.</h3>
            </div>
            <p className="max-w-2xl text-sm font-bold leading-7 text-white/75">走る・跳ぶ・投げるを楽しみながら、自己ベスト更新を目指します。</p>
          </div>
          <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">{features.map(({ icon: Icon, title, text }, index) => <article key={title} className="group bg-[#101216] p-7 sm:p-9"><div className="flex items-start justify-between"><Icon aria-hidden="true" size={30} strokeWidth={1.5} className="text-orange-500" /><span className="text-xs font-bold text-white/35">0{index + 1}</span></div><h3 className="mt-16 text-lg font-black tracking-wide">{title}</h3><p className="mt-4 text-sm leading-7 text-white/60">{text}</p><div className="mt-8 h-px w-10 bg-orange-500 transition-all duration-300 group-hover:w-full" /></article>)}</div>
          <div className="mt-10 max-w-3xl"><h3 className="text-xl font-black">READY TO COMPETE.</h3><p className="mt-4 text-sm leading-8 text-white/65">否定ではなく、次につながる工夫を一緒に。技術と気持ちの両面から本番へ備えます。</p><CtaLink href="/coach" variant="outline" className="mt-5">コーチについて知る</CtaLink></div>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaLink href="#program">これからの活動を見る</CtaLink>
            <CtaLink href="/mypage" variant="outline">登録済みの方：マイページを開く</CtaLink>
          </div>
            <div id="how-to-join" className="mt-12 scroll-mt-24 rounded-2xl border border-white/10 bg-[#0c0d10] p-6 sm:p-10">
            <SectionLabel index="02-2">HOW TO START</SectionLabel>
            <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] sm:text-3xl">参加までの流れ</h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/60">まずは公式LINEから。登録方法は相談のうえでご案内します。</p>
            <div className="mt-7"><JoinSteps /></div>
            <CtaLink href="https://line.me/R/ti/p/@082fhyco" className="mt-8 inline-flex">参加・体験を相談する</CtaLink>
          </div>
        </div>
      </section>

      <section id="program" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel index="03">2027 SEASON</SectionLabel>
          <h2 className="mt-7 text-3xl font-black tracking-[-0.045em] sm:text-5xl">ENJOY ATHLETICS. TOGETHER.</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75">2027年度は中学生以上を対象に、事前申込制の練習会を開催予定です。初心者から競技者まで歓迎します。</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["土日中心・不定期", "毎週ではありません。日時・場所は開催ごとにお知らせします。"],
              ["事前申込制・各回定員あり", "定員・締切・受付方法は各回の案内でご確認ください。"],
              ["マイページで申込み", "予定確認と参加申込みはマイページから。記録や動画は希望に応じて活用します。"],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl border border-white/15 bg-[#111317] p-6">
                <h3 className="text-lg font-black text-orange-400">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/70">{body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-white/60">小学生向け定期コースは募集対象外です。今後は体制が整い次第ご案内します。</p>
          <div className="mt-8 rounded-2xl border border-emerald-400/25 bg-emerald-400/[.05] p-6 sm:p-8">
            <p className="text-xs font-black tracking-[0.18em] text-emerald-300">GROW WITH US</p>
            <h3 className="mt-3 text-xl font-black">継続して陸上を楽しみたい方へ</h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">一人ひとりに目が届くよう、受入人数に上限を設ける予定です。</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 p-5"><h4 className="font-bold">継続参加の登録枠</h4><p className="mt-2 text-sm leading-6 text-white/65">継続して練習したい方のための枠です。</p></div>
              <div className="rounded-xl border border-white/10 p-5"><h4 className="font-bold">初めての方の体験枠</h4><p className="mt-2 text-sm leading-6 text-white/65">練習や雰囲気を確かめられる枠を残します。</p></div>
            </div>
            <p className="mt-5 text-sm font-bold text-emerald-200">募集人数・優先受付は調整中です。決まり次第ご案内します。</p>
            <p className="mt-2 text-sm leading-6 text-white/65">継続参加を希望されても、2028年度の入会が約束されるものではありません。</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/schedule">開催予定を確認する</CtaLink>
            <CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline">参加・体験を相談する</CtaLink>
          </div>
        </div>
      </section>

      <section id="price" className="border-y border-white/10 bg-[#0d0f12] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel index="04">PRICE</SectionLabel>
          <h2 className="mt-7 text-3xl font-black tracking-[-0.045em] sm:text-5xl">OUR NEXT STEPS.</h2>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70">2027年度は土台づくり、2028年度から正式運営の予定です。</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { year: "2027", title: "試行期間", period: "2027年4月〜2028年3月", fee: "月会費無料", rows: [["対象", "中学生以上（小学生定期コースは対象外）"], ["開催", "土日中心・不定期"], ["参加", "事前申込制・各回定員あり"], ["費用", "月会費無料。施設利用料・保険料などの実費は別途"]] },
              { year: "2028", title: "正式運営予定", period: "2028年4月〜", fee: "月額 未定", rows: [["対象", "正式会員として改めて登録"], ["開催", "定期開催・平日セッション拡充を予定"], ["参加", "内容を確認のうえ登録"], ["費用", "月額未定。2027年度の活動状況から算定し、決定後に案内"]] },
            ].map((season) => <article key={season.year} className="rounded-3xl border border-orange-500/25 bg-[#111317] p-6 sm:p-8">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">{season.year} SEASON</p>
              <h3 className="mt-3 text-xl font-black">{season.title}</h3>
              <p className="mt-2 text-sm text-white/60">{season.period}</p>
              <p className="mt-6 text-2xl font-black sm:text-3xl">{season.fee}</p>
              <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">{season.rows.map(([label, body]) => <div key={label} className="grid grid-cols-[3rem_1fr] gap-3 py-4 text-sm leading-6"><dt className="font-bold text-white/80">{label}</dt><dd className="text-white/65">{body}</dd></div>)}</dl>
            </article>)}
          </div>
          <p className="mt-5 rounded-xl border border-white/15 px-5 py-4 text-sm leading-7 text-white/80">有料会員へ自動移行しません。2028年度の内容は、正式入会前に改めてご確認いただきます。</p>
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/10 bg-[#111317] p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">BEFORE YOU JOIN</p>
              <h3 className="mt-2 text-xl font-black">参加までの流れ</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">公式LINEで相談 → 登録申請 → 参加申込み → 当日参加。詳しくは上の「参加までの流れ」をご覧ください。</p>
              <p className="mt-4 text-xs leading-6 text-white/60">登録枠・体験枠の受付方法は準備中です。募集開始時にご案内します。</p>
              <CtaLink href="#how-to-join" variant="outline" className="mt-4">初めての方：参加までの流れを見る</CtaLink>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-[#111317] p-6 sm:p-8 lg:col-span-5">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">PERSONAL SESSION</p>
              <h3 className="mt-2 text-xl font-black">パーソナルセッション</h3>
              <p className="mt-5 text-2xl font-black tracking-wide text-orange-400">Coming Soon</p>
              <p className="mt-4 text-sm leading-7 text-white/60">個別指導を追加予定です。内容・料金・開始時期は決まり次第ご案内します。現在は受け付けていません。</p>
              <CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline" className="mt-5">参加・体験を相談する</CtaLink>
            </div>
          </div>
        </div>
      </section>

      <section id="news" className="bg-[#101216] py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><SectionLabel index="05">NEWS</SectionLabel><h2 className="mt-7 text-3xl font-black tracking-[-0.04em] sm:text-5xl">LATEST NEWS.</h2><div className="mt-10 border-t border-white/15">{news.length ? news.map((item) => <article key={item.id ?? item.date} className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-12 sm:items-center sm:px-3"><time className="text-xs font-medium text-white/45 sm:col-span-2">{item.date}</time><span className="text-[10px] font-black tracking-[0.14em] text-orange-500 sm:col-span-2">{item.tag}</span><div className="sm:col-span-8"><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-1 line-clamp-2 text-sm leading-6 text-white/55">{item.body}</p></div></article>) : <p className="py-8 text-sm text-white/45">現在、一般向けのお知らせはありません。</p>}</div></div></section>

      <section id="contact" className="relative overflow-hidden bg-orange-500 py-24 text-[#090a0c] sm:py-32">
        <div className="pointer-events-none absolute -right-8 -top-28 select-none text-[13rem] font-black leading-none tracking-[-0.1em] text-black/10 sm:text-[22rem]">GO</div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="flex items-center gap-3 text-xs font-black tracking-[0.22em]">
            <span className="text-black/50">06</span>
            <span className="h-px w-8 bg-[#090a0c]" />
            APP
          </p>
          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.065em] sm:text-7xl">KEEP YOUR<br />PROGRESS.</h2>
              <p className="mt-7 max-w-md text-sm font-medium leading-7 text-black/70">
                開催予定の確認と参加申込みはマイページから。記録や動画は必要な時だけ使えます。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline">参加・体験を相談する</CtaLink>
                <CtaLink href="/mypage">登録済みの方：マイページを開く</CtaLink>
                <CtaLink href="/family" variant="outline">保護者の方はこちら</CtaLink>
                <CtaLink href="/schedule" variant="outline">スケジュールを見る</CtaLink>
              </div>
            </div>
            <div className="space-y-6 self-end text-sm font-semibold lg:col-span-4">
              <ContactLine icon={MapPin}>山形県庄内地域（場所は開催ごとに案内）</ContactLine>
              <ContactLine icon={Mail}>shonaivaultex@gmail.com</ContactLine>
              <ContactLine icon={Phone}>入会前のご相談は公式LINEから</ContactLine>
            </div>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}
