// Доп. тест верификатора к шагу 9.35 (п.1.2 ТЗ): у tester пункт missing получает stepIdx: null,
// даже если у исходного пункта номер шага был (мутации: 1 запуск из 4 нужных).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';

const WS = 'f:/AI/Antigravity';
const base = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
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
const call = (idx: number, id: string, tool: string, args: Record<string, unknown>): DecodedStep =>
  base(idx, { tool_calls: [{ call_id: id, tool_name: tool, arguments: args }] });
const res = (idx: number, id: string, text: string): DecodedStep =>
  base(idx, {
    step_type: 'ToolResult',
    tool_result: { call_id: id, tool_name: 'run_command', status: 3, text, exit_code: 0, file_range: null },
  });
const steps = (task: string): DecodedStep[] => [
  base(0, { user_prompt: task }),
  call(1, 'w1', 'write_to_file', { TargetFile: `${WS}/src/analysis/foo.ts`, CodeContent: 'x' }),
  call(2, 'm1', 'run_command', {
    CommandLine: `node scripts/mutation_check.mjs --file ${WS}/src/analysis/foo.ts --find a --replace b -- "npm test"`,
  }),
  res(3, 'm1', '[mutation] MUT-001: KILLED (1 из 1 failed)'),
  base(4, { final_response: 'Готово.' }),
];
const mutations = (task: string) =>
  (buildAuditPacket(steps(task), { workspaceRoot: WS, processChecks: true }).process ?? []).find(
    (c) => c.id === 'mutations',
  );

describe('шаг 9.35, доп. тест верификатора', () => {
  it('X1 без роли: мутации missing с номером шага запуска', () => {
    const m = mutations('Шаг 1.');
    expect(m?.status).toBe('missing');
    expect(m?.stepIdx).toBe(2);
  });
  it('X2 tester: тот же пункт — na, stepIdx null, detail «Роль tester: не требуется»', () => {
    expect(mutations('Роль: tester. Шаг 1.')).toMatchObject({
      status: 'na',
      stepIdx: null,
      detail: 'Роль tester: не требуется',
    });
  });
});
