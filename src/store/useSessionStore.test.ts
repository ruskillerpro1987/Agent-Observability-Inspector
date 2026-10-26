// Тесты шага 2.1-B (Epoch Guard). Написаны верификатором; агент не имеет права их менять.
// Стор тестируется без React и без Tauri: ipcClient замокан, промисы управляются вручную (deferred).
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SessionDetails, SessionList } from '../types/sessions';

vi.mock('../services/ipcClient', async () => {
  const actual = await vi.importActual<typeof import('../services/ipcClient')>('../services/ipcClient');
  return {
    ...actual,
    listAntigravitySessions: vi.fn(),
    loadSessionDetails: vi.fn(),
  };
});

import { IpcCommandError, listAntigravitySessions, loadSessionDetails } from '../services/ipcClient';
import { useSessionStore } from './useSessionStore';

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason: unknown) => void;
}

function deferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** Дать всем микрозадачам (await внутри стора) отработать. */
async function flush(): Promise<void> {
  for (let i = 0; i < 5; i += 1) {
    await Promise.resolve();
  }
}

function makeList(...ids: string[]): SessionList {
  return {
    sessions: ids.map((id) => ({
      cascade_id: id,
      trajectory_id: null,
      parent_cascade_id: null,
      parent_missing: false,
      has_database: true,
      db_size_bytes: 1,
      db_modified_unix_ms: 1,
      has_brain_dir: false,
      subagent: null,
      child_ids: [],
    })),
    root_ids: ids,
    problems: [],
  };
}

