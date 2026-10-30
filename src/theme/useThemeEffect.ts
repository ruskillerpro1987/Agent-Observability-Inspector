import { useEffect } from 'react';
import { useLayoutStore } from '../store/useLayoutStore';
import { applyTheme, resolveTheme } from './themes';

export function useThemeEffect(): void {
  const theme = useLayoutStore((s) => s.theme);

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
