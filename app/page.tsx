"use client";

import { CalendarCheck, Dumbbell, Mail, MapPin, Phone, TrendingUp, Trophy, Users } from "lucide-react";
import Hero from "./components/Hero";
import { useEffect, useState } from "react";
import { ContactLine } from "./components/ui/ContactLine";
import { CtaLink } from "./components/ui/CtaLink";
import { SectionLabel } from "./components/ui/SectionLabel";
import { JoinSteps } from "./components/JoinSteps";
import { Accordion } from "./components/Accordion";
import { IntroOverlay } from "./components/IntroOverlay";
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
    <IntroOverlay />
    <main className="overflow-x-hidden bg-[#090a0c] text-white">
      <Hero />

      <section className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div id="how-to-join" className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0c0d10] p-6 sm:p-10">
          <SectionLabel index="02-2">HOW TO START｜はじめ方</SectionLabel>
          <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] sm:text-3xl">参加までの流れ</h3>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/60">まずは公式LINEから。登録方法は相談のうえでご案内します。</p>
          <div className="mt-7"><JoinSteps /></div>
          <CtaLink href="https://line.me/R/ti/p/@082fhyco" className="mt-8 inline-flex">参加・体験を相談する</CtaLink>
          </div>
        </div>
      </section>


      <Accordion id="about" index="01" label="ABOUT US" title="YOUR PLACE." subtitle="VAULTEXについて" className="border-t border-white/10">
          <p className="mt-6 max-w-3xl text-base font-bold leading-8 text-white/85">環境が合わないことで、やりたいことを諦めてほしくない。</p>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/65">SHONAI VAULTEXは、山形県庄内地域の総合陸上クラブです。誰もが安心して、自分のペースで挑戦を続けられる陸上競技環境をつくります。上を目指すことも、仲間と体を動かすことも。どちらも歓迎します。</p>
          <div className="mt-10 grid gap-px bg-white/10 md:grid-cols-3">
            {[
              { icon: Trophy, title: "やりたい種目を選べる", text: "短距離・中長距離・ハードル・跳躍・投てき。所属や環境に縛られず、自分のやりたい種目に取り組める環境を目指します。" },
              { icon: Users, title: "仲間と続けられる", text: "年齢や所属に関係なく、仲間と一緒に競技を続けられる場所に。進学や就職で環境が変わっても、挑戦は終わりません。" },
              { icon: TrendingUp, title: "庄内全体を盛り上げる", text: "庄内地域全体の競技力向上と、陸上競技の活性化に取り組みます。地域のクラブや指導者とも協力していきます。" },
            ].map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="group bg-[#101216] p-7 sm:p-9">
                <div className="flex items-start justify-between"><Icon aria-hidden="true" size={30} strokeWidth={1.5} className="text-orange-500" /><span className="text-xs font-bold text-white/35">0{index + 1}</span></div>
                <h3 className="mt-12 text-lg font-black tracking-wide">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">{text}</p>
                <div className="mt-8 h-px w-10 bg-orange-500 transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-5 border-y border-orange-500/35 bg-[linear-gradient(90deg,rgba(249,115,22,.1),transparent)] px-5 py-7 sm:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)] sm:items-center sm:px-7">
            <div>
              <p className="text-[10px] font-black tracking-[.2em] text-orange-400">THE NAME｜名前の由来</p>
              <h3 className="mt-2 text-2xl font-black tracking-[-.035em] sm:text-3xl">VAULT × VORTEX</h3>
              <p className="mt-1 text-xs font-bold text-white/55">跳躍 × 渦・旋風</p>
            </div>
            <p className="max-w-2xl text-sm font-bold leading-7 text-white/75">選手・コーチ・保護者・地域を巻き込み、庄内に新たな旋風を起こす。私たちコーチ陣も競技者として先陣を切って、周りを巻き込みながら庄内を盛り上げます。</p>
          </div>
          <div className="mt-8"><CtaLink href="/about" variant="outline">VAULTEXについて詳しく見る</CtaLink></div>
      </Accordion>

      <Accordion id="feature" index="02" label="OUR APPROACH" title="OUR APPROACH." subtitle="指導の方針" className="border-t border-white/10">
          <p className="max-w-sm text-sm leading-7 text-white/60">VAULTEXが大切にしていること。</p>
          <div className="mt-10 grid gap-5 border-y border-orange-500/35 bg-[linear-gradient(90deg,rgba(249,115,22,.1),transparent)] px-5 py-7 sm:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)] sm:items-center sm:px-7">
            <div>
              <p className="text-[10px] font-black tracking-[.2em] text-orange-400">PERFORMANCE APPROACH｜競技への取り組み</p>
              <h3 className="mt-2 text-2xl font-black tracking-[-.035em] sm:text-3xl">ENJOY. MOVE. GROW.</h3><p className="mt-1 text-xs font-bold text-white/55">楽しむ・動く・成長する</p>
            </div>
            <p className="max-w-2xl text-sm font-bold leading-7 text-white/75">走る・跳ぶ・投げるを楽しみながら、自己ベスト更新を目指します。</p>
          </div>
          <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">{features.map(({ icon: Icon, title, text }, index) => <article key={title} className="group bg-[#101216] p-7 sm:p-9"><div className="flex items-start justify-between"><Icon aria-hidden="true" size={30} strokeWidth={1.5} className="text-orange-500" /><span className="text-xs font-bold text-white/35">0{index + 1}</span></div><h3 className="mt-16 text-lg font-black tracking-wide">{title}</h3><p className="mt-4 text-sm leading-7 text-white/60">{text}</p><div className="mt-8 h-px w-10 bg-orange-500 transition-all duration-300 group-hover:w-full" /></article>)}</div>
          <div className="mt-10 max-w-3xl"><h3 className="text-xl font-black">READY TO COMPETE.</h3><p className="mt-1 text-xs font-bold text-white/55">本番に向けて</p><p className="mt-4 text-sm leading-8 text-white/65">否定ではなく、次につながる工夫を一緒に。技術と気持ちの両面から本番へ備えます。</p><CtaLink href="/coach" variant="outline" className="mt-5">コーチについて知る</CtaLink></div>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaLink href="#program">これからの活動を見る</CtaLink>
            <CtaLink href="/mypage" variant="outline">登録済みの方：マイページを開く</CtaLink>
          </div>
      </Accordion>

      <Accordion id="program" index="03" label="2027 SEASON" title="ENJOY ATHLETICS. TOGETHER." subtitle="2027年度トライアル活動" className="border-t border-white/10">
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75">2027年度は中学生以上を対象に、事前申込制の練習会を開催予定です。初心者から競技者まで歓迎します。運営体制・費用は2027年3月中に確定予定で、現在は参加費制（初回体験無料）を想定しています。</p>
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
            <p className="text-xs font-black tracking-[0.18em] text-emerald-300">GROW WITH US｜一緒に育てる</p>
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
      </Accordion>

      <Accordion id="price" index="04" label="PRICE" title="OUR NEXT STEPS." subtitle="費用と今後の予定" className="border-t border-white/10">
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70">2027年度は土台づくり、2028年度から正式運営の予定です。2027年度の運営体制・費用は2027年3月中に確定予定です。</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { year: "2027", title: "試行期間", period: "2027年4月〜2028年3月", fee: "参加費制を想定", rows: [["対象", "中学生以上（小学生定期コースは対象外）"], ["開催", "土日中心・不定期"], ["参加", "事前申込制・各回定員あり"], ["費用", "参加費制を想定（金額は確定次第お知らせします。初回体験は無料の予定）。運営体制・費用は2027年3月中に確定予定です"]] },
              { year: "2028", title: "正式運営予定", period: "2028年4月〜", fee: "費用は未定", rows: [["対象", "正式会員として改めて登録"], ["開催", "定期開催・平日セッション拡充を予定"], ["参加", "内容を確認のうえ登録"], ["費用", "2027年度の活動状況を踏まえて決定し、正式入会前にご案内します"]] },
            ].map((season) => <article key={season.year} className="rounded-3xl border border-orange-500/25 bg-[#111317] p-6 sm:p-8">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">{season.year} SEASON｜{season.year}年度</p>
              <h3 className="mt-3 text-xl font-black">{season.title}</h3>
              <p className="mt-2 text-sm text-white/60">{season.period}</p>
              <p className="mt-6 text-2xl font-black sm:text-3xl">{season.fee}</p>
              <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">{season.rows.map(([label, body]) => <div key={label} className="grid grid-cols-[3rem_1fr] gap-3 py-4 text-sm leading-6"><dt className="font-bold text-white/80">{label}</dt><dd className="text-white/65">{body}</dd></div>)}</dl>
            </article>)}
          </div>
          <p className="mt-5 rounded-xl border border-white/15 px-5 py-4 text-sm leading-7 text-white/80">有料会員へ自動移行しません。2028年度の内容は、正式入会前に改めてご確認いただきます。</p>
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/10 bg-[#111317] p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">BEFORE YOU JOIN｜参加の前に</p>
              <h3 className="mt-2 text-xl font-black">参加までの流れ</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">公式LINEで相談 → 登録申請 → 参加申込み → 当日参加。詳しくは上の「参加までの流れ」をご覧ください。</p>
              <p className="mt-4 text-xs leading-6 text-white/60">登録枠・体験枠の受付方法は準備中です。募集開始時にご案内します。</p>
              <CtaLink href="#how-to-join" variant="outline" className="mt-4">初めての方：参加までの流れを見る</CtaLink>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-[#111317] p-6 sm:p-8 lg:col-span-5">
              <p className="text-xs font-black tracking-[0.18em] text-orange-400">PERSONAL SESSION｜個別指導</p>
              <h3 className="mt-2 text-xl font-black">パーソナルセッション</h3>
              <p className="mt-5 text-2xl font-black tracking-wide text-orange-400">Coming Soon<span className="ml-2 text-sm">（準備中）</span></p>
              <p className="mt-4 text-sm leading-7 text-white/60">個別指導を追加予定です。内容・料金・開始時期は決まり次第ご案内します。現在は受け付けていません。</p>
              <CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline" className="mt-5">参加・体験を相談する</CtaLink>
            </div>
          </div>
      </Accordion>

      <Accordion id="news" index="05" label="NEWS" title="LATEST NEWS." subtitle="お知らせ" className="border-t border-white/10"><div className="border-t border-white/15">{news.length ? news.map((item) => <article key={item.id ?? item.date} className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-12 sm:items-center sm:px-3"><time className="text-xs font-medium text-white/45 sm:col-span-2">{item.date}</time><span className="text-[10px] font-black tracking-[0.14em] text-orange-500 sm:col-span-2">{item.tag}</span><div className="sm:col-span-8"><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-1 line-clamp-2 text-sm leading-6 text-white/55">{item.body}</p></div></article>) : <p className="py-8 text-sm text-white/45">現在、一般向けのお知らせはありません。</p>}</div></Accordion>

      <Accordion id="contact" index="06" label="APP" title={<>KEEP YOUR<br />PROGRESS.</>} subtitle="マイページについて" className="border-y border-white/10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mt-7 max-w-md text-sm font-medium leading-7 text-white/65">
                登録後はマイページで、予定・記録・成長をまとめて確認できます。
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: CalendarCheck, title: "予定と申込み", text: "開催案内を確認して、参加申込み・出欠回答ができます。" },
                  { icon: Trophy, title: "記録とランキング", text: "大会記録を登録し、累計・学年別ランキングで確認できます。" },
                  { icon: TrendingUp, title: "成長の振り返り", text: "練習記録や測定結果を残して、変化を振り返れます。" },
                ].map((item, i) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center justify-between">
                      <item.icon aria-hidden="true" size={26} className="text-orange-400" />
                      <span className="text-[10px] font-black tracking-[.2em] text-white/40">0{i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-sm font-black">{item.title}</h3>
                    <p className="mt-2 text-xs font-medium leading-6 text-white/60">{item.text}</p>
                  </div>
                ))}
              </div>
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
      </Accordion>
    </main>
  </>
  );
}
