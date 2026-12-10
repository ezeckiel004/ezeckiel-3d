"use client";

import { useEffect, useState } from "react";
import { themeStorageKey, type Theme } from "@/lib/theme";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function writeTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    /* storage can be blocked; the page keeps the theme until reload */
  }
}

/** Follows the html[data-theme] attribute, so the canvas and CSS never drift apart. */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setTheme(readTheme());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return theme;
}

type Labels = {
  light: string;
  dark: string;
  toLight: string;
  toDark: string;
};

/**
 * Sun and moon faces are both in the markup and CSS shows the right one,
 * so the header never shows the wrong icon, even before hydration.
 */
export function ThemeButton({ labels }: { labels: Labels }) {
  const theme = useTheme();

  useEffect(() => {
    // No saved choice? Keep following the device while the page is open.
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem(themeStorageKey);
      } catch {
        saved = null;
      }
      if (saved !== "light" && saved !== "dark") {
        document.documentElement.setAttribute(
          "data-theme",
          mq.matches ? "light" : "dark",
        );
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      className="theme-switch"
      onClick={() => writeTheme(theme === "light" ? "dark" : "light")}
      aria-label={theme === "light" ? labels.toDark : labels.toLight}
    >
      <span className="theme-face theme-face-dark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
        </svg>
        <span className="theme-label">{labels.light}</span>
      </span>
      <span className="theme-face theme-face-light" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.7 8.7 0 1 0 10.9 10.9Z" />
        </svg>
        <span className="theme-label">{labels.dark}</span>
      </span>
    </button>
  );
}
