import type { Lang } from "../lib/site";

// Two voices (owner decision, 19 Dec 2026):
// - Visitors: simple, friendly words.
// - Hosts, partners, About: the owner-approved official wording, word for word
//   (VYALO_OFFICIAL_DESCRIPTION_20261215). Sentences may be cut, never rewritten.
//   Owner, 20 Dec 2026: mission gains the "trusted local intelligence" paragraph,
//   the founder line is rewritten (20+ years, North America, restaurant ownership;
//   no employer name) and "Where we are today" becomes "What's next".
// Never "concierge service" as the label; no user/revenue numbers; nothing
// planned described as live.

export const OFFICIAL = {
  en: {
    description: [
      "Vyalo is an innovative AI technology platform for tourism and hospitality.",
      "Through instant messaging, it connects visitors with verified local information, businesses and services, and automates the whole booking process with local operators.",
      "On top of large language models, Vyalo builds proprietary layers: a verified knowledge base, automatic accuracy checks on answers, emergency detection, QR-based context for each property, and booking management with integrated payments.",
      "It helps local operators digitalise their offer and is designed to scale from Cefalù to other destinations.",
    ],
    mission: [
      "Vyalo also has a mission: to raise the culture of customer service in tourism by bringing international hospitality standards to every operator, however small.",
      "As a trusted local intelligence service, Vyalo also does the filtering for its visitors: it brings forward verified, dependable businesses and clear, current information, and leaves behind the uncertain choices and the noise of online searches, so visitors can spend their limited time enjoying the very best of the destination.",
      "Immediate answers at any hour, in the visitor's language, with timely confirmations and updates: a level of service a single operator can hardly guarantee alone.",
      "Cefalù is the pilot destination; the goal is to extend this standard across Sicily and strengthen the region's competitiveness in international tourism.",
      "Vyalo grows out of its founder's more than 20 years in international hospitality, a career shaped by the customer-service culture of North America (Canada and the United States) and by restaurant ownership, and out of a clear motivation: to close the gap between what a traveller sees online and how a destination truly presents itself on the ground.",
    ],
    stage: [
      "Vyalo is building its European marketing campaign and preparing the launch of its first destination pilot in Cefalù, Sicily.",
    ],
  },
  it: {
    description: [
      "Vyalo è una piattaforma tecnologica innovativa basata sull'intelligenza artificiale per il turismo e l'ospitalità.",
      "Attraverso la messaggistica istantanea mette in contatto i visitatori con informazioni locali verificate, operatori e servizi del territorio, e automatizza l'intero processo di prenotazione con gli operatori locali.",
      "Sopra ai modelli linguistici di grandi dimensioni, Vyalo sviluppa livelli proprietari: base di conoscenza verificata, controllo automatico dell'accuratezza delle risposte, rilevamento delle situazioni di emergenza, accesso contestualizzato tramite QR per ogni alloggio e gestione delle prenotazioni con pagamenti integrati.",
      "Aiuta gli operatori locali a digitalizzare la propria offerta ed è progettata per estendersi da Cefalù ad altre destinazioni.",
    ],
    mission: [
      "Vyalo nasce anche con una missione: elevare la cultura del servizio al cliente nel turismo, portando standard di ospitalità internazionali a ogni operatore, anche il più piccolo.",
      "In quanto servizio di intelligenza locale affidabile, Vyalo seleziona per i suoi visitatori: mette in primo piano attività verificate e affidabili e informazioni chiare e aggiornate, lasciando da parte le scelte incerte e il rumore delle ricerche online, così che i visitatori possano dedicare il loro tempo, sempre limitato, a godersi il meglio della destinazione.",
      "Risposte immediate a qualsiasi ora, nella lingua del visitatore, con conferme e aggiornamenti puntuali: un livello di servizio che un singolo operatore difficilmente può garantire da solo.",
      "Cefalù è la destinazione pilota; l'obiettivo è estendere questo standard a tutta la Sicilia e rafforzare la competitività del territorio nel turismo internazionale.",
      "Vyalo nasce da oltre 20 anni di esperienza del suo fondatore nell'ospitalità internazionale, un percorso formatosi nella cultura del servizio al cliente del Nord America (Canada e Stati Uniti) e nella gestione di un proprio ristorante, e da una motivazione precisa: colmare la distanza tra ciò che un viaggiatore vede online e il modo in cui una destinazione si presenta davvero sul posto.",
    ],
    stage: [
      "Vyalo sta costruendo la sua campagna di marketing europea e prepara il lancio del suo primo progetto pilota di destinazione a Cefalù, in Sicilia.",
    ],
  },
} as const;

