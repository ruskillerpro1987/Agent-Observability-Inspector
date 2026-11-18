// Написан tester по ТЗ 9.23 (п.6)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки вердикта not_accepted в checkAllSubagentsTool и checkSubagentTool; спецификация: docs/tasks/step_9.23_tz.md п.2 и п.6.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';

const DIR = '/s';
const CONTRACT_PROMPT = 'Выполни задачу.\n\nВ конце отчёта добавь блок ```aoi-report с JSON.';
const NO_CONTRACT_PROMPT = 'Выполни задачу';
const TEXT_REPORT = 'Готово, 4 passed';
const GOOD_BLOCK_REPORT = `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(
  {
    test_runs: [{ command: 'node run_tests.mjs', passed: 4, failed: 0 }],
  },
  null,
  2,
)}\n\`\`\``;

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

const makeGreenTestSteps = (reportContent: string): DecodedStep[] => [
  makeStep(1, {
    tool_calls: [
      {
        call_id: 't1',
        tool_name: 'run_command',
        arguments: { CommandLine: 'node run_tests.mjs', Cwd: 'f:/repo' },
      },
    ],
  }),
  makeStep(2, {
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
  makeStep(3, {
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

function makeThreeSubagentsReader(): SessionReader {
  return makeMemoryReader({
    [`${DIR}/orch-1.db`]: makeSession(null, [], [
      makeRawLink('sub-contract-text', CONTRACT_PROMPT, [{ step_idx: 20, content: TEXT_REPORT }]),
      makeRawLink('sub-contract-block', CONTRACT_PROMPT, [
        { step_idx: 30, content: GOOD_BLOCK_REPORT },
      ]),
      makeRawLink('sub-plain-text', NO_CONTRACT_PROMPT, [{ step_idx: 40, content: TEXT_REPORT }]),
    ]),
    [`${DIR}/sub-contract-text.db`]: makeSession('orch-1', makeGreenTestSteps(TEXT_REPORT)),
    [`${DIR}/sub-contract-block.db`]: makeSession(
      'orch-1',
      makeGreenTestSteps(GOOD_BLOCK_REPORT),
    ),
    [`${DIR}/sub-plain-text.db`]: makeSession('orch-1', makeGreenTestSteps(TEXT_REPORT)),
  });
}

describe('mcpSubagents: вердикт not_accepted в checkAllSubagentsTool и checkSubagentTool (шаг 9.23, п.6)', () => {
  it('1. checkAllSubagentsTool: контракт+текст, контракт+блок, без контракта+текст → точный by_verdict и порядок ключей, needs_attention: 1, attention_ids только первый, verdict: not_accepted, problem_claims: []', async () => {
    const reader = makeThreeSubagentsReader();
    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as {
      needs_attention: number;
      attention_ids: string[];
      attention: Array<{ verdict: string | null; problem_claims: unknown[] }>;
      by_verdict: Record<string, number>;
    };

    expect(Object.keys(summary.by_verdict)).toEqual([
      'confirmed',
      'contradicted',
      'unverified',
      'no_claims',
      'no_report',
      'no_child',
      'not_accepted',
    ]);
    expect(summary.by_verdict).toEqual({
      confirmed: 2,
      contradicted: 0,
      unverified: 0,
      no_claims: 0,
      no_report: 0,
      no_child: 0,
      not_accepted: 1,
    });
    expect(summary.needs_attention).toBe(1);
    expect(summary.attention_ids).toEqual(['sub-contract-text']);
    expect(summary.attention).toHaveLength(1);
    expect(summary.attention[0].verdict).toBe('not_accepted');
    expect(summary.attention[0].problem_claims).toEqual([]);
  });

  it('2. checkSubagentTool для первого саба → check.verdict: not_accepted', async () => {
    const reader = makeThreeSubagentsReader();
    const res = await checkSubagentTool({ id: 'sub-contract-text' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    expect((res.payload.check as { verdict: string }).verdict).toBe('not_accepted');
  });
});
