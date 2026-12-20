// Vyalo phone demo — conversation scripts.
//
// Every scene mirrors how the real Vyalo behaves today:
// - the welcome and MAIN MENU are Vyalo's own wording (numbered, emoji shown);
// - only verified Vyalo partners are ever suggested;
// - bookings are requests that the partner itself confirms (never instant);
// - Vyalo answers in the language the guest writes in (Italian or English).
// Times, names and party sizes are illustrative; the page labels this a demo.

export type Lang = "en" | "it";

export type CardKind = "partner" | "location" | "payment" | "website";

export type Step =
  | { t: "me"; text: string; after?: number }
  | { t: "bot"; text: string; think?: number; after?: number }
  | {
      t: "card";
      from: "me" | "bot";
      kind: CardKind;
      title: string;
      subtitle: string;
      meta?: string;
      action?: string;
      art?: "sea" | "courtyard" | "boat" | "waterpark";
      after?: number;
    }
  | { t: "skip"; label: string }
  | { t: "notify"; body: string }
  | { t: "insight"; icon: string; text: string };

export type Scene = {
  id: string;
  icon: string;
  tab: string;
  start: string; // clock at the start of the scene, "HH:MM"
  phoneLang: Lang; // language of the phone UI (the guest's own phone)
  steps: Step[];
};

const MENU_EN =
  "*MAIN MENU*\n\n" +
  "1. 🍝  Restaurants\n" +
  "2. ⛵  Experiences\n" +
  "3. 🚕  Transport\n" +
  "4. 🏛  Explore Cefalù\n" +
  "5. 💡  Useful local information\n" +
  "6. 🛏  Stay in Cefalù\n" +
  "7. 🆘  Help & emergencies\n\n" +
  "👉 Choose a topic from the menu, or simply type what you need.";

const MENU_IT =
  "*MENU PRINCIPALE*\n\n" +
  "1. 🍝  Ristoranti\n" +
  "2. ⛵  Esperienze\n" +
  "3. 🚕  Trasporti\n" +
  "4. 🏛  Esplora Cefalù\n" +
  "5. 💡  Informazioni utili\n" +
  "6. 🛏  Soggiornare a Cefalù\n" +
  "7. 🆘  Aiuto ed emergenze\n\n" +
  "👉 Scegli un argomento dal menu, oppure scrivi semplicemente di cosa hai bisogno.";

// ── Shared scenes (the guest writes in the other language) ──────────────

const BOAT_IN_ITALIAN: Omit<Scene, "tab"> = {
  id: "boat",
  icon: "⛵",
  start: "10:05",
  phoneLang: "it",
  steps: [
    { t: "insight", icon: "🇮🇹", text: "" },
    { t: "me", text: "Ciao! Domani vorremmo fare un giro in barca, siamo in 4 ⛵" },
    {
      t: "bot",
      text:
        "Che bella idea! ⛵ Il nostro partner verificato *Rent Boat Cefalù Tours* organizza escursioni in barca lungo la costa di Cefalù.\n\n" +
        "Preferite la *mattina* o il *pomeriggio*?",
    },
    { t: "me", text: "Mattina!" },
    {
      t: "bot",
      text:
        "Perfetto! 📨 Chiedo a *Rent Boat Cefalù Tours* la disponibilità per 4 persone, domani mattina.\n\n" +
        "Ti scrivo qui appena rispondono.",
    },
    { t: "skip", label: "12 minuti dopo" },
    { t: "notify", body: "⛵ Rent Boat Cefalù Tours ha risposto alla tua richiesta" },
    {
      t: "bot",
      think: 900,
      text:
        "⛵ *Rent Boat Cefalù Tours* ha risposto!\n\n" +
        "🗓 Domani alle 9:30\n" +
        "👥 4 persone\n" +
        "✅ Disponibile\n\n" +
        "Per bloccare la barca basta un acconto. Ti mando il link sicuro? 🔒",
    },
    { t: "me", text: "Sì, grazie!" },
    {
      t: "card",
      from: "bot",
      kind: "payment",
      title: "Acconto · Giro in barca",
      subtitle: "Rent Boat Cefalù Tours · domani 9:30",
      meta: "book.vyalo.it",
      action: "Paga l’acconto in modo sicuro",
    },
  ],
};

