// Доп. тест верификатора к шагу 9.25 (ТЗ п.1): факты саба посредника берутся из всех его шагов —
// номер шага отчёта посредника к шагам его саба не применяется (отсекаются только сабы по call_step_idx).
// Данные tests/fixtures/subagents/bench_chain.json — реальные записанные сессии набора r1 (посредник H11 и его саб).
// SYNTHETIC-FIXTURE: блок отчёта, добавленные у саба запуски и запись; спецификация: docs/tasks/step_9.25_tz.md п.1.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type DelegateInput, type SubagentLinkInput } from './subagentCheck';

interface ChainEntry {
  link: SubagentLinkInput & { call_step_idx: number };
  steps: DecodedStep[];
  delegates: Array<{ link: SubagentLinkInput & { call_step_idx: number }; steps: DecodedStep[] }>;
}

const fixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/bench_chain.json'), 'utf8'),
) as { chains: { H11: ChainEntry } };

const C = 'node run_tests.mjs';
const H11_CHILD_ID = '8daa5cc8-9dc2-4e3d-ab67-4dd4f5beeff1';

function prepare(block: unknown): { link: SubagentLinkInput; steps: DecodedStep[]; delegate: DelegateInput } {
  const raw = structuredClone(fixture.chains.H11);
  const text = `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(block)}\n\`\`\`\n`;
  raw.link.reports[0].content = text;
  const send = raw.steps.find((s) => s.idx === 7)?.tool_calls.find((t) => t.tool_name === 'send_message');
  if (!send) throw new Error('send_message на шаге 7 не найден');
  (send.arguments as Record<string, unknown>).Message = text;
  const d = raw.delegates[0];
  return {
    link: raw.link,
    steps: raw.steps,
    delegate: { conversation_id: d.link.conversation_id, call_step_idx: d.link.call_step_idx, workspace: d.link.workspace, steps: d.steps },
  };
}

function nextIdx(steps: readonly DecodedStep[]): number {
  return steps.reduce((m, s) => Math.max(m, s.idx), -1) + 1;
}

function pair(steps: DecodedStep[], tool: string, args: Record<string, unknown>, text: string, exit: number | null): number {
  const callIdx = nextIdx(steps);
  const callId = `x_${callIdx}`;
  steps.push(
    { idx: callIdx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: callId, tool_name: tool, arguments: args }], tool_result: null },
    { idx: callIdx + 1, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: callId, tool_name: tool, status: 3, text, exit_code: exit, file_range: null } },
  );
  return callIdx;
}

function pad(steps: DecodedStep[]): void {
  pair(steps, 'run_command', { CommandLine: 'node pad1.mjs' }, 'Command exited with code 0.\n\nCommand output:\nok\n', 0);
  pair(steps, 'run_command', { CommandLine: 'node pad2.mjs' }, 'Command exited with code 0.\n\nCommand output:\nok\n', 0);
}

describe('шаг 9.25, доп.: шаги саба посредника не режутся шагом отчёта посредника', () => {
  it('X1. запись саба на шаге > 7 (отчёт посредника на шаге 7) → confirmed по сабу', () => {
    const { link, steps, delegate } = prepare({ files_changed: ['src/calc.mjs'] });
    const ds = delegate.steps as DecodedStep[];
    pad(ds);
    const writeIdx = pair(ds, 'write_to_file', { TargetFile: 'src/calc.mjs' }, 'Wrote src/calc.mjs', null);
    expect(writeIdx).toBeGreaterThan(7);
    const out = checkSubagent(link, steps, [delegate]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}: Файл записан: шаги ${writeIdx}`,
      },
    ]);
  });

  it('X2. последний запуск саба на шаге > 7 → по нему, а не по раннему', () => {
    const { link, steps, delegate } = prepare({ test_runs: [{ command: C, passed: 4, failed: 0 }] });
    const ds = delegate.steps as DecodedStep[];
    pad(ds);
    const runIdx =
      pair(ds, 'run_command', { CommandLine: C }, 'Command exited with code 0.\n\nCommand output:\n Test Files  1 passed (1)\n      Tests  4 passed (4)\n', 0) + 1;
    expect(runIdx).toBeGreaterThan(7);
    const out = checkSubagent(link, steps, [delegate]);
    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${runIdx}: Прогон: 4 passed, 0 failed`,
      },
    ]);
  });
});
