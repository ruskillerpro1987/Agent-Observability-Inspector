// @vitest-environment jsdom
// Тесты верификатора шага 8.14: подпись «Тема» в шапке — отдельным span (ТЗ docs/tasks/step_8.14_tz.md §1 Б, §3).
import '../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';

const g = globalThis as { isTauri?: boolean };

async function flush(): Promise<void> {
  for (let i = 0; i < 6; i++) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

async function renderApp(tauri: boolean): Promise<HTMLLabelElement> {
  if (tauri) g.isTauri = true;
  else delete g.isTauri;
  render(<App />);
  await flush();
  const labels = document.querySelectorAll<HTMLLabelElement>('header.app-header .header-controls > label');
  expect(labels).toHaveLength(1);
  return labels[0];
}

beforeEach(() => {
  useLayoutStore.getState().reset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  mockIPC((cmd) => {
    if (cmd === 'list_antigravity_sessions') return { sessions: [], root_ids: [], problems: [] };
    if (cmd === 'set_window_theme') return null;
    if (cmd === 'window_control') return false;
    throw new Error(`неожиданная команда ${cmd}`);
  });
});

afterEach(() => {
  cleanup();
  clearMocks();
  delete g.isTauri;
  useLayoutStore.getState().reset();
});

describe('8.14 подпись «Тема» в шапке', () => {
  for (const tauri of [true, false]) {
    const where = tauri ? 'в Tauri' : 'вне Tauri';

    it(`L1 ${where}: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет`, async () => {
      const label = await renderApp(tauri);
      expect([...label.childNodes].map((n) => (n.nodeType === Node.ELEMENT_NODE ? (n as Element).tagName : `#${n.nodeType}`))).toEqual([
        'SPAN',
        'SELECT',
      ]);
      const span = label.children[0] as HTMLElement;
      expect(span.className).toBe('header-controls__label');
      expect(span.textContent).toBe('Тема');
      expect(span.attributes).toHaveLength(1);
      expect(label.textContent?.startsWith('Тема')).toBe(true);
      expect(document.querySelectorAll('.header-controls__label')).toHaveLength(1);
    });

    it(`L2 ${where}: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»`, async () => {
      const label = await renderApp(tauri);
      const select = screen.getByRole('combobox', { name: 'Тема' }) as HTMLSelectElement;
      expect(select.parentElement).toBe(label);
      expect(select.getAttribute('aria-label')).toBe('Тема');
      expect([...select.options].map((o) => [o.value, o.textContent])).toEqual([
        ['system', 'Системная'],
        ['light', 'Светлая'],
        ['dark', 'Тёмная'],
      ]);
      expect(select.value).toBe('system');
      fireEvent.change(select, { target: { value: 'dark' } });
      expect((screen.getByRole('combobox', { name: 'Тема' }) as HTMLSelectElement).value).toBe('dark');
      expect(label.children[0].className).toBe('header-controls__label');
    });
  }

  it('L3 прочее в шапке не меняется: в Tauri три ребёнка (кнопка панели сессий, .header-controls, .window-controls), в .header-controls — кнопка инспектора и label', async () => {
    await renderApp(true);
    const header = document.querySelector('header.app-header')!;
    expect([...header.children].map((c) => c.tagName + (c.className ? `.${c.className}` : ''))).toEqual([
      'BUTTON',
      'DIV.header-controls',
      'DIV.window-controls',
    ]);
    const controls = header.children[1];
    expect([...controls.children].map((c) => c.tagName)).toEqual(['BUTTON', 'LABEL']);
    expect(controls.children[0].getAttribute('aria-label')).toBe('Свернуть инспектор');
  });
});
