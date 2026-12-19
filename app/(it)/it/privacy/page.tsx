import type { Metadata } from "next";
import { LegalPage } from "../../../../components/site/LegalPage";
import { PRIVACY } from "../../../../content/legal";
import { alternatesFor } from "../../../../lib/site";

export const metadata: Metadata = {
  title: PRIVACY.it.title,
  alternates: alternatesFor("/privacy", "it"),
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage lang="it" doc={PRIVACY.it} path="/privacy" />;
}
