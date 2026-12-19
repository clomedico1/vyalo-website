"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import PhoneDemo from "../components/phone-demo/PhoneDemo";

const SUPPORT_EMAIL = "hello@vyalo.it";

type Language = "en" | "it";
type TabKey = "about" | "benefits" | "hosts" | "partners" | "contact";
const TAB_CONTENT: Record<
  Language,
  Record<
    TabKey,
    {
      eyebrow?: string;
      title: string;
      body: string;
    }
  >
> = {
  en: {
    about: {
      title:
        "Cefalù, made simple — because the hard work has already been done.",
      body:
        "Restaurants, experiences, transfers, and reliable local help — all through one familiar WhatsApp conversation. Behind that simplicity is real local knowledge, trusted relationships, and careful judgment, helping you make better decisions without spending your trip searching, comparing, and second-guessing.",
    },
    benefits: {
      eyebrow: "Why Vyalo",
      title: "You don't need more options. You need confidence in the right one.",
      body:
        "Travel information is everywhere. What is harder to find is someone willing to filter it, validate it, and stand behind the recommendation. Vyalo turns local knowledge into trusted decisions, so you can spend less time wondering and more time enjoying where you are.",
    },
    hosts: {
      eyebrow: "For hosts",
      title: "Let your hospitality reach further, without taking on more yourself.",
      body:
        "Vyalo becomes a trusted extension of the experience you already provide. Guests receive faster guidance, reliable local support, and access to the businesses you trust, while you protect your time, preserve your relationships, and offer a more complete stay without coordinating every request yourself.",
    },
    partners: {
      eyebrow: "For partners",
      title: "Trusted local businesses deserve more than visibility. They deserve confidence.",
      body:
        "Vyalo is not an open directory and recommendation is never simply bought. We work with carefully selected local businesses that hold higher standards of reliability, quality, and guest experience—helping the right providers earn stronger trust, smoother coordination, and meaningful demand.",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Help shape a more trusted way to experience Cefalù.",
      body:
        "Whether you are a host, local business, or destination partner, Vyalo offers a way to create smoother stays, stronger local connections, and more confident visitors. Together, we can make trusted local support feel like a natural part of the destination itself.",
    },
  },
  it: {
    about: {
      eyebrow: "Il tuo concierge locale su WhatsApp",
      title:
        "Ristoranti, attività, transfer aeroportuali e assistenza locale affidabile — tutto in un’esperienza concierge semplice su WhatsApp.",
      body:
        "Vyalo elimina confusione, ritardi e incertezze quando ci si trova in una destinazione non familiare. Gli ospiti possono scoprire rapidamente luoghi affidabili, coordinare servizi locali e ricevere aiuto quando qualcosa non va come previsto.",
    },
    benefits: {
      eyebrow: "Perché Vyalo",
      title: "Un’esperienza migliore per gli ospiti, senza i soliti problemi locali.",
      body:
        "Vyalo aiuta gli ospiti ad accedere a consigli affidabili, coordinamento pratico e supporto reale tramite un’esperienza familiare su WhatsApp — riducendo l’incertezza e rendendo ogni soggiorno più fluido.",
    },
    hosts: {
      eyebrow: "Per host",
      title: "Offri agli ospiti un supporto migliore senza gestire più messaggi del necessario.",
      body:
        "Vyalo aiuta a ridurre le richieste ripetitive degli ospiti, migliorare la reattività e creare un soggiorno più curato — lasciando comunque agli host la libertà di mantenere i propri fornitori preferiti, quando lo desiderano.",
    },
    partners: {
      eyebrow: "Per partner",
      title: "Entra in una rete locale affidabile costruita su qualità e continuità.",
      body:
        "Vyalo collega gli ospiti a imprese locali e fornitori di servizi selezionati con attenzione, aiutando i partner di qualità a distinguersi grazie a maggiore visibilità, coordinamento più fluido e più fiducia da parte degli ospiti.",
    },
    contact: {
      eyebrow: "Contattaci",
      title: "Vuoi portare Vyalo nella tua struttura o destinazione?",
      body:
        "Che tu sia un host, un’attività locale o un potenziale partner, saremo felici di sentirti.",
    },
  },
};  
const UI_COPY = {
  en: {
    tabs: {
      about: "About Vyalo",
      benefits: "Benefits",
      hosts: "For Hosts",
      partners: "For Partners",
      contact: "Contact",
    },
    cta: "Try Vyalo on WhatsApp",
    emailCta: "Email us",
    hostCta: "Activate your property on Vyalo",
    phoneTitle: "Vyalo Concierge",
    phoneStatus: "Typically replies instantly",
    phoneInput: "Message",
    trust: {
      verifiedLine1: "Verified Local",
      verifiedLine2: "Businesses",
      secureLine1: "WhatsApp Secure",
      secureLine2: "Messaging",
      supportLine1: "Real Local Concierge",
      supportLine2: "Support",
    },
    footer: {
      tagline: "Your local concierge in Cefalù, Sicily.",
      rights: "All rights reserved.",
    },
  },
  it: {
    tabs: {
      about: "Cos’è Vyalo",
      benefits: "Vantaggi",
      hosts: "Per Host",
      partners: "Per Partner",
      contact: "Contatti",
    },
    cta: "Prova Vyalo su WhatsApp",
    emailCta: "Scrivici",
    hostCta: "Attiva la tua struttura su Vyalo",
    phoneTitle: "Concierge Vyalo",
    phoneStatus: "Di solito risponde subito",
    phoneInput: "Messaggio",
    trust: {
      verifiedLine1: "Attività Locali",
      verifiedLine2: "Verificate",
      secureLine1: "Messaggistica Sicura",
      secureLine2: "WhatsApp",
      supportLine1: "Assistenza Concierge",
      supportLine2: "Reale",
    },
    footer: {
      tagline: "Il tuo concierge locale a Cefalù, Sicilia.",
      rights: "Tutti i diritti riservati.",
    },
  },
} as const;

