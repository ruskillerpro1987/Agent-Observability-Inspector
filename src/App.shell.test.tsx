// @vitest-environment jsdom
import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mounts = vi.fn();
vi.mock('./components/sidebar/SessionSidebar', () => ({
  SessionSidebar: () => {
    useEffect(() => { mounts(); }, []);
    return <aside aria-label="Боковая панель сессий"><p>sidebar</p></aside>;
  },
}));
vi.mock('./components/session/SessionPane', () => ({
  SessionPane: () => <section aria-label="Выбранная сессия"><p>pane</p></section>,
}));

import App from './App';
import { THEMES } from './theme/themes';
import { LEFT_DEFAULT, RIGHT_DEFAULT, RIGHT_MAX, RIGHT_MIN, useLayoutStore } from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';

const KEY = 'aoi.layout.v1';
const left = (c: HTMLElement) => c.querySelector('[data-panel="left"]') as HTMLElement;
const right = (c: HTMLElement) => c.querySelector('[data-panel="right"]') as HTMLElement;
const hLeft = () => screen.queryByRole('separator', { name: 'Изменить ширину панели сессий' });
const hRight = () => screen.queryByRole('separator', { name: 'Изменить ширину инспектора' });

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
  return {
    mql,
    set(v: boolean) { mql.matches = v; listeners.forEach((l) => l({ matches: v })); },
    count: () => listeners.size,
  };
}

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  window.localStorage.clear();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
  mounts.mockClear();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('style');
  delete (window as unknown as { matchMedia?: unknown }).matchMedia;
});
afterEach(cleanup);