export type IconName = "fork" | "boat" | "car" | "dome" | "sun" | "help" | "shield" | "check" | "globe" | "chat" | "train" | "home" | "store";

export const HOME: Record<Lang, HomeCopy> = {
  en: {
    meta: {
      title: "Vyalo · Cefalù, one message away | Local guide on WhatsApp",
      description:
        "Vyalo is an AI technology platform for tourism and hospitality. Ask on WhatsApp, get verified local answers in your language and bookings confirmed by local businesses in Cefalù, Sicily.",
    },
    nav: {
      how: "How it works",
      ask: "What to ask",
      hosts: "Hosts",
      partners: "Businesses",
      about: "About",
      cta: "Get launch news",
      menu: "Menu",
      close: "Close menu",
      skip: "Skip to content",
      langLabel: "Language",
    },
    hero: {
      badge: "Coming soon to Cefalù, Sicily",
      title: "Cefalù, one message away",
      lead:
        "Ask Vyalo on WhatsApp where to eat tonight, book a boat for tomorrow or find a ride from the airport. It replies in your language, suggests only verified local partners and confirms the booking with them for you.",
      primary: "Tell me when it opens",
      secondary: "For hosts & local businesses",
      notes: ["No app to download", "Replies in your language", "Verified local partners"],
    },
    how: {
      eyebrow: "How it works",
      title: "As easy as texting a friend who lives here",
      steps: [
        {
          title: "Scan a Vyalo QR code at your stay or around town",
          body: "You'll find one where you're staying and at Vyalo points around town, from Cefalù train station to the counters of our partner businesses. It opens a WhatsApp chat straight away: no app, no sign-up. Scan your host's code and Vyalo already knows where you're staying.",
        },
        {
          title: "Ask in your own words",
          body: "Dinner for two by the sea, a boat for Saturday, a taxi to the station. Write it the way you'd say it.",
        },
        {
          title: "Vyalo arranges it with the locals",
          body: "It checks with the restaurant, skipper or driver and sends you their confirmation right in the chat.",
        },
      ],
    },
    points: {
      eyebrow: "Vyalo points",
      title: "From the moment you arrive, Vyalo is one scan away",
      lead: "Vyalo isn't tied to one hotel or one app. Look for the Vyalo point wherever you are in Cefalù: scan it, and the same chat follows you from the station to dinner.",
      stand: { scan: "Scan", chat: "Chat", book: "Book", caption: "Vyalo point" },
      items: [
        {
          icon: "train",
          title: "Cefalù train station",
          body: "Step off the train and scan the Vyalo point: a taxi to your stay, the walk to the old town or what's open right now, before you've left the station.",
        },
        {
          icon: "home",
          title: "Where you're staying",
          body: "Your host's code tells Vyalo where you're staying, so directions start from your door and your host is one message away.",
        },
        {
          icon: "store",
          title: "At partner counters",
          body: "Restaurants, shops and beach clubs keep a Vyalo point at the counter. Scan it while you wait and book tonight's table or tomorrow's boat.",
        },
      ],
    },
    ask: {
      eyebrow: "What you can ask",
      title: "Everything a great local host would know",
      items: [
        { icon: "fork", title: "Eat & drink", body: "Tables at verified restaurants, booked and confirmed for you." },
        { icon: "boat", title: "Boats & experiences", body: "Boat trips, cooking classes and wine tastings, with clear deposits and times." },
        { icon: "car", title: "Getting around", body: "Airport transfers and taxis, with the pickup point on a map." },
        { icon: "dome", title: "Explore Cefalù", body: "The Duomo, La Rocca, the medieval wash house and the best walks, explained simply." },
        { icon: "sun", title: "Days out", body: "Beaches and family days out, with how to get there and back." },
        {
          icon: "help",
          title: "When something goes wrong",
          body: "Online information and contact details are often outdated or wrong, and visitors can end up stranded when every minute counts. Vyalo gives you the most direct channel to the closest, most accurate help available, so no time is lost on dead ends.",
        },
      ],
    },
    demo: {
      eyebrow: "See it in action",
      title: "Real questions, real local answers",
      body: "Tap a scene to watch Vyalo book dinner, a boat, a family day out, an airport ride or a walk through the old town.",
    },
    trust: {
      eyebrow: "Why you can trust the answer",
      title: "Local knowledge you can rely on",
      items: [
        { icon: "shield", title: "Only verified partners", body: "Vyalo suggests only local businesses it has checked and works with directly, never random search results." },
        { icon: "check", title: "Answers checked for accuracy", body: "Facts come from a verified local knowledge base, and answers are checked automatically before they reach you." },
        { icon: "globe", title: "Your language, any hour", body: "Write in English, Italian or your own language, in the morning or at midnight." },
        { icon: "chat", title: "A real confirmation", body: "Bookings are confirmed by the business itself, and you see their reply in the chat." },
      ],
    },
    hosts: {
      eyebrow: "For hosts",
      title: "Give every guest a local expert, without answering every message yourself",
      official: [0, 1],
      points: [
        "A QR code for each property: guests scan it and Vyalo already knows where they are staying.",
        "Answers at any hour, in the guest's language, so fewer repeat questions reach your phone.",
        "Problems with the property still come to you: Vyalo gives guests your number and never replaces you.",
        "Nothing to install, for you or for your guests.",
      ],
      formTitle: "Register your property",
      formIntro: "Tell us about your place. We'll reply by email to plan the next steps together.",
    },
    partners: {
      eyebrow: "For local businesses",
      title: "Bookings from visitors, in a message you already know how to answer",
      official: [0, 3],
      points: [
        "Requests arrive on WhatsApp in Italian, with the date, time, number of people and name. You confirm with one reply.",
        "Vyalo works with a small, selected group of verified local businesses.",
        "A Vyalo point at your counter: a QR stand by the till or on the tables. Visitors who walk in ask Vyalo in their own language, so your staff stop answering the same questions in five languages.",
        "Your business becomes part of the Vyalo network across Cefalù, from the train station to your neighbours' counters, and Vyalo can suggest you to every visitor who asks for what you offer.",
        "Visitors arrive informed: your opening hours, deposits and how to reach you are explained before they come.",
        "Terms are agreed with each partner directly.",
      ],
      formTitle: "Become a partner",
      formIntro: "Restaurants, boats, experiences, transfers, beaches and shops in and around Cefalù.",
    },
    about: {
      eyebrow: "About Vyalo",
      title: "Technology for a more welcoming Cefalù",
      missionTitle: "Our mission",
      stageTitle: "What's next",
    },
    launch: {
      eyebrow: "Visiting Cefalù?",
      title: "Be the first to try Vyalo",
      body: "Vyalo is preparing its first destination pilot in Cefalù. Send us a quick email and we'll write once, when it opens.",
    },
    faq: {
      eyebrow: "Questions",
      title: "Good to know",
      items: [
        {
          q: "Do I need to download an app?",
          a: "No. Vyalo works inside WhatsApp, which you probably already have. Scan a Vyalo QR code, at your stay or at a Vyalo point around town, and start writing.",
        },
        {
          q: "Do I need to stay with a Vyalo host?",
          a: "No. Vyalo is for every visitor to Cefalù, wherever you're staying. Your host's code adds one thing: Vyalo knows where you're staying and can put you in touch with your host.",
        },
        {
          q: "When can I use it?",
          a: "Vyalo is preparing its first destination pilot in Cefalù. Join the launch list and we'll let you know as soon as it opens.",
        },
        {
          q: "Is Vyalo a person or AI?",
          a: "Vyalo is an AI technology platform built on large language models, with its own verified local knowledge and automatic accuracy checks on top. Bookings are confirmed by the real local businesses.",
        },
        {
          q: "Which places does Vyalo suggest?",
          a: "Only verified local partners: businesses Vyalo has checked and works with directly. If you ask about somewhere else, Vyalo tells you it isn't a verified partner and suggests a similar one that is.",
        },
        {
          q: "What about emergencies?",
          a: "If a message sounds like an emergency, Vyalo tells you to call 112, the European emergency number, straight away. Vyalo is not an emergency service.",
        },
      ],
    },
    email: {
      include: "Write to us and tell us:",
      details: {
        host: ["Your name and the name of your property", "The type of property and how many you have", "A phone number, if you'd like a call"],
        partner: ["Your name and your business name", "What you offer", "Your website or Instagram, if you have one"],
        launch: ["Your first name", "When you're visiting, if you know"],
      },
      button: { host: "Email us about your property", partner: "Email us about your business", launch: "Email me when Vyalo opens" },
      subject: { host: "Register my property with Vyalo", partner: "Become a Vyalo partner", launch: "Add me to the Vyalo launch list" },
      body: {
        host: "Hello Vyalo,\n\nName:\nProperty name:\nType of property:\nHow many properties:\nPhone (optional):\n\n",
        partner: "Hello Vyalo,\n\nName:\nBusiness name:\nWhat we offer:\nWebsite or Instagram (optional):\n\n",
        launch: "Hello Vyalo,\n\nPlease let me know when Vyalo opens.\n\nFirst name:\nVisiting (optional):\n",
      },
      or: "Or write to",
      note: { host: "We reply from this address to plan the next steps together.", partner: "We reply from this address to plan the next steps together.", launch: "We'll write once, when Vyalo opens." },
      privacy: "How we use your email: see the",
      privacyLink: "privacy notice",
    },
    footer: {
      tagline: "AI technology platform for tourism and hospitality. Pilot destination: Cefalù, Sicily.",
      privacy: "Privacy",
      cookies: "Cookies",
      contact: "Contact",
      rights: "Vyalo",
      top: "Back to top",
    },
  },
  it: {
    meta: {
      title: "Vyalo · Cefalù, a portata di messaggio | Guida locale su WhatsApp",
      description:
        "Vyalo è una piattaforma tecnologica basata sull'intelligenza artificiale per il turismo e l'ospitalità. Chiedi su WhatsApp e ricevi risposte locali verificate nella tua lingua e prenotazioni confermate dalle attività di Cefalù.",
    },
    nav: {
      how: "Come funziona",
      ask: "Cosa chiedere",
      hosts: "Host",
      partners: "Attività",
      about: "Chi siamo",
      cta: "Avvisami al lancio",
      menu: "Menu",
      close: "Chiudi il menu",
      skip: "Vai al contenuto",
      langLabel: "Lingua",
    },
    hero: {
      badge: "Presto a Cefalù, in Sicilia",
      title: "Cefalù, a portata di messaggio",
      lead:
        "Chiedi a Vyalo su WhatsApp dove cenare stasera, prenota una barca per domani o trova un transfer dall'aeroporto. Risponde nella tua lingua, propone solo partner locali verificati e conferma la prenotazione direttamente con loro.",
      primary: "Avvisami quando apre",
      secondary: "Per host e attività locali",
      notes: ["Nessuna app da scaricare", "Risponde nella tua lingua", "Solo partner locali verificati"],
    },
    how: {
      eyebrow: "Come funziona",
      title: "Semplice come scrivere a un amico che vive qui",
      steps: [
        {
          title: "Inquadra un QR code Vyalo nel tuo alloggio o in città",
          body: "Lo trovi dove alloggi e nei punti Vyalo in città, dalla stazione di Cefalù al bancone delle attività partner. Apre subito una chat WhatsApp: niente app, niente registrazione. Se inquadri quello del tuo host, Vyalo sa già dove alloggi.",
        },
        {
          title: "Chiedi con parole tue",
          body: "Una cena per due sul mare, una barca per sabato, un taxi per la stazione. Scrivi come parleresti.",
        },
        {
          title: "Vyalo si accorda con chi è del posto",
          body: "Sente il ristorante, lo skipper o l'autista e ti manda la loro conferma direttamente in chat.",
        },
      ],
    },
    points: {
      eyebrow: "Punti Vyalo",
      title: "Dal momento in cui arrivi, Vyalo è a portata di QR",
      lead: "Vyalo non è legato a un solo albergo o a un'app. Cerca il punto Vyalo ovunque tu sia a Cefalù: lo inquadri e la stessa chat ti accompagna dalla stazione fino a cena.",
      stand: { scan: "Inquadra", chat: "Chiedi", book: "Prenota", caption: "Punto Vyalo" },
      items: [
        {
          icon: "train",
          title: "Stazione di Cefalù",
          body: "Scendi dal treno e inquadra il punto Vyalo: un taxi per l'alloggio, la strada a piedi per il centro storico o cosa è aperto adesso, prima ancora di uscire dalla stazione.",
        },
        {
          icon: "home",
          title: "Dove alloggi",
          body: "Il QR code del tuo host dice a Vyalo dove alloggi: le indicazioni partono dalla tua porta e il tuo host è a un messaggio di distanza.",
        },
        {
          icon: "store",
          title: "Al bancone dei partner",
          body: "Ristoranti, negozi e lidi hanno un punto Vyalo al bancone. Lo inquadri mentre aspetti e prenoti il tavolo di stasera o la barca di domani.",
        },
      ],
    },
    ask: {
      eyebrow: "Cosa puoi chiedere",
      title: "Tutto ciò che saprebbe un ottimo padrone di casa del posto",
      items: [
        { icon: "fork", title: "Mangiare e bere", body: "Tavoli nei ristoranti verificati, prenotati e confermati per te." },
        { icon: "boat", title: "Barche ed esperienze", body: "Gite in barca, corsi di cucina e degustazioni di vino, con caparre e orari chiari." },
        { icon: "car", title: "Spostarsi", body: "Transfer dall'aeroporto e taxi, con il punto d'incontro sulla mappa." },
        { icon: "dome", title: "Scoprire Cefalù", body: "Il Duomo, la Rocca, il Lavatoio medievale e le passeggiate più belle, spiegati in modo semplice." },
        { icon: "sun", title: "Giornate fuori", body: "Spiagge e giornate in famiglia, con come arrivarci e tornare." },
        {
          icon: "help",
          title: "Se qualcosa va storto",
          body: "Le informazioni e i contatti online sono spesso datati o sbagliati, e chi visita può ritrovarsi bloccato proprio quando ogni minuto conta. Vyalo ti offre il canale più diretto verso l’aiuto più vicino e affidabile disponibile, senza perdere tempo in vicoli ciechi.",
        },
      ],
    },
    demo: {
      eyebrow: "Guardalo in azione",
      title: "Domande vere, risposte del posto",
      body: "Tocca una scena per vedere Vyalo prenotare una cena, una barca, una giornata in famiglia, un transfer o una passeggiata nel centro storico.",
    },
    trust: {
      eyebrow: "Perché puoi fidarti della risposta",
      title: "Conoscenza locale su cui contare",
      items: [
        { icon: "shield", title: "Solo partner verificati", body: "Vyalo propone solo attività locali che ha verificato e con cui collabora direttamente, mai risultati di ricerca a caso." },
        { icon: "check", title: "Risposte controllate", body: "Le informazioni vengono da una base di conoscenza locale verificata e le risposte sono controllate automaticamente prima di arrivarti." },
        { icon: "globe", title: "La tua lingua, a ogni ora", body: "Scrivi in italiano, in inglese o nella tua lingua, di mattina o a mezzanotte." },
        { icon: "chat", title: "Una conferma vera", body: "Le prenotazioni sono confermate dall'attività stessa e vedi la sua risposta in chat." },
      ],
    },
    hosts: {
      eyebrow: "Per host e strutture",
      title: "Un esperto locale per ogni ospite, senza dover rispondere tu a ogni messaggio",
      official: [0, 1],
      points: [
        "Un QR code per ogni struttura: l'ospite lo inquadra e Vyalo sa già dove alloggia.",
        "Risposte a ogni ora, nella lingua dell'ospite: meno domande ripetute arrivano sul tuo telefono.",
        "I problemi dell'alloggio restano a te: Vyalo dà all'ospite il tuo numero e non ti sostituisce mai.",
        "Niente da installare, né per te né per i tuoi ospiti.",
      ],
      formTitle: "Registra la tua struttura",
      formIntro: "Raccontaci la tua struttura. Ti risponderemo via email per organizzare insieme i prossimi passi.",
    },
    partners: {
      eyebrow: "Per le attività locali",
      title: "Prenotazioni dai visitatori, in un messaggio a cui sai già rispondere",
      official: [0, 3],
      points: [
        "Le richieste arrivano su WhatsApp in italiano, con data, ora, numero di persone e nome. Confermi con una sola risposta.",
        "Vyalo collabora con un gruppo ristretto e selezionato di attività locali verificate.",
        "Un punto Vyalo al tuo bancone: un espositore con QR code alla cassa o sui tavoli. Chi entra chiede a Vyalo nella sua lingua, e il tuo staff non deve più rispondere alle stesse domande in cinque lingue.",
        "La tua attività entra nella rete Vyalo di Cefalù, dalla stazione ai banconi dei tuoi vicini, e Vyalo può proporti a ogni visitatore che cerca ciò che offri.",
        "I visitatori arrivano informati: orari, caparre e come raggiungerti vengono spiegati prima.",
        "Le condizioni si concordano direttamente con ogni partner.",
      ],
      formTitle: "Diventa partner",
      formIntro: "Ristoranti, barche, esperienze, transfer, lidi e negozi a Cefalù e dintorni.",
    },
    about: {
      eyebrow: "Chi siamo",
      title: "Tecnologia per una Cefalù più accogliente",
      missionTitle: "La nostra missione",
      stageTitle: "Prossimi passi",
    },
    launch: {
      eyebrow: "In arrivo a Cefalù?",
      title: "Prova Vyalo per primo",
      body: "Vyalo prepara il suo primo progetto pilota di destinazione a Cefalù. Mandaci una breve email: ti scriveremo una volta sola, quando aprirà.",
    },
    faq: {
      eyebrow: "Domande",
      title: "Buono a sapersi",
      items: [
        {
          q: "Devo scaricare un'app?",
          a: "No. Vyalo funziona dentro WhatsApp, che probabilmente hai già. Inquadri un QR code Vyalo, nel tuo alloggio o in un punto Vyalo in città, e inizi a scrivere.",
        },
        {
          q: "Devo alloggiare da un host Vyalo?",
          a: "No. Vyalo è per tutti i visitatori di Cefalù, ovunque tu alloggi. Il QR code del tuo host aggiunge solo una cosa: Vyalo sa dove alloggi e può metterti in contatto con il tuo host.",
        },
        {
          q: "Quando potrò usarlo?",
          a: "Vyalo prepara il suo primo progetto pilota di destinazione a Cefalù. Iscriviti alla lista e ti avviseremo appena apre.",
        },
        {
          q: "Vyalo è una persona o un'intelligenza artificiale?",
          a: "Vyalo è una piattaforma tecnologica basata sull'intelligenza artificiale: usa modelli linguistici di grandi dimensioni, con sopra la propria conoscenza locale verificata e controlli automatici dell'accuratezza. Le prenotazioni sono confermate dalle vere attività del posto.",
        },
        {
          q: "Quali posti propone Vyalo?",
          a: "Solo partner locali verificati: attività che Vyalo ha verificato e con cui collabora direttamente. Se chiedi di un altro posto, Vyalo ti dice che non è un partner verificato e te ne propone uno simile che lo è.",
        },
        {
          q: "E in caso di emergenza?",
          a: "Se un messaggio sembra un'emergenza, Vyalo ti dice subito di chiamare il 112, il numero unico di emergenza europeo. Vyalo non è un servizio di emergenza.",
        },
      ],
    },
    email: {
      include: "Scrivici e raccontaci:",
      details: {
        host: ["Il tuo nome e il nome della struttura", "Il tipo di struttura e quante ne gestisci", "Un numero di telefono, se preferisci una chiamata"],
        partner: ["Il tuo nome e il nome dell'attività", "Cosa offri", "Il sito web o Instagram, se ce l'hai"],
        launch: ["Il tuo nome", "Quando verrai, se lo sai già"],
      },
      button: { host: "Scrivici per la tua struttura", partner: "Scrivici per la tua attività", launch: "Avvisami quando Vyalo apre" },
      subject: { host: "Registrare la mia struttura su Vyalo", partner: "Diventare partner di Vyalo", launch: "Iscrivimi alla lista di lancio di Vyalo" },
      body: {
        host: "Ciao Vyalo,\n\nNome:\nNome della struttura:\nTipo di struttura:\nNumero di strutture:\nTelefono (facoltativo):\n\n",
        partner: "Ciao Vyalo,\n\nNome:\nNome dell'attività:\nCosa offriamo:\nSito web o Instagram (facoltativo):\n\n",
        launch: "Ciao Vyalo,\n\nAvvisatemi quando Vyalo apre.\n\nNome:\nPeriodo della visita (facoltativo):\n",
      },
      or: "Oppure scrivi a",
      note: { host: "Ti risponderemo da questo indirizzo per organizzare insieme i prossimi passi.", partner: "Ti risponderemo da questo indirizzo per organizzare insieme i prossimi passi.", launch: "Ti scriveremo una volta sola, quando Vyalo aprirà." },
      privacy: "Come usiamo la tua email: vedi l'",
      privacyLink: "informativa privacy",
    },
    footer: {
      tagline: "Piattaforma tecnologica basata sull'intelligenza artificiale per il turismo e l'ospitalità. Destinazione pilota: Cefalù, Sicilia.",
      privacy: "Privacy",
      cookies: "Cookie",
      contact: "Contatti",
      rights: "Vyalo",
      top: "Torna su",
    },
  },
};

