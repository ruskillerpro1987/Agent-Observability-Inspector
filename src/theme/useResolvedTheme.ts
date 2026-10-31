import { useEffect, useState } from 'react';
import { useLayoutStore } from '../store/useLayoutStore';
import { resolveTheme, type ThemeName } from './themes';

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function useResolvedTheme(): ThemeName {
  const pref = useLayoutStore((s) => s.theme);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mql.matches);

    const listener = (e: MediaQueryListEvent | { matches: boolean }) => {
      setSystemDark(e.matches);
    };

    mql.addEventListener('change', listener);
    return () => {
      mql.removeEventListener('change', listener);
    };
  }, []);

  return resolveTheme(pref, systemDark);
}
