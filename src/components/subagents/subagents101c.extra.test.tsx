// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
// Доп. тест верификатора к шагу 10.1-C1 (ТЗ docs/tasks/step_10.1c1_tz.md §3.5): ответ более ранней загрузки,
// пришедший позже более поздней, игнорируется — и когда ранняя загрузка кончилась ОШИБКОЙ (T7.16.2 проверяет только успех).
// Закрывает мутацию: в ветке ошибки useOrchestratorReview убрана проверка «это последняя загрузка».
// SYNTHETIC-FIXTURE: SessionDetails собраны из реальной сессии 99115745 фикстуры tests/fixtures/orchestrator101_real.json,
// ответы загрузчика — синтетические (ok по сессиям фикстуры и отказ с Error); спецификация: ТЗ 10.1-C1 §3.2, §3.5.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../services/ipcClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/ipcClient')>();
  return {
    ...actual,
    loadSubagentSessions: vi.fn<typeof actual.loadSubagentSessions>(),
  };
});

import { loadSubagentSessions } from '../../services/ipcClient';
import type { SubagentLoad } from '../../services/orchestratorReviewLoader';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import type { SessionDetails, SubagentLinks } from '../../types/sessions';
import { useOrchestratorReview } from './useOrchestratorReview';

interface FxSession {
  cascade_id: string;
  steps: DecodedStep[];
  subagents: SubagentLinks;
}
interface Fx {
  cases: { parent: string; sessions: string[] }[];
  sessions: Record<string, FxSession>;
}

const FX = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
) as Fx;
const loadMock = vi.mocked(loadSubagentSessions);

function deferred<T>(): { promise: Promise<T>; resolve: (v: T) => void; reject: (e: unknown) => void } {
  let res!: (v: T) => void;
  let rej!: (e: unknown) => void;
  const promise = new Promise<T>((a, b) => {
    res = a;
    rej = b;
  });
  return { promise, resolve: res, reject: rej };
}

function parentDetails(): SessionDetails {
  const c = FX.cases.find((x) => x.parent.startsWith('99115745'));
  if (!c) {
    throw new Error('В фикстуре нет случая 99115745');
  }
  const s = FX.sessions[c.parent];
  return {
    cascade_id: s.cascade_id,
    trajectory: { trajectory_id: `t-${s.cascade_id}`, cascade_id: s.cascade_id, trajectory_type: 4, source: 1 },
    parent_cascade_id: null,
    parent_missing: false,
    step_count: s.steps.length,
    steps: [...s.steps],
    subagents: s.subagents,
  };
}

function okLoads(ids: readonly string[]): SubagentLoad[] {
  return ids.map((id) => {
    const s = FX.sessions[id];
    return s
      ? { id, status: 'ok', session: { cascade_id: s.cascade_id, steps: [...s.steps], subagents: s.subagents }, error: null }
      : { id, status: 'not_found', session: null, error: null };
  });
}

async function settle(p: Promise<unknown>): Promise<void> {
  await act(async () => {
    await p.catch(() => undefined);
    await new Promise((r) => setTimeout(r, 0));
  });
}

beforeEach(() => {
  loadMock.mockReset();
  useSessionStore.setState({ openedFile: null });
});
afterEach(() => {
  cleanup();
});

describe('10.1-C1 доп.: поздняя ОШИБКА ранней загрузки не меняет state (§3.5)', () => {
  it('X1: retry во время загрузки, вторая загрузка успешна, первая потом падает → остаётся success', async () => {
    const details = parentDetails();
    const ids = details.subagents!.subagents.map((s) => s.conversation_id);
    const first = deferred<SubagentLoad[]>();
    const second = deferred<SubagentLoad[]>();
    loadMock.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);

    const { result } = renderHook(() => useOrchestratorReview(details, true));
    expect(result.current.state).toEqual({ status: 'loading' });
    act(() => result.current.retry());
    expect(loadMock).toHaveBeenCalledTimes(2);

    second.resolve(okLoads(ids));
    await settle(second.promise);
    await waitFor(() => expect(result.current.state.status).toBe('success'));

    first.reject(new Error('X1: поздняя ошибка первой загрузки'));
    await settle(first.promise);
    expect(result.current.state.status).toBe('success');
  });

  it('X2: обе загрузки падают, первая — позже второй → в state сообщение второй', async () => {
    const details = parentDetails();
    const first = deferred<SubagentLoad[]>();
    const second = deferred<SubagentLoad[]>();
    loadMock.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);

    const { result } = renderHook(() => useOrchestratorReview(details, true));
    act(() => result.current.retry());
    expect(loadMock).toHaveBeenCalledTimes(2);

    second.reject(new Error('X2: ошибка второй загрузки'));
    await settle(second.promise);
    await waitFor(() => expect(result.current.state.status).toBe('error'));
    expect(result.current.state).toEqual({ status: 'error', message: 'X2: ошибка второй загрузки' });

    first.reject(new Error('X2: поздняя ошибка первой загрузки'));
    await settle(first.promise);
    expect(result.current.state).toEqual({ status: 'error', message: 'X2: ошибка второй загрузки' });
  });
});