const BOAT_IN_ENGLISH: Omit<Scene, "tab"> = {
  id: "boat",
  icon: "⛵",
  start: "10:05",
  phoneLang: "en",
  steps: [
    { t: "insight", icon: "🇬🇧", text: "" },
    { t: "me", text: "Hi! We'd love a boat trip tomorrow, there are 4 of us ⛵" },
    {
      t: "bot",
      text:
        "What a lovely idea! ⛵ Our verified partner *Rent Boat Cefalù Tours* runs boat trips along the Cefalù coastline.\n\n" +
        "Would you prefer the *morning* or the *afternoon*?",
    },
    { t: "me", text: "Morning!" },
    {
      t: "bot",
      text:
        "Perfect! 📨 I'm asking *Rent Boat Cefalù Tours* about availability for 4 people tomorrow morning.\n\n" +
        "I'll message you here as soon as they reply.",
    },
    { t: "skip", label: "12 minutes later" },
    { t: "notify", body: "⛵ Rent Boat Cefalù Tours replied to your request" },
    {
      t: "bot",
      think: 900,
      text:
        "⛵ *Rent Boat Cefalù Tours* replied!\n\n" +
        "🗓 Tomorrow at 9:30\n" +
        "👥 4 people\n" +
        "✅ Available\n\n" +
        "A small deposit locks in the boat. Shall I send you the secure link? 🔒",
    },
    { t: "me", text: "Yes please!" },
    {
      t: "card",
      from: "bot",
      kind: "payment",
      title: "Deposit · Boat trip",
      subtitle: "Rent Boat Cefalù Tours · tomorrow 9:30",
      meta: "book.vyalo.it",
      action: "Pay deposit securely",
    },
  ],
};

// ── English site ────────────────────────────────────────────────────────

