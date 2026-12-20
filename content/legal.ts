import type { Lang } from "../lib/site";

// Owner decision 20 Dec 2026 (option A): the site has no forms; sign-ups are
// emails the visitor sends to hello@vyalo.it (Zoho Mail). Until the company is
// formed, the data controller is the founder in person; update with the
// company's legal name, registered office and VAT number once it exists.
// Text inside ⟦ ⟧ would be a placeholder (shown highlighted); none remain.

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export const PRIVACY: Record<Lang, LegalDoc> = {
  en: {
    title: "Privacy notice",
    updated: "Last updated: 20 December 2026",
    intro:
      "This notice explains how Vyalo handles the personal data you send us by email from this website (vyalo.it), under the EU General Data Protection Regulation (GDPR, Regulation (EU) 2016/679). The WhatsApp service will have its own notice, published before it opens to the public.",
    sections: [
      {
        h: "Who is responsible",
        p: [
          "Data controller: Cosimo Lomedico, founder of Vyalo (the company is being formed; this notice will be updated with its details).",
          "Contact for any privacy question: hello@vyalo.it.",
        ],
      },
      {
        h: "What we collect",
        p: [
          "This website has no forms and stores nothing about you. If you write to us, we receive what you choose to include in your email: usually your name and email address and, if you add them, a phone number, the name and type of your property or business, your website or Instagram, when you plan to visit and your message.",
          "This website does not use analytics, advertising or tracking cookies (see the cookie notice).",
        ],
      },
      {
        h: "Why we use it, and on what legal basis",
        p: [
          "Emails from hosts and businesses: to reply to you and discuss working together (steps taken at your request before a possible agreement, GDPR Art. 6(1)(b)).",
          "Launch list emails: to write to you when Vyalo opens to visitors (your consent, given by asking to be added, GDPR Art. 6(1)(a)). You can withdraw consent at any time by writing to hello@vyalo.it.",
        ],
      },
      {
        h: "Who receives it",
        p: [
          "Your email arrives in our mailbox hello@vyalo.it, hosted by our email provider Zoho Mail (Zoho Corporation), which acts on our instructions as a processor. This website is hosted by Vercel Inc.; it only shows the pages and does not receive your email.",
          "Some providers may process data outside the European Union. Where this happens, transfers rely on the EU–US Data Privacy Framework or on the European Commission's standard contractual clauses.",
          "We do not sell your data or share it for marketing.",
        ],
      },
      {
        h: "How long we keep it",
        p: [
          "Host and business enquiries: up to 24 months after our last contact, unless we start working together.",
          "Launch list: until we send the launch email, and in any case no longer than 12 months after public launch, or until you ask us to remove you.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "You can ask to access, correct or delete your data, to restrict or object to its use, and to receive it in a portable format. Write to hello@vyalo.it.",
          "You also have the right to lodge a complaint with the Italian data protection authority, the Garante per la protezione dei dati personali (garanteprivacy.it).",
        ],
      },
    ],
  },
  it: {
    title: "Informativa privacy",
    updated: "Ultimo aggiornamento: 20 dicembre 2026",
    intro:
      "Questa informativa spiega come Vyalo tratta i dati personali che ci invii via email da questo sito (vyalo.it), ai sensi del Regolamento generale sulla protezione dei dati (GDPR, Regolamento (UE) 2016/679). Il servizio su WhatsApp avrà una propria informativa, pubblicata prima dell'apertura al pubblico.",
    sections: [
      {
        h: "Titolare del trattamento",
        p: [
          "Titolare del trattamento: Cosimo Lomedico, fondatore di Vyalo (la società è in fase di costituzione; questa informativa sarà aggiornata con i suoi dati).",
          "Per qualsiasi domanda sulla privacy: hello@vyalo.it.",
        ],
      },
      {
        h: "Quali dati raccogliamo",
        p: [
          "Questo sito non ha moduli e non conserva nulla su di te. Se ci scrivi, riceviamo ciò che scegli di inserire nella tua email: di solito nome e indirizzo email e, se li aggiungi, numero di telefono, nome e tipo della tua struttura o attività, sito web o Instagram, periodo della tua visita e messaggio.",
          "Questo sito non usa cookie di statistica, pubblicità o tracciamento (vedi l'informativa cookie).",
        ],
      },
      {
        h: "Perché li usiamo e su quale base giuridica",
        p: [
          "Email di host e attività: per risponderti e valutare una collaborazione (misure precontrattuali adottate su tua richiesta, art. 6, par. 1, lett. b) GDPR).",
          "Email per la lista di lancio: per scriverti quando Vyalo aprirà ai visitatori (consenso, espresso chiedendo l'iscrizione, art. 6, par. 1, lett. a) GDPR). Puoi revocare il consenso in qualsiasi momento scrivendo a hello@vyalo.it.",
        ],
      },
      {
        h: "A chi arrivano i dati",
        p: [
          "La tua email arriva nella nostra casella hello@vyalo.it, gestita dal nostro fornitore email Zoho Mail (Zoho Corporation), che agisce su nostra istruzione come responsabile del trattamento. Questo sito è ospitato da Vercel Inc.: mostra soltanto le pagine e non riceve la tua email.",
          "Alcuni fornitori possono trattare dati al di fuori dell'Unione europea. In questi casi il trasferimento si basa sul Data Privacy Framework UE–USA o sulle clausole contrattuali standard della Commissione europea.",
          "Non vendiamo i tuoi dati e non li condividiamo per finalità di marketing.",
        ],
      },
      {
        h: "Per quanto tempo li conserviamo",
        p: [
          "Richieste di host e attività: fino a 24 mesi dall'ultimo contatto, salvo l'avvio di una collaborazione.",
          "Lista per il lancio: fino all'invio dell'email di lancio e comunque non oltre 12 mesi dal lancio pubblico, o finché non ci chiedi di essere rimosso.",
        ],
      },
      {
        h: "I tuoi diritti",
        p: [
          "Puoi chiedere l'accesso, la rettifica o la cancellazione dei tuoi dati, la limitazione del trattamento, l'opposizione e la portabilità. Scrivi a hello@vyalo.it.",
          "Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).",
        ],
      },
    ],
  },
};

