"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Accordion } from "../components/Accordion";
import { CtaLink } from "../components/ui/CtaLink";
import { SectionLabel } from "../components/ui/SectionLabel";

const purposes = [
  ["01", "やりたい種目を選べる", "自分のやりたい種目を選択できる環境づくり。"],
  ["02", "仲間と続けられる", "年齢や所属に関係なく、仲間と競技を継続できる環境づくり。"],
  ["03", "庄内全体を強くする", "庄内地域全体の競技力向上と、陸上競技の活性化。"],
] as const;

const values = ["挑戦", "自主性", "継続性", "安心感", "地域との共存", "科学的根拠", "一人ひとりの成長"] as const;

const approaches = [
  ["UNDERSTAND", "まず、あなたを知る", "公式LINEの相談から、経験や生活リズム、動きの特性を確認。型にはめず、適性に合った種目と進み方を一緒に考えます。面談もできます。"],
  ["CONNECT", "自然に輪へ入れる", "共通の練習や準備・計測を通して、初めてでも関わりやすく。一人の時間も大切にします。"],
  ["IMPROVE", "感覚と根拠で伸ばす", "測定データや動作分析、研究知見を組み合わせ、幅広い専門種目の選手・コーチが納得して取り組める指導をサポートします。"],
  ["PREPARE", "安心して本番へ向かう", "否定ではなく、必要な準備を一つずつ。不安を小さくして本番へ。"],
] as const;

const stages = [
  ["JUNIOR", "小学生", "楽しみながら、可能性に出会う。", "小学生年代は、既存のSRKジュニアクラブへの指導協力から始める予定です。VAULTEX独自の募集とは区別します。"],
  ["YOUTH", "中学生・高校生", "適性を見つけ、やりたい種目へ。", "一人ひとりの動きの特性を理解し、それぞれの適性に合った種目を提案します。本人がやりたいと思う種目への挑戦を、幅広い専門種目の選手・コーチがサポートし、学校や所属先に関係なく伸ばしていきます。"],
  ["ELITE / MASTERS", "大学生・一般", "現役選手とともに、続けていく。", "2027シーズンは社会人チームとして団体登録し、4×100mリレーと個人種目での全日本出場を目標に活動します。コーチ自身が現役選手として挑戦し、その経験を育成年代へ還元します。"],
] as const;

const roadmap = [
  ["準備期", "土台を整える", "SRKへの指導協力の調整、運営体制・役割分担、会場・指導者・保険の確保、陸協登録と大会出場条件の確認。"],
  ["2027年度", "試行期", "中学生以上を対象としたトライアル活動。社会人チームとして団体登録し、4×100mリレー・個人種目での全日本出場を目標に活動します。"],
  ["2028年度", "本格活動へ", "試行の評価をもとに、クラブとして本格活動を開始する予定です。"],
  ["3〜4年後", "定着期", "継続的に活動できる運営体制、指導できる種目の拡大、地域クラブや他競技団体との連携、安定した収支と会計管理を目指します。"],
] as const;