type Item = { icon: IconName; title: string; body: string };
export type LeadKind = "host" | "partner" | "launch";

export type HomeCopy = {
  meta: { title: string; description: string };
  nav: Record<"how" | "ask" | "hosts" | "partners" | "about" | "cta" | "menu" | "close" | "skip" | "langLabel", string>;
  hero: { badge: string; title: string; lead: string; primary: string; secondary: string; notes: string[] };
  how: { eyebrow: string; title: string; steps: { title: string; body: string }[] };
  points: { eyebrow: string; title: string; lead: string; stand: Record<"scan" | "chat" | "book" | "caption", string>; items: Item[] };
  ask: { eyebrow: string; title: string; items: Item[] };
  demo: { eyebrow: string; title: string; body: string };
  trust: { eyebrow: string; title: string; items: Item[] };
  hosts: { eyebrow: string; title: string; official: number[]; points: string[]; formTitle: string; formIntro: string };
  partners: { eyebrow: string; title: string; official: number[]; points: string[]; formTitle: string; formIntro: string };
  about: { eyebrow: string; title: string; missionTitle: string; stageTitle: string };
  launch: { eyebrow: string; title: string; body: string };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  email: {
    include: string;
    details: Record<LeadKind, string[]>;
    button: Record<LeadKind, string>;
    subject: Record<LeadKind, string>;
    body: Record<LeadKind, string>;
    or: string;
    note: Record<LeadKind, string>;
    privacy: string;
    privacyLink: string;
  };
  footer: { tagline: string; privacy: string; cookies: string; contact: string; rights: string; top: string };
};
