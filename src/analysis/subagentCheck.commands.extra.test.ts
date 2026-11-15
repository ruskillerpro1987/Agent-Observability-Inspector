// Доп. тест верификатора к шагу 9.8 (после мутаций по эталону). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: шаги саба собраны вручную, спецификация: docs/tasks/step_9.8_tz.md п.1.2 («последний отчёт» — наибольший child_step_idx, а не наибольший шаг оркестратора).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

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

const send = (idx: number, message: string): DecodedStep =>
  step(idx, {
    tool_calls: [{ call_id: `s${idx}`, tool_name: 'send_message', arguments: { Recipient: 'p', Message: message } }],
  });

const link = (reports: [number, string][]): SubagentLinkInput => ({
  conversation_id: 'sub-x',
  prompt: 'p',
  workspace: 'f:/repo',
  instructions: [],
  reports: reports.map(([step_idx, content]) => ({ step_idx, title: null, content })),
  kill_step_idx: null,
});

describe('9.8 доп. тест верификатора: последний отчёт по шагу саба', () => {
  it('X1: отчёты не по порядку шагов оркестратора — берётся отчёт с наибольшим шагом саба', () => {
    const steps: DecodedStep[] = [
      step(1, {
        tool_calls: [{ call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' } }],
      }),
      step(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'Tests  1 failed | 2 passed (3)',
          exit_code: 1,
          file_range: null,
        },
      }),
      send(3, 'B'),
      send(5, 'A'),
    ];
    const out = checkSubagent(link([[20, 'B'], [10, 'A']]), steps);
    expect(out.reports.map((r) => [r.parent_step_idx, r.child_step_idx])).toEqual([
      [20, 3],
      [10, 5],
    ]);
    expect(out.signals).toEqual([
      {
        code: 'last_tests_failed',
        parent_step_idx: 10,
        child_step_idx: 2,
        detail: 'Последний прогон: 2 passed, 1 failed',
      },
    ]);
  });
});
