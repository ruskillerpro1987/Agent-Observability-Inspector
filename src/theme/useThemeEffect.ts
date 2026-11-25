import { useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { useLayoutStore } from '../store/useLayoutStore';
import { applyTheme, resolveTheme } from './themes';
import type { ThemePreference } from './themes';

export function windowThemeValue(theme: ThemePreference): 'light' | 'dark' | null {
  return theme === 'system' ? null : theme;
}

/** Окно Tauri: тот же признак, что у isTauri() из @tauri-apps/api/core (globalThis.isTauri). */
function inTauriWindow(): boolean {
  return Boolean((globalThis as { isTauri?: unknown }).isTauri);
}

export function syncWindowTheme(theme: ThemePreference): void {
  if (!inTauriWindow()) return;
  invoke('set_window_theme', { theme: windowThemeValue(theme) }).catch((err: unknown) => {
    console.error('AOI: не удалось сменить тему окна', err);
  });
}

export function useThemeEffect(): void {
  const theme = useLayoutStore((s) => s.theme);

  useEffect(() => {
    syncWindowTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (theme === 'system') {
      const hasMatchMedia = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
      if (!hasMatchMedia) {
        applyTheme(document.documentElement, 'light');
        return;
      }

      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(document.documentElement, resolveTheme('system', mql.matches));

      const listener = (e: MediaQueryListEvent | { matches: boolean }) => {
        applyTheme(document.documentElement, resolveTheme('system', e.matches));
      };

      mql.addEventListener('change', listener);
      return () => {
        mql.removeEventListener('change', listener);
      };
    } else {
      applyTheme(document.documentElement, resolveTheme(theme, false));
    }
  }, [theme]);
}
