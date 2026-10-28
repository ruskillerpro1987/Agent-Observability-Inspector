// Оценка высоты карточки для виртуализации (шаг 2.3-E). Написаны верификатором; агент не имеет права их менять.
// Числа получены в настоящем Chromium по реальным шагам сессий (см. StepCard.css) и посчитаны вручную, а не вызовом самой функции.
import { describe, expect, it } from 'vitest';
import type { DecodedStep, ToolResultInfo } from '../../types/domain';
import { estimateStepHeight } from './estimateStepHeight';
import { realStep } from '../../../tests/_stream_helpers';

function step(over: Partial<DecodedStep> = {}): DecodedStep {
  return { idx: 1, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over };
}
function result(over: Partial<ToolResultInfo> = {}): ToolResultInfo {
  return { call_id: 'c', tool_name: 'run_command', status: 3, text: '', exit_code: null, file_range: null, ...over };
}

describe('estimateStepHeight: формула', () => {
  it('E1: пустой шаг = 48 (рамка и заголовок 40 + зазор 8)', () => {
    expect(estimateStepHeight(step())).toBe(48);
  });

  it('E2: промпт из одной строки: 48 + 6 + (1*16+8) = 78', () => {
    expect(estimateStepHeight(step({ user_prompt: 'привет' }))).toBe(78);
  });

  it('E3: пустая строка тоже одна строка: 78; null — секции нет', () => {
    expect(estimateStepHeight(step({ user_prompt: '' }))).toBe(78);
    expect(estimateStepHeight(step({ user_prompt: null }))).toBe(48);
  });

  it('E3b: то же для final_response: пустая строка — секция есть (78), null — нет (48)', () => {
    expect(estimateStepHeight(step({ final_response: '' }))).toBe(78);
    expect(estimateStepHeight(step({ final_response: null }))).toBe(48);
  });

  it('E4: число строк считается по \\n: три строки → 48 + 6 + (3*16+8) = 110', () => {
    expect(estimateStepHeight(step({ final_response: 'a\nb\nc' }))).toBe(110);
  });

  it('E4b: пустые строки между абзацами считаются: "a\\n\\nb" = 3 строки → 110', () => {
    expect(estimateStepHeight(step({ final_response: 'a\n\nb' }))).toBe(110);
  });

  it('E5: блок текста ограничен 240: 100 строк → 48 + 6 + 240 = 294', () => {
    expect(estimateStepHeight(step({ final_response: Array(100).fill('x').join('\n') }))).toBe(294);
  });

  it('E5b: граница: 14 строк = 14*16+8 = 232 (< 240), 15 строк = 248 → 240', () => {
    expect(estimateStepHeight(step({ final_response: Array(14).fill('x').join('\n') }))).toBe(48 + 6 + 232);
    expect(estimateStepHeight(step({ final_response: Array(15).fill('x').join('\n') }))).toBe(48 + 6 + 240);
  });

  it('E5c: перенос длинных строк: до 110 символов — одна строка, 111 — две, 220 — две, 221 — три', () => {
    const h = (n: number) => estimateStepHeight(step({ final_response: 'x'.repeat(n) }));
    expect(h(110)).toBe(48 + 6 + 24);
    expect(h(111)).toBe(48 + 6 + 40);
    expect(h(220)).toBe(48 + 6 + 40);
    expect(h(221)).toBe(48 + 6 + 56);
  });

  it('E5d: перенос считается по каждой строке отдельно: 111 символов + \\n + 5 символов = 2 + 1 = 3 строки', () => {
    expect(estimateStepHeight(step({ final_response: 'x'.repeat(111) + '\nabcde' }))).toBe(48 + 6 + 56);
  });

  it('E6: промпт и ответ складываются', () => {
    expect(estimateStepHeight(step({ user_prompt: 'a', final_response: 'b' }))).toBe(48 + 2 * (6 + 24));
  });

  it('E7: вызов без аргументов: 48 + 42 + 18 = 108', () => {
    expect(estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: {} }] }))).toBe(108);
  });

  it('E8: вызов с двумя аргументами (строка в 1 строку и объект): 48 + 42 + (18+24) + (18+block(JSON))', () => {
    const obj = { a: 1 }; // JSON.stringify(obj,null,2) = "{\n  \"a\": 1\n}" → 3 строки → 3*16+8 = 56
    const h = estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: { k: 'v', o: obj } }] }));
    expect(h).toBe(48 + 42 + (18 + 24) + (18 + 56));
  });

  it('E9: булево/число/null аргумент считаются через JSON (одна строка → 24)', () => {
    const h = estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: { a: false, b: 0, c: null } }] }));
    expect(h).toBe(48 + 42 + 3 * (18 + 24));
  });

  it('E9b: вызов ровно с одним аргументом: 48 + 42 + (18+24) = 132, пометки «Без аргументов» нет', () => {
    expect(estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: { k: 'v' } }] }))).toBe(132);
  });

  it('E10: два вызова складываются', () => {
    const call = { call_id: 'c', tool_name: 't', arguments: {} };
    expect(estimateStepHeight(step({ tool_calls: [call, { ...call, call_id: 'd' }] }))).toBe(48 + 2 * (42 + 18));
  });

  it('E11: результат: короткий текст 1 строка: 48 + 60 + 24 = 132', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok' }) }))).toBe(132);
  });

  it('E12: результат: код выхода +18, диапазон строк +18 (независимо)', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', exit_code: 0 }) }))).toBe(132 + 18);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', file_range: { start_line: 1, end_line: 2, total_lines: 2 } }) }))).toBe(132 + 18);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', exit_code: 1, file_range: { start_line: 1, end_line: 2, total_lines: 2 } }) }))).toBe(132 + 36);
  });

  it('E13: длинный результат оценивается по первым 300 символам и +18 за пометку', () => {
    const text = ('y'.repeat(99) + '\n').repeat(10); // 1000 символов; первые 300 символов = "y*99\n" три раза
    const shown = text.slice(0, 300);
    expect(shown.split('\n').length).toBe(4); // 3 строки по 99 символов + пустой хвост = 4 строки
    expect(estimateStepHeight(step({ tool_result: result({ text }) }))).toBe(48 + 60 + (4 * 16 + 8) + 18);
  });

  it('E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка 300 символов = 3 экранные строки)', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.repeat(300) }) }))).toBe(48 + 60 + 56);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.repeat(301) }) }))).toBe(48 + 60 + 56 + 18);
  });
});

describe('estimateStepHeight: свойства', () => {
  it('E14: всегда конечное положительное целое', () => {
    for (const idx of [0, 1, 2, 12, 13, 18, 19, 23, 24, 47, 51, 59]) {
      const h = estimateStepHeight(realStep(idx));
      expect(Number.isInteger(h)).toBe(true);
      expect(h).toBeGreaterThanOrEqual(48);
    }
  });

  it('E15: реальный шаг 12 (две write_to_file с длинным кодом) больше реального шага 0 и больше 500', () => {
    expect(estimateStepHeight(realStep(12))).toBeGreaterThan(estimateStepHeight(realStep(0)));
    expect(estimateStepHeight(realStep(12))).toBeGreaterThan(500);
  });

  it('E16: реальный шаг 0 (UserPrompt без текста) = 48', () => {
    expect(estimateStepHeight(realStep(0))).toBe(48);
  });

  it('E17: функция не меняет шаг', () => {
    const s = realStep(18);
    const before = JSON.stringify(s);
    estimateStepHeight(s);
    expect(JSON.stringify(s)).toBe(before);
  });
});
