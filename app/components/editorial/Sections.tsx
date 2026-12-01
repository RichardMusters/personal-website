import Image from "next/image";
import Link from "next/link";
import styles from "./Editorial.module.css";
import { editorialStyles, navLink } from "./tokens";
import type { SkyColophon } from "./sky/useSkyState";
import { homeCopy, paths, otherLang, type Lang, type PageKey, type ProjectId } from "./i18n";

/** Eerste letter als initiaal, rest van de alinea erachter. */
function DropcapParagraph({ text, style }: { text: string; style?: React.CSSProperties }) {
  return (
    <p style={style}>
      <span className={styles.dropcap} style={editorialStyles.serif}>{text.charAt(0)}</span>
      {text.slice(1)}
    </p>
  );
}

export function EdNav({ current, lang = "nl" }: { current?: "home" | "werkervaring"; lang?: Lang } = {}) {
  const t = homeCopy[lang].nav;
  const home = paths.home[lang];
  return (
    <div className={styles.nav}>
      <Link href={home} className={styles.navBrand} style={navLink} aria-label={t.home}>
        <span style={{
          width: 28, height: 28, borderRadius: "50%",
          background: "var(--mint-deep)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          color: "var(--bg-sand)", fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
        }}>RM</span>
        <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: -0.1 }}>Richard Musters</span>
      </Link>

      <nav className={styles.navLinks}>
        <Link style={navLink} href={`${home}#about`}>{t.about}</Link>
        <Link style={navLink} href={paths.werkervaring[lang]} aria-current={current === "werkervaring" ? "page" : undefined}>{t.werkervaring}</Link>
        <Link style={navLink} href={`${home}#projects`}>{t.projects}</Link>
        <a style={navLink} href="#contact">{t.contact}</a>
      </nav>

      <a
        className={styles.navCta}
        href="#contact"
        style={{
          ...editorialStyles.mono,
          fontSize: 12,
          padding: "8px 14px",
          borderRadius: 999,
          background: "var(--ink)",
          color: "var(--bg-sand)",
          textDecoration: "none",
          letterSpacing: 0.3,
        }}
      >
        rmusters1985@gmail.com &rarr;
      </a>
    </div>
  );
}

