"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "vaultex-intro-seen";

export function IntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.localStorage.setItem(STORAGE_KEY, "1");
        return;
      }
    } catch {
      return;
    }
    setVisible(true);
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2000);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try { window.localStorage.setItem(STORAGE_KEY, "1"); } catch {}
    }, 2600);
    return () => { window.clearTimeout(fadeTimer); window.clearTimeout(hideTimer); };
  }, []);

  if (!visible) return null;

  const skip = () => {
    setLeaving(true);
    try { window.localStorage.setItem(STORAGE_KEY, "1"); } catch {}
    window.setTimeout(() => setVisible(false), 400);
  };

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={skip}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090a0c] transition-opacity duration-500 ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <style>{`
        @keyframes vaultex-intro-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .vaultex-intro-logo { animation: vaultex-intro-in .8s ease-out both; }
        .vaultex-intro-name { animation: vaultex-intro-in .8s ease-out .45s both; }
        .vaultex-intro-slogan { animation: vaultex-intro-in .8s ease-out .9s both; }
      `}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className="vaultex-intro-logo h-28 w-28 object-contain sm:h-36 sm:w-36" />
      <p className="vaultex-intro-name mt-6 text-xl font-black tracking-[0.35em] text-white sm:text-2xl">SHONAI VAULTEX</p>
      <p className="vaultex-intro-slogan mt-3 text-xs font-bold tracking-[0.3em] text-white/60 sm:text-sm">YOUR PACE. YOUR CHALLENGE.</p>
    </div>
  );
}
