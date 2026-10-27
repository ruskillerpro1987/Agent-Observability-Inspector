// @vitest-environment jsdom
// Тесты кнопки «Открыть .db» и открытого файла в боковой панели (шаг 2.2-B2).
// Написаны верификатором; агент не имеет права их менять. Диалог и действия стора подменены.
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chain, MID } from '../../../tests/_sidebar_helpers';
import type { SessionDetails } from '../../types/sessions';

vi.mock('../../services/ipcClient', async () => {
  const actual = await vi.importActual<typeof import('../../services/ipcClient')>('../../services/ipcClient');
  return { ...actual, pickSessionDbPath: vi.fn() };
});

import { IpcCommandError, pickSessionDbPath } from '../../services/ipcClient';
import { useSessionStore } from '../../store/useSessionStore';
import { SessionSidebar } from './SessionSidebar';

const pickMock = vi.mocked(pickSessionDbPath);
let loadSessions: ReturnType<typeof vi.fn>;
let selectSession: ReturnType<typeof vi.fn>;
let openDbFile: ReturnType<typeof vi.fn>;
let clearSelection: ReturnType<typeof vi.fn>;

type Seed = Partial<ReturnType<typeof useSessionStore.getState>>;

function seed(state: Seed = {}): void {
  useSessionStore.setState({
    loadSessions,
    selectSession,
    openDbFile,
    clearSelection,
    listStatus: 'success',
    list: chain(),
    ...state,
  });
}