const EN: Scene[] = [
  {
    id: "dinner",
    icon: "🍝",
    tab: "Dinner",
    start: "19:12",
    phoneLang: "en",
    steps: [
      { t: "me", text: "Hi! 👋", after: 400 },
      {
        t: "bot",
        think: 1300,
        text:
          "👋 *Ciao, welcome to Vyalo!*\nYour personal local concierge in Cefalù.\n\n" +
          "✨ Skip the endless searching. I only suggest verified, quality places and services, and I can book them for you.\n\n" +
          MENU_EN,
        after: 1800,
      },
      { t: "insight", icon: "💬", text: "Tap a number, or just say what you need" },
      { t: "me", text: "Romantic dinner for 2 tonight? Great seafood and good wine 🍷" },
      {
        t: "bot",
        think: 2100,
        text:
          "Lovely! 🌙 For a romantic seafood dinner with a real wine focus, I'd go for:\n\n" +
          "🍷 *La Galleria*\nIn the heart of the old town: creative Sicilian seafood, wine, art and culture under one roof.\n\n" +
          "Shall I ask them for a table for 2 tonight? What time suits you?",
        after: 600,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "courtyard",
        title: "La Galleria",
        subtitle: "Seafood, wine & art · Cefalù",
        meta: "✓ Vyalo verified partner",
      },
      { t: "insight", icon: "✓", text: "Only verified local partners. Never ads." },
      { t: "me", text: "8:30 would be perfect! Name's Emma" },
      {
        t: "bot",
        text:
          "Perfect, Emma. 📨 I've sent your request to *La Galleria*:\n\n" +
          "🍽 Table for 2\n🕣 Tonight, 20:30\n\n" +
          "I'll message you here the moment they reply.",
      },
      { t: "insight", icon: "📨", text: "Vyalo asks the restaurant for you" },
      { t: "skip", label: "6 minutes later" },
      { t: "notify", body: "✅ La Galleria confirmed your table for 20:30" },
      {
        t: "bot",
        think: 800,
        text:
          "✅ *Confirmed by La Galleria!*\n\n" +
          "🍽 Table for 2 · tonight 20:30\n" +
          "👤 Emma\n" +
          "📍 Via XXV Novembre 22/24\n\n" +
          "Buon appetito! 🍷",
      },
      { t: "insight", icon: "✅", text: "A real confirmation, from the real restaurant" },
      { t: "me", text: "Amazing, grazie!! 🙌" },
    ],
  },
  {
    ...BOAT_IN_ITALIAN,
    tab: "In Italian",
    steps: BOAT_IN_ITALIAN.steps.map((s) =>
      s.t === "insight" ? { ...s, text: "Writes in Italian? Vyalo replies in Italian." } : s
    ),
  },
  {
    id: "family",
    icon: "🌊",
    tab: "Family",
    start: "09:05",
    phoneLang: "en",
    steps: [
      { t: "me", text: "Hi! We have two kids, aged 10 and 12. What activities are there for them?" },
      {
        t: "bot",
        think: 2100,
        text:
          "Great ages for a fun day! 💦 My top pick is *Acqua Verde Cefalù*, a big outdoor waterpark just outside town:\n\n" +
          "🌊 A wave pool and the 98-metre *Canyon River* slide\n" +
          "🎢 The *Adrenaline Zone* (Inverter, Vortex, Space Bowl), perfect for brave 10- and 12-year-olds\n" +
          "☀️ Sunbeds, food and lifeguards everywhere, so parents can relax too\n\n" +
          "Open every day in summer, 9:30–18:30.",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "waterpark",
        title: "Acqua Verde Cefalù",
        subtitle: "Waterpark · Costa Verde",
        meta: "✓ Vyalo verified partner",
        after: 900,
      },
      { t: "insight", icon: "🧒", text: "Answers for your family, not a generic list" },
      {
        t: "bot",
        think: 1200,
        text:
          "🚌 No car needed: the *Sommatinese* shuttle runs between Cefalù and the park, from the stop by the train station (Via Aldo Moro).\n\n" +
          "It runs twice a day:\n🕤 *9:30* from Cefalù to the park\n🕠 *17:30* from the park back to Cefalù",
      },
      { t: "insight", icon: "🚌", text: "Even how to get there" },
      { t: "me", text: "Perfect, the kids will love it! We'd like to go 🙌" },
      {
        t: "bot",
        text:
          "Wonderful, have a splash! 🎉 You can buy your entrance tickets on the official Acqua Verde website 👇\n\n" +
          "Tip: bring swimwear, towels, sunscreen and water shoes. A locker is handy for phones and wallets. 🔒",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "website",
        art: "waterpark",
        title: "Acqua Verde Cefalù",
        subtitle: "Official website · Entrance tickets",
        meta: "acquaverdecefalu.it",
      },
      { t: "insight", icon: "✨", text: "A whole family day, sorted in one chat" },
    ],
  },
  {
    id: "airport",
    icon: "✈️",
    tab: "Airport",
    start: "21:47",
    phoneLang: "en",
    steps: [
      {
        t: "me",
        text: "Can you get us a taxi to Palermo airport on Friday at 6am? 3 of us, 3 big suitcases",
      },
      {
        t: "bot",
        think: 1900,
        text:
          "Of course! ✈️ Here's what I have:\n\n" +
          "🚕 Cefalù → Palermo Airport\n" +
          "🗓 Friday · 06:00\n" +
          "👥 3 people · 🧳 3 large suitcases\n\n" +
          "Where should the driver pick you up? You can share your location 📍",
      },
      { t: "insight", icon: "🧠", text: "One sentence. Every detail understood." },
      {
        t: "card",
        from: "me",
        kind: "location",
        title: "Current location",
        subtitle: "Cefalù · old town",
        after: 900,
      },
      {
        t: "bot",
        text:
          "Got it 📍 I'm sending this to our verified partner driver now. I'll confirm here as soon as they accept.",
      },
      { t: "skip", label: "4 minutes later" },
      { t: "notify", body: "🚕 Your driver accepted Friday's airport transfer" },
      {
        t: "bot",
        think: 800,
        text:
          "✅ *Your driver accepted!*\n\n" +
          "🗓 Friday · 06:00, from your location\n" +
          "✈️ Palermo Airport\n" +
          "👥 3 people · 🧳 3 suitcases\n\n" +
          "Buon viaggio! 🌅",
      },
      { t: "insight", icon: "🚕", text: "Trusted local drivers, confirmed in minutes" },
    ],
  },
  {
    id: "explore",
    icon: "🏛",
    tab: "Explore",
    start: "08:20",
    phoneLang: "en",
    steps: [
      { t: "me", text: "We only have this morning in Cefalù. What shouldn't we miss?" },
      {
        t: "bot",
        think: 2200,
        text:
          "A perfect morning! ☀️ Here's my plan:\n\n" +
          "1. ⛪  *The Duomo*: the Norman cathedral, a UNESCO World Heritage site with golden Byzantine mosaics. Go early, before the crowds.\n" +
          "2. 🫧  *Lavatoio Medievale*: the medieval wash-house, a short walk away.\n" +
          "3. 🌊  *The seafront*: a slow walk along the lungomare and the old harbour.\n\n" +
          "Feeling active? *La Rocca* rewards you with views over the whole coast. Bring water! 🥾",
        after: 2600,
      },
      { t: "insight", icon: "📍", text: "Like texting a friend who lives in Cefalù" },
      { t: "me", text: "Love it. And lunch near the Duomo after?" },
      {
        t: "bot",
        text:
          "A short walk from the Duomo, our verified partner *Cortile Pepe* serves modern Sicilian cooking in an old stone courtyard. 🍋\n\n" +
          "Want me to ask them for a table?",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "courtyard",
        title: "Cortile Pepe",
        subtitle: "Modern Sicilian · Historic centre",
        meta: "✓ Vyalo verified partner",
      },
      { t: "me", text: "Yes please! 1pm, 2 people 🙏" },
      {
        t: "bot",
        text: "📨 On it! Request sent to *Cortile Pepe* for 2 at 13:00. I'll let you know as soon as they confirm.",
      },
      { t: "insight", icon: "✨", text: "From sightseeing to a table, in one chat" },
    ],
  },
];

