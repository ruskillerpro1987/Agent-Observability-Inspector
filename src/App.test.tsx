// @vitest-environment jsdom
import '../tests/_guard.mjs';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { invoke } from '@tauri-apps/api/core';
import App from './App';
import { getSystemStatus, IpcError, SystemStatus } from './services/ipcClient';
import golden from '../tests/fixtures/ipc_golden.json';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('App and IPC bridge (Step 0.3)', () => {
  it('T1: invoke вызван ровно один раз с аргументом "get_system_status"', async () => {
    vi.mocked(invoke).mockReturnValue(new Promise(() => {}));
    render(<App />);
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(invoke).toHaveBeenCalledWith('get_system_status');
  });

  it('T2: пока промис invoke не завершён, виден role="status" с текстом «Загрузка…», role="alert" и текста EmptyState нет', () => {
    vi.mocked(invoke).mockReturnValue(new Promise(() => {}));
    render(<App />);
    const statusEl = screen.getByRole('status');
    expect(statusEl.textContent).toBe('Загрузка…');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(
      screen.queryByText(
        'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
      ),
    ).toBeNull();
  });

  it('T3: invoke резолвится golden.system_status: виден точный текст EmptyState, нет ни одного listitem, нет текста «Demo/Демо», нет role="alert"', async () => {
    vi.mocked(invoke).mockResolvedValue(golden.system_status);
    render(<App />);
    await screen.findByText(
      'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
    );
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    expect(screen.queryByText(/demo/i)).toBeNull();
    expect(screen.queryByText(/демо/i)).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('T4: invoke резолвится { app_version: "0.1.0", session_count: 2 }: виден «Сессий обнаружено: 2», текста EmptyState нет', async () => {
    vi.mocked(invoke).mockResolvedValue({ app_version: '0.1.0', session_count: 2 });
    render(<App />);
    await screen.findByText('Сессий обнаружено: 2');
    expect(
      screen.queryByText(
        'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
      ),
    ).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют', async () => {
    vi.mocked(invoke).mockRejectedValue(golden.ipc_error);
    render(<App />);
    const alertEl = await screen.findByRole('alert');
    expect(alertEl.textContent).toBe(
      "Ошибка бэкенда: missing required field 'cascade_id' on entity 'trajectory_meta'",
    );
    expect(screen.queryByRole('status')).toBeNull();
    expect(
      screen.queryByText(
        'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
      ),
    ).toBeNull();
  });

  it('T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом', async () => {
    vi.mocked(invoke).mockRejectedValue('raw error from rust');
    render(<App />);
    const alertEl = await screen.findByRole('alert');
    expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from rust');
    expect(screen.queryByRole('status')).toBeNull();
    expect(
      screen.queryByText(
        'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
      ),
    ).toBeNull();
  });

  it('T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message})', async () => {
    vi.mocked(invoke).mockResolvedValueOnce(golden.system_status);
    const res = await getSystemStatus();
    expect(res).toEqual(golden.system_status);

    vi.mocked(invoke).mockRejectedValueOnce('raw error from rust');
    await expect(getSystemStatus()).rejects.toHaveProperty('message', 'raw error from rust');

    vi.mocked(invoke).mockRejectedValueOnce(golden.ipc_error);
    await expect(getSystemStatus()).rejects.toHaveProperty(
      'message',
      "missing required field 'cascade_id' on entity 'trajectory_meta'",
    );
  });

  it('T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState', async () => {
    vi.mocked(invoke).mockResolvedValue({ app_version: '0.1.0', session_count: 1 });
    render(<App />);
    await screen.findByText('Сессий обнаружено: 1');
    expect(
      screen.queryByText(
        'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
      ),
    ).toBeNull();
  });

  it('T10: после ответа (успех и ошибка) invoke остаётся вызванным ровно один раз (нет повторных запросов к бэкенду)', async () => {
    vi.mocked(invoke).mockResolvedValue(golden.system_status);
    const ok = render(<App />);
    await screen.findByText(
      'Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.',
    );
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(invoke).toHaveBeenCalledTimes(1);
    ok.unmount();

    vi.mocked(invoke).mockClear();
    vi.mocked(invoke).mockRejectedValue(golden.ipc_error);
    render(<App />);
    await screen.findByRole('alert');
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(invoke).toHaveBeenCalledTimes(1);
  });

  it('T8: проверка типов без as-приведений', () => {
    const s: SystemStatus = golden.system_status;
    const e: IpcError = golden.ipc_error;
    expect(s.app_version).toBe('0.1.0');
    expect(s.session_count).toBe(0);
    expect(e.message).toBe("missing required field 'cascade_id' on entity 'trajectory_meta'");
  });
});
