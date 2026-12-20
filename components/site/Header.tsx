"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import type { Lang } from "../../lib/site";
import type { HomeCopy } from "../../content/home";

export function Header({
  lang,
  nav,
  home,
  enHref,
  itHref,
  sections = true,
}: {
  lang: Lang;
  nav: HomeCopy["nav"];
  home: string;
  enHref: string;
  itHref: string;
  sections?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const base = sections ? "" : home;
  const links = [
    { href: `${base}#how`, label: nav.how },
    { href: `${base}#ask`, label: nav.ask },
    { href: `${base}#hosts`, label: nav.hosts },
    { href: `${base}#partners`, label: nav.partners },
    { href: `${base}#about`, label: nav.about },
  ];

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center rounded-full border border-line bg-white/70 p-0.5 text-[13px] font-semibold ${className}`} role="group" aria-label={nav.langLabel}>
      {(
        [
          ["en", "EN", enHref, "English"],
          ["it", "IT", itHref, "Italiano"],
        ] as const
      ).map(([code, label, href, full]) => (
        <a
          key={code}
          href={href}
          hrefLang={code}
          lang={code}
          aria-current={lang === code ? "true" : undefined}
          aria-label={full}
          className={`rounded-full px-2.5 py-1 transition-colors ${lang === code ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
        >
          {label}
        </a>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open ? "bg-paper/85 shadow-[0_1px_0_rgba(14,20,17,0.06)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {nav.skip}
      </a>
      <div className="mx-auto flex h-[108px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href={home} className="shrink-0 self-start pt-[22px]" aria-label="Vyalo">
          <Logo size={64} />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3 py-2 text-[14.5px] font-medium text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <a
            href={`${base}#launch`}
            className="hidden h-10 items-center rounded-full bg-ink px-4 text-[14px] font-semibold text-white transition-transform hover:-translate-y-px sm:inline-flex"
          >
            {nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/70 lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[5px] h-[2px] w-4 rounded bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-paper/95 backdrop-blur-xl lg:hidden">
        <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line/70 py-3.5 text-[17px] font-semibold text-ink last:border-0">
              {l.label}
            </a>
          ))}
          <a
            href={`${base}#launch`}
            onClick={() => setOpen(false)}
            className="mt-3 mb-2 inline-flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-white"
          >
            {nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
