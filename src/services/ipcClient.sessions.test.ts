// Тесты ipcClient для шага 2.1-B. Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import {
  IpcCommandError,
  getSystemStatus,
  listAntigravitySessions,
  loadSessionDetails,
} from './ipcClient';

const invokeMock = vi.mocked(invoke);

beforeEach(() => {
  invokeMock.mockReset();
});

async function caught(p: Promise<unknown>): Promise<unknown> {
  try {
    await p;
  } catch (e) {
    return e;
  }
  throw new Error('promise did not reject');
}

describe('listAntigravitySessions', () => {
  it('I1: без аргументов: команда list_antigravity_sessions, roots: null (ровно один ключ)', async () => {
    invokeMock.mockResolvedValueOnce({ sessions: [], root_ids: [], problems: [] });
    await listAntigravitySessions();
    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock.mock.calls[0]).toEqual(['list_antigravity_sessions', { roots: null }]);
    expect(Object.keys(invokeMock.mock.calls[0][1] as object)).toEqual(['roots']);
  });

  it('I2: roots передаются как есть', async () => {
    invokeMock.mockResolvedValueOnce({ sessions: [], root_ids: [], problems: [] });
    await listAntigravitySessions(['C:\\a', 'D:\\b']);
    expect(invokeMock.mock.calls[0]).toEqual(['list_antigravity_sessions', { roots: ['C:\\a', 'D:\\b'] }]);
  });

  it('I3: пустой массив roots не превращается в null (это осознанный «ноль корней»)', async () => {
    invokeMock.mockResolvedValueOnce({ sessions: [], root_ids: [], problems: [] });
    await listAntigravitySessions([]);
    expect(invokeMock.mock.calls[0][1]).toEqual({ roots: [] });
  });

  it('I4: результат возвращается без изменений (та же ссылка)', async () => {
    const payload = { sessions: [], root_ids: ['x'], problems: [] };
    invokeMock.mockResolvedValueOnce(payload);
    await expect(listAntigravitySessions()).resolves.toBe(payload);
  });
});

describe('loadSessionDetails', () => {
  it('I5: аргументы Tauri: sessionId (camelCase!) и roots: null', async () => {
    invokeMock.mockResolvedValueOnce({});
    await loadSessionDetails('abc');
    expect(invokeMock.mock.calls[0]).toEqual(['load_session_details', { sessionId: 'abc', roots: null }]);
    expect(Object.keys(invokeMock.mock.calls[0][1] as object).sort()).toEqual(['roots', 'sessionId']);
  });

  it('I6: roots передаются как есть', async () => {
    invokeMock.mockResolvedValueOnce({});
    await loadSessionDetails('abc', ['R1']);
    expect(invokeMock.mock.calls[0][1]).toEqual({ sessionId: 'abc', roots: ['R1'] });
  });

  it('I7: id не модифицируется (без trim/lowercase/кодирования)', async () => {
    invokeMock.mockResolvedValueOnce({});
    await loadSessionDetails(' ../Weird ID ');
    expect((invokeMock.mock.calls[0][1] as { sessionId: string }).sessionId).toBe(' ../Weird ID ');
  });

  it('I8: результат возвращается без изменений', async () => {
    const payload = { cascade_id: 'abc' };
    invokeMock.mockResolvedValueOnce(payload);
    await expect(loadSessionDetails('abc')).resolves.toBe(payload);
  });
});

describe('нормализация ошибок команд', () => {
  const cases: Array<[string, unknown, string, string | null]> = [
    ['строка', 'plain text', 'plain text', null],
    ['Error', new Error('boom'), 'boom', null],
    ['объект {message, code}', { message: 'nf', code: 'session_not_found' }, 'nf', 'session_not_found'],
    ['объект {message} без code', { message: 'only' }, 'only', null],
    ['объект с нестроковым code', { message: 'm', code: 5 }, 'm', null],
    ['объект с code: null', { message: 'm', code: null }, 'm', null],
    ['объект без message', { foo: 1 }, '{"foo":1}', null],
    ['объект с нестроковым message', { message: 7 }, '{"message":7}', null],
    ['число', 42, '42', null],
    ['null', null, 'null', null],
    ['undefined', undefined, 'undefined', null],
  ];

  for (const [name, input, message, code] of cases) {
    it(`E: list: ${name}`, async () => {
      invokeMock.mockRejectedValueOnce(input);
      const e = await caught(listAntigravitySessions());
      expect(e).toBeInstanceOf(IpcCommandError);
      expect(e).toBeInstanceOf(Error);
      expect((e as IpcCommandError).message).toBe(message);
      expect((e as IpcCommandError).code).toBe(code);
    });

    it(`E: details: ${name}`, async () => {
      invokeMock.mockRejectedValueOnce(input);
      const e = await caught(loadSessionDetails('x'));
      expect(e).toBeInstanceOf(IpcCommandError);
      expect((e as IpcCommandError).message).toBe(message);
      expect((e as IpcCommandError).code).toBe(code);
    });
  }

  it('E2: IpcCommandError проходит насквозь той же ссылкой', async () => {
    const original = new IpcCommandError('same', 'db');
    invokeMock.mockRejectedValueOnce(original);
    expect(await caught(listAntigravitySessions())).toBe(original);
  });

  it('E3: IpcCommandError: name и code доступны', () => {
    const e = new IpcCommandError('m', 'c');
    expect(e.name).toBe('IpcCommandError');
    expect(e.code).toBe('c');
    expect(new IpcCommandError('m', null).code).toBeNull();
  });
});

describe('getSystemStatus не изменился', () => {
  it('G1: успех: команда get_system_status без аргументов', async () => {
    invokeMock.mockResolvedValueOnce({ app_version: '1', session_count: 0 });
    await expect(getSystemStatus()).resolves.toEqual({ app_version: '1', session_count: 0 });
    expect(invokeMock.mock.calls[0]).toEqual(['get_system_status']);
  });

  it('G2: ошибка-строка превращается в обычную Error (НЕ IpcCommandError)', async () => {
    invokeMock.mockRejectedValueOnce('bad');
    const e = await caught(getSystemStatus());
    expect(e).toBeInstanceOf(Error);
    expect(e).not.toBeInstanceOf(IpcCommandError);
    expect((e as Error).message).toBe('bad');
  });

  it('G3: ошибка-объект с message превращается в Error с этим message', async () => {
    invokeMock.mockRejectedValueOnce({ message: 'obj', code: 'x' });
    const e = await caught(getSystemStatus());
    expect(e).toBeInstanceOf(Error);
    expect(e).not.toBeInstanceOf(IpcCommandError);
    expect((e as Error).message).toBe('obj');
  });
});
