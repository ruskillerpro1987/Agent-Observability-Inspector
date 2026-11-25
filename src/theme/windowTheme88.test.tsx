// @vitest-environment jsdom
// Тесты верификатора шага 8.8: тема строки заголовка окна из темы AOI (ТЗ docs/tasks/step_8.8_tz.md §2).
import '../../tests/_guard.mjs';
import { act, cleanup, renderHook } from '@testing-library/react';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { syncWindowTheme, useThemeEffect, windowThemeValue } from './useThemeEffect';
import { useLayoutStore } from '../store/useLayoutStore';

type Call = { cmd: string; args: unknown };
let calls: Call[] = [];
let reply: (cmd: string) => unknown = () => null;

const g = globalThis as { isTauri?: boolean };

function inTauri(on: boolean): void {
  if (on) g.isTauri = true;
  else delete g.isTauri;
}

/** Дождаться, пока отработают обещания invoke (ответ mockIPC приходит асинхронно). */
async function flush(): Promise<void> {
  for (let i = 0; i < 5; i++) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

const themeCalls = (): Call[] => calls.filter((c) => c.cmd === 'set_window_theme');

beforeEach(() => {
  calls = [];
  reply = () => null;
  mockIPC((cmd, args) => {
    calls.push({ cmd, args });
    return reply(cmd);
  });
  useLayoutStore.setState({ theme: 'system' });
});

afterEach(() => {
  cleanup();
  clearMocks();
  inTauri(false);
  vi.restoreAllMocks();
});

describe('8.8 windowThemeValue', () => {
  it('V1 system → null (окно следует за системой), light и dark — как есть', () => {
    expect(windowThemeValue('system')).toBeNull();
    expect(windowThemeValue('light')).toBe('light');
    expect(windowThemeValue('dark')).toBe('dark');
  });
});

describe('8.8 syncWindowTheme', () => {
  it('S1 вне Tauri (браузер, демо-стенд, тесты) ничего не вызывает', async () => {
    inTauri(false);
    syncWindowTheme('dark');
    syncWindowTheme('light');
    syncWindowTheme('system');
    await flush();
    expect(calls).toEqual([]);
  });

  it('S2 в Tauri: одна команда set_window_theme с темой окна', async () => {
    inTauri(true);
    syncWindowTheme('dark');
    await flush();
    expect(themeCalls().map((c) => c.args)).toEqual([{ theme: 'dark' }]);
    syncWindowTheme('light');
    await flush();
    syncWindowTheme('system');
    await flush();
    expect(calls.map((c) => c.cmd)).toEqual(['set_window_theme', 'set_window_theme', 'set_window_theme']);
    expect(calls.map((c) => c.args)).toEqual([{ theme: 'dark' }, { theme: 'light' }, { theme: null }]);
  });

  it('S3 ошибка команды не теряется: console.error с текстом и самой ошибкой, без необработанного отказа', async () => {
    inTauri(true);
    const err = { message: 'Неизвестная тема окна: x', code: 'invalid_theme' };
    reply = () => {
      throw err;
    };
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const unhandled = vi.fn();
    process.on('unhandledRejection', unhandled);
    try {
      syncWindowTheme('dark');
      await flush();
      await new Promise((r) => setTimeout(r, 0));
    } finally {
      process.off('unhandledRejection', unhandled);
    }
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBe('AOI: не удалось сменить тему окна');
    expect(spy.mock.calls[0][1]).toEqual(err);
    expect(unhandled).not.toHaveBeenCalled();
  });

  it('S4 успешный ответ — без сообщений в консоль', async () => {
    inTauri(true);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    syncWindowTheme('light');
    await flush();
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('8.8 useThemeEffect', () => {
  it('E1 в Tauri: при монтировании и при каждой смене темы — по одному вызову с новой темой', async () => {
    inTauri(true);
    useLayoutStore.setState({ theme: 'dark' });
    const { rerender } = renderHook(() => useThemeEffect());
    await flush();
    expect(themeCalls().map((c) => c.args)).toEqual([{ theme: 'dark' }]);

    act(() => useLayoutStore.setState({ theme: 'light' }));
    rerender();
    await flush();
    act(() => useLayoutStore.setState({ theme: 'system' }));
    rerender();
    await flush();
    expect(themeCalls().map((c) => c.args)).toEqual([{ theme: 'dark' }, { theme: 'light' }, { theme: null }]);

    // повторный рендер без смены темы — нового вызова нет
    rerender();
    await flush();
    expect(themeCalls()).toHaveLength(3);
  });

  it('E2 тема страницы по-прежнему ставится: data-theme и color-scheme у <html> меняются вместе с окном', async () => {
    inTauri(true);
    useLayoutStore.setState({ theme: 'dark' });
    renderHook(() => useThemeEffect());
    await flush();
    const root = document.documentElement;
    expect(root.dataset.theme).toBe('dark');
    expect(root.style.getPropertyValue('color-scheme')).toBe('dark');
    act(() => useLayoutStore.setState({ theme: 'light' }));
    await flush();
    expect(root.dataset.theme).toBe('light');
    expect(root.style.getPropertyValue('color-scheme')).toBe('light');
    expect(themeCalls().map((c) => c.args)).toEqual([{ theme: 'dark' }, { theme: 'light' }]);
  });

  it('E3 вне Tauri хук ничего не вызывает', async () => {
    inTauri(false);
    useLayoutStore.setState({ theme: 'dark' });
    renderHook(() => useThemeEffect());
    act(() => useLayoutStore.setState({ theme: 'light' }));
    await flush();
    expect(calls).toEqual([]);
  });
});
