// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/components/sidebar/SessionSidebar', () => ({
  SessionSidebar: () => <aside aria-label="Боковая панель сессий" />,
}));
vi.mock('../src/components/session/SessionPane', () => ({
  SessionPane: () => <section aria-label="Выбранная сессия" />,
}));

import App from '../src/App';
import {
  LAYOUT_STORAGE_KEY,
  LEFT_DEFAULT,
  LEFT_MAX,
  LEFT_MIN,
  RIGHT_DEFAULT,
  RIGHT_MAX,
  RIGHT_MIN,
  useLayoutStore,
} from '../src/store/useLayoutStore';
import { useSessionStore } from '../src/store/useSessionStore';

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  delete (window as unknown as { matchMedia?: unknown }).matchMedia;
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('ширина инспектора 7.2-B: useLayoutStore и App', () => {
  it('новые значения по умолчанию и границы: RIGHT_DEFAULT=480, RIGHT_MAX=1000, RIGHT_MIN=240, левая панель прежняя', () => {
    expect([LEFT_MIN, LEFT_DEFAULT, LEFT_MAX]).toEqual([200, 320, 600]);
    expect([RIGHT_MIN, RIGHT_DEFAULT, RIGHT_MAX]).toEqual([240, 480, 1000]);
    expect(useLayoutStore.getState().rightWidth).toBe(480);
  });

  it('setRightWidth допускает 1000 и зажимает 1001 до 1000', () => {
    useLayoutStore.getState().setRightWidth(1000);
    expect(useLayoutStore.getState().rightWidth).toBe(1000);
    useLayoutStore.getState().setRightWidth(1001);
    expect(useLayoutStore.getState().rightWidth).toBe(1000);
  });

  it('загрузка из localStorage допускает 1000 и зажимает 1001 до 1000', async () => {
    window.localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify({ rightWidth: 1000 }));
    vi.resetModules();
    let mod = await import('../src/store/useLayoutStore');
    expect(mod.useLayoutStore.getState().rightWidth).toBe(1000);

    window.localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify({ rightWidth: 1001 }));
    vi.resetModules();
    mod = await import('../src/store/useLayoutStore');
    expect(mod.useLayoutStore.getState().rightWidth).toBe(1000);
  });

  it('App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px', () => {
    const { container } = render(<App />);
    const rightPanel = container.querySelector('[data-panel="right"]') as HTMLElement;
    const handle = screen.getByRole('separator', { name: 'Изменить ширину инспектора' });
    expect(rightPanel.style.width).toBe('480px');
    expect(handle.getAttribute('aria-valuenow')).toBe('480');
    expect(handle.getAttribute('aria-valuemax')).toBe('1000');

    act(() => {
      fireEvent.keyDown(handle, { key: 'End' });
    });
    expect(rightPanel.style.width).toBe('1000px');
    expect(handle.getAttribute('aria-valuenow')).toBe('1000');
  });
});
