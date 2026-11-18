// Написан tester по ТЗ 9.12 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.needs_attention в checkAllSubagentsTool; спецификация: docs/tasks/step_9.12_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';

const DIR = '/s';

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

const makeRunSteps = (
  callIdx: number,
  resIdx: number,
  callId: string,
  text: string,
  exitCode = 0,
): DecodedStep[] => [
  makeStep(callIdx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' },
      },
    ],
  }),
  makeStep(resIdx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  }),
];

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  makeStep(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-1', Message: message },
      },
    ],
  });

const writeTarget = (idx: number, callId: string, targetFile: string): DecodedStep =>
  makeStep(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'write_to_file',
        arguments: { TargetFile: targetFile },
      },
    ],
  });

const makeRawLink = (
  conversationId: string,
  over: {
    reports?: Array<{ step_idx: number; content: string }>;
    kill_step_idx?: number | null;
    child?: Record<string, unknown> | null;
  } = {},
) => ({
  conversation_id: conversationId,
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: `call-${conversationId}`,
  batch_index: 0,
  prompt: 'Выполни задачу',
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: (over.reports ?? []).map((r) => ({ step_idx: r.step_idx, title: null, content: r.content })),
  kill_step_idx: over.kill_step_idx ?? null,
  child:
    over.child === undefined
      ? {
          db_found: true,
          parent_cascade_id: 'orch-1',
          step_count: 5,
          last_step_idx: 5,
          models: ['model-a'],
          last_termination: 'STOP',
          error: null,
        }
      : over.child,
});

const makeSession = (
  parentCascadeId: string | null,
  steps: DecodedStep[] = [],
  subagents: unknown[] = [],
) => ({
  steps,
  parent_cascade_id: parentCascadeId,
  subagents: {
    subagents,
    problems: [],
    unlinked_reports: [],
  },
});

function makeMemoryReader(
  entries: Record<string, unknown>,
  throwingIds: Set<string> = new Set(),
): SessionReader {
  return {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      for (const badId of throwingIds) {
        if (path.endsWith(`/${badId}.db`)) {
          throw new Error(`read error for ${badId}`);
        }
      }
      return structuredClone(entries[path]);
    },
  };
}

function emptyByVerdict() {
  return {
    confirmed: 0,
    contradicted: 0,
    unverified: 0,
    no_claims: 0,
    no_report: 0,
    no_child: 0,
    not_accepted: 0,
  };
}

function emptyBySignal() {
  return {
    no_child: 0,
    no_report: 0,
    killed: 0,
    report_not_in_child: 0,
    work_after_report: 0,
    last_tests_failed: 0,
    tests_stale: 0,
    repeat_loop: 0,
    no_actions: 0,
    suspicious_code: 0,
    no_report_block: 0,
    bad_report_block: 0,
  };
}

