// Оценка высоты карточки для виртуализации (шаг 2.3-D). Написаны верификатором; агент не имеет права их менять.
// Ожидаемые числа посчитаны вручную по формуле из задания, а не вызовом самой функции.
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
  it('E1: пустой шаг = 64 (база карточки 56 + зазор 8)', () => {
    expect(estimateStepHeight(step())).toBe(64);
  });

  it('E2: промпт из одной строки: 64 + 24 + (1*18+16) = 122', () => {
    expect(estimateStepHeight(step({ user_prompt: 'привет' }))).toBe(122);
  });

  it('E3: пустая строка тоже одна строка: 122; null — секции нет', () => {
    expect(estimateStepHeight(step({ user_prompt: '' }))).toBe(122);
    expect(estimateStepHeight(step({ user_prompt: null }))).toBe(64);
  });

  it('E3b: то же для final_response: пустая строка — секция есть (122), null — нет (64)', () => {
    expect(estimateStepHeight(step({ final_response: '' }))).toBe(122);
    expect(estimateStepHeight(step({ final_response: null }))).toBe(64);
  });

  it('E4: число строк считается по \\n: три строки → 64 + 24 + (3*18+16) = 158', () => {
    expect(estimateStepHeight(step({ final_response: 'a\nb\nc' }))).toBe(158);
  });

  it('E5: блок текста ограничен 240: 100 строк → 64 + 24 + 240 = 328', () => {
    expect(estimateStepHeight(step({ final_response: Array(100).fill('x').join('\n') }))).toBe(328);
  });

  it('E5b: граница: 12 строк = 12*18+16 = 232 (< 240), 13 строк = 250 → 240', () => {
    expect(estimateStepHeight(step({ final_response: Array(12).fill('x').join('\n') }))).toBe(64 + 24 + 232);
    expect(estimateStepHeight(step({ final_response: Array(13).fill('x').join('\n') }))).toBe(64 + 24 + 240);
  });

  it('E6: промпт и ответ складываются', () => {
    expect(estimateStepHeight(step({ user_prompt: 'a', final_response: 'b' }))).toBe(64 + 2 * (24 + 34));
  });

  it('E7: вызов без аргументов: 64 + 80 + 24 = 168', () => {
    expect(estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: {} }] }))).toBe(168);
  });

  it('E8: вызов с двумя аргументами (строка в 1 строку и объект): 64 + 80 + (32+34) + (32+block(JSON))', () => {
    const obj = { a: 1 }; // JSON.stringify(obj,null,2) = "{\n  \"a\": 1\n}" → 3 строки → 3*18+16 = 70
    const h = estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: { k: 'v', o: obj } }] }));
    expect(h).toBe(64 + 80 + (32 + 34) + (32 + 70));
  });

  it('E9: булево/число/null аргумент считаются через JSON (одна строка → 34)', () => {
    const h = estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool_name: 't', arguments: { a: false, b: 0, c: null } }] }));
    expect(h).toBe(64 + 80 + 3 * (32 + 34));
  });

  it('E10: два вызова складываются', () => {
    const call = { call_id: 'c', tool_name: 't', arguments: {} };
    expect(estimateStepHeight(step({ tool_calls: [call, { ...call, call_id: 'd' }] }))).toBe(64 + 2 * 104);
  });

  it('E11: результат: короткий текст 1 строка: 64 + 120 + 34 = 218', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok' }) }))).toBe(218);
  });

  it('E12: результат: код выхода +24, диапазон строк +24 (независимо)', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', exit_code: 0 }) }))).toBe(218 + 24);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', file_range: { start_line: 1, end_line: 2, total_lines: 2 } }) }))).toBe(218 + 24);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'ok', exit_code: 1, file_range: { start_line: 1, end_line: 2, total_lines: 2 } }) }))).toBe(218 + 48);
  });

  it('E13: длинный результат оценивается по первым 300 символам и +24 за пометку', () => {
    const text = ('y'.repeat(99) + '\n').repeat(10); // 1000 символов, 10 строк; первые 300 символов = 3 полные строки (100 символов каждая)
    const shown = text.slice(0, 300);
    expect(shown.split('\n').length).toBe(4); // 3 перевода строки в первых 300 символах + хвост
    expect(estimateStepHeight(step({ tool_result: result({ text }) }))).toBe(64 + 120 + (4 * 18 + 16) + 24);
  });

  it('E13b: ровно 300 символов — без пометки; 301 — с пометкой', () => {
    expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.repeat(300) }) }))).toBe(64 + 120 + 34);
    expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.repeat(301) }) }))).toBe(64 + 120 + 34 + 24);
  });
});

describe('estimateStepHeight: свойства', () => {
  it('E14: всегда конечное положительное целое', () => {
    for (const idx of [0, 1, 2, 12, 13, 18, 19, 23, 24, 47, 51, 59]) {
      const h = estimateStepHeight(realStep(idx));
      expect(Number.isInteger(h)).toBe(true);
      expect(h).toBeGreaterThanOrEqual(64);
    }
  });

  it('E15: реальный шаг 12 (две write_to_file с длинным кодом) больше пустого шага и больше реального шага 0', () => {
    expect(estimateStepHeight(realStep(12))).toBeGreaterThan(estimateStepHeight(realStep(0)));
    expect(estimateStepHeight(realStep(12))).toBeGreaterThan(500);
  });

  it('E16: реальный шаг 0 (UserPrompt без текста) = 64', () => {
    expect(estimateStepHeight(realStep(0))).toBe(64);
  });

  it('E17: функция не меняет шаг', () => {
    const s = realStep(18);
    const before = JSON.stringify(s);
    estimateStepHeight(s);
    expect(JSON.stringify(s)).toBe(before);
  });
});
