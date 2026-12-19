import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Lang } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

const TEXT = {
  en: {
    title: "Cefalù, one message away",
    sub: "Ask on WhatsApp. Verified local partners, your language, bookings confirmed for you.",
    me: "Dinner for 2 tonight, by the sea?",
    bot: "Booked for 20:30. The restaurant just confirmed.",
    badge: "Coming soon",
  },
  it: {
    title: "Cefalù, a portata di messaggio",
    sub: "Chiedi su WhatsApp. Partner locali verificati, la tua lingua, prenotazioni confermate per te.",
    me: "Cena per 2 stasera, sul mare?",
    bot: "Prenotato per le 20:30. Il ristorante ha appena confermato.",
    badge: "In arrivo",
  },
} as const;

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export async function renderOg(lang: Lang) {
  const t = TEXT[lang];
  const [display, body] = await Promise.all([font("inter-tight", "inter-tight-latin-800-normal.woff"), font("inter", "inter-latin-500-normal.woff")]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(160deg, #fbfaf6 0%, #f4efe4 100%)",
          fontFamily: "Inter",
          color: "#0e1411",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -160, width: 640, height: 640, borderRadius: 640, background: "rgba(47,163,90,0.10)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "flex-end", fontFamily: "Inter Tight", fontSize: 76, letterSpacing: -4, lineHeight: 0.9 }}>
              vyalo
              <div style={{ width: 16, height: 16, borderRadius: 16, background: "#2fa35a", marginLeft: 4, marginBottom: 8, display: "flex" }} />
            </div>
            <div style={{ fontSize: 24, letterSpacing: 0.5, color: "#5b6761", marginTop: 14, display: "flex" }}>Trusted Local Intelligence</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, color: "#15703a", background: "white", border: "1px solid rgba(47,163,90,0.25)", borderRadius: 999, padding: "10px 22px" }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#2fa35a", display: "flex" }} />
            {t.badge}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
            <div style={{ display: "flex", flexWrap: "wrap", fontFamily: "Inter Tight", fontSize: 76, letterSpacing: -3.5, lineHeight: 0.98 }}>
              {t.title.split(" ").map((word, i, all) => (
                <div key={i} style={{ display: "flex", marginRight: i === all.length - 1 ? 0 : 20 }}>
                  {word}
                  {i === all.length - 1 && <span style={{ color: "#2fa35a" }}>.</span>}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 26, lineHeight: 1.4, color: "#2c3631", marginTop: 22 }}>{t.sub}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 380 }}>
            <div style={{ display: "flex", alignSelf: "flex-end", background: "#d9fdd3", borderRadius: 22, padding: "16px 20px", fontSize: 22, boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>{t.me}</div>
            <div style={{ display: "flex", alignSelf: "flex-start", background: "white", borderRadius: 22, padding: "16px 20px", fontSize: 22, boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>{t.bot}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter Tight", data: display, weight: 800, style: "normal" },
        { name: "Inter", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
