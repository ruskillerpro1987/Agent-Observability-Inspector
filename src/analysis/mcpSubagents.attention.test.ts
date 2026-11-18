// Написан tester по ТЗ 9.17 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.attention в checkAllSubagentsTool; спецификация: docs/tasks/step_9.17_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';
import type { SubagentCheck } from './subagentCheck';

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

const makeReadSeries = (
  startIdx: number,
  prefix: string,
  absPath: string,
  text: string,
): DecodedStep[] =>
  Array.from({ length: 5 }, (_, i) => [
    makeStep(startIdx + i * 2, {
      tool_calls: [
        {
          call_id: `${prefix}-${i}`,
          tool_name: 'read_file',
          arguments: { AbsolutePath: absPath },
        },
      ],
    }),
    makeStep(startIdx + i * 2 + 1, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: `${prefix}-${i}`,
        tool_name: 'read_file',
        status: 3,
        text,
        exit_code: null,
        file_range: null,
      },
    }),
  ]).flat();

const makeRawLink = (
  conversationId: string,
  over: {
    role?: string | null;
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
  role: over.role === undefined ? 'Worker' : over.role,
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

interface AttentionEntry {
  id: string;
  role: string | null;
  verdict: string | null;
  problem_claims: Array<{
    kind: string;
    text: string;
    status: string;
    detail: string;
    child_step_idx: number | null;
    report_parent_step_idx: number;
    report_child_step_idx: number | null;
  }>;
  signals: string[];
  error: boolean;
}

interface SummaryShape {
  needs_attention: number;
  attention_ids: string[];
  attention: AttentionEntry[];
  errors: number;
}

interface SubagentEntry {
  subagent: {
    conversation_id: string;
    role: string | null;
  };
  check: SubagentCheck | null;
  error: string | null;
}

const ATTENTION_VERDICTS = new Set(['contradicted', 'unverified', 'no_report', 'no_child', 'not_accepted']);

describe('mcpSubagents: summary.attention в checkAllSubagentsTool (шаг 9.17, п.5)', () => {
  it('1. Ключи и пустой список: сабов нет → Object.keys(summary) в точном порядке и attention: []', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape & Record<string, unknown>;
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
    expect(summary.attention).toEqual([]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('2. Записи, порядок связок, чистые не попадают: sub-zeta, sub-alpha, sub-mid → точные записи и ключи каждой записи', async () => {
    const zetaSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];
    const alphaSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const midSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-zeta', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-alpha', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-mid', {
          reports: [{ step_idx: 30, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-zeta.db`]: makeSession('orch-1', zetaSteps),
      [`${DIR}/sub-alpha.db`]: makeSession('orch-1', alphaSteps),
      [`${DIR}/sub-mid.db`]: makeSession('orch-1', midSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.attention).toEqual([
      {
        id: 'sub-zeta',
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
      {
        id: 'sub-mid',
        role: 'Worker',
        verdict: 'confirmed',
        problem_claims: [],
        signals: ['tests_stale'],
        error: false,
      },
    ]);
    for (const entry of summary.attention) {
      expect(Object.keys(entry)).toEqual(['id', 'role', 'verdict', 'problem_claims', 'signals', 'error']);
    }
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('3. Роль из связки: sub-tester (role: "Tester") и sub-norole (role: null, no_child) → роли сохраняются', async () => {
    const testerSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-tester', {
          role: 'Tester',
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-norole', {
          role: null,
          reports: [{ step_idx: 20, content: 'готово' }],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
      [`${DIR}/sub-tester.db`]: makeSession('orch-1', testerSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.attention).toEqual([
      {
        id: 'sub-tester',
        role: 'Tester',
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
      {
        id: 'sub-norole',
        role: null,
        verdict: 'no_child',
        problem_claims: [],
        signals: ['no_child'],
        error: false,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('4. Коды без повторов, в порядке check.signals: sub-loop (2 repeat_loop), sub-multi (work_after_report, tests_stale), sub-gone (no_child, no_report)', async () => {
    const loopSteps: DecodedStep[] = [
      ...makeReadSeries(1, 'ra', 'f:/repo/a.ts', 'content-a'),
      ...makeReadSeries(11, 'rb', 'f:/repo/b.ts', 'content-b'),
      sendMsg(21, 's1', 'готово'),
    ];
    const multiSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 5 passed'),
      writeTarget(5, 'w2', 'f:/repo/src/b.ts'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-loop', { reports: [{ step_idx: 10, content: 'готово' }] }),
        makeRawLink('sub-multi', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-gone', {
          reports: [],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
      [`${DIR}/sub-loop.db`]: makeSession('orch-1', loopSteps),
      [`${DIR}/sub-multi.db`]: makeSession('orch-1', multiSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.signals.map((s) => s.code)).toEqual(['repeat_loop', 'repeat_loop']);
    expect(subagents[1].check?.signals.map((s) => s.code)).toEqual([
      'work_after_report',
      'tests_stale',
    ]);

    expect(summary.attention).toEqual([
      {
        id: 'sub-loop',
        role: 'Worker',
        verdict: 'no_claims',
        problem_claims: [],
        signals: ['repeat_loop'],
        error: false,
      },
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
            report_parent_step_idx: 20,
            report_child_step_idx: 4,
          },
        ],
        signals: ['work_after_report', 'tests_stale'],
        error: false,
      },
      {
        id: 'sub-gone',
        role: 'Worker',
        verdict: 'no_report',
        problem_claims: [],
        signals: ['no_child', 'no_report'],
        error: false,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('5. Ошибка чтения базы: sub-ok (confirmed) и sub-err (readSession бросает) → errors: 1 и verdict: null, signals: [], error: true', async () => {
    const okSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-ok', {
            reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-err', { reports: [] }),
        ]),
        [`${DIR}/sub-ok.db`]: makeSession('orch-1', okSteps),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.errors).toBe(1);
    expect(summary.attention).toEqual([
      {
        id: 'sub-err',
        role: 'Worker',
        verdict: null,
        problem_claims: [],
        signals: [],
        error: true,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('6. Сходится с subagents, повторы сохраняются: sub-dup, sub-clean, sub-quiet (Reviewer), sub-err, sub-dup', async () => {
    const dupSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
      sendMsg(4, 's2', 'тесты прогнаны, 7 passed'),
    ];
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const quietSteps: DecodedStep[] = [sendMsg(1, 's1', 'готово')];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-dup', {
            reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
          }),
          makeRawLink('sub-clean', {
            reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-quiet', {
            role: 'Reviewer',
            reports: [{ step_idx: 30, content: 'готово' }],
          }),
          makeRawLink('sub-err', { reports: [] }),
          makeRawLink('sub-dup', {
            reports: [{ step_idx: 40, content: 'тесты прогнаны, 7 passed' }],
          }),
        ]),
        [`${DIR}/sub-dup.db`]: makeSession('orch-1', dupSteps),
        [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
        [`${DIR}/sub-quiet.db`]: makeSession('orch-1', quietSteps),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];

    const expectedFromSubagents = subagents
      .filter(
        (s) =>
          s.error !== null ||
          (s.check !== null &&
            (ATTENTION_VERDICTS.has(s.check.verdict) || s.check.signals.length > 0)),
      )
      .map((s) => {
        const signals: string[] = [];
        if (s.check !== null) {
          for (const sig of s.check.signals) {
            if (!signals.includes(sig.code)) {
              signals.push(sig.code);
            }
          }
        }
        return {
          id: s.subagent.conversation_id,
          role: s.subagent.role,
          verdict: s.check !== null ? s.check.verdict : null,
          problem_claims:
            s.check !== null
              ? s.check.reports.flatMap((r) =>
                  r.claims
                    .filter((c) => c.status !== 'confirmed')
                    .map((c) => ({
                      kind: c.kind,
                      text: c.text,
                      status: c.status,
                      detail: c.detail,
                      child_step_idx: c.child_step_idx,
                      report_parent_step_idx: r.parent_step_idx,
                      report_child_step_idx: r.child_step_idx,
                    })),
                )
              : [],
          signals,
          error: s.error !== null,
        };
      });

    expect(summary.attention).toEqual([
      {
        id: 'sub-dup',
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
      {
        id: 'sub-quiet',
        role: 'Reviewer',
        verdict: 'no_claims',
        problem_claims: [],
        signals: ['no_actions'],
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
      {
        id: 'sub-dup',
        role: 'Worker',
        verdict: 'contradicted',
        problem_claims: [
          {
            kind: 'tests_passed',
            text: '7 passed',
            status: 'contradicted',
            detail: 'В прогонах саба passed: 3',
            child_step_idx: 2,
            report_parent_step_idx: 40,
            report_child_step_idx: 4,
          },
        ],
        signals: [],
        error: false,
      },
    ]);
    expect(summary.attention).toEqual(expectedFromSubagents);
    expect(summary.attention.map((e) => e.id)).toEqual(['sub-dup', 'sub-quiet', 'sub-err', 'sub-dup']);
    expect(summary.attention[1]).toEqual({
      id: 'sub-quiet',
      role: 'Reviewer',
      verdict: 'no_claims',
      problem_claims: [],
      signals: ['no_actions'],
      error: false,
    });
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });
});
