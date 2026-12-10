"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeroScene from "./HeroScene";
import { ThemeButton, useTheme } from "./ThemeToggle";
import { dict, hrefFor, storageKey, type Lang } from "@/lib/i18n";

const sectionHrefs = ["#about", "#skills", "#projects", "#contact"];

function saveChoice(lang: Lang) {
  try {
    window.localStorage.setItem(storageKey, lang);
  } catch {
    /* storage can be blocked; the URL still carries the language */
  }
}

export function LangSwitch({
  lang,
  label,
  className = "",
}: {
  lang: Lang;
  label: string;
  className?: string;
}) {
  return (
    <div className={`lang-switch ${className}`.trim()} role="group" aria-label={label}>
      {lang === "en" ? (
        <span className="is-active" aria-current="true">
          EN
        </span>
      ) : (
        <Link href={hrefFor.en} hrefLang="en" lang="en" onClick={() => saveChoice("en")}>
          EN
        </Link>
      )}
      {lang === "fr" ? (
        <span className="is-active" aria-current="true">
          FR
        </span>
      ) : (
        <Link
          href={hrefFor.fr}
          hrefLang="fr"
          lang="fr"
          onClick={() => saveChoice("fr")}
        >
          FR
        </Link>
      )}
    </div>
  );
}

export function Nav({ lang = "en" }: { lang?: Lang }) {
  const t = dict[lang];
  const labels = [t.nav.about, t.nav.skills, t.nav.projects, t.nav.contact];

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top">
          Kantchi<span>.</span>
        </a>
        <nav className="nav-links" aria-label={t.nav.sections}>
          {sectionHrefs.map((href, i) => (
            <a key={href} href={href}>
              {labels[i]}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeButton labels={t.theme} />
          <LangSwitch lang={lang} label={t.nav.language} />
          <a className="nav-cta" href="mailto:kantchiezeckiel@gmail.com">
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}

export function Hero({ lang = "en" }: { lang?: Lang }) {
  const [mounted, setMounted] = useState(false);
  const theme = useTheme();
  const t = dict[lang];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="hero" id="top">
      {mounted ? (
        <HeroScene theme={theme} />
      ) : (
        <div className="hero-canvas hero-fallback" />
      )}
      <div className="hero-fade" />
      <div className="hero-inner">
        <span className="eyebrow">
          <span className="dot" />
          {t.hero.eyebrow}
        </span>
        <h1>
          Kantchi
          <br />
          Ezéckiel, <em>{t.hero.role}</em>
          <br />
          {t.hero.tail}
        </h1>
        <p className="hero-sub">{t.hero.sub}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            {t.hero.seeProjects}
          </a>
          <a
            className="btn btn-ghost"
            href="https://ezeckielk.vercel.app/"
            target="_blank"
            rel="noreferrer noopener"
          >
            {t.hero.oldPortfolio}
          </a>
        </div>
        <p className="hero-hint">{t.hero.hint}</p>
      </div>
    </section>
  );
}
