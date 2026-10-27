// Тесты шага 2.2-B2 (открытие произвольного .db в сторе). Написаны верификатором; агент не имеет права их менять.
// Как и в 2.1-B: стор без React и Tauri, ipcClient замокан, промисы управляются вручную.
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SessionDetails, SessionList } from '../types/sessions';

vi.mock('../services/ipcClient', async () => {
  const actual = await vi.importActual<typeof import('../services/ipcClient')>('../services/ipcClient');
  return {
    ...actual,
    listAntigravitySessions: vi.fn(),
    loadSessionDetails: vi.fn(),
    openSessionDb: vi.fn(),
  };
});

import { IpcCommandError, listAntigravitySessions, loadSessionDetails, openSessionDb } from '../services/ipcClient';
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

async function flush(): Promise<void> {
  for (let i = 0; i < 5; i += 1) {
    await Promise.resolve();
  }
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

const openMock = vi.mocked(openSessionDb);
const detailsMock = vi.mocked(loadSessionDetails);
const listMock = vi.mocked(listAntigravitySessions);
const st = () => useSessionStore.getState();

beforeEach(() => {
  openMock.mockReset();
  detailsMock.mockReset();
  listMock.mockReset();
  useSessionStore.getState().reset();
});

describe('openDbFile: начало и успех', () => {
  it('O1: исходное состояние: открытого файла нет', () => {
    expect(useSessionStore.getInitialState().openedFile).toBeNull();
    expect(st().openedFile).toBeNull();
  });

  it('O2: сразу после вызова: loading, прежний выбор и детали сброшены, эпоха +1, ipc вызван один раз с одним путём', () => {
    detailsMock.mockResolvedValueOnce(makeDetails('A', 3));
    void st().selectSession('A');
    const before = st().requestEpoch;
    openMock.mockReturnValueOnce(deferred<SessionDetails>().promise);
    void st().openDbFile('C:\\x\\f.db');
    expect(st().detailsStatus).toBe('loading');
    expect(st().selectedId).toBeNull();
    expect(st().details).toBeNull();
    expect(st().detailsError).toBeNull();
    expect(st().openedFile).toBeNull();
    expect(st().requestEpoch).toBe(before + 1);
    expect(openMock).toHaveBeenCalledTimes(1);
    expect(openMock.mock.calls[0]).toEqual(['C:\\x\\f.db']);
  });

  it('O3: успех: selectedId = cascade_id из ответа, openedFile {path, cascadeId}, детали как есть', async () => {
    const d = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(d.promise);
    const p = st().openDbFile('D:\\Мои сессии\\сессия (1).db');
    const details = makeDetails('zzz-not-in-list', 7);
    d.resolve(details);
    await p;
    expect(st().detailsStatus).toBe('success');
    expect(st().details).toBe(details);
    expect(st().selectedId).toBe('zzz-not-in-list');
    expect(st().openedFile).toEqual({ path: 'D:\\Мои сессии\\сессия (1).db', cascadeId: 'zzz-not-in-list' });
    expect(st().detailsError).toBeNull();
  });

  it('O4: открытие файла не использует обнаружение: loadSessionDetails не вызывается, список не трогается', async () => {
    listMock.mockResolvedValueOnce(makeList('A'));
    await st().loadSessions();
    const listBefore = st().list;
    const epochBefore = st().listEpoch;
    openMock.mockResolvedValueOnce(makeDetails('B'));
    await st().openDbFile('b.db');
    expect(detailsMock).not.toHaveBeenCalled();
    expect(st().list).toBe(listBefore);
    expect(st().listStatus).toBe('success');
    expect(st().listEpoch).toBe(epochBefore);
  });

  it('O5: файл с тем же cascade_id, что есть в списке, тоже открывается, и выбранной становится эта сессия', async () => {
    listMock.mockResolvedValueOnce(makeList('A', 'B'));
    await st().loadSessions();
    openMock.mockResolvedValueOnce(makeDetails('B', 2));
    await st().openDbFile('copy-of-b.db');
    expect(st().selectedId).toBe('B');
    expect(st().openedFile).toEqual({ path: 'copy-of-b.db', cascadeId: 'B' });
  });
});

describe('openDbFile: ошибки', () => {
  it('O6: IpcCommandError: message и code сохраняются, выбора и файла нет', async () => {
    openMock.mockRejectedValueOnce(new IpcCommandError('database file not found: x.db', 'file_not_found'));
    await st().openDbFile('x.db');
    expect(st().detailsStatus).toBe('error');
    expect(st().detailsError).toEqual({ message: 'database file not found: x.db', code: 'file_not_found' });
    expect(st().details).toBeNull();
    expect(st().selectedId).toBeNull();
    expect(st().openedFile).toBeNull();
  });

  it('O7: обычный Error и строка: code = null', async () => {
    openMock.mockRejectedValueOnce(new Error('plain'));
    await st().openDbFile('x');
    expect(st().detailsError).toEqual({ message: 'plain', code: null });
    openMock.mockRejectedValueOnce('just text');
    await st().openDbFile('x');
    expect(st().detailsError).toEqual({ message: 'just text', code: null });
  });

  it('O8: после ошибки новая успешная попытка очищает ошибку', async () => {
    openMock.mockRejectedValueOnce(new IpcCommandError('bad', 'db'));
    await st().openDbFile('bad.db');
    openMock.mockResolvedValueOnce(makeDetails('G'));
    await st().openDbFile('good.db');
    expect(st().detailsError).toBeNull();
    expect(st().detailsStatus).toBe('success');
    expect(st().openedFile?.path).toBe('good.db');
  });

  it('O9: неудачное открытие не оставляет прежний открытый файл', async () => {
    openMock.mockResolvedValueOnce(makeDetails('A'));
    await st().openDbFile('a.db');
    expect(st().openedFile).not.toBeNull();
    openMock.mockRejectedValueOnce(new IpcCommandError('nope', 'db'));
    await st().openDbFile('b.db');
    expect(st().openedFile).toBeNull();
    expect(st().selectedId).toBeNull();
  });
});

describe('openDbFile: защита от гонок (общий счётчик requestEpoch)', () => {
  it('O10: два открытия подряд: поздний ответ первого игнорируется', async () => {
    const a = deferred<SessionDetails>();
    const b = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(a.promise).mockReturnValueOnce(b.promise);
    const pa = st().openDbFile('a.db');
    const pb = st().openDbFile('b.db');
    b.resolve(makeDetails('B', 2));
    await pb;
    a.resolve(makeDetails('A', 1));
    await pa;
    await flush();
    expect(st().openedFile).toEqual({ path: 'b.db', cascadeId: 'B' });
    expect(st().selectedId).toBe('B');
    expect(st().details?.cascade_id).toBe('B');
  });

  it('O11: поздняя ОШИБКА первого открытия не портит результат второго', async () => {
    const a = deferred<SessionDetails>();
    const b = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(a.promise).mockReturnValueOnce(b.promise);
    const pa = st().openDbFile('a.db');
    const pb = st().openDbFile('b.db');
    b.resolve(makeDetails('B'));
    await pb;
    a.reject(new IpcCommandError('late', 'db'));
    await pa;
    await flush();
    expect(st().detailsStatus).toBe('success');
    expect(st().detailsError).toBeNull();
    expect(st().openedFile?.path).toBe('b.db');
  });

  it('O12: выбор сессии из списка после открытия файла: ответ файла игнорируется, openedFile остаётся null', async () => {
    const f = deferred<SessionDetails>();
    const s = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(f.promise);
    detailsMock.mockReturnValueOnce(s.promise);
    const pf = st().openDbFile('f.db');
    const ps = st().selectSession('S');
    s.resolve(makeDetails('S', 4));
    await ps;
    f.resolve(makeDetails('F', 9));
    await pf;
    await flush();
    expect(st().selectedId).toBe('S');
    expect(st().openedFile).toBeNull();
    expect(st().details?.cascade_id).toBe('S');
  });

  it('O13: открытие файла после выбора сессии: ответ сессии игнорируется', async () => {
    const s = deferred<SessionDetails>();
    const f = deferred<SessionDetails>();
    detailsMock.mockReturnValueOnce(s.promise);
    openMock.mockReturnValueOnce(f.promise);
    const ps = st().selectSession('S');
    const pf = st().openDbFile('f.db');
    f.resolve(makeDetails('F', 1));
    await pf;
    s.resolve(makeDetails('S', 9));
    await ps;
    await flush();
    expect(st().selectedId).toBe('F');
    expect(st().openedFile).toEqual({ path: 'f.db', cascadeId: 'F' });
    expect(st().details?.cascade_id).toBe('F');
  });
});

describe('openedFile: сброс другими действиями', () => {
  async function withOpenedFile(): Promise<void> {
    openMock.mockResolvedValueOnce(makeDetails('F', 5));
    await st().openDbFile('f.db');
    expect(st().openedFile).not.toBeNull();
  }

  it('O14: selectSession сразу очищает openedFile', async () => {
    await withOpenedFile();
    detailsMock.mockReturnValueOnce(deferred<SessionDetails>().promise);
    void st().selectSession('X');
    expect(st().openedFile).toBeNull();
    expect(st().selectedId).toBe('X');
  });

  it('O15: clearSelection очищает openedFile и выбор', async () => {
    await withOpenedFile();
    st().clearSelection();
    expect(st().openedFile).toBeNull();
    expect(st().selectedId).toBeNull();
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('idle');
  });

  it('O16: clearSelection во время открытия отменяет его: поздний ответ игнорируется', async () => {
    const f = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(f.promise);
    const pf = st().openDbFile('f.db');
    st().clearSelection();
    f.resolve(makeDetails('F'));
    await pf;
    await flush();
    expect(st().openedFile).toBeNull();
    expect(st().selectedId).toBeNull();
    expect(st().detailsStatus).toBe('idle');
  });

  it('O17: reset очищает openedFile, а поздний ответ после reset игнорируется', async () => {
    await withOpenedFile();
    st().reset();
    expect(st().openedFile).toBeNull();
    const f = deferred<SessionDetails>();
    openMock.mockReturnValueOnce(f.promise);
    const pf = st().openDbFile('g.db');
    st().reset();
    f.resolve(makeDetails('G'));
    await pf;
    await flush();
    expect(st().openedFile).toBeNull();
    expect(st().details).toBeNull();
    expect(st().detailsStatus).toBe('idle');
  });
});
