export type Theme = "dark" | "light";

export const themeStorageKey = "theme";

/**
 * Runs before the first paint. A saved choice wins; otherwise the device
 * setting decides. Kept tiny so it costs almost nothing on the critical path.
 */
export const themeScript = `(function(){try{var s=localStorage.getItem("${themeStorageKey}");var t=s==="light"||s==="dark"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
