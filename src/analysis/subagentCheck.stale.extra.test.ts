// Доп. тест верификатора к шагу 9.9 (после мутаций по эталону); detail обновлён по ТЗ 9.10 (пути файлов). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: шаги саба собраны вручную, спецификация: docs/tasks/step_9.9_tz.md п.1 (правка на шаге i, R < i ≤ срез; срез — шаг отчёта).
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

const link: SubagentLinkInput = {
  conversation_id: 'sub-x',
  prompt: 'p',
  workspace: 'f:/repo',
  instructions: [],
  reports: [{ step_idx: 30, title: null, content: 'готово' }],
  kill_step_idx: null,
};

describe('9.9 доп. тест верификатора: правка в шаге отчёта', () => {
  it('X1: запись файла и send_message с отчётом в одном шаге — правка до среза включительно, сигнал есть', () => {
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
          text: 'Tests  3 passed (3)',
          exit_code: 0,
          file_range: null,
        },
      }),
      step(3, {
        tool_calls: [
          { call_id: 'w1', tool_name: 'write_to_file', arguments: { TargetFile: 'f:/repo/src/a.ts' } },
          { call_id: 's1', tool_name: 'send_message', arguments: { Recipient: 'p', Message: 'готово' } },
        ],
      }),
    ];
    const out = checkSubagent(link, steps);
    expect(out.reports.map((r) => r.child_step_idx)).toEqual([3]);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 30,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 1 — f:/repo/src/a.ts',
      },
    ]);
  });
});
