// @vitest-environment jsdom
// Хук «какая тема действует сейчас» (шаг 2.4-B2b). Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLayoutStore } from '../store/useLayoutStore';
import { useResolvedTheme } from './useResolvedTheme';

type Listener = (e: { matches: boolean }) => void;
function mockMatchMedia(initial: boolean) {
  const listeners = new Set<Listener>();
  const mql = {
    matches: initial,
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn((_: string, l: Listener) => { listeners.add(l); }),
    removeEventListener: vi.fn((_: string, l: Listener) => { listeners.delete(l); }),
  };
  window.matchMedia = vi.fn(() => mql) as never;
  return { mql, set(v: boolean) { mql.matches = v; listeners.forEach((l) => l({ matches: v })); }, count: () => listeners.size };
}

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  delete (window as unknown as { matchMedia?: unknown }).matchMedia;
});
afterEach(cleanup);

describe('useResolvedTheme', () => {
  it('H1: явная тема light/dark возвращается как есть, независимо от системной', () => {
    mockMatchMedia(true);
    useLayoutStore.getState().setTheme('light');
    expect(renderHook(() => useResolvedTheme()).result.current).toBe('light');
    cleanup();
    mockMatchMedia(false);
    useLayoutStore.getState().setTheme('dark');
    expect(renderHook(() => useResolvedTheme()).result.current).toBe('dark');
  });
  it('H2: «системная» тема следует за системой: тёмная система → dark, светлая → light', () => {
    useLayoutStore.getState().setTheme('system');
    mockMatchMedia(true);
    expect(renderHook(() => useResolvedTheme()).result.current).toBe('dark');
    cleanup();
    mockMatchMedia(false);
    expect(renderHook(() => useResolvedTheme()).result.current).toBe('light');
  });
  it('H3: смена настройки темы обновляет результат сразу', () => {
    mockMatchMedia(false);
    useLayoutStore.getState().setTheme('light');
    const { result } = renderHook(() => useResolvedTheme());
    expect(result.current).toBe('light');
    act(() => useLayoutStore.getState().setTheme('dark'));
    expect(result.current).toBe('dark');
  });
  it('H4: смена системной темы при «системной» настройке обновляет результат', () => {
    const mm = mockMatchMedia(false);
    useLayoutStore.getState().setTheme('system');
    const { result } = renderHook(() => useResolvedTheme());
    expect(result.current).toBe('light');
    act(() => mm.set(true));
    expect(result.current).toBe('dark');
    act(() => mm.set(false));
    expect(result.current).toBe('light');
  });
  it('H5: при явной теме смена системной не влияет', () => {
    const mm = mockMatchMedia(false);
    useLayoutStore.getState().setTheme('light');
    const { result } = renderHook(() => useResolvedTheme());
    act(() => mm.set(true));
    expect(result.current).toBe('light');
  });
  it('H6: слушатель системной темы снимается при размонтировании (нет утечки)', () => {
    const mm = mockMatchMedia(false);
    const { unmount } = renderHook(() => useResolvedTheme());
    expect(mm.count()).toBe(1);
    unmount();
    expect(mm.count()).toBe(0);
  });
  it('H8: самый первый рендер уже с верной темой (без «вспышки» светлой при тёмной системе)', () => {
    mockMatchMedia(true);
    useLayoutStore.getState().setTheme('system');
    const seen: string[] = [];
    renderHook(() => {
      const t = useResolvedTheme();
      seen.push(t);
      return t;
    });
    expect(seen[0]).toBe('dark');
    expect(new Set(seen)).toEqual(new Set(['dark']));
  });
  it('H7: без matchMedia (старая среда) хук не падает и считает систему светлой', () => {
    useLayoutStore.getState().setTheme('system');
    expect(renderHook(() => useResolvedTheme()).result.current).toBe('light');
  });
});
