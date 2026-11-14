// Доп. тест верификатора к шагу 7.2-B (после MUT-002 builder). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманный вызов, спецификация: docs/tasks/step_7.2b_tz.md п.1 (callTarget, «собственный ключ»).
// X4 — инструмент с именем из Object.prototype не берёт аргумент по ключу-функции:
// при проверке через `in` TARGET_ARG['toString'] — функция, и arguments[функция] читает ключ String(функция).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { callLabel, callTarget } from '../src/components/stream/stepSummary';
import type { ToolCallInfo } from '../src/types/domain';

describe('7.2-B доп. тест верификатора 2', () => {
  it('X4: toString/constructor не из таблицы даже при ключе String(Object.prototype[имя]) в аргументах', () => {
    for (const name of ['toString', 'constructor'] as const) {
      const call: ToolCallInfo = {
        call_id: 'c1',
        tool_name: name,
        arguments: { [String(Object.prototype[name])]: 'leaked', toolSummary: 'Safe summary' },
      };
      expect(callTarget(call)).toBe('Safe summary');
      expect(callLabel(call, false)).toBe(`${name} Safe summary`);
    }
  });
});
