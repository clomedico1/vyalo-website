import type { Metadata } from "next";
import { LegalPage } from "../../../components/site/LegalPage";
import { PRIVACY } from "../../../content/legal";
import { alternatesFor } from "../../../lib/site";

export const metadata: Metadata = {
  title: PRIVACY.en.title,
  alternates: alternatesFor("/privacy", "en"),
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage lang="en" doc={PRIVACY.en} path="/privacy" />;
}
