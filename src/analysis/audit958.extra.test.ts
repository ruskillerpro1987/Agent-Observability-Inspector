import '../../tests/_guard.mjs';
// Доп. тест верификатора к шагу 9.58 (ТЗ §1.2): в заголовке failed_gate — код упавшего запуска, первого в команде;
// прямой запуск verify_task / capture_evidence раньше любого запуска через evidence — даже если проверка через
// evidence впервые встретилась в сессии раньше прямой.
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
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
const run = (idx: number, line: string, out: string, exit: number | null): DecodedStep[] => [
  step(idx, { tool_calls: [{ call_id: `c${idx}`, tool_name: 'run_command', arguments: { CommandLine: line } }] }),
  step(idx + 1, {
    step_type: 'ToolResult',
    tool_result: { call_id: `c${idx}`, tool_name: 'run_command', status: 3, text: out, exit_code: exit, file_range: null },
  }),
];
const EV = (inner: string) => `node scripts/evidence.mjs --label "x" -- "${inner}"`;
const L = (n: number, code: number) => `[evidence] RUN-${n} exit=${code} → artifacts/test-evidence/RUN_LOG.md`;
const failedGate = (steps: DecodedStep[]) =>
  buildAuditPacket(steps, { workspaceRoot: 'f:/W' })
    .violations.filter((v) => (v.rule as string) === 'failed_gate')
    .map((v) => [v.stepIdx, v.title]);

describe('шаг 9.58 (доп. тест верификатора): прямой запуск раньше запуска через evidence', () => {
  it('X1: проверка через evidence встретилась в сессии раньше прямого verify_task / capture_evidence — в заголовке код прямого', () => {
    for (const script of ['verify_task', 'capture_evidence']) {
      const steps = [
        ...run(1, EV('npm test'), L(1, 0), 0),
        ...run(3, `node scripts/${script}.mjs; ${EV('npm test')}`, L(2, 1), 5),
      ];
      expect(failedGate(steps), script).toEqual([[3, 'Проверочная команда завершилась с кодом 5']]);
    }
  });
});
