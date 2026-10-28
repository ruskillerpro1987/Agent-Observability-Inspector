// Контракт getSystemStatus (шаг 0.3), перенесённый из App.test.tsx при подключении сайдбара (шаг 2.2-C):
// UI больше не вызывает get_system_status, но сама IPC-функция остаётся рабочей и проверяемой.
// Написан верификатором; агент не имеет права его менять.
import '../../tests/_guard.mjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import golden from '../../tests/fixtures/ipc_golden.json';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import { getSystemStatus, IpcError, SystemStatus } from './ipcClient';

afterEach(() => {
  vi.clearAllMocks();
});

describe('getSystemStatus (IPC-контракт шага 0.3)', () => {
  it('T7: при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с точной причиной (строка и {message})', async () => {
    vi.mocked(invoke).mockResolvedValueOnce(golden.system_status);
    expect(await getSystemStatus()).toEqual(golden.system_status);
    expect(vi.mocked(invoke).mock.calls[0]).toEqual(['get_system_status']);

    vi.mocked(invoke).mockRejectedValueOnce('raw error from rust');
    await expect(getSystemStatus()).rejects.toHaveProperty('message', 'raw error from rust');

    vi.mocked(invoke).mockRejectedValueOnce(golden.ipc_error);
    await expect(getSystemStatus()).rejects.toHaveProperty(
      'message',
      "missing required field 'cascade_id' on entity 'trajectory_meta'",
    );
  });

  it('T8: проверка типов без as-приведений', () => {
    const s: SystemStatus = golden.system_status;
    const e: IpcError = golden.ipc_error;
    expect(s.app_version).toBe('0.1.0');
    expect(s.session_count).toBe(0);
    expect(e.message).toBe("missing required field 'cascade_id' on entity 'trajectory_meta'");
  });
});
