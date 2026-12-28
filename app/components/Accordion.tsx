"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

type AccordionProps = {
  id?: string;
  index?: string;
  label?: string;
  title: ReactNode;
  subtitle?: string;
  defaultOpen?: boolean;
  variant?: "section" | "card";
  tone?: "dark" | "light";
  className?: string;
  children: ReactNode;
};

export function Accordion({
  id,
  index,
  label,
  title,
  subtitle,
  defaultOpen = false,
  variant = "section",
  tone = "dark",
  className = "",
  children,
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  useEffect(() => {
    if (id && window.location.hash === `#${id}`) setOpen(true);
  }, [id]);

  const icon = (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${tone === "light" ? "border-black/25 text-black" : "border-white/20 text-orange-400 [@media(hover:hover)]:group-hover:border-orange-400/70"} text-lg font-light transition-all duration-300 [@media(hover:hover)]:group-hover:scale-110 ${open ? "rotate-45" : ""}`}
    >
      +
    </span>
  );

  const panel = (
    <div
      id={panelId}
      role="region"
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"}`}
    >
      <div className="overflow-hidden">
        <div className={variant === "section" ? "pb-16 sm:pb-20" : "px-6 pb-6"}>
          {children}
        </div>
      </div>
    </div>
  );

  if (variant === "card") {
    return (
      <section id={id} className={`rounded-2xl border border-white/10 bg-[#0d1b2a] ${className}`}>
        <h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
          >
            <span className="text-base font-black leading-7">{title}</span>
            {icon}
          </button>
        </h2>
        {panel}
      </section>
    );
  }

  return (
    <section id={id} className={`accordion-section group relative overflow-hidden scroll-mt-20 bg-[#090a0c] ${className}`} data-open={open}>
      {label && (
        <span aria-hidden="true" className="accordion-watermark pointer-events-none absolute -right-4 top-1/2 select-none whitespace-nowrap text-[11vw] font-black leading-none tracking-[-0.04em] sm:text-[6.5rem]">
          {label}
        </span>
      )}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="accordion-head flex w-full items-center justify-between gap-4 py-8 text-left sm:py-10"
          >
            <span className="block transition-transform duration-300 [@media(hover:hover)]:group-hover:-translate-y-1">
              {label && (
                <span className={`flex items-center gap-3 text-xs font-black tracking-[0.22em] ${tone === "light" ? "text-black" : "text-orange-400"}`}>
                  {index && <span className={tone === "light" ? "text-black/50" : "text-white/40"}>{index}</span>}
                  <span aria-hidden="true" className={`h-px w-8 ${tone === "light" ? "bg-[#090a0c]" : "bg-orange-500"}`} />
                  {label}
                </span>
              )}
              <span className="mt-3 block text-3xl font-black tracking-[-0.045em] sm:text-5xl">
                {title}
              </span>
              {subtitle && (
                <span className={`mt-2 block text-sm font-bold tracking-wide ${tone === "light" ? "text-black/60" : "text-white/55"}`}>
                  {subtitle}
                </span>
              )}
            </span>
            {icon}
          </button>
        </h2>
        {panel}
      </div>
    </section>
  );
}
