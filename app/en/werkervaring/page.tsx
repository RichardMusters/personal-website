import type { Metadata } from "next";
import Werkervaring from "../../werkervaring/Werkervaring";
import WerkervaringJsonLd from "../../werkervaring/JsonLd";
import { paths } from "../../components/editorial/i18n";

export const metadata: Metadata = {
  title: "Experience · Richard Musters",
  description:
    "From technician to IT manager: the career of Richard Musters, IT Manager at Harmony Service Center in Rotterdam.",
  alternates: {
    canonical: paths.werkervaring.en,
    languages: { nl: paths.werkervaring.nl, en: paths.werkervaring.en },
  },
  openGraph: { locale: "en_GB" },
};

export default function WerkervaringPageEn() {
  return (
    <>
      <WerkervaringJsonLd lang="en" />
      <Werkervaring lang="en" />
    </>
  );
}
