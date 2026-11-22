import '../../tests/_guard.mjs';
// Тесты шага 10.1-B (§5.10–§5.12 ТЗ docs/tasks/step_10.1b_tz.md):
// - loadSubagentSessions в ipcClient.ts (§3.1);
// - toChildLoad в orchestratorReviewLoader.ts (§3.2);
// - loadOrchestratorReview в orchestratorReviewLoader.ts (§3.3) на реальной фикстуре
//   tests/fixtures/orchestrator101_real.json (все 6 случаев) и граничных сценариях.
// SYNTHETIC-FIXTURE: синтетические SubagentLoad, OrchestratorSession, SubagentLink и DecodedStep в памяти
// для покрытия несогласованных сочетаний toChildLoad, дедупликации, проверок ответа loader и отказов;
// спецификация: docs/tasks/step_10.1b_tz.md §3.1–§3.3, §5.10–§5.12.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

import { invoke } from '@tauri-apps/api/core';
import type { DecodedStep } from '../types/domain';
import type { ChildError, SubagentLink, SubagentLinks } from '../types/sessions';
import {
  buildOrchestratorReview,
  type ChildLoad,
  type OrchestratorReview,
  type OrchestratorSession,
} from '../analysis/orchestratorReview';
import { IpcCommandError, loadSubagentSessions } from './ipcClient';
import {
  loadOrchestratorReview,
  toChildLoad,
  type SubagentLoad,
  type SubagentLoader,
  type SubagentLoadStatus,
  type SubagentSession,
} from './orchestratorReviewLoader';

const invokeMock = vi.mocked(invoke);

interface FixtureCase {
  parent: string;
  note: string;
  sessions: string[];
  expect: OrchestratorReview;
}

interface Fixture101 {
  _source: string;
  sessions: Record<string, OrchestratorSession>;
  cases: FixtureCase[];
}

const FIXTURE: Fixture101 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
) as Fixture101;

async function caught(p: Promise<unknown>): Promise<unknown> {
  try {
    await p;
  } catch (e) {
    return e;
  }
  throw new Error('promise did not reject');
}

const emptySubs = (): SubagentLinks => ({
  subagents: [],
  problems: [],
  unlinked_reports: [],
});

const makeStep = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...over,
});

const makeLink = (conversation_id: string, over: Partial<SubagentLink> = {}): SubagentLink => ({
  conversation_id,
  call_step_idx: 2,
  result_step_idx: 3,
  call_id: `call-${conversation_id}`,
  batch_index: 0,
  prompt: 'Выполни задачу.',
  role: `role-${conversation_id}`,
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: null,
  ...over,
});

const makeSession = (
  cascade_id: string,
  steps: DecodedStep[] = [],
  subagents: SubagentLinks = emptySubs(),
): SubagentSession => ({
  cascade_id,
  steps,
  subagents,
});

const okLoad = (
  id: string,
  steps: DecodedStep[] = [],
  subagents: SubagentLinks = emptySubs(),
): SubagentLoad => ({
  id,
  status: 'ok',
  session: makeSession(id, steps, subagents),
  error: null,
});

const notFoundLoad = (id: string): SubagentLoad => ({
  id,
  status: 'not_found',
  session: null,
  error: null,
});

const errorLoad = (id: string, code: string, message: string): SubagentLoad => ({
  id,
  status: 'error',
  session: null,
  error: { code, message },
});

const makeChildWriteSteps = (filePath: string, reportText: string): DecodedStep[] => [
  makeStep(1, {
    tool_calls: [
      {
        call_id: 'w-1',
        tool_name: 'write_file',
        arguments: { Path: filePath, Content: 'export const x = 1;\n' },
      },
    ],
  }),
  makeStep(2, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: 'w-1',
      tool_name: 'write_file',
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
  }),
  makeStep(3, {
    tool_calls: [
      {
        call_id: 'sm-1',
        tool_name: 'send_message',
        arguments: { Recipient: 'orch', Message: reportText },
      },
    ],
  }),
];

beforeEach(() => {
  invokeMock.mockReset();
});

// ============================================================================
// §5.10. loadSubagentSessions (src/services/ipcClient.ts, §3.1)
// ============================================================================

