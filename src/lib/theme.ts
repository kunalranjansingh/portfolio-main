"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const EVENT = "themechange";
const KEY = "theme";

function read(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

const THEME_COLOR = { light: "#e8e4e0", dark: "#161414" } as const;

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") root.dataset.theme = "dark";
  else delete root.dataset.theme;
  // keep the mobile browser bar in step with the page
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage unavailable — theme still applies for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Switch theme with a whole-page crossfade where the browser supports it. */
export function setTheme(theme: Theme) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => apply(theme));
  } else {
    apply(theme);
  }
}

export function toggleTheme() {
  setTheme(read() === "dark" ? "light" : "dark");
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "light");
}