// ── Italian site ────────────────────────────────────────────────────────

const IT: Scene[] = [
  {
    id: "dinner",
    icon: "🍝",
    tab: "Cena",
    start: "19:12",
    phoneLang: "it",
    steps: [
      { t: "me", text: "Ciao! 👋", after: 400 },
      {
        t: "bot",
        think: 1300,
        text:
          "👋 *Ciao, benvenuto su Vyalo!*\nIl tuo concierge locale personale a Cefalù.\n\n" +
          "✨ Basta ricerche infinite. Ti propongo solo posti e servizi verificati e di qualità, e posso prenotarli per te.\n\n" +
          MENU_IT,
        after: 1800,
      },
      { t: "insight", icon: "💬", text: "Scegli un numero, o scrivi semplicemente cosa ti serve" },
      { t: "me", text: "Cena romantica per 2 stasera? Ottimo pesce e buon vino 🍷" },
      {
        t: "bot",
        think: 2100,
        text:
          "Ottima idea! 🌙 Per una cena romantica di pesce, con un vero occhio per il vino, ti consiglio:\n\n" +
          "🍷 *La Galleria*\nNel cuore del centro storico: pesce siciliano creativo, vino, arte e cultura sotto lo stesso tetto.\n\n" +
          "Chiedo un tavolo per 2 stasera? A che ora preferisci?",
        after: 600,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "courtyard",
        title: "La Galleria",
        subtitle: "Pesce, vino e arte · Cefalù",
        meta: "✓ Partner verificato Vyalo",
      },
      { t: "insight", icon: "✓", text: "Solo partner locali verificati. Mai pubblicità." },
      { t: "me", text: "Alle 20:30 sarebbe perfetto! A nome Giulia" },
      {
        t: "bot",
        text:
          "Perfetto, Giulia. 📨 Ho inviato la tua richiesta a *La Galleria*:\n\n" +
          "🍽 Tavolo per 2\n🕣 Stasera, 20:30\n\n" +
          "Ti scrivo qui appena rispondono.",
      },
      { t: "insight", icon: "📨", text: "Vyalo contatta il ristorante per te" },
      { t: "skip", label: "6 minuti dopo" },
      { t: "notify", body: "✅ La Galleria ha confermato il tuo tavolo per le 20:30" },
      {
        t: "bot",
        think: 800,
        text:
          "✅ *Confermato da La Galleria!*\n\n" +
          "🍽 Tavolo per 2 · stasera 20:30\n" +
          "👤 Giulia\n" +
          "📍 Via XXV Novembre 22/24\n\n" +
          "Buon appetito! 🍷",
      },
      { t: "insight", icon: "✅", text: "Una conferma vera, dal ristorante vero" },
      { t: "me", text: "Fantastico, grazie!! 🙌" },
    ],
  },
  {
    ...BOAT_IN_ENGLISH,
    tab: "In inglese",
    steps: BOAT_IN_ENGLISH.steps.map((s) =>
      s.t === "insight" ? { ...s, text: "Scrive in inglese? Vyalo risponde in inglese." } : s
    ),
  },
  {
    id: "family",
    icon: "🌊",
    tab: "Famiglia",
    start: "09:05",
    phoneLang: "it",
    steps: [
      { t: "me", text: "Ciao! Abbiamo due bambini di 10 e 12 anni. Che attività ci sono per loro?" },
      {
        t: "bot",
        think: 2100,
        text:
          "Età perfette per divertirsi! 💦 Il mio consiglio è *Acqua Verde Cefalù*, un grande parco acquatico all'aperto appena fuori città:\n\n" +
          "🌊 Una piscina a onde e lo scivolo *Canyon River* di 98 metri\n" +
          "🎢 L'*Adrenaline Zone* (Inverter, Vortex, Space Bowl), perfetta per ragazzi coraggiosi di 10 e 12 anni\n" +
          "☀️ Lettini, cibo e bagnini ovunque, così anche i genitori si rilassano\n\n" +
          "Aperto tutti i giorni in estate, 9:30–18:30.",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "waterpark",
        title: "Acqua Verde Cefalù",
        subtitle: "Parco acquatico · Costa Verde",
        meta: "✓ Partner verificato Vyalo",
        after: 900,
      },
      { t: "insight", icon: "🧒", text: "Risposte pensate per la tua famiglia, non una lista qualsiasi" },
      {
        t: "bot",
        think: 1200,
        text:
          "🚌 Niente auto? Nessun problema: la navetta *Sommatinese* collega Cefalù al parco, dalla fermata vicino alla stazione (Via Aldo Moro).\n\n" +
          "Fa due corse al giorno:\n🕤 *9:30* da Cefalù al parco\n🕠 *17:30* dal parco a Cefalù",
      },
      { t: "insight", icon: "🚌", text: "Anche come arrivarci" },
      { t: "me", text: "Perfetto, i ragazzi saranno felicissimi! Ci andiamo 🙌" },
      {
        t: "bot",
        text:
          "Fantastico, buon divertimento! 🎉 I biglietti d'ingresso si comprano sul sito ufficiale di Acqua Verde 👇\n\n" +
          "Consiglio: costume, asciugamani, crema solare e scarpette da acqua. Un armadietto è comodo per telefoni e portafogli. 🔒",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "website",
        art: "waterpark",
        title: "Acqua Verde Cefalù",
        subtitle: "Sito ufficiale · Biglietti d'ingresso",
        meta: "acquaverdecefalu.it",
      },
      { t: "insight", icon: "✨", text: "Una giornata in famiglia, organizzata in un'unica chat" },
    ],
  },
  {
    id: "airport",
    icon: "✈️",
    tab: "Aeroporto",
    start: "21:47",
    phoneLang: "it",
    steps: [
      {
        t: "me",
        text: "Mi trovi un taxi per l'aeroporto di Palermo venerdì alle 6? Siamo in 3 con 3 valigie grandi",
      },
      {
        t: "bot",
        think: 1900,
        text:
          "Certo! ✈️ Ecco cosa ho capito:\n\n" +
          "🚕 Cefalù → Aeroporto di Palermo\n" +
          "🗓 Venerdì · 06:00\n" +
          "👥 3 persone · 🧳 3 valigie grandi\n\n" +
          "Dove passa a prenderti l'autista? Puoi condividere la tua posizione 📍",
      },
      { t: "insight", icon: "🧠", text: "Una frase. Ogni dettaglio capito." },
      {
        t: "card",
        from: "me",
        kind: "location",
        title: "Posizione attuale",
        subtitle: "Cefalù · centro storico",
        after: 900,
      },
      {
        t: "bot",
        text:
          "Ricevuto 📍 Invio subito la richiesta al nostro autista partner verificato. Ti confermo qui appena accetta.",
      },
      { t: "skip", label: "4 minuti dopo" },
      { t: "notify", body: "🚕 L'autista ha accettato il transfer di venerdì" },
      {
        t: "bot",
        think: 800,
        text:
          "✅ *L'autista ha accettato!*\n\n" +
          "🗓 Venerdì · 06:00, dalla tua posizione\n" +
          "✈️ Aeroporto di Palermo\n" +
          "👥 3 persone · 🧳 3 valigie\n\n" +
          "Buon viaggio! 🌅",
      },
      { t: "insight", icon: "🚕", text: "Autisti locali di fiducia, confermati in pochi minuti" },
    ],
  },
  {
    id: "explore",
    icon: "🏛",
    tab: "Esplora",
    start: "08:20",
    phoneLang: "it",
    steps: [
      { t: "me", text: "Abbiamo solo stamattina a Cefalù. Cosa non dobbiamo perderci?" },
      {
        t: "bot",
        think: 2200,
        text:
          "Una mattina perfetta! ☀️ Ecco il mio piano:\n\n" +
          "1. ⛪  *Il Duomo*: la cattedrale normanna, patrimonio UNESCO, con i mosaici bizantini dorati. Andateci presto, prima della folla.\n" +
          "2. 🫧  *Il Lavatoio Medievale*: a pochi passi, un angolo unico del centro storico.\n" +
          "3. 🌊  *Il lungomare*: una passeggiata lenta fino al porto vecchio.\n\n" +
          "Vi sentite sportivi? *La Rocca* regala una vista su tutta la costa. Portate acqua! 🥾",
        after: 2600,
      },
      { t: "insight", icon: "📍", text: "Come scrivere a un amico che vive a Cefalù" },
      { t: "me", text: "Bellissimo. E per pranzo vicino al Duomo?" },
      {
        t: "bot",
        text:
          "A pochi passi dal Duomo, il nostro partner verificato *Cortile Pepe* propone cucina siciliana moderna in un antico cortile in pietra. 🍋\n\n" +
          "Vuoi che chieda un tavolo?",
        after: 500,
      },
      {
        t: "card",
        from: "bot",
        kind: "partner",
        art: "courtyard",
        title: "Cortile Pepe",
        subtitle: "Siciliana moderna · Centro storico",
        meta: "✓ Partner verificato Vyalo",
      },
      { t: "me", text: "Sì, grazie! Alle 13, in 2 🙏" },
      {
        t: "bot",
        text: "📨 Fatto! Richiesta inviata a *Cortile Pepe* per 2 alle 13:00. Ti avviso appena confermano.",
      },
      { t: "insight", icon: "✨", text: "Dalla visita al tavolo, in un'unica chat" },
    ],
  },
];

export const SCENES: Record<Lang, Scene[]> = { en: EN, it: IT };

export const PHONE_UI: Record<
  Lang,
  { today: string; online: string; typing: string; message: string; now: string }
> = {
  en: { today: "Today", online: "online", typing: "typing…", message: "Message", now: "now" },
  it: { today: "Oggi", online: "online", typing: "sta scrivendo…", message: "Messaggio", now: "ora" },
};

export const SITE_UI: Record<
  Lang,
  { demoLabel: string; pause: string; play: string; replay: string; aria: string }
> = {
  en: {
    demoLabel: "Demo conversation · Vyalo on WhatsApp",
    pause: "Pause demo",
    play: "Play demo",
    replay: "Replay",
    aria: "Animated demo of a WhatsApp conversation with Vyalo",
  },
  it: {
    demoLabel: "Conversazione dimostrativa · Vyalo su WhatsApp",
    pause: "Metti in pausa",
    play: "Avvia la demo",
    replay: "Riguarda",
    aria: "Demo animata di una conversazione WhatsApp con Vyalo",
  },
};
