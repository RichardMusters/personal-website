// app/components/editorial/Editorial.tsx
"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./Editorial.module.css";
import { lightTokens, darkTokens, editorialStyles } from "./tokens";
import RotterdamSkyline from "./RotterdamSkyline";
import Erasmusbrug from "./Erasmusbrug";
import { SkyCelestial, SkyPrecipitation } from "./sky/SkyOverlay";
import { useSkyState } from "./sky/useSkyState";
import type { HeaderData } from "./sky/types";
import type { SkyColophon } from "./sky/useSkyState";
import {
  EdNav, EdHero, EdStrip, EdAbout, EdAiDev, EdProjects, EdNumbers, EdContact, DarkToggle, LangToggle,
} from "./Sections";
import type { Lang, PageKey } from "./i18n";

const WEATHER_REFRESH_MS = 15 * 60_000;
const CLOCK_TICK_MS = 60_000;

/**
 * Gedeelde pagina-omlijsting: dark-mode, taalschakelaar, skyline/brug-achtergrond
 * en de weer/water-data. `children` krijgt de colofon-data mee voor de hero.
 */
export function EditorialShell({
  children,
  lang = "nl",
  page,
}: {
  children: (colophon: SkyColophon) => ReactNode;
  lang?: Lang;
  /** Welke pagina dit is, zodat de taalschakelaar naar de vertaalde versie linkt. */
  page: PageKey;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  // Neem de modus over van de vorige pagina (bijv. na wisselen van taal);
  // bij een verse paginaload staat <html> op "light".
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark"
  );
  const [weather, setWeather] = useState<HeaderData | null>(null);
  const [now, setNow] = useState(() => new Date());

  // Reflect dark mode on <html> so globals.css can flip body bg + selection
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  // De root-layout rendert lang="nl"; zet de juiste taal voor schermlezers/vertalers.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Track page scroll progress to drive the skyline → bridge crossfade
  useEffect(() => {
    const onScroll = () => {
      const isMobile = window.matchMedia("(max-width: 800px)").matches;
      const fullPageMax = document.documentElement.scrollHeight - window.innerHeight;
      const max = isMobile ? window.innerHeight * 1.6 : fullPageMax;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.min(1, p));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Fetch the weather/water colophon data once, then refresh every 15 minutes.
  // Fails silently — the header stays on its astronomical (sun/moon-only) state.
  useEffect(() => {
    let cancelled = false;
    let latestRequestId = 0;
    const load = async () => {
      const requestId = ++latestRequestId;
      try {
        const res = await fetch("/api/header-data", { headers: { accept: "application/json" } });
        if (!res.ok || cancelled || requestId !== latestRequestId) return;
        const json: HeaderData = await res.json();
        if (!cancelled && requestId === latestRequestId) setWeather(json);
      } catch {
        // De header blijft staan op de astronomische stand.
      }
    };
    load();
    const reload = window.setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(reload);
    };
  }, []);

  // Re-paint the sun/moon/window state once a minute.
  useEffect(() => {
    const tick = window.setInterval(() => setNow(new Date()), CLOCK_TICK_MS);
    return () => window.clearInterval(tick);
  }, []);

  const sky = useSkyState(weather, now, lang);
  const tokens = (dark ? darkTokens : lightTokens) as CSSProperties;

  return (
    <div
      ref={scrollRef}
      className={styles.root}
      style={{ ...tokens, ...editorialStyles.page } as CSSProperties}
    >
      {/* Sticky wrapper keeps the toggles pinned top-left of the viewport */}
      <div style={{ position: "sticky", top: 0, height: 0, zIndex: 50 }}>
        <div className={styles.toggleGroup}>
          <DarkToggle dark={dark} onToggle={() => setDark(!dark)} lang={lang} />
          <LangToggle lang={lang} page={page} />
        </div>
      </div>

      {/* Skyline + bridge + sky overlay live in a fixed-viewport sticky
          overlay so they stay anchored as the user scrolls the page. */}
      <div style={{ position: "sticky", top: 0, height: 0, zIndex: 1, pointerEvents: "none" }}>
        <div
          className={styles.backgroundViewport}
          style={{
            position: "absolute", top: 0, left: 0, right: 0,
            pointerEvents: "none", overflow: "hidden",
          }}
        >
          <SkyCelestial body={sky.body} progress={progress} />
          <RotterdamSkyline
            progress={progress}
            litWindows={sky.litWindows}
            craneAngles={sky.craneAngles}
            hazeFactor={sky.hazeFactor}
          />
          <Erasmusbrug progress={progress} />
          <SkyPrecipitation mode={sky.precipMode} />
        </div>
      </div>

      {children(sky.colophon)}
    </div>
  );
}

export default function Editorial({ lang = "nl" }: { lang?: Lang }) {
  return (
    <EditorialShell lang={lang} page="home">
      {(colophon) => (
        <>
          <EdNav lang={lang} />
          <EdHero colophon={colophon} lang={lang} />
          <EdStrip />
          <EdAbout lang={lang} />
          <EdAiDev lang={lang} />
          <EdProjects lang={lang} />
          <EdNumbers lang={lang} />
          <EdContact lang={lang} />
        </>
      )}
    </EditorialShell>
  );
}
