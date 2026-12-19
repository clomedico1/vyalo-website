import type { Metadata } from "next";
import { LegalPage } from "../../../../components/site/LegalPage";
import { COOKIES } from "../../../../content/legal";
import { alternatesFor } from "../../../../lib/site";

export const metadata: Metadata = {
  title: COOKIES.it.title,
  alternates: alternatesFor("/cookies", "it"),
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage lang="it" doc={COOKIES.it} path="/cookies" />;
}