describe('каркас', () => {
  it('S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар', () => {
    const { container } = render(<App />);
    expect(container.querySelector('main.container')).not.toBeNull();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Agent Observability Inspector');
    expect(screen.getByText('Pure Antigravity Edition')).toBeTruthy();
    const side = screen.getByRole('complementary', { name: 'Боковая панель сессий' });
    const pane = screen.getByRole('region', { name: 'Выбранная сессия' });
    const insp = screen.getByRole('complementary', { name: 'Инспектор' });
    expect(left(container).contains(side)).toBe(true);
    expect(right(container)).toBe(insp);
    const before = (a: Node, b: Node) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(before(left(container), pane)).toBe(true);
    expect(before(pane, right(container))).toBe(true);
    expect(screen.getByLabelText('Строка состояния')).toBeTruthy();
  });
  it('S2: инспектор — честная заглушка без выдуманных данных', () => {
    render(<App />);
    const insp = screen.getByRole('complementary', { name: 'Инспектор' });
    expect(within(insp).getByRole('heading', { level: 2 }).textContent).toBe('Инспектор');
    expect(insp.textContent).toBe('ИнспекторПодробности шага появятся здесь');
  });
  it('S3: ширины по умолчанию LEFT_DEFAULT и RIGHT_DEFAULT, панели видимы', () => {
    const { container } = render(<App />);
    expect(left(container).style.width).toBe(`${LEFT_DEFAULT}px`);
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT}px`);
    expect(left(container).hidden).toBe(false);
    expect(right(container).hidden).toBe(false);
  });
  it('S4: ширины берутся из хранилища и обновляются вместе с ним', () => {
    useLayoutStore.setState({ leftWidth: 410, rightWidth: 520 });
    const { container } = render(<App />);
    expect(left(container).style.width).toBe('410px');
    expect(right(container).style.width).toBe('520px');
    act(() => useLayoutStore.getState().setLeftWidth(250));
    expect(left(container).style.width).toBe('250px');
  });
});

describe('схлопывание', () => {
  it('S5: кнопка левой панели: имя, aria-expanded, aria-controls; клик прячет панель', () => {
    const { container } = render(<App />);
    const btn = screen.getByRole('button', { name: 'Свернуть панель сессий' });
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(btn.getAttribute('aria-controls')).toBe(left(container).id);
    expect(left(container).id).not.toBe('');
    fireEvent.click(btn);
    expect(left(container).hidden).toBe(true);
    const back = screen.getByRole('button', { name: 'Развернуть панель сессий' });
    expect(back.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('button', { name: 'Свернуть панель сессий' })).toBeNull();
    fireEvent.click(back);
    expect(left(container).hidden).toBe(false);
  });
  it('S6: то же для инспектора; панели независимы', () => {
    const { container } = render(<App />);
    const btn = screen.getByRole('button', { name: 'Свернуть инспектор' });
    expect(btn.getAttribute('aria-controls')).toBe(right(container).id);
    fireEvent.click(btn);
    expect(right(container).hidden).toBe(true);
    expect(left(container).hidden).toBe(false);
    expect(screen.getByRole('button', { name: 'Развернуть инспектор' }).getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть инспектор' }));
    expect(right(container).hidden).toBe(false);
  });
  it('S7: схлопнутая левая панель не доступна, но остаётся смонтированной (состояние сайдбара не теряется)', () => {
    render(<App />);
    expect(mounts).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
    expect(screen.queryByRole('complementary', { name: 'Боковая панель сессий' })).toBeNull();
    expect(screen.getByRole('complementary', { name: 'Боковая панель сессий', hidden: true })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть панель сессий' }));
    expect(screen.getByRole('complementary', { name: 'Боковая панель сессий' })).toBeTruthy();
    expect(mounts).toHaveBeenCalledTimes(1);
  });
  it('S8: схлопнутая панель сохраняет ширину после разворота', () => {
    const { container } = render(<App />);
    act(() => useLayoutStore.getState().setLeftWidth(444));
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть панель сессий' }));
    expect(left(container).style.width).toBe('444px');
  });
  it('S9: схлопывание записывается в localStorage', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть инспектор' }));
    expect(JSON.parse(window.localStorage.getItem(KEY) as string).rightCollapsed).toBe(true);
  });
  it('S10: восстановление: сохранённое схлопнутое состояние применяется при старте', () => {
    useLayoutStore.setState({ leftCollapsed: true, rightCollapsed: true });
    const { container } = render(<App />);
    expect(left(container).hidden).toBe(true);
    expect(right(container).hidden).toBe(true);
    expect(screen.getByRole('button', { name: 'Развернуть панель сессий' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Развернуть инспектор' })).toBeTruthy();
  });
});

describe('ручки изменения ширины', () => {
  it('S11: две ручки с aria-значениями; у схлопнутой панели ручки нет', () => {
    render(<App />);
    const l = hLeft() as HTMLElement;
    const r = hRight() as HTMLElement;
    expect(l.getAttribute('aria-orientation')).toBe('vertical');
    expect([l.getAttribute('aria-valuenow'), l.getAttribute('aria-valuemin'), l.getAttribute('aria-valuemax')]).toEqual(['320', '200', '600']);
    expect([r.getAttribute('aria-valuenow'), r.getAttribute('aria-valuemin'), r.getAttribute('aria-valuemax')]).toEqual([String(RIGHT_DEFAULT), String(RIGHT_MIN), String(RIGHT_MAX)]);
    expect(l.tabIndex).toBe(0);
    expect(r.tabIndex).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть панель сессий' }));
    expect(hLeft()).toBeNull();
    expect(hRight()).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть инспектор' }));
    expect(hRight()).toBeNull();
  });
  it('S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End', () => {
    const { container } = render(<App />);
    const l = hLeft() as HTMLElement;
    fireEvent.keyDown(l, { key: 'ArrowRight' });
    expect(left(container).style.width).toBe('336px');
    fireEvent.keyDown(l, { key: 'ArrowLeft' });
    fireEvent.keyDown(l, { key: 'ArrowLeft' });
    expect(left(container).style.width).toBe('304px');
    fireEvent.keyDown(l, { key: 'ArrowRight', shiftKey: true });
    expect(left(container).style.width).toBe('368px');
    fireEvent.keyDown(l, { key: 'ArrowLeft', shiftKey: true });
    expect(left(container).style.width).toBe('304px');
    fireEvent.keyDown(l, { key: 'Home' });
    expect(left(container).style.width).toBe('200px');
    fireEvent.keyDown(l, { key: 'End' });
    expect(left(container).style.width).toBe('600px');
    expect(l.getAttribute('aria-valuenow')).toBe('600');
  });
  it('S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End', () => {
    const { container } = render(<App />);
    const r = hRight() as HTMLElement;
    fireEvent.keyDown(r, { key: 'ArrowLeft' });
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT + 16}px`);
    fireEvent.keyDown(r, { key: 'ArrowRight' });
    fireEvent.keyDown(r, { key: 'ArrowRight' });
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT - 16}px`);
    fireEvent.keyDown(r, { key: 'ArrowLeft', shiftKey: true });
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT - 16 + 64}px`);
    fireEvent.keyDown(r, { key: 'Home' });
    expect(right(container).style.width).toBe(`${RIGHT_MIN}px`);
    fireEvent.keyDown(r, { key: 'End' });
    expect(right(container).style.width).toBe(`${RIGHT_MAX}px`);
  });
  it('S14: прочие клавиши ничего не меняют; обработанные стрелки гасят действие по умолчанию', () => {
    const { container } = render(<App />);
    const l = hLeft() as HTMLElement;
    expect(fireEvent.keyDown(l, { key: 'a' })).toBe(true);
    expect(fireEvent.keyDown(l, { key: 'Tab' })).toBe(true);
    expect(fireEvent.keyDown(l, { key: 'ArrowUp' })).toBe(true);
    expect(left(container).style.width).toBe('320px');
    expect(fireEvent.keyDown(l, { key: 'ArrowRight' })).toBe(false);
  });
  it('S15: перетаскивание левой ручки мышью: ширина = стартовая + смещение; после mouseup движения игнорируются', () => {
    const { container } = render(<App />);
    const l = hLeft() as HTMLElement;
    fireEvent.mouseDown(l, { clientX: 300, button: 0 });
    fireEvent.mouseMove(window, { clientX: 350 });
    expect(left(container).style.width).toBe('370px');
    fireEvent.mouseMove(window, { clientX: 330 });
    expect(left(container).style.width).toBe('350px');
    fireEvent.mouseUp(window);
    fireEvent.mouseMove(window, { clientX: 500 });
    expect(left(container).style.width).toBe('350px');
  });
  it('S16: правая ручка тянется в обратную сторону', () => {
    const { container } = render(<App />);
    const r = hRight() as HTMLElement;
    fireEvent.mouseDown(r, { clientX: 800, button: 0 });
    fireEvent.mouseMove(window, { clientX: 750 });
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT + 50}px`);
    fireEvent.mouseMove(window, { clientX: 830 });
    expect(right(container).style.width).toBe(`${RIGHT_DEFAULT - 30}px`);
    fireEvent.mouseUp(window);
  });
  it('S17: границы при перетаскивании: зажим 200..600 и RIGHT_MIN..RIGHT_MAX', () => {
    const { container } = render(<App />);
    fireEvent.mouseDown(hLeft() as HTMLElement, { clientX: 0, button: 0 });
    fireEvent.mouseMove(window, { clientX: 10000 });
    expect(left(container).style.width).toBe('600px');
    fireEvent.mouseMove(window, { clientX: -10000 });
    expect(left(container).style.width).toBe('200px');
    fireEvent.mouseUp(window);
    fireEvent.mouseDown(hRight() as HTMLElement, { clientX: 0, button: 0 });
    fireEvent.mouseMove(window, { clientX: -10000 });
    expect(right(container).style.width).toBe(`${RIGHT_MAX}px`);
    fireEvent.mouseMove(window, { clientX: 10000 });
    expect(right(container).style.width).toBe(`${RIGHT_MIN}px`);
    fireEvent.mouseUp(window);
  });
  it('S18: только основная кнопка мыши начинает перетаскивание', () => {
    const { container } = render(<App />);
    fireEvent.mouseDown(hLeft() as HTMLElement, { clientX: 300, button: 2 });
    fireEvent.mouseMove(window, { clientX: 400 });
    expect(left(container).style.width).toBe('320px');
    fireEvent.mouseUp(window);
  });
  it('S18b: mousedown основной кнопкой гасит выделение текста (preventDefault), правой — нет', () => {
    render(<App />);
    const l = hLeft() as HTMLElement;
    expect(fireEvent.mouseDown(l, { clientX: 1, button: 2 })).toBe(true);
    expect(fireEvent.mouseDown(l, { clientX: 1, button: 0 })).toBe(false);
    fireEvent.mouseUp(window);
  });
  it('S19: размонтирование во время перетаскивания снимает обработчики', () => {
    const { unmount } = render(<App />);
    const add = vi.spyOn(window, 'addEventListener');
    const rem = vi.spyOn(window, 'removeEventListener');
    fireEvent.mouseDown(hLeft() as HTMLElement, { clientX: 300, button: 0 });
    const added = add.mock.calls.filter((c) => c[0] === 'mousemove' || c[0] === 'mouseup').length;
    expect(added).toBeGreaterThanOrEqual(2);
    unmount();
    const removed = rem.mock.calls.filter((c) => c[0] === 'mousemove' || c[0] === 'mouseup').length;
    expect(removed).toBeGreaterThanOrEqual(added);
    fireEvent.mouseMove(window, { clientX: 999 });
    expect(useLayoutStore.getState().leftWidth).toBe(320);
  });
  it('S20: ширина сохраняется в localStorage', () => {
    render(<App />);
    fireEvent.keyDown(hLeft() as HTMLElement, { key: 'ArrowRight' });
    expect(JSON.parse(window.localStorage.getItem(KEY) as string).leftWidth).toBe(336);
  });
});

describe('горячие клавиши', () => {
  it('S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как Ctrl', () => {
    const { container } = render(<App />);
    expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true })).toBe(false);
    expect(left(container).hidden).toBe(true);
    fireEvent.keyDown(document.body, { key: 'b', metaKey: true });
    expect(left(container).hidden).toBe(false);
    expect(fireEvent.keyDown(document.body, { key: 'B', ctrlKey: true, shiftKey: true })).toBe(false);
    expect(right(container).hidden).toBe(true);
    expect(left(container).hidden).toBe(false);
    fireEvent.keyDown(document.body, { key: 'B', metaKey: true, shiftKey: true });
    expect(right(container).hidden).toBe(false);
  });
  it('S22: без Ctrl/Meta, с Alt или другой клавишей — ничего не происходит и действие по умолчанию цело', () => {
    const { container } = render(<App />);
    expect(fireEvent.keyDown(document.body, { key: 'b' })).toBe(true);
    expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true, altKey: true })).toBe(true);
    expect(fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true })).toBe(true);
    expect(left(container).hidden).toBe(false);
    expect(right(container).hidden).toBe(false);
  });
  it('S23: в полях ввода и select горячие клавиши не срабатывают', () => {
    const { container } = render(<App />);
    const sel = screen.getByLabelText('Тема');
    expect(fireEvent.keyDown(sel, { key: 'b', ctrlKey: true })).toBe(true);
    expect(left(container).hidden).toBe(false);
    const input = document.createElement('input');
    document.body.appendChild(input);
    expect(fireEvent.keyDown(input, { key: 'b', ctrlKey: true })).toBe(true);
    const ta = document.createElement('textarea');
    document.body.appendChild(ta);
    expect(fireEvent.keyDown(ta, { key: 'b', ctrlKey: true })).toBe(true);
    expect(left(container).hidden).toBe(false);
    input.remove();
    ta.remove();
  });
  it('S24: размонтирование снимает обработчик горячих клавиш', () => {
    const { unmount } = render(<App />);
    unmount();
    fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true });
    expect(useLayoutStore.getState().leftCollapsed).toBe(false);
  });
});

describe('тема', () => {
  it('S25: переключатель «Тема»: select с тремя вариантами, по умолчанию «system»', () => {
    render(<App />);
    const sel = screen.getByLabelText('Тема') as HTMLSelectElement;
    expect(sel.tagName).toBe('SELECT');
    expect([...sel.options].map((o) => [o.value, o.textContent])).toEqual([
      ['system', 'Системная'], ['light', 'Светлая'], ['dark', 'Тёмная'],
    ]);
    expect(sel.value).toBe('system');
  });
  it('S26: выбор темы применяет токены к <html> и сохраняет выбор', () => {
    render(<App />);
    const sel = screen.getByLabelText('Тема') as HTMLSelectElement;
    fireEvent.change(sel, { target: { value: 'dark' } });
    const html = document.documentElement;
    expect(html.dataset.theme).toBe('dark');
    expect(html.style.getPropertyValue('--aoi-bg')).toBe(THEMES.dark.bg);
    expect(html.style.getPropertyValue('--aoi-text')).toBe(THEMES.dark.text);
    expect(JSON.parse(window.localStorage.getItem(KEY) as string).theme).toBe('dark');
    fireEvent.change(sel, { target: { value: 'light' } });
    expect(html.dataset.theme).toBe('light');
    expect(html.style.getPropertyValue('--aoi-bg')).toBe(THEMES.light.bg);
    expect(sel.value).toBe('light');
  });
  it('S27: system без matchMedia → светлая, без исключений', () => {
    expect(() => render(<App />)).not.toThrow();
    expect(document.documentElement.dataset.theme).toBe('light');
  });
  it('S28: system следует за системой и реагирует на смену', () => {
    const mm = mockMatchMedia(true);
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    act(() => mm.set(false));
    expect(document.documentElement.dataset.theme).toBe('light');
    act(() => mm.set(true));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
  it('S29: явная тема игнорирует систему и не держит подписку', () => {
    const mm = mockMatchMedia(true);
    render(<App />);
    expect(mm.count()).toBe(1);
    fireEvent.change(screen.getByLabelText('Тема'), { target: { value: 'light' } });
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(mm.count()).toBe(0);
    act(() => mm.set(false));
    act(() => mm.set(true));
    expect(document.documentElement.dataset.theme).toBe('light');
    fireEvent.change(screen.getByLabelText('Тема'), { target: { value: 'system' } });
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(mm.count()).toBe(1);
  });
  it('S30: размонтирование снимает подписку на систему', () => {
    const mm = mockMatchMedia(false);
    const { unmount } = render(<App />);
    expect(mm.count()).toBe(1);
    unmount();
    expect(mm.count()).toBe(0);
    expect(mm.mql.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function));
  });
  it('S31: сохранённая тёмная тема применяется при старте', () => {
    useLayoutStore.setState({ theme: 'dark' });
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('строка состояния', () => {
  const bar = () => screen.getByLabelText('Строка состояния').textContent;
  it('S32: idle → «Сессия не выбрана»', () => {
    render(<App />);
    expect(bar()).toBe('Сессия не выбрана');
  });
  it('S33: следит за хранилищем: загрузка → успех → ошибка', () => {
    render(<App />);
    act(() => useSessionStore.setState({ detailsStatus: 'loading' }));
    expect(bar()).toBe('Загрузка сессии');
    act(() => useSessionStore.setState({
      detailsStatus: 'success',
      details: { cascade_id: '7363ff4a-5f34-40b5-85c8-0b899c254816', step_count: 356 } as never,
    }));
    expect(bar()).toBe('Сессия 7363ff4a · 356 шагов');
    act(() => useSessionStore.setState({ detailsStatus: 'error', details: null }));
    expect(bar()).toBe('Сессия не загружена');
  });
});
