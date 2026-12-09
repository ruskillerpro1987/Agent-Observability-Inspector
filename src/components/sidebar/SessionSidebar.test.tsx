// @vitest-environment jsdom
// Тесты боковой панели сессий (шаг 2.2). Написаны верификатором; агент не имеет права их менять.
// Панель подключена к реальному zustand-стору; действия стора подменяются шпионами, сеть/Tauri не трогаются.
import '../../../tests/_guard.mjs';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { chain, LEAF_B, MID, OTHER, listOf, sess, TOP } from '../../../tests/_sidebar_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails, SessionList } from '../../types/sessions';
import { SessionSidebar } from './SessionSidebar';

let loadSessions: Mock<(...args: any[]) => any>;
let selectSession: Mock<(...args: any[]) => any>;

type Seed = Partial<ReturnType<typeof useSessionStore.getState>>;

function seed(state: Seed): void {
  useSessionStore.setState({ loadSessions, selectSession, ...state });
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

const items = () => screen.queryAllByRole('treeitem');
const mainButton = (id: string) => screen.getByRole('button', { name: new RegExp(id.slice(0, 8)) });

beforeEach(() => {
  loadSessions = vi.fn().mockResolvedValue(undefined);
  selectSession = vi.fn().mockResolvedValue(undefined);
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

afterEach(() => {
  cleanup();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('SessionSidebar: загрузка списка', () => {
  it('S1: при монтировании в состоянии idle список запрашивается ровно один раз, без аргументов', () => {
    seed({ listStatus: 'idle', list: null });
    render(<SessionSidebar />);
    expect(loadSessions).toHaveBeenCalledTimes(1);
    expect(loadSessions.mock.calls[0]).toEqual([]);
  });

  it.each(['loading', 'success', 'error'] as const)('S2: при монтировании в состоянии %s автозагрузки нет', (status) => {
    seed({ listStatus: status, list: status === 'success' ? chain() : null });
    render(<SessionSidebar />);
    expect(loadSessions).not.toHaveBeenCalled();
  });

  it('S3: повторная отрисовка не вызывает загрузку второй раз', () => {
    seed({ listStatus: 'idle', list: null });
    const { rerender } = render(<SessionSidebar />);
    rerender(<SessionSidebar />);
    expect(loadSessions).toHaveBeenCalledTimes(1);
  });

  it('S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет', () => {
    for (const status of ['idle', 'loading'] as const) {
      seed({ listStatus: status, list: null });
      const { unmount } = render(<SessionSidebar />);
      expect(screen.getByRole('status').textContent).toBe('Загрузка сессий…');
      expect(screen.queryByRole('tree')).toBeNull();
      expect(screen.queryByRole('alert')).toBeNull();
      unmount();
    }
  });

  it('S5: ошибка без списка: role="alert" с текстом и кодом, «Загрузка…» и дерева нет', () => {
    seed({ listStatus: 'error', list: null, listError: { message: 'discovery root not found: X', code: 'root_not_found' } });
    render(<SessionSidebar />);
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('discovery root not found: X');
    expect(alert.textContent).toContain('(root_not_found)');
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('tree')).toBeNull();
  });

  it('S6: ошибка без кода не печатает скобки', () => {
    seed({ listStatus: 'error', list: null, listError: { message: 'plain failure', code: null } });
    render(<SessionSidebar />);
    const text = screen.getByRole('alert').textContent ?? '';
    expect(text).toContain('plain failure');
    expect(text).not.toContain('(');
  });

  it('S7: «Повторить» в блоке ошибки вызывает загрузку списка', () => {
    seed({ listStatus: 'error', list: null, listError: { message: 'boom', code: null } });
    render(<SessionSidebar />);
    fireEvent.click(within(screen.getByRole('alert')).getByRole('button', { name: 'Повторить' }));
    expect(loadSessions).toHaveBeenCalledTimes(1);
  });

  it('S8: ошибка при уже загруженном списке: показываются и alert, и дерево (старые данные не пропадают)', () => {
    seed({ listStatus: 'error', list: chain(), listError: { message: 'refresh failed', code: 'io' } });
    render(<SessionSidebar />);
    expect(screen.getByRole('alert').textContent).toContain('refresh failed');
    expect(items()).toHaveLength(2);
  });

  it('S9: пустой список: текст «Сессий не найдено», дерева нет', () => {
    seed({ listStatus: 'success', list: listOf([], []) });
    render(<SessionSidebar />);
    expect(screen.getByText('Сессий не найдено')).toBeTruthy();
    expect(screen.queryByRole('tree')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('S9b: сессии есть, но ни одной не достижимо из корней: «Сессий не найдено» не показывается', () => {
    seed({ listStatus: 'success', list: listOf([sess('orphan01')], []) });
    render(<SessionSidebar />);
    expect(screen.queryByText('Сессий не найдено')).toBeNull();
  });

  it('S10: успех: дерево с корнями из root_ids, статуса и alert нет', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    expect(screen.getByRole('tree', { name: 'Дерево сессий' })).toBeTruthy();
    expect(items()).toHaveLength(2);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('SessionSidebar: обновление', () => {
  it('S11: кнопка «Обновить список» вызывает загрузку и доступна, когда загрузки нет', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    const btn = screen.getByRole('button', { name: 'Обновить список' }) as HTMLButtonElement;
    expect(btn.disabled).toBe(false);
    fireEvent.click(btn);
    expect(loadSessions).toHaveBeenCalledTimes(1);
  });

  it('S12: во время загрузки кнопка «Обновить список» недоступна, при этом прежний список виден', () => {
    seed({ listStatus: 'loading', list: chain() });
    render(<SessionSidebar />);
    expect((screen.getByRole('button', { name: 'Обновить список' }) as HTMLButtonElement).disabled).toBe(true);
    expect(items()).toHaveLength(2);
  });
});

describe('SessionSidebar: выбор сессии', () => {
  it('S13: клик по корню вызывает selectSession(id) ровно один раз с единственным аргументом', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    fireEvent.click(mainButton(OTHER));
    expect(selectSession).toHaveBeenCalledTimes(1);
    expect(selectSession.mock.calls[0]).toEqual([OTHER]);
  });

  it('S14: клик по вложенному субагенту (после раскрытия) выбирает именно его', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    fireEvent.click(screen.getByRole('button', { name: /Theme and UI Developer/ }));
    expect(selectSession).toHaveBeenCalledTimes(1);
    expect(selectSession.mock.calls[0]).toEqual([MID]);
  });

  it('S15: клик по уже выбранной сессии ничего не вызывает (нет лишней перезагрузки)', () => {
    seed({ listStatus: 'success', list: chain(), selectedId: OTHER });
    render(<SessionSidebar />);
    fireEvent.click(mainButton(OTHER));
    expect(selectSession).not.toHaveBeenCalled();
  });

  it('S16: клик по раскрытию/сворачиванию не выбирает сессию', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    fireEvent.click(screen.getByRole('button', { name: 'Свернуть' }));
    expect(selectSession).not.toHaveBeenCalled();
  });

  it('S17: выбранный в сторе вложенный узел подсвечен (aria-selected), предки раскрыты уже при первой отрисовке', () => {
    seed({ listStatus: 'success', list: chain(), selectedId: LEAF_B });
    render(<SessionSidebar />);
    expect(items()).toHaveLength(5);
    expect(items().filter((li) => li.getAttribute('aria-selected') === 'true')).toHaveLength(1);
    expect(items()[3].getAttribute('aria-selected')).toBe('true');
  });

  it('S18: выбор, сделанный в сторе уже после показа (например, из другого места), раскрывает предков', () => {
    seed({ listStatus: 'success', list: chain(), selectedId: null });
    render(<SessionSidebar />);
    expect(items()).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(items()).toHaveLength(3);
    act(() => {
      useSessionStore.setState({ selectedId: LEAF_B });
    });
    expect(items()).toHaveLength(5);
    expect(items()[3].getAttribute('aria-selected')).toBe('true');
  });
});

describe('SessionSidebar: число шагов и проблемы', () => {
  it('S19: для выбранной сессии с загруженными деталями показывается «шагов: N» только у неё', () => {
    seed({ listStatus: 'success', list: chain(), selectedId: MID, detailsStatus: 'success', details: details(MID, 380) });
    render(<SessionSidebar />);
    expect(screen.getAllByText(/шагов:/)).toHaveLength(1);
    expect(screen.getByRole('button', { name: /Theme and UI Developer/ }).textContent).toContain('шагов: 380');
  });

  it.each([
    ['загрузка', { detailsStatus: 'loading' as const, details: null }],
    ['ошибка', { detailsStatus: 'error' as const, details: null }],
    ['покой', { detailsStatus: 'idle' as const, details: null }],
    ['загрузка при устаревших деталях той же сессии', { detailsStatus: 'loading' as const, details: details(MID, 380) }],
    ['ошибка при деталях той же сессии', { detailsStatus: 'error' as const, details: details(MID, 380) }],
    ['детали чужой сессии', { detailsStatus: 'success' as const, details: details(TOP, 7) }],
  ])('S20: %s: «шагов:» не показывается ни у кого', (_name, extra) => {
    seed({ listStatus: 'success', list: chain(), selectedId: MID, ...extra });
    render(<SessionSidebar />);
    expect(screen.queryAllByText(/шагов:/)).toHaveLength(0);
  });

  it('S21: проблемы сканирования: сводка с числом и каждая проблема с путём и сообщением', () => {
    const list: SessionList = {
      ...chain(),
      problems: [
        { path: 'C:\\a\\x.json', code: 'invalid_descriptor', message: 'bad descriptor A' },
        { path: 'C:\\b\\y.db', code: 'db', message: 'bad db B' },
      ],
    };
    seed({ listStatus: 'success', list });
    render(<SessionSidebar />);
    expect(screen.getByText('Проблем при сканировании: 2')).toBeTruthy();
    expect(screen.getByText(/C:\\a\\x\.json: bad descriptor A/)).toBeTruthy();
    expect(screen.getByText(/C:\\b\\y\.db: bad db B/)).toBeTruthy();
  });

  it('S22: без проблем сводки нет', () => {
    seed({ listStatus: 'success', list: chain() });
    render(<SessionSidebar />);
    expect(screen.queryByText(/Проблем при сканировании/)).toBeNull();
  });

  it('S23: список из одной сессии без детей и субагента: никаких кнопок раскрытия', () => {
    seed({ listStatus: 'success', list: listOf([sess('solo0001')], ['solo0001']) });
    render(<SessionSidebar />);
    expect(items()).toHaveLength(1);
    expect(screen.queryAllByRole('button', { name: /Развернуть|Свернуть/ })).toHaveLength(0);
  });
});
