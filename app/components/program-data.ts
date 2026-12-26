export type Program = {
  slug: "junior" | "youth" | "elite" | "masters";
  number: string;
  name: string;
  englishTitle: string;
  audience: string;
  heroTitle: string;
  lead: string;
  description: string;
  price: string;
  priceNote: string;
  highlights: { title: string; description: string }[];
  flow: { time: string; title: string; description: string }[];
  faq: { question: string; answer: string }[];
  
  tags: string[];
  image: string;
};
export const programs: Program[] = [
  {
    slug: "junior", number: "01", name: "JUNIOR", englishTitle: "Junior Athlete", audience: "小学4〜6年生対象",
    heroTitle: "FIND YOUR SPARK.", lead: "いろいろな体験から、好きなことを見つける。\n小さな挑戦も、未来につながる記録に。",
    description: "走る・跳ぶ・投げる体験から、好きと得意を見つけます。記録や動画で成長も残します。",
    price: "月謝 未定", priceNote: "2028年度正式運営から月謝制（参加費なし）。月謝は2027年度の活動状況をもとに算定予定。2027年度の運営体制は2027年3月中に確定予定",
    highlights: [
      { title: "走る・跳ぶ・投げる基礎", description: "基礎運動能力を楽しく伸ばします。" },
      { title: "成長を記録に残す", description: "記録や動画を残し、自分の変化を見つけます。" },
      { title: "仲間と支え合う", description: "準備や計測も分担し、応援し合える関係を育てます。" },
    ],
    flow: [
      { time: "01", title: "心と体をほぐす", description: "その日の状態を確認し、心とからだをほぐします。" },
      { time: "02", title: "基本の動きを練習する", description: "走・跳・投を軸に、その日のテーマに合わせて基礎を練習します。" },
      { time: "03", title: "できることを試す", description: "ゲームやミニ記録会で、できるようになったことを試します。" },
      { time: "04", title: "今日の挑戦を振り返る", description: "今日の挑戦を振り返り、次にやってみたいことを見つけます。" },
    ],
    faq: [
      { question: "陸上経験がなくても参加できますか？", answer: "もちろんです。運動が得意かどうかに関わらず、一人ひとりのペースに合わせて進めます。" },
      { question: "どんな服装が必要ですか？", answer: "動きやすい運動着と運動靴があれば参加できます。飲み物とタオルもご用意ください。" },
      { question: "体験参加はできますか？", answer: "できます。まずは実際の雰囲気を体験してから、ご入会をご検討いただけます。" },
    ],
    image: "/junior.jpg",
    tags: [
  "初心者歓迎",
  "走・跳・投",
  "楽しむ",
],

  },
  {
    slug: "youth", number: "02", name: "YOUTH", englishTitle: "Performance", audience: "中学生〜高校生対象",
    heroTitle: "YOUR WAY FORWARD.", lead: "環境が合わないことで、諦めてほしくない。\n納得できる指導で、次の挑戦へ。",
    description: "環境が合わなくても諦めなくていい。相談で思いを聞き、データと根拠をもとに練習方針を一緒に考えます。",
    price: "月謝 未定", priceNote: "2028年度正式運営から月謝制（参加費なし）。月謝は2027年度の活動状況をもとに算定予定。2027年度の運営体制は2027年3月中に確定予定",
    highlights: [
      { title: "根拠を知り、納得して取り組む", description: "練習の理由と目指す変化を伝えます。" },
      { title: "成長に合わせて体を整える", description: "体調や学校の練習量に合わせて負荷を調整します。" },
      { title: "目標と練習を一緒に考える", description: "目標や課題をコーチと共有し、練習の目的と進め方を一緒に考えます。" },
    ],
    flow: [
      { time: "01", title: "体の状態を確認する", description: "状態を確認し、競技動作につながるウォームアップを行います。" },
      { time: "02", title: "練習の目的を確かめる", description: "その日の目的を確認し、複数の選択肢から自分に必要な練習を考えます。" },
      { time: "03", title: "自分の課題に取り組む", description: "個人・種目別の課題に取り組み、コーチの助言を受けながら実戦力を磨きます。" },
      { time: "04", title: "次につながる工夫を考える", description: "記録や動画を振り返り、次にできる工夫を考えます。" },
    ],
    faq: [
      { question: "学校の部活動と両立できますか？", answer: "できます。学校での活動状況も考慮しながら、無理のない練習計画を一緒に考えます。" },
      { question: "専門種目が決まっていなくても大丈夫ですか？", answer: "大丈夫です。さまざまな動きを経験しながら、自分に合う種目を見つけていけます。" },
      { question: "大会への参加はできますか？", answer: "目標や所属状況に合わせて、競技会への挑戦をサポートします。" },
    ],
    image: "/youth.jpg",
    tags: [
  "競技力向上",
  "専門指導",
  "大会出場",
],

  },
  {
    slug: "elite", number: "03", name: "ELITE", englishTitle: "Elite Performance", audience: "大学生・一般競技者対象",
    heroTitle: "BUILD YOUR BEST.", lead: "経験とデータを、次の一歩へ。\n自分に合う道筋で、さらなる高みを目指す。",
    description: "目標と課題を聞き、測定データや動作分析、研究知見をもとに練習方針を組み立てます。",
    price: "月謝 未定", priceNote: "2028年度正式運営から月謝制（参加費なし）。月謝は2027年度の活動状況をもとに算定予定。2027年度の運営体制は2027年3月中に確定予定",
    highlights: [
      { title: "自分に合う練習計画", description: "選手が考える目標と課題をもとに、コーチとトレーニングの道筋を設計します。" },
      { title: "データを次の練習に活かす", description: "測定や動画から課題を整理し、改善を試します。" },
      { title: "心と体の準備を整える", description: "本番までの準備を一緒に考え、不安を減らします。" },
    ],
    flow: [
      { time: "01", title: "状態と狙いを共有する", description: "選手がその日の状態と狙いを伝え、コーチと内容を最適化します。" },
      { time: "02", title: "競技に向けて体を整える", description: "可動性・安定性・出力を整え、競技に向けて準備します。" },
      { time: "03", title: "専門練習に取り組む", description: "目標とその日の状態に合った専門練習に取り組みます。必要に応じて計測や動画撮影を行い、動きと感覚を確認します。" },
      { time: "04", title: "結果から改善点を見つける", description: "結果を分析し、次のサイクルへつながる改善点を共有します。" },
    ],
    faq: [
      { question: "所属チームがあっても参加できますか？", answer: "はい。所属先での活動を尊重しながら、個人の課題に合わせてサポートします。" },
      { question: "専門種目に特化した指導は受けられますか？", answer: "種目・目標に応じて内容を組み立てます。まずは体験時にご相談ください。" },
      { question: "単発での参加は可能ですか？", answer: "参加形態はご相談いただけます。目標とスケジュールに合う方法をご提案します。" },
    ],
    image: "/elite.jpg",
    tags: [
  "個別指導",
  "ハイパフォーマンス",
  "データと動作分析",
],

  },
  {
    slug: "masters", number: "04", name: "MASTERS", englishTitle: "Masters Athlete", audience: "一般・マスターズ対象",
    heroTitle: "MOVE YOUR WAY.", lead: "大会への挑戦も、日々のフィットネスも。\n今の暮らしに合う、陸上との関わり方を。",
    description: "生活リズムに合わせて、大会への挑戦もフィットネスも。まずは相談から。",
    price: "月謝 未定", priceNote: "2028年度正式運営から月謝制（参加費なし）。月謝は2027年度の活動状況をもとに算定予定。2027年度の運営体制は2027年3月中に確定予定",
    highlights: [
      { title: "動きやすい体をつくる", description: "日常を軽やかに過ごすための、動きやすいからだづくりを大切にします。" },
      { title: "自分の目標で楽しむ", description: "健康、仲間づくり、記録更新。それぞれの目標に合わせて取り組めます。" },
      { title: "自分のペースで続ける", description: "周囲に合わせず、自分のペースで続けられます。" },
    ],
    flow: [
      { time: "01", title: "今日の体調を確認する", description: "体調を確認し、その日に合った無理のないスタートを切ります。" },
      { time: "02", title: "気持ちよく動ける体に整える", description: "柔軟性と安定性を高め、気持ちよく動けるからだを整えます。" },
      { time: "03", title: "目標に合わせて練習する", description: "走・跳・投を楽しみながら、それぞれの目標に向けて練習します。" },
      { time: "04", title: "振り返りを分かち合う", description: "感覚や記録を振り返り、次にやりたいことを考えます。" },
    ],
    faq: [
      { question: "運動から長く離れています。大丈夫ですか？", answer: "大丈夫です。現在の体力や経験に合わせて、少しずつ始められます。" },
      { question: "大会を目指さなくても参加できますか？", answer: "もちろんです。健康づくりや仲間との運動を目的とした参加も歓迎しています。" },
      { question: "どのくらいの頻度で参加できますか？", answer: "ご自身の生活リズムに合わせてご相談ください。継続できるペースを大切にします。" },
    ],
    image: "/masters.jpg",
    tags: [
  "健康づくり",
  "マスターズ",
  "生涯スポーツ",
],

  },
];
export const programBySlug = Object.fromEntries(programs.map((program) => [program.slug, program])) as Record<Program["slug"], Program>;
