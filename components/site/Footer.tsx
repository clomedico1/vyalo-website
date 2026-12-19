import { Logo } from "./Logo";
import { localePath, SUPPORT_EMAIL, type Lang } from "../../lib/site";
import type { HomeCopy } from "../../content/home";

export function Footer({ lang, copy, enHref, itHref }: { lang: Lang; copy: HomeCopy["footer"]; enHref: string; itHref: string }) {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo tone="light" size={64} />
            <p className="mt-5 text-[14.5px] leading-relaxed text-white/65">{copy.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[14.5px] sm:grid-cols-3">
            <a className="text-white/80 hover:text-white" href={localePath(lang, "/privacy")}>
              {copy.privacy}
            </a>
            <a className="text-white/80 hover:text-white" href={localePath(lang, "/cookies")}>
              {copy.cookies}
            </a>
            <a className="text-white/80 hover:text-white" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            <a className="text-white/80 hover:text-white" href={enHref} hrefLang="en" lang="en">
              English
            </a>
            <a className="text-white/80 hover:text-white" href={itHref} hrefLang="it" lang="it">
              Italiano
            </a>
            <a className="text-white/80 hover:text-white" href="#top">
              {copy.top} ↑
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-[13px] text-white/45">
          © 2026 {copy.rights}
        </div>
      </div>
    </footer>
  );
}