function details(id: string, steps: number): SessionDetails {
  return {
    cascade_id: id,
    trajectory: { trajectory_id: `t-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: steps,
    steps: [],
  };
}

const openBtn = () => screen.getByRole('button', { name: 'Открыть файл .db' }) as HTMLButtonElement;
const FILE = 'D:\\Мои сессии\\сессия (1).db';
const FILE_ID = 'f00dcafe-1111-4222-8333-444455556666';

async function clickAndSettle(el: HTMLElement): Promise<void> {
  await act(async () => {
    fireEvent.click(el);
    await Promise.resolve();
    await Promise.resolve();
  });
}

beforeEach(() => {
  pickMock.mockReset();
  loadSessions = vi.fn().mockResolvedValue(undefined);
  selectSession = vi.fn().mockResolvedValue(undefined);
  openDbFile = vi.fn().mockResolvedValue(undefined);
  clearSelection = vi.fn();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('SessionSidebar: кнопка «Открыть .db»', () => {
  it('B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка', () => {
    for (const extra of [
      {},
      { listStatus: 'loading' as const, list: null },
      { listStatus: 'error' as const, list: null, listError: { message: 'x', code: null } },
    ]) {
      seed(extra);
      const { unmount } = render(<SessionSidebar />);
      expect(openBtn().disabled).toBe(false);
      expect(openBtn().type).toBe('button');
      unmount();
    }
  });

  it('B2: клик открывает диалог один раз и передаёт выбранный путь в openDbFile одним аргументом', async () => {
    seed();
    pickMock.mockResolvedValueOnce(FILE);
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(pickMock).toHaveBeenCalledTimes(1);
    expect(pickMock.mock.calls[0]).toEqual([]);
    expect(openDbFile).toHaveBeenCalledTimes(1);
    expect(openDbFile.mock.calls[0]).toEqual([FILE]);
    expect(loadSessions).not.toHaveBeenCalled();
    expect(selectSession).not.toHaveBeenCalled();
  });

  it('B3: отмена диалога (null): ничего не открывается, ошибки нет', async () => {
    seed();
    pickMock.mockResolvedValueOnce(null);
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(openDbFile).not.toHaveBeenCalled();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('B4: ошибка диалога: role="alert" с текстом и кодом, файл не открывается; следующая попытка очищает сообщение', async () => {
    seed();
    pickMock.mockRejectedValueOnce(new IpcCommandError('dialog.open not allowed', 'denied'));
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(screen.getByRole('alert').textContent).toContain('dialog.open not allowed (denied)');
    expect(openDbFile).not.toHaveBeenCalled();
    pickMock.mockResolvedValueOnce(null);
    await clickAndSettle(openBtn());
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('B5: ошибка диалога без кода показывается без пустых скобок', async () => {
    seed();
    pickMock.mockRejectedValueOnce(new IpcCommandError('plain failure', null));
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(screen.getByRole('alert').textContent).toContain('plain failure');
    expect(screen.getByRole('alert').textContent).not.toContain('(');
  });

  it('B6: пока диалог открыт, кнопка недоступна; после ответа снова доступна (повторный клик не открывает второй диалог)', async () => {
    seed();
    let resolvePick!: (v: string | null) => void;
    pickMock.mockReturnValueOnce(new Promise<string | null>((r) => (resolvePick = r)));
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(openBtn().disabled).toBe(true);
    fireEvent.click(openBtn());
    expect(pickMock).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolvePick(null);
      await Promise.resolve();
    });
    expect(openBtn().disabled).toBe(false);
  });

  it('B7: после ошибки диалога кнопка снова доступна', async () => {
    seed();
    pickMock.mockRejectedValueOnce(new Error('boom'));
    render(<SessionSidebar />);
    await clickAndSettle(openBtn());
    expect(openBtn().disabled).toBe(false);
  });
});

describe('SessionSidebar: открытый файл', () => {
  it('B8: без открытого файла секции «Открытый файл» нет', () => {
    seed();
    render(<SessionSidebar />);
    expect(screen.queryByRole('region', { name: 'Открытый файл' })).toBeNull();
  });

  it('B9: с открытым файлом: секция показывает имя файла (без каталога), первые 8 символов id и число шагов', () => {
    seed({
      selectedId: FILE_ID,
      openedFile: { path: FILE, cascadeId: FILE_ID },
      detailsStatus: 'success',
      details: details(FILE_ID, 42),
    });
    render(<SessionSidebar />);
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    expect(within(section).getByText('сессия (1).db')).toBeTruthy();
    expect(section.textContent).toContain(FILE_ID.slice(0, 8));
    expect(section.textContent).toContain('шагов: 42');
    expect(section.textContent).not.toContain('D:\\');
    expect(section.textContent).not.toContain(FILE_ID);
  });

  it('B10: полный путь доступен в подсказке (title) имени файла', () => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'success', details: details(FILE_ID, 1) });
    render(<SessionSidebar />);
    expect(within(screen.getByRole('region', { name: 'Открытый файл' })).getByText('сессия (1).db').getAttribute('title')).toBe(FILE);
  });

  it('B11: имя берётся и из пути с «/»', () => {
    seed({
      selectedId: FILE_ID,
      openedFile: { path: '/home/user/data/x.db', cascadeId: FILE_ID },
      detailsStatus: 'success',
      details: details(FILE_ID, 1),
    });
    render(<SessionSidebar />);
    const section = screen.getByRole('region', { name: 'Открытый файл' });
    expect(within(section).getByText('x.db')).toBeTruthy();
    expect(section.textContent).not.toContain('/home');
  });

  it('B12: пока детали ещё не пришли/устарели, «шагов:» в секции нет', () => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'loading', details: null });
    render(<SessionSidebar />);
    expect(screen.getByRole('region', { name: 'Открытый файл' }).textContent).not.toContain('шагов:');
  });

  it('B12b: детали другой сессии (не того файла): «шагов:» в секции нет', () => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'success', details: details(MID, 99) });
    render(<SessionSidebar />);
    expect(screen.getByRole('region', { name: 'Открытый файл' }).textContent).not.toContain('шагов:');
  });

  it.each(['loading', 'error', 'idle'] as const)('B12c: детали файла при статусе %s: «шагов:» в секции нет', (status) => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: status, details: details(FILE_ID, 7) });
    render(<SessionSidebar />);
    expect(screen.getByRole('region', { name: 'Открытый файл' }).textContent).not.toContain('шагов:');
  });

  it('B13: кнопка «Закрыть файл» вызывает clearSelection ровно один раз без аргументов', () => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'success', details: details(FILE_ID, 1) });
    render(<SessionSidebar />);
    fireEvent.click(within(screen.getByRole('region', { name: 'Открытый файл' })).getByRole('button', { name: 'Закрыть файл' }));
    expect(clearSelection).toHaveBeenCalledTimes(1);
    expect(clearSelection.mock.calls[0]).toEqual([]);
    expect(selectSession).not.toHaveBeenCalled();
  });

  it('B14: файл, не входящий в список, не подсвечивает ни один элемент дерева; шагов у дерева нет', () => {
    seed({ selectedId: FILE_ID, openedFile: { path: FILE, cascadeId: FILE_ID }, detailsStatus: 'success', details: details(FILE_ID, 5) });
    render(<SessionSidebar />);
    const tree = screen.getByRole('tree');
    expect(within(tree).queryAllByRole('treeitem').filter((li) => li.getAttribute('aria-selected') === 'true')).toHaveLength(0);
    expect(within(tree).queryAllByText(/шагов:/)).toHaveLength(0);
  });

  it('B15: файл с cascade_id из списка подсвечивает эту сессию в дереве и показывает шаги у неё', () => {
    seed({ selectedId: MID, openedFile: { path: FILE, cascadeId: MID }, detailsStatus: 'success', details: details(MID, 380) });
    render(<SessionSidebar />);
    const selected = screen.getAllByRole('treeitem').filter((li) => li.getAttribute('aria-selected') === 'true');
    expect(selected).toHaveLength(1);
    expect(within(screen.getByRole('tree')).getAllByText(/шагов: 380/)).toHaveLength(1);
  });
});

describe('SessionSidebar: ошибка загрузки деталей', () => {
  it('B16: ошибка деталей (в т.ч. открытия файла) показывается role="alert" с текстом и кодом', () => {
    seed({ detailsStatus: 'error', details: null, detailsError: { message: 'database file not found: x.db', code: 'file_not_found' } });
    render(<SessionSidebar />);
    expect(screen.getByRole('alert').textContent).toContain('database file not found: x.db (file_not_found)');
  });

  it('B17: ошибка деталей без кода: без скобок', () => {
    seed({ detailsStatus: 'error', details: null, detailsError: { message: 'oops', code: null } });
    render(<SessionSidebar />);
    expect(screen.getByRole('alert').textContent).toContain('oops');
    expect(screen.getByRole('alert').textContent).not.toContain('(');
  });

  it('B18: без ошибки деталей (idle/loading/success) alert нет', () => {
    for (const status of ['idle', 'loading', 'success'] as const) {
      seed({ detailsStatus: status, detailsError: null });
      const { unmount } = render(<SessionSidebar />);
      expect(screen.queryByRole('alert')).toBeNull();
      unmount();
    }
  });

  it('B19: ошибка списка и ошибка деталей показываются одновременно, раздельно', () => {
    seed({
      listStatus: 'error',
      list: null,
      listError: { message: 'list broke', code: 'io' },
      detailsStatus: 'error',
      detailsError: { message: 'details broke', code: 'db' },
    });
    render(<SessionSidebar />);
    const alerts = screen.getAllByRole('alert');
    expect(alerts).toHaveLength(2);
    const texts = alerts.map((a) => a.textContent ?? '');
    expect(texts.some((t) => t.includes('list broke (io)') && !t.includes('details broke'))).toBe(true);
    expect(texts.some((t) => t.includes('details broke (db)') && !t.includes('list broke'))).toBe(true);
  });
});
