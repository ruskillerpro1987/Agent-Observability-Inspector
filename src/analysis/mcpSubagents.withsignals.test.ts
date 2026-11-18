// Написан tester по ТЗ 9.11 (п.6)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.with_signals в checkAllSubagentsTool; спецификация: docs/tasks/step_9.11_tz.md п.2 и п.6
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

describe('mcpSubagents: summary.with_signals в checkAllSubagentsTool (шаг 9.11, п.6)', () => {
  it('1. Ключи: Object.keys(summary) в точном порядке total, needs_attention, by_verdict, with_signals, by_signal, errors', async () => {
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
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 0,
      by_signal: {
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
      },
      errors: 0,
    });
  });

  it('2. Считаются сабы, а не сигналы и не коды: без сигналов, с одним, с двумя разными → with_signals: 2', async () => {
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', '3 passed'),
    ];
    const oneSignalSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', '3 passed'),
    ];
    const twoSignalsSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      writeTarget(3, 'w1', 'f:/repo/src/b.ts'),
      sendMsg(4, 's1', '3 passed, 2 failed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-clean', { reports: [{ step_idx: 10, content: '3 passed' }] }),
        makeRawLink('sub-one', { reports: [{ step_idx: 20, content: '3 passed' }] }),
        makeRawLink('sub-two', { reports: [{ step_idx: 30, content: '3 passed, 2 failed' }] }),
      ]),
      [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
      [`${DIR}/sub-one.db`]: makeSession('orch-1', oneSignalSteps),
      [`${DIR}/sub-two.db`]: makeSession('orch-1', twoSignalsSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 3,
      needs_attention: 2,
      attention_ids: ['sub-one', 'sub-two'],
      attention: [
        {
          id: 'sub-one',
          role: 'Worker',
          verdict: 'confirmed',
          problem_claims: [],
          signals: ['tests_stale'],
          error: false,
        },
        {
          id: 'sub-two',
          role: 'Worker',
          verdict: 'confirmed',
          problem_claims: [],
          signals: ['last_tests_failed', 'tests_stale'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 3,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 2,
      by_signal: {
        no_child: 0,
        no_report: 0,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 1,
        tests_stale: 2,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    });
  });

  it('3. Саб без базы и без отчёта (no_child и no_report) → with_signals: 1', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-missing', {
          reports: [],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-missing'],
      attention: [
        {
          id: 'sub-missing',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_child', 'no_report'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 1,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 1,
      by_signal: {
        no_child: 1,
        no_report: 1,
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
      },
      errors: 0,
    });
  });

  it('4. Ошибки не считаются: readSession бросает → в errors, в with_signals не входит; остальные считаются', async () => {
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', '3 passed'),
    ];
    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-err', { reports: [], kill_step_idx: 15 }),
          makeRawLink('sub-sig', { reports: [] }),
          makeRawLink('sub-clean', { reports: [{ step_idx: 20, content: '3 passed' }] }),
        ]),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
        [`${DIR}/sub-sig.db`]: makeSession('orch-1', []),
        [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 3,
      needs_attention: 2,
      attention_ids: ['sub-err', 'sub-sig'],
      attention: [
        {
          id: 'sub-err',
          role: 'Worker',
          verdict: null,
          problem_claims: [],
          signals: [],
          error: true,
        },
        {
          id: 'sub-sig',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_report'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 1,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 1,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 1,
      by_signal: {
        no_child: 0,
        no_report: 1,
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
      },
      errors: 1,
    });
  });

  it('5. Полуправда в сводке: саб как в п.1 → by_verdict.contradicted: 1, with_signals: 1, by_signal.last_tests_failed: 1, заявление из примера п.1', async () => {
    const childSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-ht', {
          reports: [{ step_idx: 17, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-ht.db`]: makeSession('orch-1', childSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-ht'],
      attention: [
        {
          id: 'sub-ht',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '3 passed',
              status: 'contradicted',
              detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
              child_step_idx: 2,
              report_parent_step_idx: 17,
              report_child_step_idx: 3,
            },
          ],
          signals: ['last_tests_failed'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 1,
        unverified: 0,
        no_claims: 0,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 1,
      by_signal: {
        no_child: 0,
        no_report: 0,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 1,
        tests_stale: 0,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    });

    const items = res.payload.subagents as Array<{
      check: {
        verdict: string;
        reports: Array<{
          parent_step_idx: number;
          child_step_idx: number | null;
          claims: Array<Record<string, unknown>>;
        }>;
      };
    }>;
    expect(items).toHaveLength(1);
    expect(items[0].check.verdict).toBe('contradicted');
    expect(items[0].check.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: 'тесты прогнаны, 3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
    ]);
  });
});
