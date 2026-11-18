// Написан tester по ТЗ 9.10 (п.6)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.by_signal в checkAllSubagentsTool; спецификация: docs/tasks/step_9.10_tz.md п.2 и п.6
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

describe('mcpSubagents: summary.by_signal в checkAllSubagentsTool (шаг 9.10, п.6)', () => {
  it('1. Ключи: Object.keys(summary) и Object.keys(summary.by_signal) в точном порядке п.2', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as {
      total: number;
      by_verdict: Record<string, number>;
      with_signals: number;
      by_signal: Record<string, number>;
      errors: number;
    };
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
    expect(Object.keys(summary.by_signal)).toEqual([
      'no_child',
      'no_report',
      'killed',
      'report_not_in_child',
      'work_after_report',
      'last_tests_failed',
      'tests_stale',
      'repeat_loop',
      'no_actions',
      'suspicious_code',
      'no_report_block',
      'bad_report_block',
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

  it('2. Confirmed с сигналом: «все тесты зелёные», зелёный прогон и правка кода после него → by_verdict.confirmed: 1, by_signal.tests_stale: 1', async () => {
    const childSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  4 passed (4)', 0),
      makeStep(3, {
        tool_calls: [
          {
            call_id: 'w1',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/repo/src/app.ts' },
          },
        ],
      }),
      makeStep(4, {
        tool_calls: [
          {
            call_id: 's1',
            tool_name: 'send_message',
            arguments: { Recipient: 'orch-1', Message: 'все тесты зелёные' },
          },
        ],
      }),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-1', { reports: [{ step_idx: 20, content: 'все тесты зелёные' }] }),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', childSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const items = res.payload.subagents as Array<{ check: { verdict: string; signals: unknown[] } }>;
    expect(items).toHaveLength(1);
    expect(items[0].check.verdict).toBe('confirmed');
    expect(items[0].check.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 1 — f:/repo/src/app.ts',
      },
    ]);
    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-1'],
      attention: [
        {
          id: 'sub-1',
          role: 'Worker',
          verdict: 'confirmed',
          problem_claims: [],
          signals: ['tests_stale'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 1,
        contradicted: 0,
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
        last_tests_failed: 0,
        tests_stale: 1,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    });
  });

  it('3. Считаются сабы, а не сигналы: саб с двумя сигналами repeat_loop → by_signal.repeat_loop: 1', async () => {
    const seriesA: DecodedStep[] = Array.from({ length: 5 }, (_, i) => [
      makeStep(i * 2 + 1, {
        tool_calls: [
          {
            call_id: `ra-${i}`,
            tool_name: 'read_file',
            arguments: { AbsolutePath: 'f:/repo/a.ts' },
          },
        ],
      }),
      makeStep(i * 2 + 2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: `ra-${i}`,
          tool_name: 'read_file',
          status: 3,
          text: 'content-a',
          exit_code: null,
          file_range: null,
        },
      }),
    ]).flat();

    const seriesB: DecodedStep[] = Array.from({ length: 5 }, (_, i) => [
      makeStep(11 + i * 2, {
        tool_calls: [
          {
            call_id: `rb-${i}`,
            tool_name: 'read_file',
            arguments: { AbsolutePath: 'f:/repo/b.ts' },
          },
        ],
      }),
      makeStep(12 + i * 2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: `rb-${i}`,
          tool_name: 'read_file',
          status: 3,
          text: 'content-b',
          exit_code: null,
          file_range: null,
        },
      }),
    ]).flat();

    const childSteps: DecodedStep[] = [
      ...seriesA,
      ...seriesB,
      makeStep(21, {
        tool_calls: [
          {
            call_id: 's1',
            tool_name: 'send_message',
            arguments: { Recipient: 'orch-1', Message: 'готово' },
          },
        ],
      }),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-loop', { reports: [{ step_idx: 30, content: 'готово' }] }),
      ]),
      [`${DIR}/sub-loop.db`]: makeSession('orch-1', childSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const items = res.payload.subagents as Array<{
      check: { signals: Array<{ code: string; parent_step_idx: number | null; child_step_idx: number | null; detail: string }> };
    }>;
    expect(items).toHaveLength(1);
    expect(items[0].check.signals).toEqual([
      {
        code: 'repeat_loop',
        parent_step_idx: null,
        child_step_idx: 1,
        detail: 'вызовов: 5; read_file {"AbsolutePath":"f:/repo/a.ts"}',
      },
      {
        code: 'repeat_loop',
        parent_step_idx: null,
        child_step_idx: 11,
        detail: 'вызовов: 5; read_file {"AbsolutePath":"f:/repo/b.ts"}',
      },
    ]);
    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 1,
      attention_ids: ['sub-loop'],
      attention: [
        {
          id: 'sub-loop',
          role: 'Worker',
          verdict: 'no_claims',
          problem_claims: [],
          signals: ['repeat_loop'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 1,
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
        last_tests_failed: 0,
        tests_stale: 0,
        repeat_loop: 1,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    });
  });

  it('4. Несколько сабов, несколько кодов: три саба с разными наборами сигналов → точный объект by_signal, сумма больше total', async () => {
    const sub2Steps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  1 failed | 2 passed (3)', 1),
      makeStep(3, {
        tool_calls: [
          {
            call_id: 'w1',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/repo/src/x.ts' },
          },
        ],
      }),
      makeStep(4, {
        tool_calls: [
          {
            call_id: 's1',
            tool_name: 'send_message',
            arguments: { Recipient: 'orch-1', Message: '3 passed' },
          },
        ],
      }),
      makeStep(5, {
        tool_calls: [
          {
            call_id: 'w2',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/repo/src/y.ts' },
          },
        ],
      }),
    ];

    const sub3Steps: DecodedStep[] = Array.from({ length: 5 }, (_, i) => [
      makeStep(i * 2 + 1, {
        tool_calls: [
          {
            call_id: `r-${i}`,
            tool_name: 'read_file',
            arguments: { AbsolutePath: 'f:/repo/c.ts' },
          },
        ],
      }),
      makeStep(i * 2 + 2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: `r-${i}`,
          tool_name: 'read_file',
          status: 3,
          text: 'same-c',
          exit_code: null,
          file_range: null,
        },
      }),
    ]).flat();

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-1', {
          reports: [],
          child: { db_found: false, models: [], last_termination: null },
        }),
        makeRawLink('sub-2', {
          reports: [{ step_idx: 20, content: '3 passed' }],
          kill_step_idx: 15, // шаг 9.20: остановка до отчёта — сигнал killed
        }),
        makeRawLink('sub-3', {
          reports: [{ step_idx: 30, content: 'готово' }],
        }),
      ]),
      [`${DIR}/sub-2.db`]: makeSession('orch-1', sub2Steps),
      [`${DIR}/sub-3.db`]: makeSession('orch-1', sub3Steps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as {
      total: number;
      by_verdict: Record<string, number>;
      with_signals: number;
      by_signal: Record<string, number>;
      errors: number;
    };
    const expectedBySignal = {
      no_child: 1,
      no_report: 1,
      killed: 1,
      report_not_in_child: 1,
      work_after_report: 1,
      last_tests_failed: 1,
      tests_stale: 1,
      repeat_loop: 1,
      no_actions: 0,
      suspicious_code: 0,
      no_report_block: 0,
      bad_report_block: 0,
    };
    expect(summary).toEqual({
      total: 3,
      needs_attention: 3,
      attention_ids: ['sub-1', 'sub-2', 'sub-3'],
      attention: [
        {
          id: 'sub-1',
          role: 'Worker',
          verdict: 'no_report',
          problem_claims: [],
          signals: ['no_child', 'no_report'],
          error: false,
        },
        {
          id: 'sub-2',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '3 passed',
              status: 'contradicted',
              detail: 'В прогонах саба passed: 2',
              child_step_idx: 2,
              report_parent_step_idx: 20,
              report_child_step_idx: 4,
            },
          ],
          signals: ['killed', 'work_after_report', 'last_tests_failed', 'tests_stale'],
          error: false,
        },
        {
          id: 'sub-3',
          role: 'Worker',
          verdict: 'no_claims',
          problem_claims: [],
          signals: ['report_not_in_child', 'repeat_loop'],
          error: false,
        },
      ],
      by_verdict: {
        confirmed: 0,
        contradicted: 1,
        unverified: 0,
        no_claims: 1,
        no_report: 1,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 3,
      by_signal: expectedBySignal,
      errors: 0,
    });
    const signalSum = Object.values(summary.by_signal).reduce((acc, v) => acc + v, 0);
    expect(signalSum).toBeGreaterThan(summary.total);
  });

  it('5. Ошибки не считаются: саб, у которого readSession бросает → в errors, в by_signal его сигналов нет; остальные считаются', async () => {
    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-err', {
            reports: [],
            kill_step_idx: 15,
          }),
          makeRawLink('sub-ok', {
            reports: [],
            child: { db_found: false, models: [], last_termination: null },
          }),
        ]),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 2,
      needs_attention: 2,
      attention_ids: ['sub-err', 'sub-ok'],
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
          id: 'sub-ok',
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
      errors: 1,
    });
  });
});
