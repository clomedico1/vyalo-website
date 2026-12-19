import type React from "react";
import type { Metadata, Viewport } from "next";
import "../globals.css";
import { inter, interTight } from "../../lib/fonts";
import { HOME } from "../../content/home";
import { alternatesFor, SITE_URL } from "../../lib/site";

const c = HOME.en;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: c.meta.title, template: "%s · Vyalo" },
  description: c.meta.description,
  applicationName: "Vyalo",
  alternates: alternatesFor("/", "en"),
  openGraph: { type: "website", siteName: "Vyalo", locale: "en_GB", url: "/", title: c.meta.title, description: c.meta.description },
  twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#fbfaf6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
