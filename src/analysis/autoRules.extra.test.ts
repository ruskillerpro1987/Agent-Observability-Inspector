// Написан верификатором (шаг 9.22, после builder): заголовок файла правил должен открываться первой строкой «---»
// и закрываться строкой «---»; без этого правило не считается подставляемым (мутанты first/unclosed выживали).
// SYNTHETIC-FIXTURE: тексты файлов правил собраны вручную; спецификация: docs/tasks/step_9.22_tz.md п.1.1.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { isAlwaysOnRule } from './autoRules';

describe('isAlwaysOnRule: границы заголовка (верификатор, шаг 9.22)', () => {
  it.each([
    ['X1. текст до trigger, потом «---»', 'intro\ntrigger: always_on\n---\n# rule\n'],
    ['X2. заголовок не закрыт', '---\ntrigger: always_on\n# rule\n'],
    ['X3. заголовок не закрыт, CRLF', '---\r\ntrigger: always_on\r\n'],
    ['X4. закрывающая черта с текстом после', '---\ntrigger: always_on\n--- x\n'],
  ])('%s → false', (_label, text) => {
    expect(isAlwaysOnRule(text)).toBe(false);
  });

  it('X5. trigger на любой строке заголовка, закрытие с пробелами → true', () => {
    expect(isAlwaysOnRule('---\nname: a\ndescription: b\ntrigger: always_on\n---  \n# rule\n')).toBe(true);
  });
});
