import type { MetadataRoute } from "next";
import { localePath, SITE_URL } from "../lib/site";

const PAGES = [
  { path: "/", priority: 1 },
  { path: "/privacy", priority: 0.3 },
  { path: "/cookies", priority: 0.2 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-20");
  return PAGES.flatMap(({ path, priority }) =>
    (["en", "it"] as const).map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path) === "/" ? "" : localePath(lang, path)}`,
      lastModified,
      priority,
      alternates: { languages: { en: `${SITE_URL}${localePath("en", path) === "/" ? "" : localePath("en", path)}`, it: `${SITE_URL}${localePath("it", path)}` } },
    })),
  );
}