export default function AboutPage() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: reduceMotion ? false : "hidden",
    whileInView: reduceMotion ? undefined : "visible",
    viewport: { once: true, amount: 0.18 },
    variants: { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <main className="overflow-hidden bg-[#090a0c] text-white">
      <section className="relative flex min-h-[90svh] items-end overflow-hidden">
        <div className="absolute inset-0 scale-105 bg-cover bg-center" style={{ backgroundImage: "url('/hero.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/45 to-[#090a0c]" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#090a0c]/95 via-[#090a0c]/55 to-transparent md:w-4/5" />
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-500 to-transparent" />
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 sm:px-10 md:pb-28 lg:px-12">
          <SectionLabel>ABOUT SHONAI VAULTEX｜クラブについて</SectionLabel>
          <h1 className="mt-7 max-w-5xl text-5xl font-black leading-[0.94] tracking-[-0.06em] sm:text-7xl md:text-8xl">YOUR PACE.<br /><span className="text-orange-500">YOUR CHALLENGE.</span></h1>
          <p className="mt-8 max-w-2xl text-xl font-black leading-relaxed sm:text-2xl">やりたい種目を選べて、<br className="sm:hidden" />一緒に練習する仲間がいる庄内へ。</p>
        </motion.div>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="01" label="WHY WE EXIST" title={<span><span className="text-white">やりたい種目に<span className="text-orange-500">挑戦</span>できる</span></span>} subtitle="">
          <div>
            <div className="max-w-3xl space-y-6 text-base leading-8 text-white/65 sm:text-lg">
              <p>陸上競技の魅力は、短距離・跳躍・投てき・中長距離と、種目の選択肢の多さにあります。SHONAI VAULTEXは、その選択肢を最大限に活かし、自分のやりたい種目を選んで挑戦できるクラブを目指します。庄内の既存クラブや学校の部活動と共存しながら、進学・就職で環境が変わっても競技を続けられる場所として。</p>
              <p>SHONAI VAULTEXの理念は、<span className="font-bold text-white">「誰もが安心して、自分のペースで挑戦を続けられる陸上競技環境をつくる」</span>こと。単に陸上競技を教えるクラブではなく、年齢や環境が変わっても競技を続けられる場所を目指します。</p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {purposes.map(([index, title, text]) => <article key={index} className="rounded-3xl border border-white/10 bg-[#0d0f12] p-7"><p className="text-xs font-black tracking-[.22em] text-orange-500">{index}</p><h3 className="mt-6 text-xl font-black leading-snug">{title}</h3><p className="mt-4 text-sm leading-7 text-white/55">{text}</p></article>)}
            </div>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="02" label="THE NAME" title={<span className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">VAULT × <span className="text-orange-500">VORTEX</span>.</span>} subtitle="名前の由来">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-20">
            <p className="text-2xl font-black leading-snug lg:col-span-5">「VAULT（跳躍）」と<br />「VORTEX（渦・旋風）」を<br /><span className="text-orange-500">組み合わせた名前です。</span></p>
            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg lg:col-span-7">選手・指導者・保護者・地域企業を巻き込み、庄内に新たな旋風を起こしたい。そんな思いを込めています。我々コーチ陣も競技者として先陣を切って、周りを巻き込みながら庄内を盛り上げます。</p>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10 bg-[#0d0f12]">
        <Accordion index="03" label="HOW WE COACH" title={<span><span className="text-white"><span className="text-orange-500">指導</span>の方針</span></span>} subtitle="">
          <div>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-3xl text-sm leading-7 text-white/55 lg:col-span-12">一人ひとりの動きの特性を理解し、適性に合った種目を提案します。本人がやりたいと思う種目への挑戦を、幅広い専門種目の選手・コーチがサポート。単に練習を提供するのではなく、「どう思う？」と問いかけ、選手自身が考え、実践し、振り返ることで主体的に成長できる指導を目指します。</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {approaches.map(([label, title, text], index) => <article key={label} className="rounded-3xl border border-white/10 bg-black/20 p-7 sm:p-9"><div className="flex justify-between"><p className="text-xs font-black tracking-[.22em] text-orange-500">{label}</p><span className="text-xs font-black text-white/25">0{index + 1}</span></div><h3 className="mt-8 text-2xl font-black sm:text-3xl">{title}</h3><p className="mt-5 text-sm leading-7 text-white/60">{text}</p></article>)}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-7 text-white/55">指導体制は、短距離・跳躍・混成など複数種目の選手兼コーチとコーチによる計7名を想定しています。棒高跳やハンマー投など、種目の選択肢をさらに広げられるよう、将来的に取り組める環境を整えていきます。</p>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="04" label="FOR EVERY STAGE" title={<span><span className="text-white"><span className="text-orange-500">年代ごと</span>の関わり方</span></span>} subtitle="">
          <div>
          <div className="grid gap-4 lg:grid-cols-3">
            {stages.map(([label, title, headline, text]) => <article key={label} className="flex min-h-[22rem] flex-col border border-white/10 bg-[#0d0f12] p-7 sm:p-8"><p className="text-xs font-black tracking-[.22em] text-orange-500">{label}</p><h3 className="mt-4 text-xl font-black">{title}</h3><p className="mt-auto pt-12 text-2xl font-black leading-snug">{headline}</p><p className="mt-5 text-sm leading-7 text-white/55">{text}</p></article>)}
          </div>
          <p className="mt-8 text-sm leading-7 text-white/55">2027年度トライアル活動の対象は中学生以上です。小学生年代は、SRKジュニアクラブへの指導協力から始める予定です。</p>
          <CtaLink href="/program" variant="outline" className="mt-8">年代別の案内を見る</CtaLink>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="05" label="WITH THE REGION" title={<span><span className="text-white"><span className="text-orange-500">地域</span>とともに</span></span>} subtitle="">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-20">
            <p className="text-2xl font-black leading-snug lg:col-span-5">既存のクラブを置き換えるのではなく、<span className="text-orange-500">補い合う。</span></p>
            <div className="max-w-2xl space-y-5 text-base leading-8 text-white/65 lg:col-span-7">
              <p>庄内には、長年地域の陸上を支えてきたクラブや学校の部活動があります。VAULTEXはその環境を補完する新しい選択肢として、地域と協力しながら活動します。</p>
              <p>小学生年代はSRKジュニアクラブへの指導協力から始める予定で、SRKの運営方針・会費・募集はSRKが管理し、VAULTEXの独自活動とは区別します。将来的には、地域クラブや他競技団体との連携も検討していきます。</p>
              <p>地域企業の皆様とは、会場使用料の一部支援、練習用具の貸出・提供、地域への活動の周知など、協力の形を相談していきたいと考えています。支援を受けた場合は、活動報告書で成果を共有します。</p>
            </div>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="06" label="SAFETY FIRST" title={<span><span className="text-white"><span className="text-orange-500">安全</span>管理</span></span>} subtitle="">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-20">
            <p className="text-2xl font-black leading-snug lg:col-span-5">安全条件が整わない場合は、<span className="text-orange-500">活動を実施しません。</span></p>
            <p className="max-w-2xl text-base leading-8 text-white/65 lg:col-span-7">未成年者を対象とする活動のため、安全管理を最優先にします。スポーツ安全保険への加入、施設・用具の安全確認、保護者への連絡体制、緊急時の対応、悪天候時の中止基準を整えたうえで活動します。</p>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10 bg-[#0d0f12]">
        <Accordion index="07" label="OUR PROMISE" title={<span><span className="text-white"><span className="text-orange-500">大切</span>にしていること</span></span>} subtitle="">
          <div>
            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg">コーチが一方的に正解を押し付けるのではなく、「どう思う？」と問いかけ、本人の言葉を聞き、根拠を伝え、納得できる道を一緒に選びます。仲間と協力する時間と、自分自身に向き合う時間の両方を大切にします。</p>
            <ul className="mt-10 flex flex-wrap gap-3">
              {values.map((value) => <li key={value} className="rounded-full border border-white/15 px-5 py-2 text-sm font-black tracking-[.08em] text-white/80">{value}</li>)}
            </ul>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="08" label="OUR ROADMAP" title={<span><span className="text-white">これからの<span className="text-orange-500">歩み</span></span></span>} subtitle="">
          <div>
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {roadmap.map(([period, title, text], index) => <li key={period} className="relative rounded-3xl border border-white/10 bg-[#0d0f12] p-7"><p className="text-xs font-black tracking-[.22em] text-orange-500">{period}</p><h3 className="mt-6 text-2xl font-black">{title}</h3><p className="mt-4 text-sm leading-7 text-white/55">{text}</p>{index < roadmap.length - 1 && <span aria-hidden="true" className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-xl font-black text-orange-500 xl:block">→</span>}</li>)}
          </ol>
          <p className="mt-8 text-sm leading-7 text-white/55">費用については、<a href="/faq" className="font-bold text-white underline decoration-orange-500 underline-offset-4">FAQ</a>でご案内しています。</p>
          </div>
        </Accordion>
      </section>

      <section className="border-b border-white/10">
        <Accordion index="09" label="MESSAGE" title={<span><span className="text-white"><span className="text-orange-500">代表</span>メッセージ</span></span>} subtitle="">
          <div>
            <blockquote className="text-3xl font-black leading-[1.25] tracking-[-0.04em] sm:text-4xl md:text-5xl">「できるかどうか」ではなく、<br /><span className="text-orange-500">「やってみたい」</span>から始めよう。</blockquote>
            <div className="mt-10 max-w-2xl space-y-5 text-base leading-8 text-white/65"><p>私自身、小学生の頃に地元のジュニアクラブで陸上を始め、今も走幅跳の競技者として跳び続けています。学校では保健体育の教員として、陸上部の顧問をしています。競技者として、指導者として、この地域で陸上に関わり続ける中で感じてきたのは、続けたい気持ちがあっても、環境が合わないことで諦めてしまう人が少なくないということです。</p><p>指導の場で大切にしているのは、一方的に答えを与えることではありません。「どう思う？」と問いかけ、競技者自身が考えて行動できるようになること。その積み重ねが、記録だけでなく、自分の人生を自分で切り開く力にもつながると考えています。</p><p>SHONAI VAULTEXは、誰もが安心して、自分のペースで挑戦を続けられる陸上競技環境をつくるためのクラブです。種目や記録、経験にとらわれず、それぞれの「やってみたい」から始められる場所を、庄内から育てていきます。</p></div>
            <p className="mt-10 text-sm font-bold tracking-[.12em] text-white/80">SHONAI VAULTEX　代表　宮内勝史</p>
          </div>
        </Accordion>
      </section>

      <section className="relative overflow-hidden bg-orange-500 py-24 text-[#090a0c] sm:py-32">
        <div className="pointer-events-none absolute -right-4 -top-16 text-[10rem] font-black leading-none text-black/10 sm:text-[16rem]">START</div>
        <motion.div {...reveal} className="relative mx-auto grid max-w-7xl gap-10 px-6 sm:px-10 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
          <div><p className="text-xs font-black tracking-[.28em]">YOUR FIRST STEP｜はじめの一歩</p><h2 className="mt-5 text-4xl font-black sm:text-5xl md:text-6xl">まずは、公式LINEから。</h2><p className="mt-5 max-w-xl text-sm font-bold leading-7 text-black/65">入会を決めていなくても大丈夫です。学年・種目・やりたいことや今困っていることを、公式LINEでそのままお聞かせください。内容を確認して、こちらから返信します。</p></div>
          <div className="flex flex-col gap-3 sm:flex-row"><CtaLink href="https://line.me/R/ti/p/@082fhyco" variant="outline">公式LINEで相談する</CtaLink><CtaLink href="/schedule" variant="outline">スケジュールを見る</CtaLink></div>
        </motion.div>
      </section>
    </main>
  );
}
