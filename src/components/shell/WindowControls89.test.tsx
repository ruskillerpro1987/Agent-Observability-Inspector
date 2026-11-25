// @vitest-environment jsdom
// Тесты верификатора шага 8.9: своя строка заголовка — кнопки окна и перетаскивание за шапку (ТЗ docs/tasks/step_8.9_tz.md §3).
import '../../../tests/_guard.mjs';
import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { inTauriWindow, useWindowDrag, windowControl, WindowControls } from './WindowControls';

type Call = { cmd: string; args: unknown };
let calls: Call[] = [];
let maximized = false;
let fail: string | null = null;

const g = globalThis as { isTauri?: boolean };

function inTauri(on: boolean): void {
  if (on) g.isTauri = true;
  else delete g.isTauri;
}

/** Дождаться, пока отработают обещания invoke (ответ mockIPC приходит асинхронно). */
async function flush(): Promise<void> {
  for (let i = 0; i < 6; i++) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

const actions = (): unknown[] =>
  calls.filter((c) => c.cmd === 'window_control').map((c) => (c.args as { action: unknown }).action);

beforeEach(() => {
  calls = [];
  maximized = false;
  fail = null;
  mockIPC((cmd, args) => {
    calls.push({ cmd, args });
    if (cmd !== 'window_control') throw new Error(`неожиданная команда ${cmd}`);
    const action = (args as { action: string }).action;
    if (fail === action) throw new Error(`отказ ${action}`);
    if (action === 'toggle_maximize') maximized = !maximized;
    if (action === 'close') return false;
    return maximized;
  });
});

afterEach(() => {
  cleanup();
  clearMocks();
  inTauri(false);
  vi.restoreAllMocks();
});

const ICON = (name: string): string => `<span class="codicon codicon-${name} aoi-icon" aria-hidden="true"></span>`;

function winButtons(): HTMLButtonElement[] {
  return [...document.querySelectorAll<HTMLButtonElement>('.window-controls > button')];
}

function expectButtons(middle: 'Развернуть окно' | 'Восстановить окно'): void {
  const btns = winButtons();
  expect(btns.map((b) => b.getAttribute('aria-label'))).toEqual(['Свернуть окно', middle, 'Закрыть окно']);
  expect(btns.map((b) => b.getAttribute('title'))).toEqual(['Свернуть окно', middle, 'Закрыть окно']);
  expect(btns.map((b) => b.getAttribute('type'))).toEqual(['button', 'button', 'button']);
  expect(btns.map((b) => b.className)).toEqual(['window-btn', 'window-btn', 'window-btn window-btn--close']);
  expect(btns.map((b) => b.innerHTML)).toEqual([
    ICON('chrome-minimize'),
    ICON(middle === 'Развернуть окно' ? 'chrome-maximize' : 'chrome-restore'),
    ICON('chrome-close'),
  ]);
}

describe('8.9 inTauriWindow и windowControl', () => {
  it('K1 inTauriWindow — по globalThis.isTauri', () => {
    inTauri(false);
    expect(inTauriWindow()).toBe(false);
    inTauri(true);
    expect(inTauriWindow()).toBe(true);
    g.isTauri = 0 as unknown as boolean;
    expect(inTauriWindow()).toBe(false);
  });

  it('K2 windowControl: команда window_control с { action }, ответ — развёрнуто ли окно', async () => {
    inTauri(true);
    await expect(windowControl('state')).resolves.toBe(false);
    await expect(windowControl('toggle_maximize')).resolves.toBe(true);
    await expect(windowControl('state')).resolves.toBe(true);
    await expect(windowControl('minimize')).resolves.toBe(true);
    await expect(windowControl('start_drag')).resolves.toBe(true);
    await expect(windowControl('close')).resolves.toBe(false);
    expect(calls).toEqual([
      { cmd: 'window_control', args: { action: 'state' } },
      { cmd: 'window_control', args: { action: 'toggle_maximize' } },
      { cmd: 'window_control', args: { action: 'state' } },
      { cmd: 'window_control', args: { action: 'minimize' } },
      { cmd: 'window_control', args: { action: 'start_drag' } },
      { cmd: 'window_control', args: { action: 'close' } },
    ]);
  });

  it('K3 ошибка команды: null и console.error с текстом, действием и самой ошибкой; отказ не уходит наружу', async () => {
    inTauri(true);
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    fail = 'minimize';
    await expect(windowControl('minimize')).resolves.toBeNull();
    expect(err).toHaveBeenCalledTimes(1);
    const [text, action, cause] = err.mock.calls[0];
    expect(text).toBe('AOI: не удалось выполнить действие с окном');
    expect(action).toBe('minimize');
    expect(String(cause)).toContain('отказ minimize');
  });
});

describe('8.9 WindowControls — кнопки окна', () => {
  it('B1 вне Tauri ничего не рисует и ничего не вызывает', async () => {
    inTauri(false);
    const { container } = render(<WindowControls />);
    await flush();
    expect(container.innerHTML).toBe('');
    window.dispatchEvent(new Event('resize'));
    await flush();
    expect(calls).toEqual([]);
  });

  it('B2 в Tauri: при появлении спрашивает state; три кнопки по порядку — «Свернуть», «Развернуть», «Закрыть», только значки', async () => {
    inTauri(true);
    const { container } = render(<WindowControls />);
    await flush();
    expect(actions()).toEqual(['state']);
    expect(container.firstElementChild?.className).toBe('window-controls');
    expect(container.firstElementChild?.children).toHaveLength(3);
    expectButtons('Развернуть окно');
    for (const b of winButtons()) expect(b.textContent).toBe('');
  });

  it('B3 окно уже развёрнуто при появлении → средняя кнопка «Восстановить окно» со значком chrome-restore', async () => {
    inTauri(true);
    maximized = true;
    render(<WindowControls />);
    await flush();
    expectButtons('Восстановить окно');
  });

  it('B4 «Развернуть» → toggle_maximize, кнопка становится «Восстановить»; ещё раз — обратно', async () => {
    inTauri(true);
    render(<WindowControls />);
    await flush();
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть окно' }));
    await flush();
    expect(actions()).toEqual(['state', 'toggle_maximize']);
    expectButtons('Восстановить окно');
    fireEvent.click(screen.getByRole('button', { name: 'Восстановить окно' }));
    await flush();
    expect(actions()).toEqual(['state', 'toggle_maximize', 'toggle_maximize']);
    expectButtons('Развернуть окно');
  });

  it('B5 «Свернуть» → minimize, «Закрыть» → close; по одной команде на щелчок', async () => {
    inTauri(true);
    render(<WindowControls />);
    await flush();
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть окно' }));
    await flush();
    expect(actions()).toEqual(['state', 'minimize']);
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть окно' }));
    await flush();
    expect(actions()).toEqual(['state', 'minimize', 'close']);
  });

  it('B6 смена размера окна (Win+стрелки, двойной щелчок, прилипание) → state и новая кнопка; после ухода — не слушает', async () => {
    inTauri(true);
    const { unmount } = render(<WindowControls />);
    await flush();
    maximized = true;
    window.dispatchEvent(new Event('resize'));
    await flush();
    expect(actions()).toEqual(['state', 'state']);
    expectButtons('Восстановить окно');
    maximized = false;
    window.dispatchEvent(new Event('resize'));
    await flush();
    expectButtons('Развернуть окно');
    unmount();
    window.dispatchEvent(new Event('resize'));
    await flush();
    expect(actions()).toEqual(['state', 'state', 'state']);
  });

  it('B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error', async () => {
    inTauri(true);
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<WindowControls />);
    await flush();
    fail = 'toggle_maximize';
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть окно' }));
    await flush();
    expectButtons('Развернуть окно');
    expect(err).toHaveBeenCalledTimes(1);
    fail = 'state';
    maximized = true;
    window.dispatchEvent(new Event('resize'));
    await flush();
    expectButtons('Развернуть окно');
    expect(err).toHaveBeenCalledTimes(2);
    fail = null;
    window.dispatchEvent(new Event('resize'));
    await flush();
    expectButtons('Восстановить окно');
    fail = 'state';
    maximized = false;
    window.dispatchEvent(new Event('resize'));
    await flush();
    expectButtons('Восстановить окно');
    fail = 'toggle_maximize';
    fireEvent.click(screen.getByRole('button', { name: 'Восстановить окно' }));
    await flush();
    expectButtons('Восстановить окно');
    expect(err).toHaveBeenCalledTimes(4);
  });
});

