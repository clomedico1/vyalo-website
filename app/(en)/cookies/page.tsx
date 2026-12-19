import type { Metadata } from "next";
import { LegalPage } from "../../../components/site/LegalPage";
import { COOKIES } from "../../../content/legal";
import { alternatesFor } from "../../../lib/site";

export const metadata: Metadata = {
  title: COOKIES.en.title,
  alternates: alternatesFor("/cookies", "en"),
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage lang="en" doc={COOKIES.en} path="/cookies" />;
}
