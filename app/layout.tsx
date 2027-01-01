import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PWARegister from "./components/PWARegister";
import NavigationProgress from "./components/NavigationProgress";
import MypageMobileNav from "./components/MypageMobileNav";
import SiteChrome from "./components/SiteChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "SHONAI VAULTEX",
  manifest: "/manifest.webmanifest",
  title: {
    default: "SHONAI VAULTEX | Athletics Club",
    template: "%s | SHONAI VAULTEX",
  },
  
  description:
    "庄内から、全日本へ。自分のペースで挑戦できる場所。山形県庄内地域の総合陸上クラブ、SHONAI VAULTEX。",
    keywords: [
  "SHONAI VAULTEX",
  "庄内陸上クラブ",
  "酒田陸上クラブ",
  "鶴岡陸上クラブ",
  "山形陸上クラブ",
  "陸上教室",
  "ジュニア陸上",
  "かけっこ教室",
  "陸上競技",
],
    icons: { icon: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
    appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "VAULTEX" },
metadataBase: new URL("https://shonai-vaultex.vercel.app"),

openGraph: {
  title: "SHONAI VAULTEX",
  description:
    "庄内から、全日本へ。自分のペースで挑戦できる場所。山形県庄内地域の総合陸上クラブ。",
  url: "https://shonai-vaultex.vercel.app",
  siteName: "SHONAI VAULTEX",
  locale: "ja_JP",
  type: "website",
  images: [
    {
      url: "/ogp.jpg",
      width: 1200,
      height: 630,
      alt: "SHONAI VAULTEX",
    },
    
  ],
},
};

export const viewport: Viewport = { themeColor: "#090a0c", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#090a0c] font-sans text-white">
  {/* Intro pre-paint guard: runs before any page content is parsed so the
      homepage never flashes before the intro overlay, and repeat visits in
      the same session never show the overlay. Inline styles here do not
      depend on the external stylesheet loading first. */}
  <script
    dangerouslySetInnerHTML={{
      __html:
        'try{if(sessionStorage.getItem("vaultex-intro-seen")||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.vaultexIntro="skip"}}catch(e){}',
    }}
  />
  <style>{`html{background:#090a0c}.vaultex-intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:#090a0c}html[data-vaultex-intro="skip"] .vaultex-intro{display:none!important}`}</style>
  <PWARegister />
  <NavigationProgress />
  <SiteChrome><Header /></SiteChrome>
  <div className="flex-1" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>{children}</div>
  <MypageMobileNav />
  <SiteChrome><Footer /></SiteChrome>
</body>
    </html>
  );
}