describe('§5.10: loadSubagentSessions (ipcClient.ts)', () => {
  it('L1: без source — команда load_subagent_sessions, ровно три ключа {ids, roots: null, nearDb: null}', async () => {
    const payload: SubagentLoad[] = [notFoundLoad('s-1')];
    invokeMock.mockResolvedValueOnce(payload);

    const res = await loadSubagentSessions(['s-1', 's-2']);

    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock.mock.calls[0]).toEqual([
      'load_subagent_sessions',
      { ids: ['s-1', 's-2'], roots: null, nearDb: null },
    ]);
    expect(Object.keys(invokeMock.mock.calls[0][1] as object).sort()).toEqual([
      'ids',
      'nearDb',
      'roots',
    ]);
    expect(res).toBe(payload);
  });

  it('L2: передача roots, nearDb, пустых значений и сохранность ids без модификаций', async () => {
    // Пустой объект source → roots: null, nearDb: null
    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions([], {});
    expect(invokeMock.mock.calls[0]).toEqual([
      'load_subagent_sessions',
      { ids: [], roots: null, nearDb: null },
    ]);

    // Передача roots (и пустой массив roots НЕ становится null)
    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions(['a', 'a', ' ../x '], { roots: ['C:\\r1', 'D:\\r2'] });
    expect(invokeMock.mock.calls[1]).toEqual([
      'load_subagent_sessions',
      { ids: ['a', 'a', ' ../x '], roots: ['C:\\r1', 'D:\\r2'], nearDb: null },
    ]);

    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions(['a'], { roots: [] });
    expect(invokeMock.mock.calls[2][1]).toEqual({ ids: ['a'], roots: [], nearDb: null });

    // Передача nearDb (и пустая строка '' НЕ становится null, а null остаётся null)
    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions(['b'], { nearDb: 'F:\\sessions\\orch.db' });
    expect(invokeMock.mock.calls[3]).toEqual([
      'load_subagent_sessions',
      { ids: ['b'], roots: null, nearDb: 'F:\\sessions\\orch.db' },
    ]);
    expect(Object.keys(invokeMock.mock.calls[3][1] as object).sort()).toEqual([
      'ids',
      'nearDb',
      'roots',
    ]);

    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions(['b'], { nearDb: '' });
    expect(invokeMock.mock.calls[4][1]).toEqual({ ids: ['b'], roots: null, nearDb: '' });

    invokeMock.mockResolvedValueOnce([]);
    await loadSubagentSessions(['b'], { roots: ['R1'], nearDb: 'F:\\p.db' });
    expect(invokeMock.mock.calls[5][1]).toEqual({
      ids: ['b'],
      roots: ['R1'],
      nearDb: 'F:\\p.db',
    });
  });

  it('L3: ошибки {code, message}, строка, Error и прочие формы нормализуются в IpcCommandError', async () => {
    const cases: Array<[string, unknown, string, string | null]> = [
      [
        'объект {code, message}',
        { code: 'root_not_found', message: 'discovery root not found: /bad' },
        'discovery root not found: /bad',
        'root_not_found',
      ],
      ['объект {message} без code', { message: 'only msg' }, 'only msg', null],
      ['строка', 'ipc transport down', 'ipc transport down', null],
      ['Error', new Error('invoke failed'), 'invoke failed', null],
      ['объект без message', { detail: 404 }, '{"detail":404}', null],
    ];

    for (const [label, errInput, expectedMsg, expectedCode] of cases) {
      invokeMock.mockRejectedValueOnce(errInput);
      const err = await caught(loadSubagentSessions(['s-1']));
      expect(err, label).toBeInstanceOf(IpcCommandError);
      expect((err as IpcCommandError).message, label).toBe(expectedMsg);
      expect((err as IpcCommandError).code, label).toBe(expectedCode);
    }

    // IpcCommandError проходит той же ссылкой
    const existing = new IpcCommandError('already normalized', 'internal');
    invokeMock.mockRejectedValueOnce(existing);
    expect(await caught(loadSubagentSessions(['s-1']))).toBe(existing);
  });
});

// ============================================================================
// §5.11. toChildLoad (src/services/orchestratorReviewLoader.ts, §3.2)
// ============================================================================

