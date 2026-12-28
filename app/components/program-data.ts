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
  status?: string;
};
export const programs: Program[] = [
  {
    slug: "youth", number: "01", name: "YOUTH", englishTitle: "Performance", audience: "中学生〜高校生対象",
    heroTitle: "YOUR WAY FORWARD.", lead: "適性を見つけ、やりたい種目へ。\n納得できる指導で、次の挑戦へ。",
    description: "一人ひとりの動きの特性を理解し、適性に合った種目を提案します。本人がやりたいと思う種目への挑戦を、幅広い専門種目の選手・コーチがサポートします。2027年度トライアルは土日中心・不定期・事前申込制です。",
    price: "参加費制を想定", priceNote: "2027年度の運営体制・費用は2027年3月中に確定予定。参加費制を想定し、金額は確定次第お知らせします。初回体験は無料の予定です",
    highlights: [
      { title: "適性に合った種目を提案する", description: "動きの特性を理解し、やりたい種目への挑戦をサポートします。" },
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
  "適性を見つける",
  "やりたい種目へ",
  "専門指導",
],

  },
  {
    slug: "elite", number: "02", name: "ELITE", englishTitle: "Elite Performance", audience: "大学生・社会人競技者対象",
    heroTitle: "BUILD YOUR BEST.", lead: "経験とデータを、次の一歩へ。\n自分に合う道筋で、さらなる高みを目指す。",
    description: "2027シーズンは社会人チームとして団体登録し、4×100mリレー・個人種目での全日本出場を目標に活動します。目標と課題を聞き、測定データや動作分析をもとに練習方針を組み立てます。",
    price: "参加費制を想定", priceNote: "2027年度の運営体制・費用は2027年3月中に確定予定。参加費制を想定し、金額は確定次第お知らせします。初回体験は無料の予定です",
    highlights: [
      { title: "全日本を目指すチームで" , description: "社会人チームとして団体登録し、リレーと個人種目に挑戦します。" },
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
      { question: "単発での参加は可能ですか？", answer: "2027年度トライアルは事前申込制です。各回の開催案内を確認して申し込んでください。" },
    ],
    image: "/elite.jpg",
    tags: [
  "全日本を目指す",
  "社会人チーム",
  "データと動作分析",
],

  },
  {
    slug: "masters", number: "03", name: "MASTERS", englishTitle: "Masters Athlete", audience: "一般・マスターズ対象",
    heroTitle: "MOVE YOUR WAY.", lead: "大会への挑戦も、日々のフィットネスも。\n今の暮らしに合う、陸上との関わり方を。",
    description: "生活リズムに合わせて、大会への挑戦もフィットネスも。自分のペースで挑戦を続けられます。2027年度トライアルは土日中心・不定期・事前申込制です。",
    price: "参加費制を想定", priceNote: "2027年度の運営体制・費用は2027年3月中に確定予定。参加費制を想定し、金額は確定次第お知らせします。初回体験は無料の予定です",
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
  {
    slug: "junior", number: "04", name: "JUNIOR", englishTitle: "Junior Athlete", audience: "小学生年代（準備中）",
    heroTitle: "FIND YOUR SPARK.", lead: "小学生年代は、SRKジュニアクラブへの\n指導協力から始める予定です。",
    description: "VAULTEX独自の小学生向け定期コースは募集していません。小学生年代は、既存のSRKジュニアクラブへの指導協力から始める予定で、SRKの運営方針・会費・募集はSRKが管理します。",
    price: "募集対象外", priceNote: "小学生年代はSRKジュニアクラブへの指導協力から始める予定です。VAULTEX独自の募集は行っていません",
    highlights: [
      { title: "SRKへの指導協力から", description: "既存のSRKジュニアクラブへの指導協力から始める予定です。" },
      { title: "楽しみながら可能性に出会う", description: "走る・跳ぶ・投げる体験から、好きと得意を見つけます。" },
      { title: "将来構想として", description: "体制が整った段階で、改めてご案内します。" },
    ],
    flow: [
      { time: "01", title: "指導協力から始める", description: "SRKジュニアクラブへの指導協力から始める予定です。" },
      { time: "02", title: "楽しみながら可能性に出会う", description: "走る・跳ぶ・投げる体験を通して、好きと得意を見つけます。" },
      { time: "03", title: "中学生以上へつなげる", description: "進学後も、やりたい種目に挑戦できる環境へつなげます。" },
      { time: "04", title: "将来構想として整える", description: "体制が整った段階で、改めてご案内します。" },
    ],
    faq: [
      { question: "小学生は参加できますか？", answer: "2027年度トライアルは中学生以上が対象です。小学生年代はSRKジュニアクラブへの指導協力から始める予定です。" },
      { question: "SRKジュニアクラブとはどういう関係ですか？", answer: "指導協力から始める予定です。SRKの運営方針・会費・募集はSRKが管理し、VAULTEXの独自活動とは区別します。" },
      { question: "小学生向けコースはいつ始まりますか？", answer: "時期は未定です。体制が整った段階で、改めてご案内します。" },
    ],
    image: "/junior.jpg",
    status: "準備中｜SRK指導協力から",
    tags: [
  "準備中",
  "SRK指導協力から",
  "将来構想",
],

  },
];
export const programBySlug = Object.fromEntries(programs.map((program) => [program.slug, program])) as Record<Program["slug"], Program>;
