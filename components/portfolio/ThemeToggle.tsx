"use client";

import { THEME_KEY } from "./theme";

const root = () => document.documentElement;

function applyTheme(theme: "light" | "dark") {
  root().dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

let latest: ViewTransition | null = null;

/**
 * Switches theme with a circular reveal growing out of the button.
 * Which icon shows is decided in CSS from <html data-theme>, so there is no
 * React state to get out of sync with the pre-paint script in the layout.
 */
export default function ThemeToggle() {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = root().dataset.theme === "light" ? "dark" : "light";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) {
      applyTheme(next);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const { style, classList } = root();
    style.setProperty("--reveal-x", `${x}px`);
    style.setProperty("--reveal-y", `${y}px`);
    style.setProperty("--reveal-r", `${radius}px`);
    classList.add("theme-switching");

    const transition = document.startViewTransition(() => applyTheme(next));
    latest = transition;
    // A quick second click skips this transition: `ready` then rejects, by design.
    transition.ready.catch(() => {});
    const cleanUp = () => {
      if (latest === transition) classList.remove("theme-switching");
    };
    transition.finished.then(cleanUp, cleanUp);
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between dark and light theme" className="theme-toggle">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-moon">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