describe('§5.11: toChildLoad (orchestratorReviewLoader.ts)', () => {
  const sampleSteps: DecodedStep[] = [makeStep(0, { step_type: 'UserPrompt', user_prompt: 'go' })];
  const sampleSubagents: SubagentLinks = {
    subagents: [makeLink('nested-1')],
    problems: [{ step_idx: 4, code: 'no_ids' }],
    unlinked_reports: [],
  };
  const sampleSession: SubagentSession = makeSession('sub-1', sampleSteps, sampleSubagents);
  const sampleError: ChildError = { code: 'db', message: 'not a SQLite database' };

  it('C1: три согласованные формы (ok, not_found, error) преобразуются точно по §3.2', () => {
    const okRes = toChildLoad({
      id: 'sub-1',
      status: 'ok',
      session: sampleSession,
      error: null,
    });
    expect(okRes).toEqual({
      status: 'ok',
      steps: sampleSteps,
      subagents: sampleSubagents,
    });
    expect(Object.keys(okRes).sort()).toEqual(['status', 'steps', 'subagents']);

    const nfRes = toChildLoad({
      id: 'sub-2',
      status: 'not_found',
      session: null,
      error: null,
    });
    expect(nfRes).toEqual({ status: 'not_found' });
    expect(Object.keys(nfRes)).toEqual(['status']);

    const errRes = toChildLoad({
      id: 'sub-3',
      status: 'error',
      session: null,
      error: { code: 'identity_mismatch', message: 'database of session sub-3 reports cascade_id x' },
    });
    expect(errRes).toEqual({
      status: 'error',
      message: 'identity_mismatch: database of session sub-3 reports cascade_id x',
    });
    expect(Object.keys(errRes).sort()).toEqual(['message', 'status']);
  });

  it('C2: каждое несогласованное сочетание и неизвестный статус бросают Error с id и статусом', () => {
    const invalidCases: Array<[string, SubagentLoad, string, string]> = [
      [
        'ok с session: null и error: null',
        { id: 'bad-ok-null', status: 'ok', session: null, error: null },
        'bad-ok-null',
        'ok',
      ],
      [
        'ok с непустым error',
        { id: 'bad-ok-err', status: 'ok', session: sampleSession, error: sampleError },
        'bad-ok-err',
        'ok',
      ],
      [
        'ok с session: null и непустым error',
        { id: 'bad-ok-both', status: 'ok', session: null, error: sampleError },
        'bad-ok-both',
        'ok',
      ],
      [
        'not_found с непустым session',
        { id: 'bad-nf-sess', status: 'not_found', session: sampleSession, error: null },
        'bad-nf-sess',
        'not_found',
      ],
      [
        'not_found с непустым error',
        { id: 'bad-nf-err', status: 'not_found', session: null, error: sampleError },
        'bad-nf-err',
        'not_found',
      ],
      [
        'not_found с непустыми session и error',
        { id: 'bad-nf-both', status: 'not_found', session: sampleSession, error: sampleError },
        'bad-nf-both',
        'not_found',
      ],
      [
        'error с error: null и session: null',
        { id: 'bad-err-null', status: 'error', session: null, error: null },
        'bad-err-null',
        'error',
      ],
      [
        'error с непустым session и непустым error',
        { id: 'bad-err-sess', status: 'error', session: sampleSession, error: sampleError },
        'bad-err-sess',
        'error',
      ],
      [
        'error с непустым session и error: null',
        { id: 'bad-err-only-sess', status: 'error', session: sampleSession, error: null },
        'bad-err-only-sess',
        'error',
      ],
      [
        'неизвестный статус с пустыми полями',
        {
          id: 'bad-unknown-1',
          status: 'partial' as unknown as SubagentLoadStatus,
          session: null,
          error: null,
        },
        'bad-unknown-1',
        'partial',
      ],
      [
        'неизвестный статус с заполненным session',
        {
          id: 'bad-unknown-2',
          status: 'timeout' as unknown as SubagentLoadStatus,
          session: sampleSession,
          error: null,
        },
        'bad-unknown-2',
        'timeout',
      ],
    ];

    for (const [label, item, expectedId, expectedStatus] of invalidCases) {
      let thrown: unknown = null;
      try {
        toChildLoad(item);
      } catch (e) {
        thrown = e;
      }
      expect(thrown, label).toBeInstanceOf(Error);
      const msg = (thrown as Error).message;
      expect(msg, `${label}: message must include id`).toContain(expectedId);
      expect(msg, `${label}: message must include status`).toContain(expectedStatus);
    }
  });
});

// ============================================================================
// §5.12. loadOrchestratorReview (src/services/orchestratorReviewLoader.ts, §3.3)
// ============================================================================

