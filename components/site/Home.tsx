import type React from "react";
import PhoneDemo from "../phone-demo/PhoneDemo";
import { HOME, OFFICIAL } from "../../content/home";
import { localePath, SITE_URL, SUPPORT_EMAIL, type Lang } from "../../lib/site";
import { CefaluArt } from "./CefaluArt";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Icon } from "./Icon";
import { EmailCta } from "./EmailCta";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { Eyebrow, Title } from "./Section";

export function Home({ lang }: { lang: Lang }) {
  const c = HOME[lang];
  const official = OFFICIAL[lang];
  const privacyHref = localePath(lang, "/privacy");
  const enHref = localePath("en", "/");
  const itHref = localePath("it", "/");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Vyalo",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        email: SUPPORT_EMAIL,
        slogan: "Trusted Local Intelligence",
        founder: { "@type": "Person", name: "Cosimo Lomedico" },
        description: official.description.join(" "),
        areaServed: { "@type": "City", name: "Cefalù", containedInPlace: { "@type": "AdministrativeArea", name: "Sicily" } },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Vyalo",
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div id="top" />
      <Header lang={lang} nav={c.nav} home={localePath(lang, "/")} enHref={enHref} itHref={itHref} />

      <main id="main">
        {/* ───────────── Hero ───────────── */}
        <section className="relative isolate -mt-[80px] overflow-hidden pt-[80px]">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(60% 50% at 85% 18%, rgba(47,163,90,0.16), transparent 70%), radial-gradient(50% 40% at 8% 8%, rgba(46,140,147,0.10), transparent 70%), linear-gradient(180deg, #fbfaf6 0%, #f7f3ea 70%, #f4efe4 100%)",
            }}
          />
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-6 pt-8 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-10 lg:pt-14">
            <div className="min-w-0">
              <Reveal>
                <p className="inline-flex items-center gap-2.5 rounded-full border border-green/20 bg-white/80 py-1.5 pl-2.5 pr-3.5 text-[13.5px] font-semibold text-green-deep shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <span className="vy-pulse h-2 w-2 rounded-full bg-green" aria-hidden />
                  {c.hero.badge}
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <Title as="h1" className="mt-6 text-[clamp(2.4rem,9.2vw,4.7rem)] leading-[0.95] tracking-[-0.05em]">
                  {c.hero.title}
                </Title>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[34rem] text-[17.5px] leading-[1.65] text-ink-2 sm:text-[19px]">{c.hero.lead}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#launch"
                    className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 text-[16px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(14,20,17,0.5)] transition-transform hover:-translate-y-0.5"
                  >
                    {c.hero.primary}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
                  </a>
                  <a
                    href="#hosts"
                    className="inline-flex h-[52px] items-center justify-center rounded-full border border-ink/15 bg-white/70 px-7 text-[16px] font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-white"
                  >
                    {c.hero.secondary}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                  {c.hero.notes.map((n) => (
                    <li key={n} className="flex items-center gap-2 text-[14.5px] font-medium text-ink-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-soft text-green-deep">
                        <Icon name="tick" className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="min-w-0">
              <p className="mx-auto mb-4 max-w-[340px] text-center text-[13.5px] leading-snug text-muted lg:hidden">{c.demo.body}</p>
              <PhoneDemo language={lang} />
            </div>
          </div>
          <div className="pointer-events-none h-[120px] sm:h-[170px] lg:h-[210px]">
            <CefaluArt />
          </div>
        </section>

        {/* ───────────── How it works ───────────── */}
        <section id="how" className="bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <Eyebrow>{c.how.eyebrow}</Eyebrow>
              <Title className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">{c.how.title}</Title>
            </Reveal>
            <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {c.how.steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <li className="relative h-full overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-[0_1px_2px_rgba(14,20,17,0.04)]">
                    <span className="font-display text-[48px] font-extrabold leading-none tracking-[-0.05em] text-green/90">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-5 text-[20px] font-bold leading-snug tracking-[-0.01em] text-ink">{s.title}</h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted">{s.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── Vyalo points ───────────── */}
        <section id="points" className="relative isolate overflow-hidden bg-green-deep py-20 text-white sm:py-28">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{ background: "radial-gradient(55% 70% at 100% 0%, rgba(255,255,255,0.10), transparent 70%), radial-gradient(45% 60% at 0% 100%, rgba(0,0,0,0.18), transparent 70%)" }}
          />
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <Reveal>
              <Eyebrow tone="white">{c.points.eyebrow}</Eyebrow>
              <Title tone="light" dot="text-white/60" className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">
                {c.points.title}
              </Title>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-white/80">{c.points.lead}</p>
            </Reveal>
            <Reveal delay={0.08} className="flex justify-center lg:justify-end">
              <PointStand copy={c.points.stand} />
            </Reveal>
          </div>
          <ol className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 px-4 sm:px-6 md:grid-cols-3">
            {c.points.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08}>
                <li className="relative h-full rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-green-deep">
                      <Icon name={it.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white/55">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold tracking-[-0.01em]">{it.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-white/75">{it.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ───────────── What to ask ───────────── */}
        <section id="ask" className="bg-sand py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <Eyebrow>{c.ask.eyebrow}</Eyebrow>
              <Title className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">{c.ask.title}</Title>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.ask.items.map((it, i) => (
                <Reveal key={it.title} delay={(i % 3) * 0.06}>
                  <article
                    className={`group h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
                      it.icon === "help" ? "border border-ink/10 bg-white" : "bg-white/80"
                    }`}
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-soft text-green-deep transition-colors group-hover:bg-green group-hover:text-white">
                      <Icon name={it.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-[19px] font-bold tracking-[-0.01em] text-ink">{it.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-[1.6] text-muted">{it.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Trust ───────────── */}
        <section className="relative isolate overflow-hidden bg-night py-20 text-white sm:py-28">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-90"
            style={{ background: "radial-gradient(50% 60% at 90% 0%, rgba(47,163,90,0.28), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(46,140,147,0.22), transparent 70%)" }}
          />
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <Eyebrow tone="light">{c.trust.eyebrow}</Eyebrow>
              <Title tone="light" className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">
                {c.trust.title}
              </Title>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {c.trust.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06} className="bg-night/95">
                  <div className="h-full p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green/15 text-green">
                      <Icon name={it.icon} className="h-[22px] w-[22px]" />
                    </span>
                    <h3 className="mt-5 text-[18px] font-bold tracking-[-0.01em]">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-white/65">{it.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Hosts ───────────── */}
        <Audience
          id="hosts"
          bg="bg-paper"
          eyebrow={c.hosts.eyebrow}
          title={c.hosts.title}
          official={c.hosts.official.map((i) => official.description[i]).join(" ")}
          points={c.hosts.points}
          formTitle={c.hosts.formTitle}
          formIntro={c.hosts.formIntro}
          form={<EmailCta kind="host" copy={c.email} privacyHref={privacyHref} />}
        />

        {/* ───────────── Partners ───────────── */}
        <Audience
          id="partners"
          bg="bg-sand"
          flip
          eyebrow={c.partners.eyebrow}
          title={c.partners.title}
          official={c.partners.official.map((i) => official.description[i]).join(" ")}
          points={c.partners.points}
          formTitle={c.partners.formTitle}
          formIntro={c.partners.formIntro}
          form={<EmailCta kind="partner" copy={c.email} privacyHref={privacyHref} />}
        />

        {/* ───────────── About ───────────── */}
        <section id="about" className="bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>{c.about.eyebrow}</Eyebrow>
              <Title className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">{c.about.title}</Title>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-8 space-y-5 text-[18px] leading-[1.7] text-ink-2 sm:text-[19px]">
                <p className="font-medium text-ink">
                  {official.description[0]} {official.description[1]}
                </p>
                <p>{official.description[2]}</p>
                <p>{official.description[3]}</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-10 rounded-3xl border border-line bg-white p-7 sm:p-9">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-green-deep">{c.about.missionTitle}</h3>
                <div className="mt-4 space-y-4 text-[16.5px] leading-[1.7] text-ink-2">
                  {official.mission.map((m) => (
                    <p key={m}>{m}</p>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-5 flex gap-4 rounded-3xl bg-green-soft p-7 sm:p-9">
                <span className="vy-pulse mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-green" aria-hidden />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-green-deep">{c.about.stageTitle}</h3>
                  <p className="mt-3 text-[16.5px] leading-[1.7] text-ink-2">{official.stage.join(" ")}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── Launch list ───────────── */}
        <section id="launch" className="bg-paper pb-20 sm:pb-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="relative isolate overflow-hidden rounded-[2rem] bg-green-deep px-5 py-12 text-white sm:px-12 sm:py-16">
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10"
                  style={{ background: "radial-gradient(70% 80% at 100% 0%, rgba(47,163,90,0.9), transparent 70%), radial-gradient(60% 70% at 0% 100%, rgba(11,23,18,0.55), transparent 70%)" }}
                />
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
                  <div>
                    <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-white/75">{c.launch.eyebrow}</p>
                    <Title tone="light" className="text-[clamp(1.9rem,5.3vw,3.15rem)] leading-[1.02] [&>span]:!text-white/80">
                      {c.launch.title}
                    </Title>
                    <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-white/85">{c.launch.body}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] sm:p-7">
                    <EmailCta kind="launch" copy={c.email} privacyHref={privacyHref} />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="bg-sand py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>{c.faq.eyebrow}</Eyebrow>
              <Title className="text-[clamp(1.8rem,4.9vw,2.8rem)] leading-[1.04]">{c.faq.title}</Title>
            </Reveal>
            <div className="mt-10 divide-y divide-ink/10 rounded-3xl bg-white px-5 sm:px-7">
              {c.faq.items.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-[17px] font-semibold text-ink">
                    {f.q}
                    <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-ink transition-transform duration-300">
                      <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </summary>
                  <p className="pb-6 pr-10 text-[16px] leading-[1.7] text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} copy={c.footer} enHref={enHref} itHref={itHref} />
    </>
  );
}

function Audience({
  id,
  bg,
  flip = false,
  eyebrow,
  title,
  official,
  points,
  formTitle,
  formIntro,
  form,
}: {
  id: string;
  bg: string;
  flip?: boolean;
  eyebrow: string;
  title: string;
  official: string;
  points: string[];
  formTitle: string;
  formIntro: string;
  form: React.ReactNode;
}) {
  return (
    <section id={id} className={`${bg} py-20 sm:py-28`}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal className={flip ? "lg:order-2" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Title className="text-[clamp(1.9rem,5vw,2.9rem)] leading-[1.06]">{title}</Title>
          <p className="mt-6 border-l-[3px] border-green pl-5 text-[16.5px] leading-[1.7] text-ink-2">{official}</p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3.5 text-[16px] leading-[1.6] text-ink-2">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green text-white">
                  <Icon name="tick" className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className={flip ? "lg:order-1" : ""}>
          <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-36px_rgba(14,20,17,0.35)] sm:p-8">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-ink">{formTitle}</h3>
            <p className="mb-6 mt-2 text-[15px] leading-[1.6] text-muted">{formIntro}</p>
            {form}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function hashCell(x: number, y: number) {
  let h = Math.imul(x + 1, 374761393) + Math.imul(y + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

/** A Vyalo point: the counter stand visitors scan (decorative; the pattern is not a real code). */
function PointStand({ copy }: { copy: Record<"scan" | "chat" | "book" | "caption", string> }) {
  // Deterministic decorative grid (21×21) with the three finder squares of a QR code.
  const N = 21;
  const finder = (x: number, y: number) =>
    [[0, 0], [N - 7, 0], [0, N - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const cells: [number, number][] = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) if (!finder(x, y) && hashCell(x, y) % 100 < 46) cells.push([x, y]);
  return (
    <figure className="relative w-[250px] sm:w-[280px]" aria-label={copy.caption}>
      <div className="rounded-[28px] bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between">
          <Logo size={30} place={false} />
          <span className="rounded-full bg-green-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-green-deep">{copy.caption}</span>
        </div>
        <svg viewBox={`-2 -2 ${N + 4} ${N + 4}`} className="mt-4 w-full rounded-2xl bg-paper p-1" aria-hidden>
          {[[0, 0], [N - 7, 0], [0, N - 7]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={1.4} fill="none" stroke="currentColor" strokeWidth={1} />
              <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.7} fill="currentColor" />
            </g>
          ))}
          {cells.map(([x, y]) => (
            <rect key={`${x}.${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.25} fill="currentColor" />
          ))}
        </svg>
        <div className="mt-4 grid grid-cols-3 gap-1.5 text-center text-[12px] font-bold">
          {[copy.scan, copy.chat, copy.book].map((w, i) => (
            <span key={w} className={`rounded-full py-1.5 ${i === 2 ? "bg-green text-white" : "bg-green-soft text-green-deep"}`}>{w}</span>
          ))}
        </div>
      </div>
      <div aria-hidden className="mx-auto h-5 w-24 rounded-b-2xl bg-white/85" />
      <div aria-hidden className="mx-auto h-2 w-44 rounded-full bg-black/25 blur-[2px]" />
    </figure>
  );
}
