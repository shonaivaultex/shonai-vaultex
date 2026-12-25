export const siteNavigation = [
  { label: "HOME", ja: "ホーム", href: "/" },
  { label: "ABOUT", ja: "クラブについて", href: "/about" },
  { label: "FEATURE", ja: "指導の方針", href: "/#feature" },
  { label: "PROGRAM", ja: "カテゴリー", href: "/program" },
  { label: "PRICE", ja: "費用", href: "/#price" },
  { label: "NEWS", ja: "お知らせ", href: "/#news" },
  { label: "MY PAGE", ja: "マイページ", href: "/mypage" },
  { label: "SCHEDULE", ja: "開催予定", href: "/schedule" },
  { label: "COACH", ja: "コーチ", href: "/coach" },,//
] as const;

export const primaryNavigation = siteNavigation.filter(
  ({ label }) => label !== "HOME",
);

export const lineOfficialUrl = "https://line.me/R/ti/p/@082fhyco";
// Navigation labels show English with a Japanese subtitle for clarity.
