import type { Metadata } from "next";
import Werkervaring from "./Werkervaring";
import WerkervaringJsonLd from "./JsonLd";
import { paths } from "../components/editorial/i18n";

export const metadata: Metadata = {
  title: "Werkervaring · Richard Musters",
  description:
    "Van monteur tot IT-manager: de loopbaan van Richard Musters, IT-Manager bij Harmony Service Center in Rotterdam.",
  alternates: {
    canonical: paths.werkervaring.nl,
    languages: { nl: paths.werkervaring.nl, en: paths.werkervaring.en },
  },
};

export default function WerkervaringPage() {
  return (
    <>
      <WerkervaringJsonLd lang="nl" />
      <Werkervaring />
    </>
  );
}
