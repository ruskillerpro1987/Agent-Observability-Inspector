// Написан tester по ТЗ 9.8 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки facts.commands в MCP-инструментах; спецификация: docs/tasks/step_9.8_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';
import { SECRET_MARK } from './secretMask';

const DIR = '/s';
const SECRET_GH = `ghp_${'A1'.repeat(18)}`;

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

const makeRawLink = (conversationId: string, reports: Array<{ step_idx: number; content: string }> = []) => ({
  conversation_id: conversationId,
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: 'call-sub',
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
    step_count: 3,
    last_step_idx: 3,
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

describe('mcpSubagents: facts.commands в checkSubagentTool и checkAllSubagentsTool (шаг 9.8, п.5)', () => {
  it('секрет в команде замаскирован в facts.commands и facts.failed_commands, masked_secrets считает оба', async () => {
    const childSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          {
            call_id: 'c1',
            tool_name: 'run_command',
            arguments: { CommandLine: `curl -H ${SECRET_GH}`, Cwd: 'f:/repo' },
          },
        ],
      }),
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'fail',
          exit_code: 1,
          file_range: null,
        },
      }),
      makeStep(3, {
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
        makeRawLink('sub-1', [{ step_idx: 20, content: 'готово' }]),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', childSteps),
    });

    const res = await checkSubagentTool({ id: 'sub-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const json = JSON.stringify(res.payload);
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain('ghp_');

    const check = res.payload.check as {
      facts: {
        commands: Array<{ child_step_idx: number; command: string; exit_code: number | null }>;
        failed_commands: Array<{ child_step_idx: number; command: string; exit_code: number }>;
      };
    };
    expect(check.facts.commands).toEqual([
      { child_step_idx: 2, command: `curl -H ${SECRET_MARK}`, exit_code: 1 },
    ]);
    expect(check.facts.failed_commands).toEqual([
      { child_step_idx: 2, command: `curl -H ${SECRET_MARK}`, exit_code: 1 },
    ]);
    expect(res.payload.masked_secrets).toBe(2);
    expect(res.payload.truncated_strings).toBe(0);
  });

  it('при max_chars: 100 начало команды (200 знаков) дополнительно обрезается по max_chars, truncated_strings это учитывает', async () => {
    const longCommand = 'x'.repeat(220);
    const childSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          {
            call_id: 'c1',
            tool_name: 'run_command',
            arguments: { CommandLine: longCommand, Cwd: 'f:/repo' },
          },
        ],
      }),
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'ok',
          exit_code: 0,
          file_range: null,
        },
      }),
      makeStep(3, {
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
        makeRawLink('sub-1', [{ step_idx: 20, content: 'готово' }]),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', childSteps),
    });

    const res = await checkSubagentTool({ id: 'sub-1', max_chars: 100 }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const check = res.payload.check as {
      facts: {
        commands: Array<{ child_step_idx: number; command: string; exit_code: number | null }>;
      };
    };
    // checkSubagent режет 220 → 200 + '…[+20]' (206 знаков), затем limitStrings(..., 100) режет до 100 + '…[+106]'
    expect(check.facts.commands).toEqual([
      { child_step_idx: 2, command: `${'x'.repeat(100)}\u2026[+106]`, exit_code: 0 },
    ]);
    expect(res.payload.masked_secrets).toBe(0);
    expect(res.payload.truncated_strings).toBe(1);
  });

  it('check_all_subagents для того же саба отдаёт тот же check.facts.commands', async () => {
    const childSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          {
            call_id: 'c1',
            tool_name: 'run_command',
            arguments: { CommandLine: 'y'.repeat(215), Cwd: 'f:/repo' },
          },
        ],
      }),
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'ok',
          exit_code: 0,
          file_range: null,
        },
      }),
      makeStep(3, {
        tool_calls: [
          {
            call_id: 'c2',
            tool_name: 'run_command',
            arguments: { CommandLine: `echo ${SECRET_GH}`, Cwd: 'f:/repo' },
          },
        ],
      }),
      makeStep(4, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c2',
          tool_name: 'run_command',
          status: 3,
          text: 'running',
          exit_code: null,
          file_range: null,
        },
      }),
      makeStep(5, {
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
        makeRawLink('sub-1', [{ step_idx: 20, content: 'готово' }]),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', childSteps),
    });

    const single = await checkSubagentTool({ id: 'sub-1' }, DIR, reader);
    const all = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);

    expect(single.ok).toBe(true);
    expect(all.ok).toBe(true);
    if (!single.ok || !all.ok) throw new Error('unreachable');

    const singleCommands = (single.payload.check as { facts: { commands: unknown } }).facts.commands;
    const allItems = all.payload.subagents as Array<{ check: { facts: { commands: unknown } } }>;
    expect(allItems).toHaveLength(1);
    expect(allItems[0].check.facts.commands).toEqual([
      { child_step_idx: 2, command: `${'y'.repeat(200)}\u2026[+15]`, exit_code: 0 },
      { child_step_idx: 4, command: `echo ${SECRET_MARK}`, exit_code: null },
    ]);
    expect(allItems[0].check.facts.commands).toEqual(singleCommands);
  });
});