function Header(): React.JSX.Element {
  const drag = useWindowDrag();
  return (
    <header data-testid="hdr" {...drag}>
      <span data-testid="txt">пусто</span>
      <button type="button">
        <span data-testid="icon">значок</span>
      </button>
      <label>
        Тема
        <select aria-label="Тема">
          <option value="dark">Тёмная</option>
        </select>
      </label>
      <select aria-label="Сортировка">
        <option value="new">Сначала новые</option>
      </select>
      <a href="#x">ссылка</a>
      <input aria-label="поле" />
      <textarea aria-label="текст" />
      <div role="button" data-testid="rb">
        как кнопка
      </div>
    </header>
  );
}

describe('8.9 useWindowDrag — перетаскивание за шапку', () => {
  const hdr = (): HTMLElement => screen.getByTestId('hdr');

  it('D1 нажатие левой кнопки на пустом месте + движение → одна команда start_drag', async () => {
    inTauri(true);
    render(<Header />);
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 1 });
    await flush();
    expect(actions()).toEqual([]);
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    await flush();
    expect(actions()).toEqual(['start_drag']);
  });

  it('D2 на тексте внутри шапки (не элемент управления) — тоже перетаскивание', async () => {
    inTauri(true);
    render(<Header />);
    fireEvent.mouseDown(screen.getByTestId('txt'), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(screen.getByTestId('txt'), { buttons: 1 });
    await flush();
    expect(actions()).toEqual(['start_drag']);
  });

  it('D3 на кнопке, значке кнопки, выборе (в подписи и без), подписи, ссылке, поле, role=button — не перетаскивает', async () => {
    inTauri(true);
    render(<Header />);
    const targets = [
      screen.getByRole('button', { name: 'значок' }),
      screen.getByTestId('icon'),
      screen.getByLabelText('Тема'),
      screen.getByLabelText('Сортировка'),
      document.querySelector('label')!,
      screen.getByText('ссылка'),
      screen.getByLabelText('поле'),
      screen.getByLabelText('текст'),
      screen.getByTestId('rb'),
    ];
    for (const t of targets) {
      fireEvent.mouseDown(t, { button: 0, buttons: 1, detail: 1 });
      fireEvent.mouseMove(t, { buttons: 1 });
      fireEvent.mouseUp(t);
    }
    await flush();
    expect(actions()).toEqual([]);
  });

  it('D4 без движения, после отпускания, правой кнопкой, вторым нажатием двойного щелчка, без зажатой кнопки — не перетаскивает', async () => {
    inTauri(true);
    render(<Header />);
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseUp(hdr());
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    fireEvent.mouseDown(hdr(), { button: 2, buttons: 2, detail: 1 });
    fireEvent.mouseMove(hdr(), { buttons: 2 });
    fireEvent.mouseDown(hdr(), { button: 2, buttons: 2, detail: 1 });
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 2 });
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(hdr(), { buttons: 0 });
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    await flush();
    expect(actions()).toEqual([]);
  });

  it('D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего', async () => {
    inTauri(true);
    render(<Header />);
    fireEvent.doubleClick(hdr());
    await flush();
    expect(actions()).toEqual(['toggle_maximize']);
    fireEvent.doubleClick(screen.getByTestId('txt'));
    await flush();
    expect(actions()).toEqual(['toggle_maximize', 'toggle_maximize']);
    fireEvent.doubleClick(screen.getByTestId('icon'));
    fireEvent.doubleClick(screen.getByLabelText('Тема'));
    fireEvent.doubleClick(screen.getByTestId('rb'));
    fireEvent.doubleClick(hdr(), { button: 2 });
    await flush();
    expect(actions()).toEqual(['toggle_maximize', 'toggle_maximize']);
  });

  it('D6 двойной щелчок отменяет начатое нажатие: движение после него не перетаскивает', async () => {
    inTauri(true);
    render(<Header />);
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 1 });
    fireEvent.doubleClick(hdr());
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    await flush();
    expect(actions()).toEqual(['toggle_maximize']);
  });

  it('D7 вне Tauri ни нажатие с движением, ни двойной щелчок ничего не вызывают', async () => {
    inTauri(false);
    render(<Header />);
    fireEvent.mouseDown(hdr(), { button: 0, buttons: 1, detail: 1 });
    fireEvent.mouseMove(hdr(), { buttons: 1 });
    fireEvent.doubleClick(hdr());
    await flush();
    expect(calls).toEqual([]);
  });
});