describe('§5.12: loadOrchestratorReview на фикстуре 10.1-A (все 6 случаев)', () => {
  for (const c of FIXTURE.cases) {
    const shortId = c.parent.slice(0, 8);

    it(`R1 (${shortId}): результат = expect, точные вызовы loader`, async () => {
      const parent = FIXTURE.sessions[c.parent];
      const available = new Set<string>(c.sessions);
      const calls: string[][] = [];

      const loader: SubagentLoader = vi.fn(async (ids: string[]): Promise<SubagentLoad[]> => {
        calls.push([...ids]);
        return ids.map((id) => {
          if (available.has(id)) {
            const sess = FIXTURE.sessions[id];
            return {
              id,
              status: 'ok',
              session: {
                cascade_id: sess.cascade_id,
                steps: [...sess.steps],
                subagents: sess.subagents,
              },
              error: null,
            };
          }
          return notFoundLoad(id);
        });
      });

      const review = await loadOrchestratorReview(parent, loader);

      expect(review).toEqual(c.expect);
      expect(JSON.stringify(review)).toBe(JSON.stringify(c.expect));

      const expectedFirstCall = [...new Set(parent.subagents.subagents.map((s) => s.conversation_id))];
      if (shortId === '16d2fec1') {
        expect(calls).toEqual([
          expectedFirstCall,
          [
            'ba65fa89-59fc-4241-99d3-268fbebefd6f',
            '8a46eebf-2c82-40fc-966b-e5e35efd6f76',
          ],
        ]);
      } else {
        expect(calls).toEqual([expectedFirstCall]);
      }
    });
  }
});

