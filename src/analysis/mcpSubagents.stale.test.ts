// Написан tester по ТЗ 9.9 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки сигнала tests_stale в MCP-инструментах; спецификация: docs/tasks/step_9.9_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';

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

const makeRawLink = (conversationId: string, reports: Array<{ step_idx: number; content: string }>) => ({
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

describe('mcpSubagents: сигнал tests_stale в checkSubagentTool и check_all_subagents (шаг 9.9, п.5)', () => {
  it('checkSubagentTool и check_all_subagents для того же саба отдают тот же сигнал tests_stale', async () => {
    const childSteps: DecodedStep[] = [
      makeStep(1, {
        tool_calls: [
          {
            call_id: 'c1',
            tool_name: 'run_command',
            arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' },
          },
        ],
      }),
      makeStep(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'Tests  3 passed (3)',
          exit_code: 0,
          file_range: null,
        },
      }),
      makeStep(3, {
        tool_calls: [
          {
            call_id: 'w1',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/repo/src/index.ts' },
          },
        ],
      }),
      makeStep(4, {
        tool_calls: [
          {
            call_id: 'w2',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/repo/README.md' },
          },
        ],
      }),
      makeStep(5, {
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
        makeRawLink('sub-1', [{ step_idx: 20, content: 'все тесты зелёные' }]),
      ]),
      [`${DIR}/sub-1.db`]: makeSession('orch-1', childSteps),
    });

    const single = await checkSubagentTool({ id: 'sub-1' }, DIR, reader);
    const all = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);

    expect(single.ok).toBe(true);
    expect(all.ok).toBe(true);
    if (!single.ok || !all.ok) throw new Error('unreachable');

    const expectedSignals = [
      {
        code: 'tests_stale',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 1 — f:/repo/src/index.ts',
      },
    ];

    const singleSignals = (single.payload.check as { signals: unknown }).signals;
    const allItems = all.payload.subagents as Array<{ check: { signals: unknown } }>;
    expect(allItems).toHaveLength(1);
    expect(singleSignals).toEqual(expectedSignals);
    expect(allItems[0].check.signals).toEqual(expectedSignals);
    expect(allItems[0].check.signals).toEqual(singleSignals);
  });
});
