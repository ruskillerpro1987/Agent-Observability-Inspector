// @vitest-environment jsdom
// Интеграционные тесты оболочки приложения (шаг 2.2-C). Написаны верификатором; агент не имеет права их менять.
// Работает настоящая цепочка App -> SessionSidebar/SessionPane -> стор -> ipcClient; подменены только
// граница Tauri (invoke) и системный диалог (open). Статус-экран шага 0.3 (get_system_status) заменён сайдбаром.
import '../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chain, LEAF_A, MID, TOP } from '../tests/_sidebar_helpers';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));
vi.mock('@tauri-apps/plugin-dialog', () => ({ open: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
import * as AppModule from './App';
import App from './App';
import { useSessionStore } from './store/useSessionStore';
import type { SessionDetails } from './types/sessions';

const invokeMock = vi.mocked(invoke);
const openMock = vi.mocked(open);

const STALE = 'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.';
const FILE_ID = 'f00dcafe-1111-4222-8333-444455556666';

function details(id: string, steps: number): SessionDetails {
  return {
    cascade_id: id,
    trajectory: { trajectory_id: `traj-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps,
    steps: [],
  };
}

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (v: T) => void;
  reject: (e: unknown) => void;
}
function deferred<T>(): Deferred<T> {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

type Handler = (args: Record<string, unknown> | undefined) => unknown;
/** Маршрутизатор invoke по имени команды; неизвестная команда — ошибка теста. */
function route(handlers: Record<string, Handler>): void {
  invokeMock.mockImplementation(((cmd: string, args?: Record<string, unknown>) => {
    const h = handlers[cmd];
    if (!h) return Promise.reject(new Error(`unexpected invoke: ${cmd}`));
    return Promise.resolve(h(args));
  }) as never);
}

const calls = (cmd: string) => invokeMock.mock.calls.filter((c) => c[0] === cmd);
const pane = () => screen.getByRole('region', { name: 'Выбранная сессия' });
const mainButton = (id: string) => screen.getByRole('button', { name: new RegExp(`^${id.slice(0, 8)}`) });

beforeEach(() => {
  invokeMock.mockReset();
  openMock.mockReset();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('App: каркас и запуск', () => {
  it('A1: заголовок, подзаголовок, боковая панель и панель сессии на месте', async () => {
    route({ list_antigravity_sessions: () => chain() });
    const { container } = render(<App />);
    expect(container.querySelector('main.container')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Agent Observability Inspector');
    expect(screen.getByText('Pure Antigravity Edition')).toBeTruthy();
    expect(screen.getByRole('complementary', { name: 'Боковая панель сессий' })).toBeTruthy();
    expect(pane()).toBeTruthy();
    await screen.findByRole('tree');
  });

  it('A2: при запуске список сессий запрашивается ровно один раз; get_system_status не вызывается никогда', async () => {
    route({ list_antigravity_sessions: () => chain() });
    render(<App />);
    await screen.findByRole('tree');
    await new Promise((r) => setTimeout(r, 30));
    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock.mock.calls[0]).toEqual(['list_antigravity_sessions', { roots: null }]);
    expect(calls('get_system_status')).toHaveLength(0);
  });

  it('A3: устаревших текстов шага 0.3 нет ни в одном состоянии', async () => {
    const d = deferred<unknown>();
    invokeMock.mockReturnValueOnce(d.promise as never);
    render(<App />);
    expect(screen.queryByText(STALE)).toBeNull();
    expect(screen.queryByText(/Сессий обнаружено/)).toBeNull();
    d.resolve(chain());
    await screen.findByRole('tree');
    expect(screen.queryByText(STALE)).toBeNull();
    expect(screen.queryByText(/Сессий обнаружено/)).toBeNull();
    expect(screen.queryByText(/Ошибка бэкенда/)).toBeNull();
  });

  it('A4: пока список грузится: «Загрузка сессий…» в сайдбаре и подсказка в панели, alert нет', () => {
    invokeMock.mockReturnValueOnce(new Promise(() => {}) as never);
    render(<App />);
    expect(screen.getByText('Загрузка сессий…')).toBeTruthy();
    expect(pane().textContent).toBe('Выберите сессию в списке слева или откройте файл .db');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('A5: ошибка списка: alert с текстом и кодом, панель по-прежнему с подсказкой', async () => {
    route({
      list_antigravity_sessions: () => {
        throw { code: 'root_not_found', message: 'discovery root not found: X' };
      },
    });
    render(<App />);
    expect((await screen.findByRole('alert')).textContent).toContain('discovery root not found: X (root_not_found)');
    expect(pane().textContent).toContain('Выберите сессию');
  });

  it('A6: пустой список: «Сессий не найдено»', async () => {
    route({ list_antigravity_sessions: () => ({ sessions: [], root_ids: [], problems: [] }) });
    render(<App />);
    await screen.findByText('Сессий не найдено');
    expect(screen.queryByRole('tree')).toBeNull();
  });

  it('A7: модуль App экспортирует только App и default (без остатков статус-экрана)', () => {
    expect(Object.keys(AppModule).sort()).toEqual(['App', 'default']);
    expect(AppModule.App).toBe(App);
  });
});

describe('App: выбор сессии из списка', () => {
  it('A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве', async () => {
    const d = deferred<SessionDetails>();
    route({
      list_antigravity_sessions: () => chain(),
      load_session_details: () => d.promise,
    });
    render(<App />);
    await screen.findByRole('tree');
    fireEvent.click(mainButton(TOP));
    expect(calls('load_session_details')).toHaveLength(1);
    expect(calls('load_session_details')[0]).toEqual(['load_session_details', { sessionId: TOP, roots: null }]);
    expect(within(pane()).getByRole('status').textContent).toBe('Загрузка сессии…');
    await act(async () => {
      d.resolve(details(TOP, 380));
      await Promise.resolve();
    });
    await within(pane()).findByText('Сессия ' + TOP.slice(0, 8));
    expect(within(pane()).getByText('Шагов', { selector: 'dt' }).nextElementSibling?.textContent).toBe('380');
    expect(within(screen.getByRole('tree')).getAllByText(/шагов: 380/)).toHaveLength(1);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз', async () => {
    route({ list_antigravity_sessions: () => chain(), load_session_details: () => details(TOP, 1) });
    render(<App />);
    await screen.findByRole('tree');
    fireEvent.click(mainButton(TOP));
    await within(pane()).findByText('Сессия ' + TOP.slice(0, 8));
    fireEvent.click(mainButton(TOP));
    expect(calls('load_session_details')).toHaveLength(1);
  });

  it('A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI)', async () => {
    const dTop = deferred<SessionDetails>();
    const dOther = deferred<SessionDetails>();
    let n = 0;
    route({
      list_antigravity_sessions: () => chain(),
      load_session_details: () => (n++ === 0 ? dTop.promise : dOther.promise),
    });
    render(<App />);
    await screen.findByRole('tree');
    fireEvent.click(mainButton(TOP));
    fireEvent.click(screen.getByRole('button', { name: new RegExp('^aaaaaaaa') }));
    await act(async () => {
      dOther.resolve(details('aaaaaaaa-0000-4000-8000-000000000001', 5));
      await Promise.resolve();
    });
    await within(pane()).findByText('Сессия aaaaaaaa');
    await act(async () => {
      dTop.resolve(details(TOP, 999));
      await Promise.resolve();
    });
    await new Promise((r) => setTimeout(r, 20));
    expect(within(pane()).getByText('Сессия aaaaaaaa')).toBeTruthy();
    expect(pane().textContent).not.toContain('999');
  });

  it('A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.»', async () => {
    route({
      list_antigravity_sessions: () => chain(),
      load_session_details: () => {
        throw { code: 'session_without_database', message: 'session X has no database' };
      },
    });
    render(<App />);
    await screen.findByRole('tree');
    fireEvent.click(mainButton(TOP));
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toBe('session X has no database (session_without_database)');
    expect(pane().textContent).toBe('Сессия не загружена.');
    expect(screen.getAllByRole('alert')).toHaveLength(1);
  });

  it('A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя', async () => {
    route({
      list_antigravity_sessions: () => chain(),
      load_session_details: () => ({ ...details(MID, 12), parent_cascade_id: TOP }),
    });
    render(<App />);
    await screen.findByRole('tree');
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    fireEvent.click(mainButton(MID));
    await within(pane()).findByText('Сессия ' + MID.slice(0, 8));
    expect(within(pane()).getByText('Родительская сессия', { selector: 'dt' }).nextElementSibling?.textContent).toBe(TOP);
    expect(LEAF_A).toBeTruthy();
  });
});

describe('App: открытие произвольного .db', () => {
  const FILE = 'D:\\Мои сессии\\сессия (1).db';

  it('A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл»', async () => {
    openMock.mockResolvedValueOnce(FILE);
    route({ list_antigravity_sessions: () => chain(), open_session_db: () => details(FILE_ID, 42) });
    render(<App />);
    await screen.findByRole('tree');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Открыть файл .db' }));
      await Promise.resolve();
      await Promise.resolve();
    });
    await within(pane()).findByText('Сессия ' + FILE_ID.slice(0, 8));
    expect(calls('open_session_db')).toHaveLength(1);
    expect(calls('open_session_db')[0]).toEqual(['open_session_db', { path: FILE }]);
    expect(calls('load_session_details')).toHaveLength(0);
    expect(within(pane()).getByText('Шагов', { selector: 'dt' }).nextElementSibling?.textContent).toBe('42');
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    expect(within(section).getByText('сессия (1).db')).toBeTruthy();
    expect(section.textContent).toContain('шагов: 42');
  });

  it('A14: отмена диалога ничего не запускает и ничего не показывает', async () => {
    openMock.mockResolvedValueOnce(null);
    route({ list_antigravity_sessions: () => chain() });
    render(<App />);
    await screen.findByRole('tree');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Открыть файл .db' }));
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(calls('open_session_db')).toHaveLength(0);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('region', { name: 'Открытый файл' })).toBeNull();
    expect(pane().textContent).toContain('Выберите сессию');
  });

  it('A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет', async () => {
    openMock.mockResolvedValueOnce('C:\\x.db');
    route({
      list_antigravity_sessions: () => chain(),
      open_session_db: () => {
        throw { code: 'file_not_found', message: 'database file not found: C:\\x.db' };
      },
    });
    render(<App />);
    await screen.findByRole('tree');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Открыть файл .db' }));
      await Promise.resolve();
      await Promise.resolve();
    });
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toBe('database file not found: C:\\x.db (file_not_found)');
    expect(pane().textContent).toBe('Сессия не загружена.');
    expect(screen.queryByRole('region', { name: 'Открытый файл' })).toBeNull();
  });

  it('A16: «Закрыть файл» возвращает панель к подсказке и убирает секцию', async () => {
    openMock.mockResolvedValueOnce(FILE);
    route({ list_antigravity_sessions: () => chain(), open_session_db: () => details(FILE_ID, 3) });
    render(<App />);
    await screen.findByRole('tree');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Открыть файл .db' }));
      await Promise.resolve();
      await Promise.resolve();
    });
    await screen.findByRole('region', { name: 'Открытый файл' });
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть файл' }));
    await waitFor(() => expect(screen.queryByRole('region', { name: 'Открытый файл' })).toBeNull());
    expect(pane().textContent).toContain('Выберите сессию');
  });

  it('A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии', async () => {
    openMock.mockResolvedValueOnce(FILE);
    route({
      list_antigravity_sessions: () => chain(),
      open_session_db: () => details(FILE_ID, 3),
      load_session_details: () => details(TOP, 380),
    });
    render(<App />);
    await screen.findByRole('tree');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Открыть файл .db' }));
      await Promise.resolve();
      await Promise.resolve();
    });
    await screen.findByRole('region', { name: 'Открытый файл' });
    fireEvent.click(mainButton(TOP));
    await within(pane()).findByText('Сессия ' + TOP.slice(0, 8));
    expect(screen.queryByRole('region', { name: 'Открытый файл' })).toBeNull();
  });
});
