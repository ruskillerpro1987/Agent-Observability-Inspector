// Выбранный шаг в сторе сессии (шаг 2.4-B1). Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SessionDetails } from '../types/sessions';

vi.mock('../services/ipcClient', () => {
  class IpcCommandError extends Error {
    code: string | null = null;
  }
  return {
    IpcCommandError,
    listAntigravitySessions: vi.fn(),
    loadSessionDetails: vi.fn(),
    openSessionDb: vi.fn(),
  };
});
import * as ipc from '../services/ipcClient';
import { useSessionStore } from './useSessionStore';

const mk = (id: string, idxs: number[]): SessionDetails => ({
  cascade_id: id,
  trajectory: { trajectory_id: `t-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
  parent_cascade_id: null,
  parent_missing: false,
  step_count: idxs.length,
  steps: idxs.map((idx) => ({ idx, step_type: 'ModelTurn' as const, status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null })),
});
const s = () => useSessionStore.getState();
const load = (d: SessionDetails) => useSessionStore.setState({ details: d, detailsStatus: 'success', selectedId: d.cascade_id } as never);

beforeEach(() => {
  vi.clearAllMocks();
  useSessionStore.setState(useSessionStore.getInitialState(), true);
});

describe('useSessionStore: выбранный шаг', () => {
  it('T1: в начале ничего не выбрано (selectedStepIdx = null)', () => {
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T2: selectStep выбирает существующий шаг по его idx (а не по позиции)', () => {
    load(mk('a', [10, 20, 30]));
    s().selectStep(20);
    expect(s().selectedStepIdx).toBe(20);
    s().selectStep(30);
    expect(s().selectedStepIdx).toBe(30);
  });
  it('T3: позиция не считается idx: при idx 10/20/30 вызов selectStep(1) ничего не меняет', () => {
    load(mk('a', [10, 20, 30]));
    s().selectStep(10);
    s().selectStep(1);
    expect(s().selectedStepIdx).toBe(10);
  });
  it('T4: несуществующий idx игнорируется, прежний выбор сохраняется', () => {
    load(mk('a', [0, 1, 2]));
    s().selectStep(1);
    s().selectStep(99);
    s().selectStep(-1);
    s().selectStep(1.5);
    expect(s().selectedStepIdx).toBe(1);
  });
  it('T5: без загруженной сессии selectStep(число) ничего не делает', () => {
    s().selectStep(0);
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T6: selectStep(null) снимает выбор', () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    s().selectStep(null);
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T7: idx 0 — это валидный выбор (не путается с «ничего не выбрано»)', () => {
    load(mk('a', [0, 1]));
    s().selectStep(0);
    expect(s().selectedStepIdx).toBe(0);
  });
  it('T8: повторный выбор того же шага оставляет его выбранным (не переключатель)', () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    s().selectStep(1);
    expect(s().selectedStepIdx).toBe(1);
  });
  it('T9: выбор не меняет остальное состояние (сведения о сессии, статус, эпоху запросов)', () => {
    const d = mk('a', [0, 1]);
    load(d);
    const epoch = s().requestEpoch;
    s().selectStep(1);
    expect(s().details).toBe(d);
    expect(s().detailsStatus).toBe('success');
    expect(s().requestEpoch).toBe(epoch);
  });
});

describe('useSessionStore: выбор сбрасывается при смене сессии', () => {
  it('T10: selectSession сбрасывает выбор сразу, на время загрузки новой сессии', async () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    let resolve!: (d: SessionDetails) => void;
    vi.mocked(ipc.loadSessionDetails).mockReturnValue(new Promise((r) => (resolve = r)));
    const p = s().selectSession('b');
    expect(s().selectedStepIdx).toBeNull();
    resolve(mk('b', [0, 1]));
    await p;
    expect(s().selectedStepIdx).toBeNull();
    expect(s().details?.cascade_id).toBe('b');
  });
  it('T11: в новой сессии тот же idx не остаётся выбранным (выбор не «переезжает»)', async () => {
    load(mk('a', [0, 1, 2]));
    s().selectStep(2);
    vi.mocked(ipc.loadSessionDetails).mockResolvedValue(mk('b', [0, 1, 2]));
    await s().selectSession('b');
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T12: openDbFile сбрасывает выбор', async () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    vi.mocked(ipc.openSessionDb).mockResolvedValue(mk('f', [0, 1]));
    await s().openDbFile('C:/x.db');
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T13: openDbFile сбрасывает выбор сразу, пока файл читается', async () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    vi.mocked(ipc.openSessionDb).mockReturnValue(new Promise(() => {}));
    void s().openDbFile('C:/x.db');
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T14: ошибка загрузки новой сессии тоже оставляет выбор пустым', async () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    vi.mocked(ipc.loadSessionDetails).mockRejectedValue(new Error('boom'));
    await s().selectSession('b');
    expect(s().detailsStatus).toBe('error');
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T15: clearSelection сбрасывает выбор', () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    s().clearSelection();
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T16: reset сбрасывает выбор', () => {
    load(mk('a', [0, 1]));
    s().selectStep(1);
    s().reset();
    expect(s().selectedStepIdx).toBeNull();
  });
  it('T17: выбор не мешает защите от устаревших ответов: устаревший ответ не выставляет выбор и не показывается', async () => {
    let r1!: (d: SessionDetails) => void;
    vi.mocked(ipc.loadSessionDetails).mockReturnValueOnce(new Promise((r) => (r1 = r)));
    vi.mocked(ipc.loadSessionDetails).mockResolvedValueOnce(mk('b', [0, 1]));
    const p1 = s().selectSession('a');
    await s().selectSession('b');
    s().selectStep(1);
    r1(mk('a', [0, 1]));
    await p1;
    expect(s().details?.cascade_id).toBe('b');
    expect(s().selectedStepIdx).toBe(1);
  });
});
