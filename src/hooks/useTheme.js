import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './useInView';

export const THEMES = [
  { id: 'obsidian', label: 'Obsidian', note: 'True black', a: '#050505', b: '#f4f4f2' },
  { id: 'graphite', label: 'Graphite', note: 'Soft dark', a: '#1b1b1d', b: '#ececea' },
  { id: 'mist', label: 'Mist', note: 'Mid-grey', a: '#dededa', b: '#121212' },
  { id: 'paper', label: 'Paper', note: 'Bright white', a: '#fbfbfa', b: '#0a0a0a' },
];

const KEY = 'sp-theme';

function initialTheme() {
  const saved = localStorage.getItem(KEY);
  if (THEMES.some((t) => t.id === saved)) return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'paper' : 'obsidian';
}

export function useTheme() {
  const [theme, setThemeState] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  }, [theme]);

  /** Switch theme with a circular wipe from (x, y), using the View Transitions API when available. */
  const setTheme = useCallback((next, x = window.innerWidth / 2, y = 0) => {
    if (next === theme) return;
    const apply = () => {
      flushSync(() => setThemeState(next));
      document.documentElement.dataset.theme = next;
    };
    if (!document.startViewTransition || prefersReducedMotion()) {
      apply();
      return;
    }
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }, [theme]);

  return { theme, setTheme };
}
