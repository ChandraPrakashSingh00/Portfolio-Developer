import { useSyncExternalStore } from 'react';

/*
 * The neon night theme is the default; a visitor's choice of light ("Day Edition")
 * is remembered. index.html applies the saved theme before first paint to avoid a flash.
 */
const THEME_COLORS = { light: '#f6f6f3', dark: '#080808' };
const listeners = new Set();

const readTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function setTheme(theme) {
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable (private mode) — the theme still applies for this visit */
    }
    listeners.forEach((listener) => listener());
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
  else apply();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme() {
  return useSyncExternalStore(subscribe, readTheme, () => 'dark');
}
