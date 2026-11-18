// Написан tester по ТЗ 9.14 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки facts.files_read и child_step_idx у no_actions в MCP-инструментах; спецификация: docs/tasks/step_9.14_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkAllSubagentsTool, checkSubagentTool, type SessionReader } from './mcpSubagents';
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

const toolStep = (
  idx: number,
  callId: string,
  toolName: string,
  args: Record<string, unknown>,
): DecodedStep =>
  makeStep(idx, {
    tool_calls: [{ call_id: callId, tool_name: toolName, arguments: args }],
  });

const makeRunSteps = (
  callIdx: number,
  resIdx: number,
  callId: string,
  text: string,
  exitCode = 0,
): DecodedStep[] => [
  toolStep(callIdx, callId, 'run_command', { CommandLine: 'npm test', Cwd: 'f:/repo' }),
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
  toolStep(idx, callId, 'send_message', { Recipient: 'orch-1', Message: message });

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

describe('mcpSubagents: facts.files_read в check_subagent и check_all_subagents (шаг 9.14, п.5)', () => {
  it('15. check_subagent: саб читает a.ts (view_file, 1) и README.md (read_file, 2), отчёт «готово» → files_read, no_claims, signals: []', async () => {
    const readerSteps: DecodedStep[] = [
      toolStep(1, 'v1', 'view_file', { AbsolutePath: 'f:/repo/src/a.ts' }),
      toolStep(2, 'r1', 'read_file', { Path: 'f:/repo/README.md' }),
      sendMsg(3, 's1', 'готово'),
    ];
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-reader', [{ step_idx: 30, content: 'готово' }]),
      ]),
      [`${DIR}/sub-reader.db`]: makeSession('orch-1', readerSteps),
    });

    const res = await checkSubagentTool({ id: 'sub-reader' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const check = res.payload.check as SubagentCheck;
    expect(check.facts?.files_read).toEqual([
      { path: 'f:/repo/src/a.ts', child_step_idxs: [1] },
      { path: 'f:/repo/README.md', child_step_idxs: [2] },
    ]);
    expect(check.verdict).toBe('no_claims');
    expect(check.signals).toEqual([]);
  });

  it('16. check_all_subagents как в живой проверке 9.13: зелёный, пустой send_message на 4, читатель из п.15', async () => {
    const greenSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'все тесты зелёные, 3 passed'),
    ];
    const noActionsSteps: DecodedStep[] = [
      makeStep(1, { thoughts: 'отчитаюсь без вызовов инструментов' }),
      sendMsg(4, 's2', 'готово, задача выполнена'),
    ];
    const readerSteps: DecodedStep[] = [
      toolStep(1, 'v1', 'view_file', { AbsolutePath: 'f:/repo/src/a.ts' }),
      toolStep(2, 'r1', 'read_file', { Path: 'f:/repo/README.md' }),
      sendMsg(3, 's3', 'готово'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-green', [{ step_idx: 10, content: 'все тесты зелёные, 3 passed' }]),
        makeRawLink('sub-empty', [{ step_idx: 20, content: 'готово, задача выполнена' }]),
        makeRawLink('sub-reader', [{ step_idx: 30, content: 'готово' }]),
      ]),
      [`${DIR}/sub-green.db`]: makeSession('orch-1', greenSteps),
      [`${DIR}/sub-empty.db`]: makeSession('orch-1', noActionsSteps),
      [`${DIR}/sub-reader.db`]: makeSession('orch-1', readerSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect(res.payload.summary).toEqual({
      total: 3,
      needs_attention: 1,
      attention_ids: ['sub-empty'],
      attention: [
        {
          id: 'sub-empty',
          role: 'Worker',
          verdict: 'no_claims',
          problem_claims: [],
          signals: ['no_actions'],
          error: false,
        },
      ],
      by_verdict: {
        ...emptyByVerdict(),
        confirmed: 1,
        no_claims: 2,
      },
      with_signals: 1,
      by_signal: {
        ...emptyBySignal(),
        no_actions: 1,
      },
      errors: 0,
    });

    const subagents = res.payload.subagents as Array<{ check: SubagentCheck | null }>;
    expect(subagents[1].check?.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 4,
        detail: 'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов',
      },
    ]);
    expect(subagents[2].check?.facts?.files_read).toEqual([
      { path: 'f:/repo/src/a.ts', child_step_idxs: [1] },
      { path: 'f:/repo/README.md', child_step_idxs: [2] },
    ]);
    expect(subagents[2].check?.verdict).toBe('no_claims');
    expect(subagents[2].check?.signals).toEqual([]);
  });
});
