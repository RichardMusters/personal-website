import type { Metadata } from "next";
import Editorial from "./components/editorial/Editorial";
import { paths } from "./components/editorial/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: paths.home.nl, languages: { nl: paths.home.nl, en: paths.home.en } },
};

export default function Home() {
  return <Editorial />;
}
