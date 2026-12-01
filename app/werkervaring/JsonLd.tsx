import { SITE_URL, paths, type Lang } from "../components/editorial/i18n";
import * as nl from "./data";
import * as en from "./data.en";

const knowsAbout: Record<Lang, string[]> = {
  nl: ["Microsoft Azure", "Microsoft Fabric", "Intune", "Entra ID", "Business Central", "AI-automatisering"],
  en: ["Microsoft Azure", "Microsoft Fabric", "Intune", "Entra ID", "Business Central", "AI automation"],
};

/** schema.org Person-gegevens voor zoekmachines, in de taal van de pagina. */
export default function WerkervaringJsonLd({ lang }: { lang: Lang }) {
  const current = (lang === "en" ? en : nl).roles[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Richard Musters",
    url: `${SITE_URL}${paths.werkervaring[lang]}`,
    jobTitle: current.role,
    worksFor: { "@type": "Organization", name: current.company },
    address: { "@type": "PostalAddress", addressLocality: "Rotterdam", addressCountry: "NL" },
    knowsAbout: knowsAbout[lang],
    sameAs: [
      "https://www.linkedin.com/in/richard-musters/",
      "https://www.instagram.com/richardmusters/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
    />
  );
}
