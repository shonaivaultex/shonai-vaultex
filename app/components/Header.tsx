"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, UserRound } from "lucide-react";
import { primaryNavigation } from "./site";

export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090a0c]/90 backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 min-[390px]:px-5 sm:px-8 lg:px-10">
        <Brand />

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {primaryNavigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-xs font-bold tracking-[0.16em] text-white/80 transition-all duration-300 hover:text-orange-400 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              <span className="block">{item.label}</span>
              <span className="mt-0.5 block text-[10px] font-bold tracking-normal text-white/50">{item.ja}</span>
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
          <a
            href="https://line.me/R/ti/p/@082fhyco"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-orange-500/70 px-3 py-2.5 text-[11px] font-black tracking-[0.08em] text-orange-400 transition-all duration-300 hover:bg-orange-500 hover:text-black sm:px-4 sm:text-xs"
          >
            公式LINEで相談
          </a>
          <Link
            href="/mypage"
            prefetch
            className="hidden items-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-xs font-black tracking-[0.12em] shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:bg-orange-400 sm:inline-flex"
          >
            <UserRound aria-hidden="true" size={15} /> マイページ
          </Link>
          <details className="group relative lg:hidden">
            <summary aria-label="メニューを開く" className="grid size-11 cursor-pointer list-none place-items-center border border-white/20 bg-black/20 marker:hidden"><Menu size={21} /></summary>
            <div
              className="fixed inset-x-0 border-t border-white/10 bg-[#090a0c] shadow-2xl"
              style={{ top: "calc(4rem + env(safe-area-inset-top, 0px))" }}
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8"
                onClick={(event) => {
                  if (event.target instanceof Element && event.target.closest("a[href]")) {
                    const menu = event.currentTarget.closest("details");
                    if (menu) menu.open = false;
                  }
                }}
              >
                {primaryNavigation.map((item) => <Link key={item.label} href={item.href} className="flex items-center justify-between border-b border-white/10 py-4 text-xl font-black tracking-[-0.03em] hover:text-orange-400"><span>{item.label}<span className="ml-3 text-sm font-bold text-white/55">{item.ja}</span></span><ArrowRight aria-hidden="true" size={18} className="text-orange-500"/></Link>)}
                <Link href="/mypage" prefetch className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-500 py-4 text-xs font-black tracking-[0.14em]"><UserRound aria-hidden="true" size={16}/>マイページ</Link>
              </nav>
            </div>
          </details>
          </div>
      </div>
    </header>
  );
}

function Brand() {
  return (
   <Link
  href="/"
  className="flex min-w-0 items-center gap-1 py-2"
>

  <Image
  src="/logo-cutout.png"
  alt="SHONAI VAULTEX"
  width={62}
  height={62}
  className="h-12 w-12 shrink-0 min-[390px]:h-[62px] min-[390px]:w-[62px]"
/>

  <div
  className="min-w-0 scale-90 origin-left"
>
  <p
  className="whitespace-nowrap text-xl font-black tracking-[0.2em] min-[390px]:text-2xl min-[390px]:tracking-[0.25em]"
>
    SHONAI
  </p>

  <p className="whitespace-nowrap text-lg font-black tracking-[0.25em] text-orange-500 min-[390px]:text-xl min-[390px]:tracking-[0.3em]">
    VAULTEX
  </p>
</div>

</Link>
  );
}
