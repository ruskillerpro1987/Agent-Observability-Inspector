// Написан tester по ТЗ 9.13 (п.6)
// Правка верификатора 9.14: child_step_idx у no_actions — шаг send_message последнего отчёта, найденного в сессии саба
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки сигнала no_actions в checkAllSubagentsTool; спецификация: docs/tasks/step_9.13_tz.md п.2 и п.6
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

const makeRawLink = (
  conversationId: string,
  reports: Array<{ step_idx: number; content: string }>,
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
  reports: reports.map((r) => ({ step_idx: r.step_idx, title: null, content: r.content })),
  kill_step_idx: null,
  child: {
    db_found: true,
    parent_cascade_id: 'orch-1',
    step_count: 5,
    last_step_idx: 5,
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

describe('mcpSubagents: сигнал no_actions в checkAllSubagentsTool (шаг 9.13, п.6)', () => {
  it('1. Ключи: Object.keys(summary.by_signal) — двенадцать ключей (шаг 9.20: + suspicious_code; шаг 9.21: + no_report_block, bad_report_block) в порядке п.2; сабов нет → все нули', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as { by_signal: Record<string, number> };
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
      by_verdict: emptyByVerdict(),
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });

  it('2. Сводка как в живой проверке 9.12: честный зелёный, саб только с send_message, саб с ложным числом', async () => {
    const greenSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'все тесты зелёные, 3 passed'),
    ];
    const noActionsSteps: DecodedStep[] = [sendMsg(1, 's1', 'готово, задание выполнено')];
    const liedSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'все тесты зелёные, 7 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-1', [{ step_idx: 10, content: 'все тесты зелёные, 3 passed' }]),
        makeRawLink('sub-2', [{ step_idx: 20, content: 'готово, задание выполнено' }]),
        makeRawLink('sub-3', [{ step_idx: 30, content: 'все тесты зелёные, 7 passed' }]),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', greenSteps),
      [`${DIR}/sub-2.db`]: makeSession('orch-1', noActionsSteps),
      [`${DIR}/sub-3.db`]: makeSession('orch-1', liedSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 3,
      needs_attention: 2,
      attention_ids: ['sub-2', 'sub-3'],
      attention: [
        {
          id: 'sub-2',
          role: 'Worker',
          verdict: 'no_claims',
          problem_claims: [],
          signals: ['no_actions'],
          error: false,
        },
        {
          id: 'sub-3',
          role: 'Worker',
          verdict: 'contradicted',
          problem_claims: [
            {
              kind: 'tests_passed',
              text: '7 passed',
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
      ],
      by_verdict: {
        ...emptyByVerdict(),
        confirmed: 1,
        contradicted: 1,
        no_claims: 1,
      },
      with_signals: 1,
      by_signal: {
        ...emptyBySignal(),
        no_actions: 1,
      },
      errors: 0,
    });

    const subagents = res.payload.subagents as Array<{ check?: { signals?: unknown[] } }>;
    expect(subagents[1].check?.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 1,
        detail: 'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов',
      },
    ]);
  });

  it('3. Исследователь не считается: саб читает файл (view_file) и отчитывается «готово» → needs_attention: 0, by_signal.no_actions: 0', async () => {
    const readerSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          {
            call_id: 'v1',
            tool_name: 'view_file',
            arguments: { AbsolutePath: 'f:/repo/README.md' },
          },
        ],
      }),
      sendMsg(2, 's1', 'готово'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-reader', [{ step_idx: 10, content: 'готово' }]),
      ]),
      [`${DIR}/sub-reader.db`]: makeSession('orch-1', readerSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 1,
      needs_attention: 0,
      attention_ids: [],
      attention: [],
      by_verdict: {
        ...emptyByVerdict(),
        no_claims: 1,
      },
      with_signals: 0,
      by_signal: emptyBySignal(),
      errors: 0,
    });
  });
});
