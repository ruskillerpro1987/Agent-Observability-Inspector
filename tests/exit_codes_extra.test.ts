// Доп. тест верификатора к шагу 7.1. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные тексты результата run_command, спецификация: docs/tasks/step_7.1_tz.md п.1 (правило G).
// X1: текст, начинающийся с «The tool's output», но не с полного уведомления об обрезке, уведомлением не считается.
// X2: «-0.» даёт 0, а не -0 (toBe сравнивает через Object.is).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import { parseExitCodeFromText } from '../src/analysis/audit';

describe('Доп. тест верификатора: правило G (7.1)', () => {
  it('X1: неполное уведомление об обрезке — не уведомление', () => {
    expect(parseExitCodeFromText("The tool's output is odd\nCommand exited with code 1.\n")).toBeNull();
  });
  it('X2: код -0 даёт 0', () => {
    expect(parseExitCodeFromText('Command exited with code -0.\n')).toBe(0);
  });
});
