export type Lang = "en" | "it";

/** Canonical origin used for metadata, sitemap and JSON-LD. */
export const SITE_URL = "https://www.vyalo.it";
export const SUPPORT_EMAIL = "hello@vyalo.it";

/** Path of a page in the given language ("/" pages live at the root in English and under /it in Italian). */
export function localePath(lang: Lang, path: "/" | "/privacy" | "/cookies"): string {
  if (lang === "en") return path;
  return path === "/" ? "/it" : `/it${path}`;
}

export function alternatesFor(path: "/" | "/privacy" | "/cookies", lang: Lang) {
  return {
    canonical: localePath(lang, path),
    languages: {
      en: localePath("en", path),
      it: localePath("it", path),
      "x-default": localePath("en", path),
    },
  };
}
