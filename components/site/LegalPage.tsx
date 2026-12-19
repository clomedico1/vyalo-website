import { HOME } from "../../content/home";
import type { LegalDoc } from "../../content/legal";
import { localePath, type Lang } from "../../lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Title } from "./Section";

/** Renders ⟦placeholders⟧ highlighted so they cannot be missed before publishing. */
function withPlaceholders(text: string) {
  return text.split(/(⟦[^⟧]*⟧)/g).map((part, i) =>
    part.startsWith("⟦") ? (
      <mark key={i} className="rounded bg-amber-200 px-1 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function LegalPage({ lang, doc, path }: { lang: Lang; doc: LegalDoc; path: "/privacy" | "/cookies" }) {
  const c = HOME[lang];
  const enHref = localePath("en", path);
  const itHref = localePath("it", path);
  return (
    <>
      <div id="top" />
      <Header lang={lang} nav={c.nav} home={localePath(lang, "/")} enHref={enHref} itHref={itHref} sections={false} />
      <main id="main" className="bg-paper">
        <article className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
          <Title as="h1" className="text-[clamp(2.2rem,7vw,3.4rem)] leading-[1.02]">
            {doc.title}
          </Title>
          <p className="mt-4 text-[14px] text-muted">{doc.updated}</p>
          <p className="mt-8 text-[18px] leading-[1.7] text-ink-2">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.h} className="mt-10">
              <h2 className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p} className="mt-3 text-[16.5px] leading-[1.75] text-ink-2">
                  {withPlaceholders(p)}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer lang={lang} copy={c.footer} enHref={enHref} itHref={itHref} />
    </>
  );
}
