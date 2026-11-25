// @vitest-environment jsdom
// Тесты верификатора шага 8.9: шапка окна — своя строка заголовка (ТЗ docs/tasks/step_8.9_tz.md §3).
import '../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';

type Call = { cmd: string; args: unknown };
let calls: Call[] = [];
let maximized = false;

const g = globalThis as { isTauri?: boolean };

async function flush(): Promise<void> {
  for (let i = 0; i < 6; i++) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

const windowActions = (): unknown[] =>
  calls.filter((c) => c.cmd === 'window_control').map((c) => (c.args as { action: unknown }).action);

async function renderApp(tauri: boolean): Promise<HTMLElement> {
  if (tauri) g.isTauri = true;
  else delete g.isTauri;
  render(<App />);
  await flush();
  const header = document.querySelector<HTMLElement>('header.app-header');
  expect(header).not.toBeNull();
  return header!;
}

beforeEach(() => {
  calls = [];
  maximized = false;
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  mockIPC((cmd, args) => {
    calls.push({ cmd, args });
    if (cmd === 'list_antigravity_sessions') return { sessions: [], root_ids: [], problems: [] };
    if (cmd === 'set_window_theme') return null;
    if (cmd === 'window_control') {
      if ((args as { action: string }).action === 'toggle_maximize') maximized = !maximized;
      return maximized;
    }
    throw new Error(`неожиданная команда ${cmd}`);
  });
});

afterEach(() => {
  cleanup();
  clearMocks();
  delete g.isTauri;
  useLayoutStore.getState().reset();
  vi.restoreAllMocks();
});

describe('8.9 шапка — своя строка заголовка', () => {
  it('A1 в Tauri: кнопка панели сессий, .header-controls, затем .window-controls последним; кнопок окна три', async () => {
    const header = await renderApp(true);
    const kids = [...header.children];
    expect(kids).toHaveLength(3);
    expect(kids[0].getAttribute('aria-label')).toBe('Свернуть панель сессий');
    expect(kids[1].className).toBe('header-controls');
    expect(kids[2].className).toBe('window-controls');
    expect([...kids[2].children].map((b) => b.getAttribute('aria-label'))).toEqual([
      'Свернуть окно',
      'Развернуть окно',
      'Закрыть окно',
    ]);
    expect(windowActions()).toEqual(['state']);
  });

  it('A2 вне Tauri (демо-стенд): кнопок окна нет, команд окна нет', async () => {
    const header = await renderApp(false);
    expect(header.children).toHaveLength(2);
    expect(document.querySelector('.window-controls')).toBeNull();
    expect(windowActions()).toEqual([]);
  });

  it('A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label', async () => {
    await renderApp(true);
    expect(document.querySelectorAll('.header-btn__label')).toHaveLength(0);
    for (const name of ['Свернуть панель сессий', 'Свернуть инспектор']) {
      const btn = screen.getByRole('button', { name });
      expect(btn.textContent).toBe('');
      expect(btn.getAttribute('title')).toBe(name);
      expect(btn.children).toHaveLength(1);
      expect(btn.firstElementChild?.getAttribute('aria-hidden')).toBe('true');
    }
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
    const expand = screen.getByRole('button', { name: 'Развернуть панель сессий' });
    expect(expand.textContent).toBe('');
    expect(expand.getAttribute('title')).toBe('Развернуть панель сессий');
  });

  it('A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет', async () => {
    const header = await renderApp(true);
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Свернуть инспектор' }), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(header, { buttons: 1 });
    fireEvent.mouseDown(screen.getByLabelText('Тема'), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(header, { buttons: 1 });
    await flush();
    expect(windowActions()).toEqual(['state']);
    fireEvent.mouseDown(header, { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(header, { buttons: 1 });
    await flush();
    expect(windowActions()).toEqual(['state', 'start_drag']);
  });

  it('A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет', async () => {
    const header = await renderApp(true);
    fireEvent.doubleClick(header);
    await flush();
    expect(windowActions()).toEqual(['state', 'toggle_maximize']);
    // окно развернулось — Windows меняет размер страницы
    window.dispatchEvent(new Event('resize'));
    await flush();
    expect(screen.getByRole('button', { name: 'Восстановить окно' })).toBeTruthy();
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Свернуть окно' }));
    await flush();
    expect(windowActions()).toEqual(['state', 'toggle_maximize', 'state']);
  });
});
