"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "vaultex-intro-seen";

// Runs while the HTML is being parsed, before first paint, so the
// homepage never flashes underneath the overlay on the first visit,
// and repeat visits in the same session never see the overlay at all.
const PRE_PAINT_SCRIPT = `try{if(sessionStorage.getItem("${STORAGE_KEY}")||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.vaultexIntro="skip"}}catch(e){}`;

export function IntroOverlay() {
  // Start visible so the server-rendered HTML already covers the page.
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY)) {
        setVisible(false);
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
        setVisible(false);
        return;
      }
    } catch {
      setVisible(false);
      return;
    }
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2600);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    }, 3500);
    return () => { window.clearTimeout(fadeTimer); window.clearTimeout(hideTimer); };
  }, []);

  if (!visible) return null;

  const skip = () => {
    setLeaving(true);
    try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    window.setTimeout(() => setVisible(false), 900);
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      <div
        role="presentation"
        aria-hidden="true"
        onClick={skip}
        className={`vaultex-intro fixed inset-0 z-[100] overflow-hidden bg-[#090a0c] transition-opacity duration-[900ms] ease-in-out ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <style>{`
          html[data-vaultex-intro="skip"] .vaultex-intro { display: none !important; }
          @keyframes vaultex-soft-in { 0% { opacity: 0; transform: scale(.965); } 100% { opacity: 1; transform: scale(1); } }
          @keyframes vaultex-fade-up { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
          @keyframes vaultex-rule { 0% { opacity: 0; transform: scaleX(.4); } 100% { opacity: 1; transform: scaleX(1); } }
          @keyframes vaultex-glow { 0% { opacity: 0; } 100% { opacity: .5; } }
          .vaultex-logo {
            animation: vaultex-soft-in 1.4s ease-out both;
            mix-blend-mode: screen;
            -webkit-mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, black 62%, transparent 98%);
            mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, black 62%, transparent 98%);
          }
          .vaultex-name { animation: vaultex-fade-up 1.1s ease-out .55s both; }
          .vaultex-rule { animation: vaultex-rule 1.1s ease-out .95s both; }
          .vaultex-slogan { animation: vaultex-fade-up 1.1s ease-out 1.2s both; }
          .vaultex-glow { animation: vaultex-glow 1.6s ease-out .2s both; }
        `}</style>

        {/* soft accent glow behind logo */}
        <div className="vaultex-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-[68%] rounded-full bg-[radial-gradient(circle,rgba(242,109,33,.28),rgba(107,170,79,.12)_55%,transparent_72%)] blur-2xl" />

        <div className="relative flex h-full flex-col items-center justify-center px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="vaultex-logo h-32 w-32 object-contain sm:h-44 sm:w-44" />
          <p className="vaultex-name mt-7 text-center text-2xl font-black tracking-[0.28em] text-white sm:text-4xl">
            SHONAI VAULTEX
          </p>
          <div className="vaultex-rule mt-5 h-[3px] w-56 bg-gradient-to-r from-[#f26d21] via-white to-[#6baa4f] sm:w-80" />
          <p className="vaultex-slogan mt-5 text-center text-[11px] font-bold tracking-[0.42em] text-white/70 sm:text-sm">YOUR PACE. YOUR CHALLENGE.</p>
        </div>
      </div>
    </>
  );
}
