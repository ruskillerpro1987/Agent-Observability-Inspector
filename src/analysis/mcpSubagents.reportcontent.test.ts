// Написан tester по ТЗ 9.15 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки reports[].content в MCP-инструментах; спецификация: docs/tasks/step_9.15_tz.md п.1, п.2 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkAllSubagentsTool, checkSubagentTool, type SessionReader } from './mcpSubagents';
import { SECRET_MARK } from './secretMask';
import type { SubagentCheck } from './subagentCheck';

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
  toolStep(idx, callId, 'send_message', { Recipient: 'orch-secret', Message: message });

const makeRawLink = (
  conversationId: string,
  reports: Array<{ step_idx: number; content: string }>,
  parentCascadeId = 'orch-secret',
) => ({
  conversation_id: conversationId,
  call_step_idx: 2,
  result_step_idx: 3,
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
    parent_cascade_id: parentCascadeId,
    step_count: 5,
    last_step_idx: 5,
    models: ['model-x'],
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

describe('mcpSubagents: reports[].content в check_subagent и check_all_subagents (шаг 9.15, п.5)', () => {
  it('9. check_subagent, по умолчанию: отчёт 2500 символов без max_chars обрезается до 2000 + …[+500], truncated_strings: 1', async () => {
    const longReport = 'а'.repeat(2500);
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-long', [{ step_idx: 20, content: longReport }], 'orch-1'),
      ]),
      [`${DIR}/sub-long.db`]: makeSession('orch-1', [sendMsg(3, 's1', longReport)]),
    });

    const res = await checkSubagentTool({ id: 'sub-long' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const check = res.payload.check as SubagentCheck;
    expect(check.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 3,
        content: `${'а'.repeat(2000)}\u2026[+500]`,
        claims: [],
      },
    ]);
    expect(res.payload.truncated_strings).toBe(1);
    expect(res.payload.masked_secrets).toBe(0);
  });

  it('10. max_chars: 20000: тот же отчёт 2500 символов возвращается целиком, truncated_strings: 0', async () => {
    const longReport = 'а'.repeat(2500);
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-long', [{ step_idx: 20, content: longReport }], 'orch-1'),
      ]),
      [`${DIR}/sub-long.db`]: makeSession('orch-1', [sendMsg(3, 's1', longReport)]),
    });

    const res = await checkSubagentTool({ id: 'sub-long', max_chars: 20000 }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const check = res.payload.check as SubagentCheck;
    expect(check.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 3,
        content: longReport,
        claims: [],
      },
    ]);
    expect(res.payload.truncated_strings).toBe(0);
    expect(res.payload.masked_secrets).toBe(0);
  });

  it('11. Секрет на границе обрезки: маскировка выполняется до обрезки по умолчанию, в ответе нет ghp_ и хвоста ключа', async () => {
    const prefix = `${'б'.repeat(1990)} `;
    const suffix = ` ${'в'.repeat(100)}`;
    const reportWithSecret = `${prefix}${SECRET_GH}${suffix}`;
    const reader = makeMemoryReader({
      [`${DIR}/orch-secret.db`]: makeSession(null, [], [
        makeRawLink('sub-secret', [{ step_idx: 20, content: reportWithSecret }], 'orch-secret'),
      ]),
      [`${DIR}/sub-secret.db`]: makeSession('orch-secret', [
        sendMsg(4, 's-secret', reportWithSecret),
      ]),
    });

    const res = await checkSubagentTool({ id: 'sub-secret' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const json = JSON.stringify(res.payload);
    const secretTail = SECRET_GH.slice(4);
    expect(json).not.toContain('ghp_');
    expect(json).not.toContain(SECRET_GH);
    expect(json).not.toContain(secretTail);
    expect(json).not.toContain('A1');
    expect(json).not.toContain('A');

    expect(res.payload.masked_secrets).toBe(1);
    expect(res.payload.truncated_strings).toBe(1);

    const expectedMasked = `${prefix}${SECRET_MARK}${suffix}`;
    const expectedPrefix = Array.from(expectedMasked).slice(0, 2000).join('');
    const expectedTailLen = Array.from(expectedMasked).length - 2000;
    expect(expectedPrefix).toBe(`${prefix}${SECRET_MARK} `);
    expect(expectedTailLen).toBe(100);

    const check = res.payload.check as SubagentCheck;
    expect(check.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 4,
        content: `${expectedPrefix}\u2026[+${expectedTailLen}]`,
        claims: [],
      },
    ]);
  });

  it('12. check_all_subagents: два саба с разными отчётами — у каждого свой content и check равен check_subagent', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-plain', [{ step_idx: 10, content: 'готово' }], 'orch-1'),
        makeRawLink('sub-tested', [{ step_idx: 20, content: '3 passed' }], 'orch-1'),
      ]),
      [`${DIR}/sub-plain.db`]: makeSession('orch-1', [sendMsg(2, 's1', 'готово')]),
      [`${DIR}/sub-tested.db`]: makeSession('orch-1', [
        ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
        sendMsg(3, 's2', '3 passed'),
      ]),
    });

    const allRes = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(allRes.ok).toBe(true);
    if (!allRes.ok) throw new Error('unreachable');

    const subPlainRes = await checkSubagentTool({ id: 'sub-plain' }, DIR, reader);
    expect(subPlainRes.ok).toBe(true);
    if (!subPlainRes.ok) throw new Error('unreachable');

    const subTestedRes = await checkSubagentTool({ id: 'sub-tested' }, DIR, reader);
    expect(subTestedRes.ok).toBe(true);
    if (!subTestedRes.ok) throw new Error('unreachable');

    const subagents = allRes.payload.subagents as Array<{ check: SubagentCheck | null }>;
    expect(subagents).toHaveLength(2);
    expect(subagents[0].check?.reports[0].content).toBe('готово');
    expect(subagents[1].check?.reports[0].content).toBe('3 passed');
    expect(subagents[0].check).toEqual(subPlainRes.payload.check);
    expect(subagents[1].check).toEqual(subTestedRes.payload.check);
  });
});
