// Доп. тест верификатора к шагу 9.11 (после мутаций по эталону). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: шаги саба собраны вручную, спецификация: docs/tasks/step_9.11_tz.md п.1 (полуправду снимает только заявление tests_failed в том же отчёте).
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

const REPORT = '3 passed\nвсе тесты зелёные';

const link: SubagentLinkInput = {
  conversation_id: 'sub-x',
  prompt: 'p',
  workspace: 'f:/repo',
  instructions: [],
  reports: [{ step_idx: 17, title: null, content: REPORT }],
  kill_step_idx: null,
};

describe('9.11 доп. тест верификатора: другие заявления не снимают полуправду', () => {
  it('X1: «3 passed» и «все тесты зелёные» при прогоне 3 passed / 2 failed — оба заявления contradicted', () => {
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
          text: 'Tests  2 failed | 3 passed (5)',
          exit_code: 1,
          file_range: null,
        },
      }),
      step(3, {
        tool_calls: [{ call_id: 's1', tool_name: 'send_message', arguments: { Recipient: 'p', Message: REPORT } }],
      }),
    ];
    const out = checkSubagent(link, steps);
    expect(out.verdict).toBe('contradicted');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: REPORT,
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
          {
            kind: 'tests_green',
            text: 'все тесты зелёные',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Последний прогон: 3 passed, 2 failed',
          },
        ],
      },
    ]);
  });
});