export function EdHero({ colophon, lang = "nl" }: { colophon: SkyColophon; lang?: Lang }) {
  const t = homeCopy[lang].hero;
  const leftParts = ["No. 01", "Rotterdam", "51.92N 4.48E", colophon.water].filter(
    (part): part is string => Boolean(part)
  );
  const rightParts = [colophon.month, colophon.weather, colophon.sun].filter(
    (part): part is string => Boolean(part)
  );

  return (
    <section className={styles.heroSection}>
      <div
        className={styles.heroMeta}
        style={{
          ...editorialStyles.mono,
          fontSize: 11,
          color: "var(--ink-3)",
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        <span>{leftParts.join(" · ")}</span>
        <span>{rightParts.join(" · ")}</span>
      </div>

      <div className={styles.heroGrid}>
        <div>
          <div
            className={styles.heroEyebrow}
            style={{
              ...editorialStyles.mono,
              fontSize: 11,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "var(--mint-deep)",
              marginBottom: 20,
            }}
          >
            {t.eyebrow}
          </div>

          <h1 className={styles.heroTitle} style={editorialStyles.serif}>
            Richard
            <br />
            <em
              style={{
                fontStyle: "italic",
                fontVariationSettings: '"opsz" 144, "SOFT" 100',
                color: "var(--mint-deep)",
              }}
            >
              Musters
            </em>
          </h1>

          <p className={styles.heroIntro}>{t.intro}</p>
        </div>

        <div style={{ position: "relative" }}>
          <div className={styles.quoteCard}>
            <div className={styles.quoteMark} style={editorialStyles.serif}>&ldquo;</div>
            <p className={styles.quoteText} style={editorialStyles.serif}>
              {t.quote}
            </p>
            <div className={styles.quoteMeta}>
              <span
                style={{
                  ...editorialStyles.mono,
                  fontSize: 11,
                  color: "var(--mint-deep)",
                  letterSpacing: 0.5,
                }}
              >
                {t.quoteSource}
              </span>
              <span
                style={{
                  ...editorialStyles.mono,
                  fontSize: 11,
                  color: "var(--ink-3)",
                }}
              >
                pp. 02
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EdStrip() {
  const items = [
    "AZURE",
    "BUSINESS CENTRAL",
    "FABRIC",
    "COPILOT",
    "CLAUDE",
    "CHATGPT",
    "GIULIETTA",
    "159",
    "145",
    "THE BASTARD",
    "KAMADO",
    "ROOKMEESTER",
    "RECEPTENVANRICHARD.NL",
  ];

  return (
    <div className={styles.stripOuter}>
      <div className={styles.stripTrack} style={editorialStyles.mono}>
        {[...items, ...items].map((it, i) => (
          <span key={`${it}-${i}`} className={styles.stripItem}>
            {it}
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: "var(--mint-deep)",
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function EdAbout({ lang = "nl" }: { lang?: Lang } = {}) {
  const t = homeCopy[lang].about;
  const [first, ...rest] = t.paragraphs;
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.sectionHeader} style={{ marginBottom: 56 }}>
        <span
          style={{
            ...editorialStyles.mono,
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "var(--ink-3)",
          }}
        >
          - {t.label}
        </span>
        <span style={{ ...editorialStyles.mono, fontSize: 11, color: "var(--ink-3)" }}>03</span>
      </div>

      <div className={styles.aboutGrid}>
        <div>
          <h2 id="work" className={styles.aboutTitle} style={editorialStyles.serif}>
            {t.title}
            <br />
            <em style={{ fontStyle: "italic", color: "var(--mint-deep)" }}>{t.accent}</em>
          </h2>
        </div>

        <div className={styles.aboutBody}>
          <DropcapParagraph text={first} style={{ margin: "0 0 22px" }} />
          {rest.map((p, i) => (
            <p key={i} style={{ margin: i === rest.length - 1 ? 0 : "0 0 22px" }}>{p}</p>
          ))}
          <Link href={paths.werkervaring[lang]} className={styles.inlineLink} style={editorialStyles.mono}>
            {t.link} &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export function EdAiDev({ lang = "nl" }: { lang?: Lang } = {}) {
  const t = homeCopy[lang].aiDev;
  const [first, ...rest] = t.paragraphs;
  return (
    <section className={styles.aboutSection}>
      <div className={styles.sectionHeader} style={{ marginBottom: 56 }}>
        <span
          style={{
            ...editorialStyles.mono,
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "var(--ink-3)",
          }}
        >
          - {t.label}
        </span>
        <span style={{ ...editorialStyles.mono, fontSize: 11, color: "var(--ink-3)" }}>04</span>
      </div>

      <div className={styles.aboutGrid}>
        <div>
          <h2 className={styles.aboutTitle} style={editorialStyles.serif}>
            {t.title}
            <br />
            <em style={{ fontStyle: "italic", color: "var(--mint-deep)" }}>{t.accent}</em>
          </h2>
        </div>

        <div className={styles.aboutBody}>
          <DropcapParagraph text={first} style={{ margin: "0 0 22px" }} />
          {rest.map((p, i) => (
            <p key={i} style={{ margin: i === rest.length - 1 ? 0 : "0 0 22px" }}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

type ProjectPreview = {
  id: ProjectId;
  type: "website" | "mcp" | "cli";
  title: string;
  teaser?: {
    src: string;
    href?: string;
  };
};

// Teksten (omschrijving, status, alt) staan per taal in i18n.ts.
const projectPreviews: ProjectPreview[] = [
  {
    id: "recepten",
    type: "website",
    title: "Recepten van Richard",
    teaser: { src: "/rvrteaser.png", href: "https://www.receptenvanrichard.nl" },
  },
  { id: "beta", type: "website", title: "Project Beta" },
  { id: "pbicli", type: "cli", title: "Power BI CLI", teaser: { src: "/pbiclivisual.png" } },
  { id: "notionsync", type: "mcp", title: "notion-sync-mcp" },
];

export function EdProjects({ lang = "nl" }: { lang?: Lang } = {}) {
  const t = homeCopy[lang].projects;
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.sectionHeader} style={{ marginBottom: 56 }}>
        <span
          style={{
            ...editorialStyles.mono,
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "var(--ink-3)",
          }}
        >
          - {t.label}
        </span>
        <span style={{ ...editorialStyles.mono, fontSize: 11, color: "var(--ink-3)" }}>05</span>
      </div>

      <h2 className={styles.aboutTitle} style={{ ...editorialStyles.serif, marginBottom: 40 }}>
        {t.title}
        <br />
        <em style={{ fontStyle: "italic", color: "var(--mint-deep)" }}>{t.accent}</em>
      </h2>

      <div className={styles.projectsGrid}>
        {projectPreviews.map((project) => {
          const text = t.items[project.id];
          return (
          <div key={project.id} className={styles.projectCard}>
            {project.teaser ? (
              project.teaser.href ? (
                <a
                  className={styles.projectImageLink}
                  href={project.teaser.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t.openInNewTab(project.title)}
                >
                  <Image
                    className={styles.projectImage}
                    src={project.teaser.src}
                    alt={text.alt ?? project.title}
                    width={1200}
                    height={750}
                    sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) calc((100vw - 56px) / 2), calc((100vw - 188px) / 4)"
                  />
                </a>
              ) : (
                <div className={styles.projectImageLink}>
                  <Image
                    className={styles.projectImage}
                    src={project.teaser.src}
                    alt={text.alt ?? project.title}
                    width={1200}
                    height={750}
                    sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) calc((100vw - 56px) / 2), calc((100vw - 188px) / 4)"
                  />
                </div>
              )
            ) : null}
            <span
              className={`${styles.projectTag} ${
                project.type === "website"
                  ? styles.projectTagWebsite
                  : project.type === "mcp"
                    ? styles.projectTagMcp
                    : styles.projectTagCli
              }`}
              style={editorialStyles.mono}
            >
              {project.type === "website" ? "Website" : project.type === "mcp" ? "MCP" : "CLI"}
            </span>
            <h3 className={styles.projectTitle} style={editorialStyles.serif}>
              {project.title}
            </h3>
            <p className={styles.projectDescription}>{text.description}</p>
            <span className={styles.projectStatus} style={editorialStyles.mono}>
              {text.status}
            </span>
          </div>
          );
        })}
      </div>
    </section>
  );
}

export function EdNumbers({ lang = "nl" }: { lang?: Lang } = {}) {
  const t = homeCopy[lang].numbers;
  const items = t.items;

  return (
    <section className={styles.numbersSection}>
      <div className={styles.numbersHeader}>
        <span
          style={{
            ...editorialStyles.mono,
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "#a8d8c8",
          }}
        >
          - {t.label}
        </span>
        <span style={{ ...editorialStyles.mono, fontSize: 11, color: "rgba(244,241,234,0.4)" }}>06</span>
      </div>

      <div className={styles.numbersGrid}>
        {items.map((it) => (
          <div key={it.k} className={styles.numberCard}>
            <div className={styles.numberValue} style={editorialStyles.serif}>{it.k}</div>
            <div className={styles.numberLabel}>{it.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EdContact({
  number = "07",
  intro,
  lang = "nl",
}: { number?: string; intro?: string[]; lang?: Lang } = {}) {
  const t = homeCopy[lang].contact;
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.contactAmpersand} style={editorialStyles.serif}>&amp;</div>

      <div className={styles.sectionHeader} style={{ marginBottom: 48 }}>
        <span
          style={{
            ...editorialStyles.mono,
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: "var(--ink-3)",
          }}
        >
          - {t.label}
        </span>
        <span style={{ ...editorialStyles.mono, fontSize: 11, color: "var(--ink-3)" }}>{number}</span>
      </div>

      <h2 className={styles.contactTitle} style={editorialStyles.serif}>
        {t.title}
        <br />
        <em style={{ fontStyle: "italic", color: "var(--mint-deep)" }}>{t.accent}</em>
      </h2>

      {intro ? (
        <div className={styles.contactIntro}>
          {intro.map((p, i) => (
            <p key={i} style={{ margin: i === intro.length - 1 ? 0 : "0 0 16px" }}>{p}</p>
          ))}
        </div>
      ) : (
        <p className={styles.contactIntro}>{t.intro}</p>
      )}

      <div className={styles.contactActions}>
        <a
          href="mailto:rmusters1985@gmail.com"
          style={{
            padding: "16px 22px",
            borderRadius: 999,
            background: "var(--ink)",
            color: "var(--bg-sand)",
            fontSize: 14,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          rmusters1985@gmail.com
          <span style={{ ...editorialStyles.mono, opacity: 0.6 }}>&rarr;</span>
        </a>

        <a
          href="https://www.linkedin.com/in/richard-musters/"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: "16px 22px",
            borderRadius: 999,
            background: "transparent",
            color: "var(--ink)",
            border: "1px solid var(--ink)",
            fontSize: 14,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          LinkedIn
          <span style={{ ...editorialStyles.mono, opacity: 0.6 }}>&rarr;</span>
        </a>

        <a
          href="https://www.instagram.com/richardmusters/"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: "16px 22px",
            borderRadius: 999,
            background: "transparent",
            color: "var(--ink)",
            border: "1px solid var(--ink)",
            fontSize: 14,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          Instagram
          <span style={{ ...editorialStyles.mono, opacity: 0.6 }}>&rarr;</span>
        </a>
      </div>

      <div className={styles.contactFooter} style={editorialStyles.mono}>
        <span>&copy; 2026 Richard Musters &middot; Rotterdam</span>
        <span>{t.tagline}</span>
      </div>
    </section>
  );
}

export function DarkToggle({ dark, onToggle, lang = "nl" }: { dark: boolean; onToggle: () => void; lang?: Lang }) {
  const t = homeCopy[lang].toggles;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? t.toLight : t.toDark}
      className={styles.toggleButton}
    >
      <span
        className={styles.toggleKnob}
        style={{
          left: dark ? 30 : 2,
          background: dark ? "var(--mint-2)" : "var(--mint-deep)",
        }}
      >
        {dark ? "\u263E" : "\u2600"}
      </span>
    </button>
  );
}

/** NL/EN-schakelaar: linkt naar dezelfde pagina in de andere taal. */
export function LangToggle({ lang, page }: { lang: Lang; page: PageKey }) {
  const target = otherLang(lang);
  return (
    <Link
      href={paths[page][target]}
      hrefLang={target}
      aria-label={homeCopy[lang].toggles.switchLang}
      className={styles.langToggle}
      style={editorialStyles.mono}
    >
      {(["nl", "en"] as const).map((l) => (
        <span key={l} className={l === lang ? styles.langActive : styles.langOption} aria-hidden="true">
          {l.toUpperCase()}
        </span>
      ))}
    </Link>
  );
}
