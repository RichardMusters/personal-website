// app/components/editorial/i18n.ts
// Taal-instellingen en alle teksten van de homepage (NL + EN).
// De werkervaring-teksten staan in app/werkervaring/data.ts (NL) en data.en.ts (EN).

export type Lang = "nl" | "en";

export const SITE_URL = "https://www.richardmusters.nl";

/** Pagina's die in beide talen bestaan, met hun URL per taal. */
export const paths = {
  home: { nl: "/", en: "/en" },
  werkervaring: { nl: "/werkervaring", en: "/en/werkervaring" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof paths;

export const otherLang = (lang: Lang): Lang => (lang === "nl" ? "en" : "nl");

export type ProjectId = "recepten" | "beta" | "pbicli" | "notionsync";

export type HomeCopy = {
  nav: { home: string; about: string; werkervaring: string; projects: string; contact: string };
  toggles: { toLight: string; toDark: string; switchLang: string };
  hero: { eyebrow: string; intro: string; quote: string; quoteSource: string };
  about: { label: string; title: string; accent: string; paragraphs: string[]; link: string };
  aiDev: { label: string; title: string; accent: string; paragraphs: string[] };
  projects: {
    label: string;
    title: string;
    accent: string;
    openInNewTab: (title: string) => string;
    items: Record<ProjectId, { description: string; status: string; alt?: string }>;
  };
  numbers: { label: string; items: { k: string; v: string }[] };
  contact: { label: string; title: string; accent: string; intro: string; tagline: string };
};

export const homeCopy: Record<Lang, HomeCopy> = {
  nl: {
    nav: {
      home: "Naar de homepage",
      about: "Over",
      werkervaring: "Werkervaring",
      projects: "Projecten",
      contact: "Contact",
    },
    toggles: {
      toLight: "Schakel naar lichte modus",
      toDark: "Schakel naar donkere modus",
      switchLang: "View this page in English",
    },
    hero: {
      eyebrow: "- IT Manager · Alfist · Levensgenieter -",
      intro:
        "Ik ben iemand met een brede interesse in alles wat met IT te maken heeft en blijf " +
        "graag op de hoogte van de nieuwste ontwikkelingen in technologie. Naast mijn passie " +
        "voor IT heb ik een zwak voor Alfa Romeo - de combinatie van design, karakter en " +
        "rijbeleving. In mijn vrije tijd sta ik graag achter de Bastard om te barbecuen en " +
        "nieuwe gerechten uit te proberen. Boven alles ben ik een echte levensgenieter: " +
        "ik haal plezier uit de kleine dingen, goed eten, mooie auto's en gezellige momenten " +
        "met vrienden en familie.",
      quote:
        "De beste IT-systemen zijn onzichtbaar, de beste data onmisbaar en AI werkt alleen als beide op orde zijn.",
      quoteSource: "uit een gesprek, 2026",
    },
    about: {
      label: "Het Vak",
      title: "Het werk achter",
      accent: "de stilte.",
      paragraphs: [
        "Richard is mijn naam. " +
          "Rotterdammer, en overdag te vinden als IT Manager bij Harmony Service Center. " +
          "Daar houd ik me bezig met alles waar een stekker aan zit, problemen oplossen, " +
          "collega's helpen, nieuwe technologie uitproberen en processen slimmer maken. " +
          "Zeg maar de man die je belt als “het doet het niet” en die niet rust tot het wél doet.",
        "Buiten werktijd vind je me ofwel achter de PS5 (waar ik mezelf wijs maak dat ik nog " +
          "steeds goed ben in FC26 en Fortnite), ofwel achter de kamado. Mijn zalm en picanha " +
          "zijn legendarisch, althans, dat zeg ik zelf en niemand heeft me tot nu toe " +
          "tegengesproken. Uitnodigingen voor een BBQ kun je richten via contact mogelijkheden hieronder.",
        "Dan nog mijn guilty pleasure: Alfa Romeo. De Giulietta 1.4 met dubbele turbo om precies " +
          "te zijn. Ja, ik weet dat het Italiaans is en dat daar een reputatie bij hoort. Nee, " +
          "dat maakt me niet uit. Schoonheid vraagt nu eenmaal om onderhoud.",
        "Verder ben ik een gezelschapsmens. Geef me een groep mensen, goed eten en een gesprek " +
          "over tech of auto's en ik ben happy. Ik woon samen met mijn vrouw in Rotterdam, de " +
          "mooiste rot stad die er is, niet onderhandelbaar.",
      ],
      link: "Bekijk mijn werkervaring",
    },
    aiDev: {
      label: "AI & Ontwikkeling",
      title: "Leren door",
      accent: "te bouwen.",
      paragraphs: [
        "Ik verdiep me steeds meer in wat AI kan betekenen voor mijn werk en mijn eigen " +
          "ontwikkeling. Niet alleen lezen erover, maar het zelf uitproberen en bouwen — " +
          "stap voor stap, project voor project.",
        "Deze website is daar zelf een voorbeeld van: ontworpen en gebouwd samen met AI. Het is " +
          "een doorlopend proces van proberen, vastlopen en weer verder — en precies dat " +
          "proces deel ik hieronder.",
      ],
    },
    projects: {
      label: "Projecten",
      title: "Sneak previews",
      accent: "uit de werkplaats.",
      openInNewTab: (title) => `${title} openen in een nieuw tabblad`,
      items: {
        recepten: {
          description:
            "Een receptenwebsite in ontwikkeling voor kamado-liefhebbers, met eerlijke gerechten, echte rooksmaak en toegankelijke recepten die altijd lukken.",
          status: "In ontwikkeling",
          alt: "Teaser voor Recepten van Richard",
        },
        beta: {
          description: "Een tweede website-project, nog in de steigers.",
          status: "Sneak preview",
        },
        pbicli: {
          description:
            "Een installatiewizard die pbi-cli op elke Windows-laptop werkend krijgt, inclusief ARM64-machines waar de standaardinstallatie stukloopt. Dubbelklikken, installeren, en een voortgangsbalk doet de rest. Geen terminal, geen commando's, geen PowerShell-kennis nodig.",
          status: "Beschikbaar",
          alt: "Preview van de Power BI CLI installatiewizard",
        },
        notionsync: {
          description: "MCP server die notities synchroniseert met een AI-workflow.",
          status: "Beschikbaar",
        },
      },
    },
    numbers: {
      label: "De cijfers",
      items: [
        { k: "12+", v: "jaar in de IT" },
        { k: "14", v: "jaar Harmony Service Center" },
        { k: "35", v: "jaar Goeree Overlakkee" },
        { k: "5", v: "jaar Rotterdam" },
      ],
    },
    contact: {
      label: "Contact",
      title: "Een goed gesprek",
      accent: "begint hier.",
      intro:
        "Open voor gesprekken over IT, AI, Fabric Nederlandse verzekeringssector. " +
        "Of over Alfa Romeo, de beste BBQ-recepten, of gewoon een goed glas whiskey. Stuur een mailtje, of vind me op LinkedIn of Instagram.",
      tagline: "Een mooi leven begint * met een Alfa Romeo",
    },
  },

  en: {
    nav: {
      home: "Go to the homepage",
      about: "About",
      werkervaring: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    toggles: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      switchLang: "Bekijk deze pagina in het Nederlands",
    },
    hero: {
      eyebrow: "- IT Manager · Alfista · Bon vivant -",
      intro:
        "I have a broad interest in everything IT and like to stay on top of the latest " +
        "developments in technology. Besides my passion for IT, I have a soft spot for Alfa Romeo - " +
        "the combination of design, character and driving experience. In my spare time you'll " +
        "find me behind the Bastard, barbecuing and trying out new dishes. Above all, I'm a true " +
        "bon vivant: I enjoy the little things, good food, beautiful cars and good times with " +
        "friends and family.",
      quote:
        "The best IT systems are invisible, the best data indispensable, and AI only works when both are in order.",
      quoteSource: "from a conversation, 2026",
    },
    about: {
      label: "The Craft",
      title: "The work behind",
      accent: "the silence.",
      paragraphs: [
        "Richard is my name. " +
          "Born and bred Rotterdammer, and by day you'll find me as IT Manager at Harmony Service Center. " +
          "There I take care of anything with a plug on it: solving problems, helping colleagues, " +
          "trying out new technology and making processes smarter. " +
          "Basically the guy you call when “it's not working”, and who won't rest until it does.",
        "Outside working hours you'll find me either behind the PS5 (where I convince myself I'm " +
          "still good at FC26 and Fortnite), or behind the kamado. My salmon and picanha are " +
          "legendary, or at least, that's what I say, and nobody has contradicted me so far. " +
          "BBQ invitations can be sent via the contact options below.",
        "Then there's my guilty pleasure: Alfa Romeo. The Giulietta 1.4 twin turbo, to be " +
          "precise. Yes, I know it's Italian and that comes with a reputation. No, I don't " +
          "care. Beauty simply requires maintenance.",
        "Beyond that, I'm a people person. Give me a group of people, good food and a conversation " +
          "about tech or cars and I'm happy. I live with my wife in Rotterdam, the most beautiful " +
          "city there is. Not up for debate.",
      ],
      link: "View my work experience",
    },
    aiDev: {
      label: "AI & Development",
      title: "Learning by",
      accent: "building.",
      paragraphs: [
        "I'm diving deeper and deeper into what AI can mean for my work and my own " +
          "development. Not just reading about it, but trying it out and building things myself — " +
          "step by step, project by project.",
        "This website is an example of that: designed and built together with AI. It's an " +
          "ongoing process of trying, getting stuck and moving forward again — and that's exactly " +
          "the process I share below.",
      ],
    },
    projects: {
      label: "Projects",
      title: "Sneak previews",
      accent: "from the workshop.",
      openInNewTab: (title) => `Open ${title} in a new tab`,
      items: {
        recepten: {
          description:
            "A recipe website in development for kamado lovers, with honest dishes, real smoky flavour and approachable recipes that always work.",
          status: "In development",
          alt: "Teaser for Recepten van Richard",
        },
        beta: {
          description: "A second website project, still under construction.",
          status: "Sneak preview",
        },
        pbicli: {
          description:
            "An installation wizard that gets pbi-cli running on any Windows laptop, including ARM64 machines where the standard installation breaks. Double-click, install, and a progress bar does the rest. No terminal, no commands, no PowerShell knowledge needed.",
          status: "Available",
          alt: "Preview of the Power BI CLI installation wizard",
        },
        notionsync: {
          description: "MCP server that syncs notes with an AI workflow.",
          status: "Available",
        },
      },
    },
    numbers: {
      label: "The numbers",
      items: [
        { k: "12+", v: "years in IT" },
        { k: "14", v: "years at Harmony Service Center" },
        { k: "35", v: "years on Goeree-Overflakkee" },
        { k: "5", v: "years in Rotterdam" },
      ],
    },
    contact: {
      label: "Contact",
      title: "A good conversation",
      accent: "starts here.",
      intro:
        "Open to conversations about IT, AI, Fabric and the Dutch insurance sector. " +
        "Or about Alfa Romeo, the best BBQ recipes, or simply a good glass of whiskey. Send me an email, or find me on LinkedIn or Instagram.",
      tagline: "A good life starts * with an Alfa Romeo",
    },
  },
};