export const COOKIES: Record<Lang, LegalDoc> = {
  en: {
    title: "Cookie notice",
    updated: "Last updated: 20 December 2026",
    intro: "This website is built to work without tracking you.",
    sections: [
      {
        h: "What this website uses",
        p: [
          "This website does not set cookies for analytics, advertising or profiling, and does not load trackers, social media plugins or third-party fonts. Fonts are served from our own domain.",
          "Because no non-essential cookies or similar technologies are used, there is no cookie banner and no consent is needed.",
        ],
      },
      {
        h: "If this changes",
        p: [
          "If we ever add analytics or other non-essential tools, we will update this notice first and ask for your consent before anything is stored on your device.",
          "Questions: hello@vyalo.it.",
        ],
      },
    ],
  },
  it: {
    title: "Informativa cookie",
    updated: "Ultimo aggiornamento: 20 dicembre 2026",
    intro: "Questo sito è fatto per funzionare senza tracciarti.",
    sections: [
      {
        h: "Cosa usa questo sito",
        p: [
          "Questo sito non imposta cookie di statistica, pubblicità o profilazione e non carica strumenti di tracciamento, plugin social o font di terze parti. I font sono serviti dal nostro dominio.",
          "Poiché non usiamo cookie o tecnologie simili non necessari, non mostriamo alcun banner e non serve alcun consenso.",
        ],
      },
      {
        h: "Se qualcosa cambia",
        p: [
          "Se in futuro aggiungeremo strumenti di statistica o altri strumenti non necessari, aggiorneremo prima questa informativa e chiederemo il tuo consenso prima di salvare qualsiasi cosa sul tuo dispositivo.",
          "Domande: hello@vyalo.it.",
        ],
      },
    ],
  },
};
