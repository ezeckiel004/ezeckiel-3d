"use client";

import { useEffect, useState } from "react";
import HeroScene from "./HeroScene";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top">
          Kantchi<span>.</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="mailto:kantchiezeckiel@gmail.com">
          Get in touch
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="hero" id="top">
      {mounted ? <HeroScene /> : <div className="hero-canvas hero-fallback" />}
      <div className="hero-fade" />
      <div className="hero-inner">
        <span className="eyebrow">
          <span className="dot" />
          Cotonou, Bénin — available
        </span>
        <h1>
          Kantchi
          <br />
          Ezéckiel, <em>builder</em>
          <br />
          of web &amp; mobile.
        </h1>
        <p className="hero-sub">
          Full stack and mobile developer. I build APIs, web apps and mobile
          apps with NestJS, Laravel, Flutter and React.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            See projects
          </a>
          <a
            className="btn btn-ghost"
            href="https://ezeckielk.vercel.app/"
            target="_blank"
            rel="noreferrer noopener"
          >
            Old portfolio ↗
          </a>
        </div>
        <p className="hero-hint">Move your pointer over the shape</p>
      </div>
    </section>
  );
}
