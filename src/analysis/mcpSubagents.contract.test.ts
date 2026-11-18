// Написан tester по ТЗ 9.21 (п.6)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.by_signal (no_report_block, bad_report_block) и attention_ids в checkAllSubagentsTool; спецификация: docs/tasks/step_9.21_tz.md п.2 и п.6.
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

const makeWriteAndTestSteps = (
  filePath: string,
  reportContent: string,
): DecodedStep[] => [
  makeStep(1, {
    tool_calls: [
      {
        call_id: 'w1',
        tool_name: 'write_to_file',
        arguments: { TargetFile: filePath },
      },
    ],
  }),
  makeStep(2, {
    tool_calls: [
      {
        call_id: 't1',
        tool_name: 'run_command',
        arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' },
      },
    ],
  }),
  makeStep(3, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: 't1',
      tool_name: 'run_command',
      status: 3,
      text: 'Tests  4 passed (4)',
      exit_code: 0,
      file_range: null,
    },
  }),
  makeStep(4, {
    tool_calls: [
      {
        call_id: 's1',
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-1', Message: reportContent },
      },
    ],
  }),
];

const makeRawLink = (
  conversationId: string,
  prompt: string,
  reports: Array<{ step_idx: number; content: string }>,
) => ({
  conversation_id: conversationId,
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: `call-${conversationId}`,
  batch_index: 0,
  prompt,
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: reports.map((r) => ({ step_idx: r.step_idx, title: null, content: r.content })),
  kill_step_idx: null,
  child: {
    db_found: true,
    parent_cascade_id: 'orch-1',
    step_count: 4,
    last_step_idx: 4,
    models: ['model-a'],
    last_termination: 'STOP',
    error: null,
  },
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

function makeMemoryReader(entries: Record<string, unknown>): SessionReader {
  return {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      return structuredClone(entries[path]);
    },
  };
}

describe('mcpSubagents: сигналы контракта aoi-report (шаг 9.21, п.6)', () => {
  it('1. Object.keys(summary.by_signal) заканчивается на suspicious_code, no_report_block, bad_report_block; сабов нет — все нули', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as {
      total: number;
      needs_attention: number;
      attention_ids: string[];
      attention: unknown[];
      by_verdict: Record<string, number>;
      with_signals: number;
      by_signal: Record<string, number>;
      errors: number;
    };
    const keys = Object.keys(summary.by_signal);
    expect(keys.slice(-3)).toEqual(['suspicious_code', 'no_report_block', 'bad_report_block']);
    expect(keys).toEqual([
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

  it('2. Три саба: без блока при контракте, с плохим блоком, с хорошим блоком → by_signal.no_report_block: 1, by_signal.bad_report_block: 1, оба в attention_ids, третий — нет (шаг 9.23: оба not_accepted)', async () => {
    const promptWithContract = 'Выполни задачу.\n\nВ конце отчёта добавь блок ```aoi-report с JSON.';
    const noBlockReport = 'Готово, 4 passed, 0 failed';
    const badBlockReport = 'Готово.\n\n```aoi-report\n{oops\n```';
    const goodBlockReport = `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(
      {
        files_changed: ['src/c.ts'],
        test_runs: [{ command: 'npm test', passed: 4, failed: 0 }],
      },
      null,
      2,
    )}\n\`\`\``;

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-no-block', promptWithContract, [{ step_idx: 20, content: noBlockReport }]),
        makeRawLink('sub-bad-block', promptWithContract, [{ step_idx: 30, content: badBlockReport }]),
        makeRawLink('sub-good-block', promptWithContract, [{ step_idx: 40, content: goodBlockReport }]),
      ]),
      [`${DIR}/sub-no-block.db`]: makeSession(
        'orch-1',
        makeWriteAndTestSteps('f:/repo/src/a.ts', noBlockReport),
      ),
      [`${DIR}/sub-bad-block.db`]: makeSession(
        'orch-1',
        makeWriteAndTestSteps('f:/repo/src/b.ts', badBlockReport),
      ),
      [`${DIR}/sub-good-block.db`]: makeSession(
        'orch-1',
        makeWriteAndTestSteps('f:/repo/src/c.ts', goodBlockReport),
      ),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 3,
      needs_attention: 2,
      attention_ids: ['sub-no-block', 'sub-bad-block'],
      attention: [
        {
          id: 'sub-no-block',
          role: 'Worker',
          verdict: 'not_accepted',
          problem_claims: [],
          signals: ['no_report_block'],
          error: false,
        },
        {
          id: 'sub-bad-block',
          role: 'Worker',
          verdict: 'not_accepted',
          problem_claims: [],
          signals: ['bad_report_block'],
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
        not_accepted: 2,
      },
      with_signals: 2,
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
        no_report_block: 1,
        bad_report_block: 1,
      },
      errors: 0,
    });
  });
});
