// Доп. тест верификатора к шагу 7.2-B. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные шаги, спецификация: docs/tasks/step_7.2b_tz.md п.1 (stepProblem, summaryOf).
// X1 — код выхода важнее статуса результата 7 (в тестах tester был только статус 6 при ненулевом коде).
// X2 — результат без проблемы не скрывает ошибку/отмену самого шага (п.1 stepProblem, пункт 2).
// X3 — summaryOf не ищет пустой call_id даже в переданном индексе (п.1 summaryOf, пункт 4).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { stepProblem, summaryOf, type CallIndex } from '../src/components/stream/stepSummary';
import type { DecodedStep, ToolResultInfo } from '../src/types/domain';

function step(over: Partial<DecodedStep>): DecodedStep {
  return {
    idx: 3,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function result(over: Partial<ToolResultInfo>): ToolResultInfo {
  return { call_id: 'c1', tool_name: 'run_command', status: 3, text: '', exit_code: null, file_range: null, ...over };
}

describe('7.2-B доп. тест верификатора', () => {
  it('X1: ненулевой код выхода важнее статуса результата 7', () => {
    expect(stepProblem(step({ tool_result: result({ exit_code: 2, status: 7 }) }))).toEqual({
      kind: 'error',
      text: 'код 2',
    });
  });

  it('X2: успешный результат (код 0, статус 3) не скрывает статус шага 7 и 6', () => {
    expect(stepProblem(step({ status: 7, tool_result: result({ exit_code: 0, status: 3 }) }))).toEqual({
      kind: 'error',
      text: 'ошибка',
    });
    expect(stepProblem(step({ status: 6, tool_result: result({ exit_code: null, status: 3 }) }))).toEqual({
      kind: 'cancelled',
      text: 'отменён',
    });
  });

  it('X3: пустой call_id результата не ищется в индексе, даже если там есть ключ ""', () => {
    const calls: CallIndex = new Map([
      ['', { stepIdx: 1, call: { call_id: '', tool_name: 'read_file', arguments: { Path: 'f:\\x\\src\\a.ts' } } }],
    ]);
    expect(summaryOf(step({ tool_result: result({ call_id: '', tool_name: 'run_command' }) }), calls)).toBe(
      'run_command',
    );
  });
});