function VyaloBubbleO({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span className={`inline-block ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 84 84"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          display: "block",
          width: "0.74em",
          height: "0.74em",
        }}
      >
        {/* outer bubble */}
        <path
          d="M42 6
             C61.882 6 78 22.118 78 42
             C78 61.882 61.882 78 42 78
             C35.955 78 30.258 76.51 25.252 73.879
             L12.8 78.2
             C11.95 78.495 11.018 78.283 10.38 77.645
             C9.742 77.007 9.53 76.075 9.825 75.225
             L14.121 62.845
             C11.49 57.778 10 52.056 10 46
             C10 23.909 27.909 6 50 6
             Z"
          fill="#34A853"
          transform="translate(-8 0)"
        />

        {/* inner cutout */}
        <circle cx="42" cy="42" r="19.6" fill="#F4F4F2" />

        {/* dots */}
        <circle cx="33.5" cy="42" r="2.75" fill="#34A853" />
        <circle cx="42" cy="42" r="2.75" fill="#34A853" />
        <circle cx="50.5" cy="42" r="2.75" fill="#34A853" />
      </svg>
    </span>
  );
}
function VyaloWordmark() {
  return (
    <span className="inline-flex items-end leading-none">
      <span className="text-[#34A853]">vyal</span>
      <VyaloBubbleO className="ml-[0.015em] translate-y-[-0.005em]" />
    </span>
  );
}

export default function VyaloPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("about");
  const [language, setLanguage] = useState<Language>("en");
  const activeContent = useMemo(
  () => TAB_CONTENT[language][activeTab],
  [language, activeTab]
);

const tabs: { key: TabKey; label: string }[] = [
  { key: "about", label: UI_COPY[language].tabs.about },
  { key: "benefits", label: UI_COPY[language].tabs.benefits },
  { key: "hosts", label: UI_COPY[language].tabs.hosts },
  { key: "partners", label: UI_COPY[language].tabs.partners },
  { key: "contact", label: UI_COPY[language].tabs.contact },
];
  return (
  <main className="min-h-screen bg-[#f6f6f3] text-[#111111]">
    <style>{`
      @keyframes vyaloTabFade {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `}</style>      <div className="mx-auto max-w-[1600px] px-8 pt-10 lg:px-12 xl:px-14">
        <div className="grid min-h-screen grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_420px] xl:items-start xl:gap-10">          <section className="pt-1 xl:pt-2">            <div className="max-w-[860px]">
            <div className="relative z-20 mb-8 flex flex-nowrap items-center gap-3">
              <div className="flex flex-nowrap gap-1 rounded-full bg-gradient-to-b from-[#f1efe9] to-[#e5e3dc] p-1.5 shadow-[inset_0_2px_5px_rgba(0,0,0,0.07),inset_0_-1px_0_rgba(255,255,255,0.5)] ring-1 ring-black/[0.05]">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;

                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onMouseEnter={() => setActiveTab(tab.key)}
                      onClick={() => setActiveTab(tab.key)}
                      className={[
                        "relative inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-6 py-3 text-[14px] tracking-[-0.01em] transition-all duration-300 ease-out sm:px-7 sm:py-3.5 sm:text-[15px]",
                        isActive
                          ? "scale-[1.05] bg-white font-extrabold text-[#0b3d24] shadow-[0_8px_18px_rgba(0,0,0,0.08)] ring-2 ring-[#34A853]/50"
                          : "font-semibold text-[#5f6876] ring-1 ring-black/[0.06] hover:-translate-y-[2px] hover:bg-white hover:text-[#111111] hover:shadow-[0_12px_26px_rgba(0,0,0,0.10)] hover:ring-black/[0.1]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "mr-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300",
                          isActive ? "bg-[#34A853]" : "bg-transparent",
                        ].join(" ")}
                      />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="ml-1 flex items-center gap-2 text-[14px] font-semibold text-[#5f6876]">
  <button
    type="button"
    onClick={() => setLanguage("en")}
    className={language === "en" ? "text-[#111111]" : ""}
  >
    EN
  </button>

  <span className="opacity-40">|</span>

  <button
    type="button"
    onClick={() => setLanguage("it")}
    className={language === "it" ? "text-[#111111]" : ""}
  >
    IT
  </button>
</div>
              </div>
<div className="max-w-[920px] -mt-28">
  <div className="flex flex-col items-start text-left"> <div className="mb-10 -ml-36">  <img
    src="/vyalo-lockup.png"
    alt={
  language === "en"
    ? "Meet Vyalo — your live local concierge."
    : "Scopri Vyalo — il tuo concierge locale."
}
    className="block h-auto w-full max-w-[496px]"
  />
</div>  </div>

<div
  key={activeTab}
  className="-mt-[1.25rem] ml-24 max-w-[760px] animate-[vyaloTabFade_420ms_cubic-bezier(0.22,1,0.36,1)]"
>
  {activeContent.eyebrow && (
  <p className="mb-4 -translate-y-[50px] text-[20px] italic font-bold text-[#111111]">
    {activeContent.eyebrow}
  </p>
)}
  <div className="-mt-[50px]">
  <p className="max-w-[760px] text-[clamp(2.2rem,3vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#667085]">
    {activeContent.title}
  </p>

  <p className="mt-8 max-w-[700px] text-[19px] leading-[1.8] tracking-[-0.01em] text-[#697586]">
    {activeContent.body}
  </p>

  {activeTab === "contact" && (
    <a
      href={`mailto:${SUPPORT_EMAIL}`}
      aria-label={`${UI_COPY[language].emailCta}: ${SUPPORT_EMAIL}`}
      className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#34A853]/30 bg-white px-6 py-3 text-[15px] font-semibold text-[#0b3d24] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_10px_22px_rgba(0,0,0,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34A853]"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#edf7f0] text-[15px] text-[#34A853]">
        ✉
      </span>
      {SUPPORT_EMAIL}
    </a>
  )}

  {activeTab === "hosts" && (
    <Link
      href="/host"
      className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#34A853]/30 bg-white px-6 py-3 text-[15px] font-semibold text-[#0b3d24] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_10px_22px_rgba(0,0,0,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34A853]"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#edf7f0] text-[15px] text-[#34A853]">
        →
      </span>
      {UI_COPY[language].hostCta}
    </Link>
  )}
  </div>
<div className="mt-[74px] flex items-center gap-8 text-[15px] font-medium text-[#4b5563]">
<div className="-mt-2 flex items-center gap-10 text-[#4b5563]">
  <div className="flex items-center gap-3">
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf7f0] text-[18px] text-[#34A853] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      ✓
    </span>
<span className="text-[15px] font-semibold leading-[1.15]">
  {UI_COPY[language].trust.verifiedLine1}
  <br/>
  {UI_COPY[language].trust.verifiedLine2}
</span>
  </div>

  <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#d7d7d2] to-transparent" />

  <div className="flex items-center gap-3">
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf7f0] text-[18px] text-[#34A853]">
      🔒
    </span>
<span className="text-[15px] font-semibold leading-[1.15]">
  {UI_COPY[language].trust.secureLine1}
  <br/>
  {UI_COPY[language].trust.secureLine2}
</span>
  </div>

  <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#d7d7d2] to-transparent" />

  <div className="flex items-center gap-3">
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf7f0] text-[18px] text-[#34A853]">
      👤
    </span>
<span className="text-[15px] font-semibold leading-[1.15]">
  {UI_COPY[language].trust.supportLine1}
  <br/>
  {UI_COPY[language].trust.supportLine2}
</span>
  </div>

</div>
</div>
  
</div></div>            </div>
          </section>

          <aside className="justify-self-center xl:justify-self-end">
            <PhoneDemo language={language} />
          </aside>
        </div>

        <footer className="mt-16 flex flex-col items-center gap-3 border-t border-[#e5e3dc] py-8 text-center text-[13px] text-[#5f6876] sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            {UI_COPY[language].footer.tagline}
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            &copy; {new Date().getFullYear()} Vyalo. {UI_COPY[language].footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/host"
              className="text-[#5f6876] transition-colors hover:text-[#111111]"
            >
              {UI_COPY[language].hostCta}
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-semibold text-[#0b3d24] underline decoration-[#34A853]/40 underline-offset-4 transition-colors hover:text-[#34A853] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34A853]"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