describe('§5.12: loadOrchestratorReview — граничные случаи, дедупликация, валидация и ошибки', () => {
  it('R2: пустой список сабов — loader не вызывается вообще', async () => {
    const parent: OrchestratorSession = {
      cascade_id: 'orch-empty',
      steps: [makeStep(0, { step_type: 'UserPrompt', user_prompt: 'Задача' })],
      subagents: emptySubs(),
    };
    const loader = vi.fn<SubagentLoader>();

    const review = await loadOrchestratorReview(parent, loader);

    expect(loader).not.toHaveBeenCalled();
    expect(review).toEqual(buildOrchestratorReview(parent, new Map()));
  });

  it('R3: первый вызов дедуплицирует conversation_id с сохранением порядка первого появления', async () => {
    const parent: OrchestratorSession = {
      cascade_id: 'orch-dedup',
      steps: [],
      subagents: {
        subagents: [
          makeLink('sub-b', { call_step_idx: 2 }),
          makeLink('sub-a', { call_step_idx: 4 }),
          makeLink('sub-b', { call_step_idx: 6 }),
          makeLink('sub-c', { call_step_idx: 8 }),
          makeLink('sub-a', { call_step_idx: 10 }),
        ],
        problems: [],
        unlinked_reports: [],
      },
    };
    const calls: string[][] = [];
    const loader = vi.fn<SubagentLoader>(async (ids) => {
      calls.push([...ids]);
      return ids.map((id) => (id === 'sub-c' ? notFoundLoad(id) : okLoad(id)));
    });

    const review = await loadOrchestratorReview(parent, loader);

    expect(calls).toEqual([['sub-b', 'sub-a', 'sub-c']]);
    expect(review.subs.map((s) => [s.id, s.state])).toEqual([
      ['sub-b', 'loaded'],
      ['sub-a', 'loaded'],
      ['sub-b', 'loaded'],
      ['sub-c', 'not_found'],
      ['sub-a', 'loaded'],
    ]);
  });

  it('R4: сабы посредника, уже загруженные в первом вызове (ok/not_found/error), во второй вызов не попадают', async () => {
    const report = 'Готово.\n```aoi-report\n{"files_changed":["f:/repo/del.ts"]}\n```';
    const medSteps: DecodedStep[] = [
      makeStep(1, { tool_calls: [{ call_id: 'inv', tool_name: 'invoke_subagent', arguments: {} }] }),
      makeStep(5, {
        tool_calls: [{ call_id: 'sm', tool_name: 'send_message', arguments: { Recipient: 'orch', Message: report } }],
      }),
    ];
    const delSteps = makeChildWriteSteps('f:/repo/del.ts', 'done');

    // Случай А: часть делегатов уже загружена первым вызовом (ok + not_found + error), один — новый
    const parentPartial: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [
          makeLink('med-1', {
            prompt: 'Нужен aoi-report',
            reports: [{ step_idx: 20, title: null, content: report }],
          }),
          makeLink('shared-ok'),
          makeLink('shared-nf'),
          makeLink('shared-err'),
        ],
        problems: [],
        unlinked_reports: [],
      },
    };
    const callsPartial: string[][] = [];
    const loaderPartial = vi.fn<SubagentLoader>(async (ids) => {
      callsPartial.push([...ids]);
      return ids.map((id) => {
        if (id === 'med-1') {
          return okLoad('med-1', medSteps, {
            subagents: [
              makeLink('shared-ok', { call_step_idx: 1 }),
              makeLink('shared-nf', { call_step_idx: 2 }),
              makeLink('shared-err', { call_step_idx: 3 }),
              makeLink('del-fresh', { call_step_idx: 4 }),
            ],
            problems: [],
            unlinked_reports: [],
          });
        }
        if (id === 'shared-ok') return okLoad('shared-ok');
        if (id === 'shared-nf') return notFoundLoad('shared-nf');
        if (id === 'shared-err') return errorLoad('shared-err', 'db', 'corrupt');
        if (id === 'del-fresh') {
          // У делегата есть свой саб 3-го уровня — третьего вызова loader быть не должно
          return okLoad('del-fresh', delSteps, {
            subagents: [makeLink('level3-ignored', { call_step_idx: 1 })],
            problems: [],
            unlinked_reports: [],
          });
        }
        return notFoundLoad(id);
      });
    });

    const reviewPartial = await loadOrchestratorReview(parentPartial, loaderPartial);
    expect(callsPartial).toEqual([
      ['med-1', 'shared-ok', 'shared-nf', 'shared-err'],
      ['del-fresh'],
    ]);
    expect(reviewPartial.subs[0].check?.verdict).toBe('confirmed');

    // Случай Б: все сабы посредника уже есть в children → второго вызова нет вообще
    const parentAllLoaded: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [makeLink('med-1'), makeLink('shared-ok')],
        problems: [],
        unlinked_reports: [],
      },
    };
    const callsAll: string[][] = [];
    const loaderAll = vi.fn<SubagentLoader>(async (ids) => {
      callsAll.push([...ids]);
      return ids.map((id) => {
        if (id === 'med-1') {
          return okLoad('med-1', medSteps, {
            subagents: [makeLink('shared-ok', { call_step_idx: 1 }), makeLink('med-1', { call_step_idx: 2 })],
            problems: [],
            unlinked_reports: [],
          });
        }
        return okLoad(id, delSteps);
      });
    });

    await loadOrchestratorReview(parentAllLoaded, loaderAll);
    expect(callsAll).toEqual([['med-1', 'shared-ok']]);
  });

  it('R5: неверный ответ loader (длина, порядок, чужой id) → Error на первом И на втором вызове', async () => {
    const parentTwo: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [makeLink('sub-1'), makeLink('sub-2')],
        problems: [],
        unlinked_reports: [],
      },
    };

    const badFirstResponses: Array<[string, SubagentLoad[]]> = [
      ['короче (пустой)', []],
      ['короче (1 из 2)', [notFoundLoad('sub-1')]],
      ['длиннее (3 вместо 2)', [notFoundLoad('sub-1'), notFoundLoad('sub-2'), notFoundLoad('sub-3')]],
      ['другой порядок', [notFoundLoad('sub-2'), notFoundLoad('sub-1')]],
      ['чужой id', [notFoundLoad('sub-1'), notFoundLoad('sub-stranger')]],
      [
        'несогласованный элемент (ok без session)',
        [{ id: 'sub-1', status: 'ok', session: null, error: null }, notFoundLoad('sub-2')],
      ],
    ];

    for (const [label, response] of badFirstResponses) {
      const loader = vi.fn<SubagentLoader>(async () => response);
      const err = await caught(loadOrchestratorReview(parentTwo, loader));
      expect(loader, `first call invoked: ${label}`).toHaveBeenCalledTimes(1);
      expect(err, `first call: ${label}`).toBeInstanceOf(Error);
    }

    // Невалидный ответ на ВТОРОМ вызове (сабы посредника)
    const parentMediator: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [makeLink('med-1')],
        problems: [],
        unlinked_reports: [],
      },
    };
    const medWithTwoDelegates = okLoad('med-1', [], {
      subagents: [makeLink('del-1'), makeLink('del-2')],
      problems: [],
      unlinked_reports: [],
    });

    const badSecondResponses: Array<[string, SubagentLoad[]]> = [
      ['короче (1 из 2)', [notFoundLoad('del-1')]],
      ['длиннее (3 вместо 2)', [notFoundLoad('del-1'), notFoundLoad('del-2'), notFoundLoad('del-3')]],
      ['другой порядок', [notFoundLoad('del-2'), notFoundLoad('del-1')]],
      ['чужой id', [notFoundLoad('del-1'), notFoundLoad('del-other')]],
      [
        'несогласованный элемент (error без error)',
        [notFoundLoad('del-1'), { id: 'del-2', status: 'error', session: null, error: null }],
      ],
    ];

    for (const [label, secondResp] of badSecondResponses) {
      let callNum = 0;
      const loader = vi.fn<SubagentLoader>(async () => {
        callNum += 1;
        return callNum === 1 ? [medWithTwoDelegates] : secondResp;
      });
      const err = await caught(loadOrchestratorReview(parentMediator, loader));
      expect(loader, `second call invoked: ${label}`).toHaveBeenCalledTimes(2);
      expect(err, `second call: ${label}`).toBeInstanceOf(Error);
    }
  });

  it('R6: отказ loader (на первом и на втором вызове) не перехватывается', async () => {
    const parent: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: { subagents: [makeLink('med-1')], problems: [], unlinked_reports: [] },
    };

    const err1 = new IpcCommandError('root missing', 'root_not_found');
    expect(
      await caught(
        loadOrchestratorReview(parent, async () => {
          throw err1;
        }),
      ),
    ).toBe(err1);

    const err2 = new Error('second call exploded');
    let n = 0;
    expect(
      await caught(
        loadOrchestratorReview(parent, async () => {
          n += 1;
          if (n === 1) {
            return [
              okLoad('med-1', [], {
                subagents: [makeLink('del-1')],
                problems: [],
                unlinked_reports: [],
              }),
            ];
          }
          throw err2;
        }),
      ),
    ).toBe(err2);
  });

  it('R7: error саба → state: error, error = "<code>: <message>", check: null; без второго вызова для error-посредника', async () => {
    const parent: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [makeLink('sub-broken'), makeLink('sub-missing')],
        problems: [],
        unlinked_reports: [],
      },
    };
    const loader = vi.fn<SubagentLoader>(async (ids) =>
      ids.map((id) =>
        id === 'sub-broken'
          ? errorLoad('sub-broken', 'identity_mismatch', 'database of session sub-broken reports cascade_id X')
          : notFoundLoad(id),
      ),
    );

    const review = await loadOrchestratorReview(parent, loader);

    expect(loader).toHaveBeenCalledTimes(1);
    expect(review.subs[0].state).toBe('error');
    expect(review.subs[0].error).toBe(
      'identity_mismatch: database of session sub-broken reports cascade_id X',
    );
    expect(review.subs[0].check).toBeNull();
    expect(review.subs[0].needs_attention).toBe(true);
    expect(review.summary.errors).toBe(1);

    expect(review.subs[1].state).toBe('not_found');
    expect(review.subs[1].error).toBeNull();
  });

  it('R8: child.db_found: false не мешает загрузке саба через loader', async () => {
    const report = 'Сделано.\n```aoi-report\n{"files_changed":["f:/repo/a.ts"]}\n```';
    const linkDbFalse = makeLink('sub-dbfalse', {
      prompt: 'Нужен aoi-report',
      reports: [{ step_idx: 10, title: null, content: report }],
      child: {
        db_found: false,
        parent_cascade_id: null,
        step_count: 0,
        last_step_idx: null,
        models: [],
        last_termination: null,
        error: null,
      },
    });
    const linkDbNull = makeLink('sub-null-child', { child: null });
    const parent: OrchestratorSession = {
      cascade_id: 'orch',
      steps: [],
      subagents: {
        subagents: [linkDbFalse, linkDbNull],
        problems: [],
        unlinked_reports: [],
      },
    };
    const childSteps = makeChildWriteSteps('f:/repo/a.ts', report);
    const loader = vi.fn<SubagentLoader>(async (ids) =>
      ids.map((id) => (id === 'sub-dbfalse' ? okLoad(id, childSteps) : notFoundLoad(id))),
    );

    const review = await loadOrchestratorReview(parent, loader);

    expect(loader).toHaveBeenCalledTimes(1);
    expect(loader).toHaveBeenCalledWith(['sub-dbfalse', 'sub-null-child']);
    expect(review.subs[0].state).toBe('loaded');
    expect(review.subs[0].error).toBeNull();
    expect(review.subs[0].check?.verdict).toBe('confirmed');
    expect(review.subs[1].state).toBe('not_found');

    const expectedChildren = new Map<string, ChildLoad>([
      ['sub-dbfalse', { status: 'ok', steps: childSteps, subagents: emptySubs() }],
      ['sub-null-child', { status: 'not_found' }],
    ]);
    expect(review).toEqual(buildOrchestratorReview(parent, expectedChildren));
  });
});