describe('mcpSubagents: summary.needs_attention в checkAllSubagentsTool (шаг 9.12, п.5)', () => {
  it('1. Ключи: Object.keys(summary) = total, needs_attention, by_verdict, with_signals, by_signal, errors; сабов нет → needs_attention: 0', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as Record<string, unknown>;
    expect(Object.keys(summary)).toEqual([
      'total',
      'needs_attention',
      'attention_ids',
      'attention',
      'by_verdict',
      'with_signals',
      'by_signal',
      'errors',
    ]);
    expect(summary).toEqual({
      total: 0,
      needs_attention: 0,
      attention_ids: [],
      attention: [],
      by_verdict: emptyByVerdict(),
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });

  it('2. Чистые не считаются: confirmed без сигналов и no_claims без сигналов → needs_attention: 0, with_signals: 0', async () => {
    const confirmedSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const noClaimsSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          { call_id: 'v1', tool_name: 'view_file', arguments: { AbsolutePath: 'f:/repo/README.md' } },
        ],
      }),
      sendMsg(2, 's1', 'готово, всё сделал'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-confirmed', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-noclaims', {
          reports: [{ step_idx: 20, content: 'готово, всё сделал' }],
        }),
      ]),
      [`${DIR}/sub-confirmed.db`]: makeSession('orch-1', confirmedSteps),
      [`${DIR}/sub-noclaims.db`]: makeSession('orch-1', noClaimsSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 2,
      needs_attention: 0,
      attention_ids: [],
      attention: [],
      by_verdict: {
        ...emptyByVerdict(),
        confirmed: 1,
        no_claims: 1,
      },
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });

  it('3. contradicted без сигналов: зелёный прогон и отчёт «тесты прогнаны, 5 passed» → needs_attention: 1, with_signals: 0, by_verdict.contradicted: 1', async () => {
    const steps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-contra', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
      ]),
      [`${DIR}/sub-contra.db`]: makeSession('orch-1', steps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-contra'],
      attention: [
        {
          id: 'sub-contra',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '5 passed',
              status: 'contradicted',
              detail: 'В прогонах саба passed: 3',
              child_step_idx: 2,
              report_parent_step_idx: 10,
              report_child_step_idx: 3,
            },
          ],
          signals: [],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        contradicted: 1,
      },
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });

  it('4. unverified без сигналов: нераспознанный прогон и отчёт «тесты прогнаны, 3 passed» → needs_attention: 1, with_signals: 0, by_verdict.unverified: 1', async () => {
    const steps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'done', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-unver', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-unver.db`]: makeSession('orch-1', steps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-unver'],
      attention: [
        {
          id: 'sub-unver',
          role: 'Worker',
          verdict: 'unverified',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '3 passed',
              status: 'unverified',
              detail: 'Тесты запускались, но итог прогона не распознан',
              child_step_idx: 1,
              report_parent_step_idx: 10,
              report_child_step_idx: 3,
            },
          ],
          signals: [],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        unverified: 1,
      },
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });

  it('5. confirmed с сигналом (tests_stale) → needs_attention: 1, with_signals: 1', async () => {
    const steps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-stale', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-stale.db`]: makeSession('orch-1', steps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-stale'],
      attention: [
        {
          id: 'sub-stale',
          role: 'Worker',
          verdict: 'confirmed',
          problem_claims: [],
          signals: ['tests_stale'],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        confirmed: 1,
      },
      with_signals: 1,
      by_signal: {
        ...emptyBySignal(),
        tests_stale: 1,
      },
      errors: 0,
    });
  });

  it('6. no_report и no_child: саб без отчёта и саб без базы с отчётом → needs_attention: 2', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-noreport', { reports: [] }),
        makeRawLink('sub-nochild', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
      [`${DIR}/sub-noreport.db`]: makeSession('orch-1', []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 2,
      needs_attention: 2,
      attention_ids: ['sub-noreport', 'sub-nochild'],
      attention: [
        {
          id: 'sub-noreport',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_report'],
          error: false,
        },
        {
          id: 'sub-nochild',
          role: 'Worker',
          verdict: 'no_child',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '3 passed',
              status: 'unverified',
              detail: 'База саба не найдена',
              child_step_idx: null,
              report_parent_step_idx: 20,
              report_child_step_idx: null,
            },
          ],
          signals: ['no_child'],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        no_report: 1,
        no_child: 1,
      },
      with_signals: 2,
      by_signal: {
        ...emptyBySignal(),
        no_report: 1,
        no_child: 1,
      },
      errors: 0,
    });
  });

  it('7. Ошибка чтения базы считается: readSession бросает + чистый confirmed → needs_attention: 1, errors: 1, with_signals: 0', async () => {
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-err', { reports: [] }),
          makeRawLink('sub-clean', {
            reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
          }),
        ]),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
        [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 2,
      needs_attention: 1,
      attention_ids: ['sub-err'],
      attention: [
        {
          id: 'sub-err',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        confirmed: 1,
      },
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 1,
    });
  });

  it('8. Саб считается один раз: contradicted с двумя разными сигналами (tests_stale и work_after_report) → needs_attention: 1', async () => {
    const steps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 5 passed'),
      writeTarget(5, 'w2', 'f:/repo/src/b.ts'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-multi', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
      ]),
      [`${DIR}/sub-multi.db`]: makeSession('orch-1', steps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-multi'],
      attention: [
        {
          id: 'sub-multi',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '5 passed',
              status: 'contradicted',
              detail: 'В прогонах саба passed: 3',
              child_step_idx: 2,
              report_parent_step_idx: 10,
              report_child_step_idx: 4,
            },
          ],
          signals: ['work_after_report', 'tests_stale'],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        contradicted: 1,
      },
      with_signals: 1,
      by_signal: {
        ...emptyBySignal(),
        tests_stale: 1,
        work_after_report: 1,
      },
      errors: 0,
    });
  });

  it('9. Всё вместе: 6 сабов → total: 6, needs_attention: 4, with_signals: 2, errors: 1', async () => {
    const cleanConfirmedSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const cleanNoClaimsSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          { call_id: 'v1', tool_name: 'view_file', arguments: { AbsolutePath: 'f:/repo/README.md' } },
        ],
      }),
      sendMsg(2, 's1', 'готово, всё сделал'),
    ];
    const contraSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];
    const confirmedWithSignalSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-clean', {
            reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-noclaims', {
            reports: [{ step_idx: 20, content: 'готово, всё сделал' }],
          }),
          makeRawLink('sub-contra', {
            reports: [{ step_idx: 30, content: 'тесты прогнаны, 5 passed' }],
          }),
          makeRawLink('sub-stale', {
            reports: [{ step_idx: 40, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-noreport', { reports: [] }),
          makeRawLink('sub-err', { reports: [] }),
        ]),
        [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanConfirmedSteps),
        [`${DIR}/sub-noclaims.db`]: makeSession('orch-1', cleanNoClaimsSteps),
        [`${DIR}/sub-contra.db`]: makeSession('orch-1', contraSteps),
        [`${DIR}/sub-stale.db`]: makeSession('orch-1', confirmedWithSignalSteps),
        [`${DIR}/sub-noreport.db`]: makeSession('orch-1', []),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 6,
      needs_attention: 4,
      attention_ids: ['sub-contra', 'sub-stale', 'sub-noreport', 'sub-err'],
      attention: [
        {
          id: 'sub-contra',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '5 passed',
              status: 'contradicted',
              detail: 'В прогонах саба passed: 3',
              child_step_idx: 2,
              report_parent_step_idx: 30,
              report_child_step_idx: 3,
            },
          ],
          signals: [],
          error: false,
        },
        {
          id: 'sub-stale',
          role: 'Worker',
          verdict: 'confirmed',
          problem_claims: [],
          signals: ['tests_stale'],
          error: false,
        },
        {
          id: 'sub-noreport',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_report'],
          error: false,
        },
        {
          id: 'sub-err',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
      ],
      by_verdict: {
        confirmed: 2,
        contradicted: 1,
        unverified: 0,
        no_claims: 1,
        no_report: 1,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 2,
      by_signal: {
        no_child: 0,
        no_report: 1,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 0,
        tests_stale: 1,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 1,
    });
  });
});