function makeDetails(id: string, stepCount = 0): SessionDetails {
  return {
    cascade_id: id,
    trajectory: { trajectory_id: `traj-${id}`, cascade_id: id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: stepCount,
    steps: [],
  };
}

const listMock = vi.mocked(listAntigravitySessions);
const detailsMock = vi.mocked(loadSessionDetails);
const st = () => useSessionStore.getState();

beforeEach(() => {
  listMock.mockReset();
  detailsMock.mockReset();
  useSessionStore.getState().reset();
});

describe('useSessionStore: начальное состояние', () => {
  it('S1: исходное состояние честно пустое, эпохи равны 0', () => {
    const s = useSessionStore.getInitialState();
    expect(s.list).toBeNull();
    expect(s.listStatus).toBe('idle');
    expect(s.listError).toBeNull();
    expect(s.listEpoch).toBe(0);
    expect(s.selectedId).toBeNull();
    expect(s.details).toBeNull();
    expect(s.detailsStatus).toBe('idle');
    expect(s.detailsError).toBeNull();
    expect(s.requestEpoch).toBe(0);
  });
});

describe('useSessionStore: список сессий', () => {
  it('L1: loadSessions: loading -> success, данные кладутся как есть, ipc вызван один раз с roots', async () => {
    const d = deferred<SessionList>();
    listMock.mockReturnValueOnce(d.promise);
    const p = st().loadSessions(['C:\\root']);
    expect(st().listStatus).toBe('loading');
    expect(st().listError).toBeNull();
    expect(listMock).toHaveBeenCalledTimes(1);
    expect(listMock.mock.calls[0][0]).toEqual(['C:\\root']);
    const list = makeList('a', 'b');
    d.resolve(list);
    await p;
    expect(st().listStatus).toBe('success');
    expect(st().list).toBe(list);
    expect(st().listError).toBeNull();
  });

  it('L2: loadSessions без аргументов зовёт ipc без roots', async () => {
    listMock.mockResolvedValueOnce(makeList());
    await st().loadSessions();
    expect(listMock).toHaveBeenCalledTimes(1);
    expect(listMock.mock.calls[0][0]).toBeUndefined();
  });

  it('L3: ошибка с кодом бэкенда сохраняет message и code', async () => {
    listMock.mockRejectedValueOnce(new IpcCommandError('discovery root not found: X', 'root_not_found'));
    await st().loadSessions();
    expect(st().listStatus).toBe('error');
    expect(st().listError).toEqual({ message: 'discovery root not found: X', code: 'root_not_found' });
  });

  it('L4: обычная Error и не-Error дают code === null и сохраняют текст', async () => {
    listMock.mockRejectedValueOnce(new Error('plain'));
    await st().loadSessions();
    expect(st().listError).toEqual({ message: 'plain', code: null });
    listMock.mockRejectedValueOnce('just text');
    await st().loadSessions();
    expect(st().listError).toEqual({ message: 'just text', code: null });
  });

  it('L5: ошибка перезагрузки не стирает прошлый список (но статус честно error)', async () => {
    const list = makeList('a');
    listMock.mockResolvedValueOnce(list);
    await st().loadSessions();
    listMock.mockRejectedValueOnce(new IpcCommandError('boom', 'io'));
    await st().loadSessions();
    expect(st().listStatus).toBe('error');
    expect(st().list).toBe(list);
    expect(st().listError).toEqual({ message: 'boom', code: 'io' });
  });

  it('L6: успешная перезагрузка очищает прошлую ошибку', async () => {
    listMock.mockRejectedValueOnce(new Error('x'));
    await st().loadSessions();
    listMock.mockResolvedValueOnce(makeList('a'));
    await st().loadSessions();
    expect(st().listStatus).toBe('success');
    expect(st().listError).toBeNull();
  });

  it('L6b: при начале новой загрузки прошлая ошибка очищается сразу (до ответа)', async () => {
    listMock.mockRejectedValueOnce(new Error('x'));
    await st().loadSessions();
    expect(st().listError).not.toBeNull();
    const d = deferred<SessionList>();
    listMock.mockReturnValueOnce(d.promise);
    const p = st().loadSessions();
    expect(st().listStatus).toBe('loading');
    expect(st().listError).toBeNull();
    d.resolve(makeList());
    await p;
  });

  it('L7: listEpoch растёт ровно на 1 за каждый вызов loadSessions и не трогает requestEpoch', async () => {
    const e0 = st().listEpoch;
    const r0 = st().requestEpoch;
    listMock.mockResolvedValue(makeList());
    await st().loadSessions();
    expect(st().listEpoch).toBe(e0 + 1);
    await st().loadSessions();
    expect(st().listEpoch).toBe(e0 + 2);
    expect(st().requestEpoch).toBe(r0);
  });

  it('L8: два запроса списка, второй завершился раньше первого: побеждает последний ЗАПРОШЕННЫЙ', async () => {
    const d1 = deferred<SessionList>();
    const d2 = deferred<SessionList>();
    listMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().loadSessions();
    const p2 = st().loadSessions();
    const listB = makeList('b');
    d2.resolve(listB);
    await p2;
    expect(st().list).toBe(listB);
    expect(st().listStatus).toBe('success');
    d1.resolve(makeList('a'));
    await p1;
    expect(st().list).toBe(listB);
    expect(st().listStatus).toBe('success');
  });

  it('L9: устаревший успех не завершает загрузку и не подменяет данные, пока нет ответа на последний запрос', async () => {
    const d1 = deferred<SessionList>();
    const d2 = deferred<SessionList>();
    listMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().loadSessions();
    const p2 = st().loadSessions();
    d1.resolve(makeList('stale'));
    await p1;
    expect(st().listStatus).toBe('loading');
    expect(st().list).toBeNull();
    const fresh = makeList('fresh');
    d2.resolve(fresh);
    await p2;
    expect(st().list).toBe(fresh);
    expect(st().listStatus).toBe('success');
  });

  it('L10: устаревшая ошибка не портит успешный результат и не показывается', async () => {
    const d1 = deferred<SessionList>();
    const d2 = deferred<SessionList>();
    listMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().loadSessions();
    const p2 = st().loadSessions();
    const fresh = makeList('fresh');
    d2.resolve(fresh);
    await p2;
    d1.reject(new Error('stale failure'));
    await p1;
    expect(st().listStatus).toBe('success');
    expect(st().listError).toBeNull();
    expect(st().list).toBe(fresh);
  });

  it('L11: устаревшая ошибка не меняет статус loading, пока последний запрос в пути', async () => {
    const d1 = deferred<SessionList>();
    const d2 = deferred<SessionList>();
    listMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().loadSessions();
    const p2 = st().loadSessions();
    d1.reject(new Error('stale failure'));
    await p1;
    expect(st().listStatus).toBe('loading');
    expect(st().listError).toBeNull();
    d2.resolve(makeList('ok'));
    await p2;
    expect(st().listStatus).toBe('success');
  });

  it('L12: актуальная ошибка не затирается запоздавшим успехом более старого запроса', async () => {
    const d1 = deferred<SessionList>();
    const d2 = deferred<SessionList>();
    listMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().loadSessions();
    const p2 = st().loadSessions();
    d2.reject(new IpcCommandError('latest failed', 'io'));
    await p2;
    d1.resolve(makeList('stale'));
    await p1;
    expect(st().listStatus).toBe('error');
    expect(st().listError).toEqual({ message: 'latest failed', code: 'io' });
    expect(st().list).toBeNull();
  });
});

describe('useSessionStore: детали сессии и Epoch Guard', () => {
  it('D1: selectSession: сразу selectedId/loading/details=null, затем success; ipc вызван с id и roots', async () => {
    const d = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(d.promise);
    const p = st().selectSession('A', ['R']);
    expect(st().selectedId).toBe('A');
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('loading');
    expect(st().detailsError).toBeNull();
    expect(detailsMock).toHaveBeenCalledTimes(1);
    expect(detailsMock.mock.calls[0][0]).toBe('A');
    expect(detailsMock.mock.calls[0][1]).toEqual(['R']);
    const details = makeDetails('A', 3);
    d.resolve(details);
    await p;
    expect(st().detailsStatus).toBe('success');
    expect(st().details).toBe(details);
    expect(st().detailsError).toBeNull();
    expect(st().selectedId).toBe('A');
  });

  it('D2: быстрое переключение A -> B, ответ B пришёл раньше A: остаются данные B', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dA.promise).mockReturnValueOnce(dB.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    const detailsB = makeDetails('B', 2);
    dB.resolve(detailsB);
    await pB;
    dA.resolve(makeDetails('A', 9));
    await pA;
    expect(st().selectedId).toBe('B');
    expect(st().details).toBe(detailsB);
    expect(st().detailsStatus).toBe('success');
  });

  it('D3: запоздавший успех A до ответа B не показывается и не завершает загрузку', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dA.promise).mockReturnValueOnce(dB.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    dA.resolve(makeDetails('A'));
    await pA;
    expect(st().selectedId).toBe('B');
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('loading');
    dB.resolve(makeDetails('B'));
    await pB;
    expect(st().details?.cascade_id).toBe('B');
    expect(st().detailsStatus).toBe('success');
  });

  it('D4: запоздавшая ошибка A после успеха B игнорируется', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dA.promise).mockReturnValueOnce(dB.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    dB.resolve(makeDetails('B'));
    await pB;
    dA.reject(new IpcCommandError('A failed', 'db'));
    await pA;
    expect(st().detailsStatus).toBe('success');
    expect(st().detailsError).toBeNull();
    expect(st().details?.cascade_id).toBe('B');
  });

  it('D5: запоздавшая ошибка A, пока B ещё грузится, не переводит стор в error', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dA.promise).mockReturnValueOnce(dB.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    dA.reject(new Error('A failed'));
    await pA;
    expect(st().detailsStatus).toBe('loading');
    expect(st().detailsError).toBeNull();
    dB.resolve(makeDetails('B'));
    await pB;
    expect(st().detailsStatus).toBe('success');
  });

  it('D6: актуальная ошибка: error + code, details === null', async () => {
    detailsMock.mockRejectedValueOnce(new IpcCommandError('session not found: A', 'session_not_found'));
    await st().selectSession('A');
    expect(st().detailsStatus).toBe('error');
    expect(st().details).toBeNull();
    expect(st().detailsError).toEqual({ message: 'session not found: A', code: 'session_not_found' });
    expect(st().selectedId).toBe('A');
  });

  it('D7: выбор другой сессии сразу очищает данные прошлой (нет чужих данных под новым id)', async () => {
    detailsMock.mockResolvedValueOnce(makeDetails('A', 5));
    await st().selectSession('A');
    expect(st().details?.cascade_id).toBe('A');
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dB.promise);
    const pB = st().selectSession('B');
    expect(st().selectedId).toBe('B');
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('loading');
    dB.resolve(makeDetails('B'));
    await pB;
  });

  it('D8: повторный выбор того же id: побеждает последний запрос, а не последний ответ', async () => {
    const d1 = deferred<SessionDetails>();
    const d2 = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(d1.promise).mockReturnValueOnce(d2.promise);
    const p1 = st().selectSession('A');
    const p2 = st().selectSession('A');
    const second = makeDetails('A', 22);
    d2.resolve(second);
    await p2;
    d1.resolve(makeDetails('A', 11));
    await p1;
    expect(st().details).toBe(second);
    expect(st().details?.step_count).toBe(22);
  });

  it('D9: clearSelection отбрасывает ответ, который был в пути', async () => {
    const d = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(d.promise);
    const p = st().selectSession('A');
    st().clearSelection();
    expect(st().selectedId).toBeNull();
    expect(st().detailsStatus).toBe('idle');
    d.resolve(makeDetails('A'));
    await p;
    expect(st().selectedId).toBeNull();
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('idle');
  });

  it('D10: clearSelection отбрасывает и ошибку, которая была в пути', async () => {
    const d = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(d.promise);
    const p = st().selectSession('A');
    st().clearSelection();
    d.reject(new Error('late'));
    await p;
    expect(st().detailsStatus).toBe('idle');
    expect(st().detailsError).toBeNull();
  });

  it('D10b: clearSelection после ошибки очищает detailsError', async () => {
    detailsMock.mockRejectedValueOnce(new Error('A failed'));
    await st().selectSession('A');
    expect(st().detailsError).not.toBeNull();
    st().clearSelection();
    expect(st().detailsError).toBeNull();
    expect(st().detailsStatus).toBe('idle');
  });

  it('D11: reset отбрасывает ответы и списка, и деталей, которые были в пути', async () => {
    const dl = deferred<SessionList>();
    const dd = deferred<SessionDetails>();
    listMock.mockReturnValueOnce(dl.promise);
    detailsMock.mockReturnValueOnce(dd.promise);
    const pl = st().loadSessions();
    const pd = st().selectSession('A');
    st().reset();
    dl.resolve(makeList('a'));
    dd.resolve(makeDetails('A'));
    await Promise.all([pl, pd]);
    expect(st().list).toBeNull();
    expect(st().listStatus).toBe('idle');
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('idle');
    expect(st().selectedId).toBeNull();
  });

  it('D12: reset не обнуляет эпохи (иначе старые промисы могли бы «совпасть»), а увеличивает их', () => {
    const l0 = st().listEpoch;
    const r0 = st().requestEpoch;
    st().reset();
    expect(st().listEpoch).toBe(l0 + 1);
    expect(st().requestEpoch).toBe(r0 + 1);
  });

  it('D13: ответ сервера с чужим cascade_id (актуальный запрос) = ошибка response_mismatch', async () => {
    detailsMock.mockResolvedValueOnce(makeDetails('B'));
    await st().selectSession('A');
    expect(st().detailsStatus).toBe('error');
    expect(st().details).toBeNull();
    expect(st().detailsError).toEqual({
      message: 'session response mismatch: requested A, got B',
      code: 'response_mismatch',
    });
  });

  it('D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch', async () => {
    const r0 = st().requestEpoch;
    const l0 = st().listEpoch;
    detailsMock.mockResolvedValue(makeDetails('A'));
    await st().selectSession('A');
    expect(st().requestEpoch).toBe(r0 + 1);
    st().clearSelection();
    expect(st().requestEpoch).toBe(r0 + 2);
    expect(st().listEpoch).toBe(l0);
  });

  it('D15: перезагрузка списка не отменяет загрузку деталей, которая в пути', async () => {
    const dd = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dd.promise);
    const pd = st().selectSession('A');
    listMock.mockResolvedValueOnce(makeList('A'));
    await st().loadSessions();
    expect(st().detailsStatus).toBe('loading');
    dd.resolve(makeDetails('A', 4));
    await pd;
    expect(st().detailsStatus).toBe('success');
    expect(st().details?.step_count).toBe(4);
  });

  it('D16: выбор сессии не отменяет загрузку списка, которая в пути', async () => {
    const dl = deferred<SessionList>();
    listMock.mockReturnValueOnce(dl.promise);
    const pl = st().loadSessions();
    detailsMock.mockResolvedValueOnce(makeDetails('A'));
    await st().selectSession('A');
    expect(st().listStatus).toBe('loading');
    const list = makeList('A');
    dl.resolve(list);
    await pl;
    expect(st().listStatus).toBe('success');
    expect(st().list).toBe(list);
  });

  it('D17: после ошибки новый выбор очищает ошибку', async () => {
    detailsMock.mockRejectedValueOnce(new Error('A failed'));
    await st().selectSession('A');
    expect(st().detailsStatus).toBe('error');
    const d = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(d.promise);
    const p = st().selectSession('B');
    expect(st().detailsError).toBeNull();
    expect(st().detailsStatus).toBe('loading');
    d.resolve(makeDetails('B'));
    await p;
    expect(st().detailsStatus).toBe('success');
  });

  it('D18: актуальная ошибка B не затирается запоздавшим успехом A', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(dA.promise).mockReturnValueOnce(dB.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    dB.reject(new IpcCommandError('B failed', 'db'));
    await pB;
    dA.resolve(makeDetails('A'));
    await pA;
    expect(st().detailsStatus).toBe('error');
    expect(st().details).toBeNull();
    expect(st().detailsError).toEqual({ message: 'B failed', code: 'db' });
    expect(st().selectedId).toBe('B');
  });

  it('D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C', async () => {
    const dA = deferred<SessionDetails>();
    const dB = deferred<SessionDetails>();
    const dC = deferred<SessionDetails>();
    detailsMock
      .mockReturnValueOnce(dA.promise)
      .mockReturnValueOnce(dB.promise)
      .mockReturnValueOnce(dC.promise);
    const pA = st().selectSession('A');
    const pB = st().selectSession('B');
    const pC = st().selectSession('C');
    dC.resolve(makeDetails('C'));
    await flush();
    dA.resolve(makeDetails('A'));
    await flush();
    dB.resolve(makeDetails('B'));
    await Promise.all([pA, pB, pC]);
    expect(st().selectedId).toBe('C');
    expect(st().details?.cascade_id).toBe('C');
    expect(st().detailsStatus).toBe('success');
  });
});
