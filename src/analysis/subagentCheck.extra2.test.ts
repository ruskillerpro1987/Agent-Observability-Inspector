// Доп. тест верификатора к шагу 9.3 (мутант cut_le по коду агента). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep, спецификация: docs/tasks/step_9.3_tz.md п.2.3 (срез включает шаг отчёта).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent } from './subagentCheck';

const step = (idx: number, over: Partial<DecodedStep>): DecodedStep => ({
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

describe('9.3 доп. тест верификатора X9', () => {
  it('X9: команда тестов в том же шаге, что и отчёт, — внутри среза', () => {
    const steps = [
      step(3, {
        tool_calls: [
          { call_id: 'c3', tool_name: 'run_command', arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' } },
          { call_id: 's3', tool_name: 'send_message', arguments: { Recipient: 'parent', Message: '349 passed' } },
        ],
      }),
      step(4, {
        step_type: 'ToolResult',
        tool_result: { call_id: 'c3', tool_name: 'run_command', status: 3, text: 'boom', exit_code: null, file_range: null },
      }),
    ];
    const out = checkSubagent(
      {
        conversation_id: 'sub-x',
        prompt: 'p',
        workspace: 'f:/repo',
        instructions: [],
        reports: [{ step_idx: 50, title: null, content: '349 passed' }],
        kill_step_idx: null,
      },
      steps,
    );
    expect(out.reports[0].child_step_idx).toBe(3);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '349 passed',
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);
  });
});
