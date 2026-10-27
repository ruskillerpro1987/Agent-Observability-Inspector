// Тесты шага 2.2-B2a: открытие произвольного .db и системный диалог выбора файла.
// Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));
vi.mock('@tauri-apps/plugin-dialog', () => ({ open: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
import { IpcCommandError, openSessionDb, pickSessionDbPath } from './ipcClient';

const invokeMock = vi.mocked(invoke);
const openMock = vi.mocked(open);

beforeEach(() => {
  invokeMock.mockReset();
  openMock.mockReset();
});

async function caught(p: Promise<unknown>): Promise<unknown> {
  try {
    await p;
  } catch (e) {
    return e;
  }
  throw new Error('promise did not reject');
}

const DETAILS = { cascade_id: 'x', trajectory: {}, parent_cascade_id: null, parent_missing: false, step_count: 0, steps: [] };

describe('openSessionDb', () => {
  it('P1: вызывает команду open_session_db с единственным ключом path и возвращает ответ как есть', async () => {
    invokeMock.mockResolvedValueOnce(DETAILS);
    const res = await openSessionDb('C:\\data\\a.db');
    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock.mock.calls[0]).toEqual(['open_session_db', { path: 'C:\\data\\a.db' }]);
    expect(Object.keys(invokeMock.mock.calls[0][1] as object)).toEqual(['path']);
    expect(res).toBe(DETAILS);
  });

  it('P2: путь передаётся без изменений (пробелы, кириллица, пустая строка тоже: проверку делает бэкенд)', async () => {
    for (const path of ['D:\\Мои сессии\\сессия (1).db', '  ', '']) {
      invokeMock.mockResolvedValueOnce(DETAILS);
      await openSessionDb(path);
      expect(invokeMock.mock.calls.at(-1)).toEqual(['open_session_db', { path }]);
    }
  });

  it('P3: объект ошибки {code, message} от бэкенда становится IpcCommandError с кодом', async () => {
    invokeMock.mockRejectedValueOnce({ code: 'file_not_found', message: 'database file not found: C:\\x.db' });
    const e = await caught(openSessionDb('C:\\x.db'));
    expect(e).toBeInstanceOf(IpcCommandError);
    expect((e as IpcCommandError).message).toBe('database file not found: C:\\x.db');
    expect((e as IpcCommandError).code).toBe('file_not_found');
  });

  it('P4: строка, Error и объект без message нормализуются так же, как в других командах', async () => {
    invokeMock.mockRejectedValueOnce('boom');
    let e = (await caught(openSessionDb('a'))) as IpcCommandError;
    expect(e).toBeInstanceOf(IpcCommandError);
    expect([e.message, e.code]).toEqual(['boom', null]);

    invokeMock.mockRejectedValueOnce(new Error('plain'));
    e = (await caught(openSessionDb('a'))) as IpcCommandError;
    expect([e.message, e.code]).toEqual(['plain', null]);

    invokeMock.mockRejectedValueOnce({ weird: 1 });
    e = (await caught(openSessionDb('a'))) as IpcCommandError;
    expect(e).toBeInstanceOf(IpcCommandError);
    expect(e.message).toBe('{"weird":1}');
    expect(e.code).toBeNull();
  });

  it('P5: не вызывает диалог', async () => {
    invokeMock.mockResolvedValueOnce(DETAILS);
    await openSessionDb('a.db');
    expect(openMock).not.toHaveBeenCalled();
  });
});

describe('pickSessionDbPath', () => {
  it('P6: открывает диалог ровно один раз: один файл, не каталог, фильтр по расширению db', async () => {
    openMock.mockResolvedValueOnce('C:\\data\\a.db');
    await pickSessionDbPath();
    expect(openMock).toHaveBeenCalledTimes(1);
    const opts = openMock.mock.calls[0][0] as {
      multiple?: boolean;
      directory?: boolean;
      filters?: { name: string; extensions: string[] }[];
    };
    expect(opts.multiple).toBe(false);
    expect(opts.directory).toBe(false);
    expect(opts.filters).toHaveLength(1);
    expect(opts.filters?.[0].extensions).toContain('db');
    expect(opts.filters?.[0].name.length).toBeGreaterThan(0);
  });

  it('P7: возвращает выбранный путь как есть', async () => {
    openMock.mockResolvedValueOnce('D:\\Мои сессии\\сессия (1).db');
    expect(await pickSessionDbPath()).toBe('D:\\Мои сессии\\сессия (1).db');
  });

  it('P8: отмена выбора даёт null и не считается ошибкой', async () => {
    openMock.mockResolvedValueOnce(null);
    expect(await pickSessionDbPath()).toBeNull();
  });

  it('P9: ошибка диалога становится IpcCommandError (строка и Error)', async () => {
    openMock.mockRejectedValueOnce('dialog.open not allowed');
    let e = (await caught(pickSessionDbPath())) as IpcCommandError;
    expect(e).toBeInstanceOf(IpcCommandError);
    expect([e.message, e.code]).toEqual(['dialog.open not allowed', null]);

    openMock.mockRejectedValueOnce(new Error('denied'));
    e = (await caught(pickSessionDbPath())) as IpcCommandError;
    expect(e).toBeInstanceOf(IpcCommandError);
    expect(e.message).toBe('denied');
  });

  it('P10: выбор пути сам ничего не открывает и не вызывает бэкенд', async () => {
    openMock.mockResolvedValueOnce('a.db');
    await pickSessionDbPath();
    expect(invokeMock).not.toHaveBeenCalled();
  });
});
