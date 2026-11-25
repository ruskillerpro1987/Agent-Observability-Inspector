// @vitest-environment jsdom
// Тесты верификатора шага 8.8: шапка без названия, кнопка панели сессий слева, запоминание «Сведений», список сессий (ТЗ docs/tasks/step_8.8_tz.md §3).
import '../tests/_guard.mjs';
import { act, cleanup, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';

const WAIT_OPTS = { timeout: 2500 };
const KEY = 'aoi.layout.v1';

function getPane(): HTMLElement {
  return screen.getByRole('region', { name: 'Выбранная сессия' });
}

async function openSession(prefix: string): Promise<HTMLElement> {
  const pane = getPane();
  const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
  fireEvent.click(within(tree).getByRole('button', { name: new RegExp(prefix) }));
  await within(pane).findByRole('heading', { level: 2, name: `Сессия ${prefix}` }, WAIT_OPTS);
  return pane;
}

const childTags = (el: Element): string[] =>
  [...el.children].map((c) => c.tagName + (c.className ? `.${String(c.className)}` : ''));

describe('8.8: всё окно на демо-данных (demoMain)', () => {
  beforeAll(async () => {
    cleanup();
    window.localStorage.clear();
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    useLayoutStore.getState().reset();
    document.body.innerHTML = '<div id="root"></div>';
    await import('./demo/demoMain');
    await waitFor(() => {
      expect(useSessionStore.getState().listStatus).toBe('success');
    }, WAIT_OPTS);
  });

  afterAll(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
    useLayoutStore.getState().reset();
    window.localStorage.clear();
    document.body.innerHTML = '';
    delete (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__;
    delete (window as { __TAURI_EVENT_PLUGIN_INTERNALS__?: unknown }).__TAURI_EVENT_PLUGIN_INTERNALS__;
  });

  it('H1 шапка: ровно два ребёнка — кнопка панели сессий и .header-controls; без h1 и подзаголовка', () => {
    const headers = document.querySelectorAll('header.app-header');
    expect(headers).toHaveLength(1);
    const header = headers[0];
    expect(childTags(header)).toEqual(['BUTTON', 'DIV.header-controls']);
    const left = header.children[0] as HTMLElement;
    expect(left.getAttribute('aria-label')).toBe('Свернуть панель сессий');
    expect(left.getAttribute('aria-controls')).toBe('left-panel');
    expect(left.getAttribute('aria-expanded')).toBe('true');
    expect(left.getAttribute('type')).toBe('button');
    const controls = header.children[1];
    expect(childTags(controls)).toEqual(['BUTTON', 'LABEL']);
    expect(controls.children[0].getAttribute('aria-label')).toBe('Свернуть инспектор');
    expect(controls.children[1].textContent?.startsWith('Тема')).toBe(true);
    expect(header.querySelectorAll('h1, p')).toHaveLength(0);
  });

  it('H2 названия приложения нет нигде в окне (его показывает строка заголовка окна)', () => {
    const text = document.body.textContent ?? '';
    expect(text).not.toContain('Agent Observability Inspector');
    expect(text).not.toContain('Pure Antigravity Edition');
    expect(document.querySelectorAll('h1')).toHaveLength(0);
  });

  it('H3 кнопка панели сессий остаётся первой и слева после сворачивания и разворачивания', () => {
    const header = document.querySelector('header.app-header')!;
    try {
      fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
      expect(header.firstElementChild?.getAttribute('aria-label')).toBe('Развернуть панель сессий');
      expect(document.getElementById('left-panel')?.hidden).toBe(true);
      fireEvent.click(screen.getByRole('button', { name: 'Развернуть панель сессий' }));
      expect(header.firstElementChild?.getAttribute('aria-label')).toBe('Свернуть панель сессий');
      expect(document.getElementById('left-panel')?.hidden).toBe(false);
      expect(childTags(header)).toEqual(['BUTTON', 'DIV.header-controls']);
    } finally {
      useLayoutStore.setState({ leftCollapsed: false });
    }
  });

  it('H4 список сессий: дерево — прямой ребёнок боковой панели (прокручивается только оно)', async () => {
    const tree = await screen.findByRole('tree', { name: 'Дерево сессий' }, WAIT_OPTS);
    const side = screen.getByRole('complementary', { name: 'Боковая панель сессий' });
    expect(tree.parentElement).toBe(side);
    expect(side.classList.contains('sidebar')).toBe(true);
    expect(side.querySelector(':scope > .sidebar-head')).not.toBeNull();
    expect(side.querySelector(':scope > .sidebar-controls')).not.toBeNull();
  });

  it('I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище', async () => {
    try {
      let pane = await openSession('7363ff4a');
      expect(within(pane).getByRole('button', { name: 'Скрыть сведения' }).getAttribute('aria-expanded')).toBe('true');
      expect(pane.querySelector(':scope > dl')).not.toBeNull();

      fireEvent.click(within(pane).getByRole('button', { name: 'Скрыть сведения' }));
      expect(useLayoutStore.getState().infoCollapsed).toBe(true);
      expect(JSON.parse(window.localStorage.getItem(KEY) as string).infoCollapsed).toBe(true);
      expect(within(pane).getByRole('button', { name: 'Показать сведения' }).getAttribute('aria-expanded')).toBe('false');
      expect(pane.querySelector(':scope > dl')).toBeNull();

      pane = await openSession('75424907');
      expect(within(pane).getByRole('button', { name: 'Показать сведения' })).toBeTruthy();
      expect(pane.querySelector(':scope > dl')).toBeNull();
      expect(within(pane).queryByText('Телеметрия модели')).toBeNull();

      fireEvent.click(within(pane).getByRole('button', { name: 'Показать сведения' }));
      expect(useLayoutStore.getState().infoCollapsed).toBe(false);
      expect(JSON.parse(window.localStorage.getItem(KEY) as string).infoCollapsed).toBe(false);
      expect(pane.querySelector(':scope > dl')).not.toBeNull();
    } finally {
      useLayoutStore.setState({ infoCollapsed: false });
    }
  });

  it('I2 состояние из хранилища действует сразу: true — свёрнуто при открытии сессии, false — снова открыто', async () => {
    try {
      useLayoutStore.setState({ infoCollapsed: true });
      const pane = await openSession('7363ff4a');
      expect(within(pane).getByRole('button', { name: 'Показать сведения' })).toBeTruthy();
      expect(pane.querySelector(':scope > dl')).toBeNull();
      act(() => useLayoutStore.setState({ infoCollapsed: false }));
      expect(within(pane).getByRole('button', { name: 'Скрыть сведения' })).toBeTruthy();
      expect(pane.querySelector(':scope > dl')).not.toBeNull();
    } finally {
      useLayoutStore.setState({ infoCollapsed: false });
    }
  });

  it('S1 строка состояния на месте и показывает выбранную сессию', async () => {
    await openSession('7363ff4a');
    const bar = screen.getByLabelText('Строка состояния');
    expect(bar.tagName).toBe('FOOTER');
    expect(bar.className).toBe('status-bar');
    expect(bar.textContent).toBe('Сессия 7363ff4a · 103 шага');
  });
});
