// Шаг 3.18: строгие границы разбора view_file (дополнение к viewReads.test.ts шага 3.17). Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { extractFullReads } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const EXPLAIN =
  'The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.';
const TAIL = 'The above content shows the entire, complete file contents of the requested file.';
const PATH = 'f:\\AI\\Antigravity\\src\\lib\\calc.ts';

const run = (raw: string, status = 3): DecodedStep[] => [
  { idx: 1, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: 'c1', tool_name: 'view_file', arguments: { AbsolutePath: PATH } }], tool_result: null },
  { idx: 2, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: 'c1', tool_name: 'view_file', status, text: raw, exit_code: null, file_range: null } },
];
/** Результат view_file; body — строки уже с номерами, как их показывает инструмент. */
const raw = (o: { lines: number; bytes: number; body: string[]; tail?: string; end?: string }): string =>
  `File Path: \`file:///f:/AI/Antigravity/src/lib/calc.ts\`\nTotal Lines: ${o.lines}\nTotal Bytes: ${o.bytes}\nShowing lines 1 to ${o.lines}\n${EXPLAIN}\n${o.body.join('\n')}\n${o.tail ?? TAIL}${o.end ?? '\n'}`;
const added = (s: string): string[] => extractFullReads(run(s)).map((b) => b.added);

describe('границы разбора view_file', () => {
  it('G1: руководство говорит, что результат view_file без завершающего перевода строки состояния не задаёт', () => {
    expect(GUIDE).toContain('без завершающего перевода строки');
  });
  it('W1: файл из одной пустой строки (Total Lines 1, Total Bytes 0) — состояние «пусто»', () => {
    expect(added(raw({ lines: 1, bytes: 0, body: ['1: '] }))).toEqual(['']);
    expect(added(raw({ lines: 1, bytes: 0, body: ['1:'] }))).toEqual(['']);
  });
  it('W2: Total Bytes 0 при непустом тексте не сходится — пропуск', () => {
    expect(added(raw({ lines: 1, bytes: 0, body: ['1: x'] }))).toEqual([]);
    // Пустой текст при ненулевом Total Bytes — тоже расхождение.
    expect(added(raw({ lines: 1, bytes: 5, body: ['1: '] }))).toEqual([]);
  });
  it('W3: лишняя строка в теле при согласованном Total Bytes — пропуск (число строк обязано равняться Total Lines)', () => {
    // Total Lines 2, но в теле три строки: «a», «b», «c»; Total Bytes посчитан по первым двум («a\nb» = 3 байта).
    expect(added(raw({ lines: 2, bytes: 3, body: ['1: a', '2: b', '3: c'] }))).toEqual([]);
    // Тот же файл, заявленный честно, читается.
    expect(added(raw({ lines: 2, bytes: 3, body: ['1: a', '2: b'] }))).toEqual(['a\nb']);
  });
  it('W4: недостающая строка при согласованном Total Bytes — пропуск', () => {
    expect(added(raw({ lines: 3, bytes: 1, body: ['1: a', '2: '] }))).toEqual([]);
  });
  it('W5: результат без завершающего перевода строки после концовки — пропуск (формат инструмента всегда его даёт)', () => {
    expect(added(raw({ lines: 1, bytes: 1, body: ['1: a'], end: '' }))).toEqual([]);
    // Последняя строка файла пустая: отсутствие перевода строки нельзя спрятать за пустой строкой.
    expect(added(raw({ lines: 2, bytes: 2, body: ['1: a', '2: '], end: '' }))).toEqual([]);
    expect(added(raw({ lines: 2, bytes: 2, body: ['1: a', '2: '] }))).toEqual(['a\n']);
  });
  it('W6: лишний текст после концовки — пропуск', () => {
    expect(added(raw({ lines: 1, bytes: 1, body: ['1: a'], end: '\nextra\n' }))).toEqual([]);
    expect(added(raw({ lines: 1, bytes: 1, body: ['1: a'], end: '\n\n' }))).toEqual([]);
  });
  it('W7: Total Lines 0 и нулевая нумерация — пропуск', () => {
    expect(added(raw({ lines: 0, bytes: 0, body: [] }))).toEqual([]);
    expect(added(raw({ lines: 1, bytes: 1, body: ['0: a'] }))).toEqual([]);
  });
  it('W8: честный результат читается; контрольный случай для W1–W7', () => {
    expect(added(raw({ lines: 2, bytes: 3, body: ['1: a', '2: b'] }))).toEqual(['a\nb']);
    expect(extractFullReads(run(raw({ lines: 2, bytes: 3, body: ['1: a', '2: b'] }), 7))).toEqual([]);
  });
});
