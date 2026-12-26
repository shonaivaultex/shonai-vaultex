"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "vaultex-intro-seen";
const NAME = "SHONAI VAULTEX";

export function IntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
        return;
      }
    } catch {
      return;
    }
    setVisible(true);
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2400);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    }, 2900);
    return () => { window.clearTimeout(fadeTimer); window.clearTimeout(hideTimer); };
  }, []);

  if (!visible) return null;

  const skip = () => {
    setLeaving(true);
    try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    window.setTimeout(() => setVisible(false), 350);
  };

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={skip}
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#050607] transition-opacity duration-500 ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <style>{`
        @keyframes vaultex-line { 0% { transform: translateX(-120%) skewX(-24deg); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateX(240%) skewX(-24deg); opacity: 0; } }
        @keyframes vaultex-logo { 0% { opacity: 0; transform: scale(.72); filter: blur(10px) brightness(2.2); } 55% { opacity: 1; filter: blur(0) brightness(1.35); } 100% { opacity: 1; transform: scale(1); filter: blur(0) brightness(1); } }
        @keyframes vaultex-char { 0% { opacity: 0; transform: translateY(26px) skewX(-12deg); } 100% { opacity: 1; transform: translateY(0) skewX(0); } }
        @keyframes vaultex-rule { 0% { transform: scaleX(0); } 100% { transform: scaleX(1); } }
        @keyframes vaultex-slogan { 0% { opacity: 0; letter-spacing: .9em; } 100% { opacity: 1; letter-spacing: .42em; } }
        @keyframes vaultex-flash { 0%, 82% { opacity: 0; } 90% { opacity: .85; } 100% { opacity: 0; } }
        @keyframes vaultex-glow { 0% { opacity: 0; transform: scale(.6); } 100% { opacity: .55; transform: scale(1); } }
        .vaultex-line { position:absolute; top:-20%; height:140%; width:2px; animation: vaultex-line 1.1s cubic-bezier(.16,1,.3,1) both; }
        .vaultex-logo { animation: vaultex-logo .85s cubic-bezier(.16,1,.3,1) .25s both; }
        .vaultex-char { display:inline-block; animation: vaultex-char .55s cubic-bezier(.16,1,.3,1) both; }
        .vaultex-rule { transform-origin:left; animation: vaultex-rule .7s cubic-bezier(.16,1,.3,1) 1.25s both; }
        .vaultex-slogan { animation: vaultex-slogan .8s ease-out 1.45s both; }
        .vaultex-flash { animation: vaultex-flash 2.4s ease-out both; }
        .vaultex-glow { animation: vaultex-glow 1.2s ease-out .3s both; }
      `}</style>

      {/* speed light lines */}
      <div className="vaultex-line left-[18%] bg-gradient-to-b from-transparent via-[#f26d21] to-transparent" style={{ animationDelay: "0s" }} />
      <div className="vaultex-line left-[30%] bg-gradient-to-b from-transparent via-white/70 to-transparent" style={{ animationDelay: ".12s", width: 1 }} />
      <div className="vaultex-line left-[62%] bg-gradient-to-b from-transparent via-[#6baa4f] to-transparent" style={{ animationDelay: ".2s" }} />
      <div className="vaultex-line left-[76%] bg-gradient-to-b from-transparent via-white/50 to-transparent" style={{ animationDelay: ".32s", width: 1 }} />

      {/* accent glow behind logo */}
      <div className="vaultex-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-[68%] rounded-full bg-[radial-gradient(circle,rgba(242,109,33,.35),rgba(107,170,79,.14)_55%,transparent_72%)] blur-2xl" />

      <div className="relative flex h-full flex-col items-center justify-center px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="vaultex-logo h-32 w-32 object-contain sm:h-44 sm:w-44" />
        <p className="mt-7 text-center text-2xl font-black tracking-[0.28em] text-white sm:text-4xl">
          {NAME.split("").map((ch, i) => (
            <span key={i} className="vaultex-char" style={{ animationDelay: `${0.75 + i * 0.045}s` }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </p>
        <div className="vaultex-rule mt-5 h-[3px] w-56 bg-gradient-to-r from-[#f26d21] via-white to-[#6baa4f] sm:w-80" />
        <p className="vaultex-slogan mt-5 text-center text-[11px] font-bold text-white/70 sm:text-sm">YOUR PACE. YOUR CHALLENGE.</p>
      </div>

      {/* final flash */}
      <div className="vaultex-flash pointer-events-none absolute inset-0 bg-white" />
    </div>
  );
}
