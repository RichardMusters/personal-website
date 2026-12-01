import type { Metadata } from "next";
import Editorial from "../components/editorial/Editorial";
import { paths } from "../components/editorial/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Richard Musters",
  description: "IT Manager at Harmony Verzekeringen · Rotterdam",
  alternates: { canonical: paths.home.en, languages: { nl: paths.home.nl, en: paths.home.en } },
  openGraph: { locale: "en_GB" },
};

export default function HomeEn() {
  return <Editorial lang="en" />;
}
