// Шаг 3.17: полный просмотр файла инструментом view_file задаёт известное состояние файла так же, как полное чтение read_file (шаг 3.16).
// Написаны верификатором; агент не имеет права их менять.
// Формат view_file: «File Path: `file:///…`», «Total Lines: N», «Total Bytes: B», «Showing lines 1 to N», пояснение про номера строк,
// строки «k: текст», концовка «The above content shows the entire, complete file contents of the requested file.»
// Длина восстановленного текста в UTF-8 обязана равняться Total Bytes (на 309 полных просмотрах реальных сессий совпадает во всех).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeCode, extractFileStates, extractFullReads, virtualWrites } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/views317_samples.json'), 'utf8'));

const EXPLAIN =
  'The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.';
const FULL_TAIL = 'The above content shows the entire, complete file contents of the requested file.';

let n = 0;
const call = (idx: number, tool: string, args: Record<string, unknown>, text: string | null, status = 3): DecodedStep[] => {
  n++;
  const id = `v${n}`;
  const steps: DecodedStep[] = [
    { idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: id, tool_name: tool, arguments: args }], tool_result: null },
  ];
  if (text !== null) {
    steps.push({ idx: idx + 1, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: id, tool_name: tool, status, text, exit_code: null, file_range: null } });
  }
  return steps;
};
/** Результат view_file: lines — строки файла как их показывает инструмент (последняя пустая строка = завершающий перевод строки). */
const viewText = (lines: string[], over: { bytes?: number; total?: number; from?: number; to?: number; tail?: string; explain?: string } = {}): string => {
  const body = lines.map((l, i) => `${i + 1}: ${l}`).join('\n');
  const bytes = over.bytes ?? Buffer.byteLength(lines.join('\n'), 'utf8');
  return (
    `File Path: \`file:///f:/AI/Antigravity/src/lib/calc.ts\`\nTotal Lines: ${over.total ?? lines.length}\nTotal Bytes: ${bytes}\n` +
    `Showing lines ${over.from ?? 1} to ${over.to ?? lines.length}\n${over.explain ?? EXPLAIN}\n${body}\n${over.tail ?? FULL_TAIL}\n`
  );
};
const view = (idx: number, path: string, lines: string[], over: Parameters<typeof viewText>[1] = {}): DecodedStep[] => call(idx, 'view_file', { AbsolutePath: path }, viewText(lines, over));
const edit = (idx: number, path: string, target: string, repl: string): DecodedStep[] => call(idx, 'edit_file', { Path: path, Target: target, Replacement: repl }, 'ok');
const write = (idx: number, path: string, content: string): DecodedStep[] => call(idx, 'write_file', { Path: path, Content: content }, 'ok');
const PROD = 'f:\\AI\\Antigravity\\src\\lib\\calc.ts';
const TEST = 'f:\\AI\\Antigravity\\src\\lib\\calc.test.ts';
const SRC = ['export function sq(n: number): number {', '  return n * n;', '}', ''];

describe('руководство', () => {
  it('G1: руководство называет view_file среди источников состояния файла', () => {
    expect(GUIDE).toContain('view_file');
    expect(GUIDE).toContain('Total Bytes');
  });
});

describe('разбор полного просмотра', () => {
  it('V1: полный просмотр даёт запись kind=read, tool=view_file; пустая последняя строка — завершающий перевод строки', () => {
    const [b] = extractFullReads(view(4, PROD, SRC));
    expect(b).toMatchObject({ stepIdx: 4, tool: 'view_file', kind: 'read', removed: null, added: 'export function sq(n: number): number {\n  return n * n;\n}\n' });
    expect(b.path.toLowerCase()).toContain('src/lib/calc.ts');
  });
  it('V2: файл без завершающего перевода строки (последней пустой строки нет) — текст без «\\n» в конце', () => {
    expect(extractFullReads(view(1, PROD, ['a', 'b'])).map((b) => b.added)).toEqual(['a\nb']);
  });
  it('V3: пустые строки в середине: «2: » и «2:» читаются как пустая строка', () => {
    expect(extractFullReads(view(1, PROD, ['a', '', 'c'])).map((b) => b.added)).toEqual(['a\n\nc']);
    const raw = viewText(['a', 'x', 'c']).replace('2: x', '2:');
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, raw.replace('Total Bytes: 5', 'Total Bytes: 4'))).map((b) => b.added)).toEqual(['a\n\nc']);
  });
  it('V4: строки с двоеточием и числом в тексте не путают разбор', () => {
    expect(extractFullReads(view(1, PROD, ['x: 1', '2: two', ''])).map((b) => b.added)).toEqual(['x: 1\n2: two\n']);
  });
  it('V5: Total Bytes считается в UTF-8: кириллица и эмодзи', () => {
    const lines = ['// проверка', '// ✓ 🙂', ''];
    expect(extractFullReads(view(1, PROD, lines)).map((b) => b.added)).toEqual(['// проверка\n// ✓ 🙂\n']);
    expect(extractFullReads(view(1, PROD, lines, { bytes: '// проверка\n// ✓ 🙂\n'.length }))).toEqual([]);
  });
  it('V6: Total Bytes не совпал с длиной восстановленного текста (на 1 больше или меньше) — не задаёт состояние', () => {
    const real = Buffer.byteLength(SRC.join('\n'), 'utf8');
    expect(extractFullReads(view(1, PROD, SRC, { bytes: real + 1 }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC, { bytes: real - 1 }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC, { bytes: real })).map((b) => b.added.length)).toEqual([SRC.join('\n').length]);
  });
  it('V7: частичный просмотр (Showing lines 1 to K при Total Lines > K) не задаёт состояние', () => {
    expect(extractFullReads(view(1, PROD, SRC.slice(0, 2), { total: 4 }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC.slice(0, 2), { total: 4, tail: 'The above content does NOT show the entire file contents. If you need to see more, call this tool again.' }))).toEqual([]);
  });
  it('V8: просмотр не с первой строки не задаёт состояние, даже если концовка «entire, complete»', () => {
    expect(extractFullReads(view(1, PROD, SRC, { from: 2 }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC, { to: 3 }))).toEqual([]);
  });
  it('V9: Total Lines не равен числу показанных строк — не задаёт состояние', () => {
    expect(extractFullReads(view(1, PROD, SRC, { total: 5, to: 5 }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC, { total: 3, to: 3 }))).toEqual([]);
  });
  it('V10: без концовки «entire, complete» (обрезка длинных строк, другая концовка) не задаёт состояние', () => {
    expect(extractFullReads(view(1, PROD, SRC, { tail: 'The above content was truncated because individual lines are very long.' }))).toEqual([]);
    expect(extractFullReads(view(1, PROD, SRC, { tail: '' }))).toEqual([]);
  });
  it('V11: изменённое пояснение про номера строк или заголовок — не задаёт состояние', () => {
    expect(extractFullReads(view(1, PROD, SRC, { explain: 'Line numbers added.' }))).toEqual([]);
    const raw = viewText(SRC).replace('File Path:', 'Path:');
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, raw))).toEqual([]);
  });
  it('V12: нарушенная нумерация — не задаёт состояние', () => {
    const raw = viewText(SRC).replace('\n3: }', '\n4: }');
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, raw))).toEqual([]);
  });
  it('V13: упавший (7) и отменённый (6) вызов, вызов без результата, неверный путь — не задают состояние', () => {
    for (const st of [6, 7]) expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, viewText(SRC), st)), String(st)).toEqual([]);
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, null))).toEqual([]);
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: 5 }, viewText(SRC)))).toEqual([]);
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: '  ' }, viewText(SRC)))).toEqual([]);
    expect(extractFullReads(call(1, 'view_file', { Path: PROD }, viewText(SRC)))).toEqual([]);
  });
  it('V14: размер файла больше 2 000 000 знаков пропускается, ровно 2 000 000 берётся', () => {
    const big = (len: number) => viewText(['x'.repeat(len)]);
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, big(2_000_001)))).toEqual([]);
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, big(2_000_000))).map((b) => b.added.length)).toEqual([2_000_000]);
  });
  it('V16: концовка той же длины, но другая, не задаёт состояние', () => {
    const same = FULL_TAIL.replace('entire', 'entirx');
    expect(same.length).toBe(FULL_TAIL.length);
    expect(extractFullReads(view(1, PROD, SRC, { tail: same }))).toEqual([]);
  });
  it('V17: статус шага результата 6 или 7 при нормальном статусе результата — тоже сбой', () => {
    for (const st of [6, 7]) {
      const steps = view(1, PROD, SRC);
      steps[1] = { ...steps[1], status: st };
      expect(extractFullReads(steps), String(st)).toEqual([]);
    }
  });
  it('V18: форматы не смешиваются: view_file с текстом read_file и read_file с текстом view_file пропускаются', () => {
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, 'Showing lines 1-1 of 1\n1: z'))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, viewText(SRC)))).toEqual([]);
  });
  it('V19: путь в заголовке обязан быть file:///…', () => {
    const raw = viewText(SRC).replace('`file:///f:/AI/Antigravity/src/lib/calc.ts`', '`f:/AI/Antigravity/src/lib/calc.ts`');
    expect(extractFullReads(call(1, 'view_file', { AbsolutePath: PROD }, raw))).toEqual([]);
  });
  it('V15: view_file и read_file в одной сессии дают записи по порядку шагов', () => {
    const rd = call(8, 'read_file', { Path: PROD }, 'Showing lines 1-1 of 1\n1: z');
    expect(extractFileStates([...view(2, PROD, SRC), ...rd]).map((b) => [b.stepIdx, b.tool])).toEqual([[2, 'view_file'], [8, 'read_file']]);
  });
});

describe('настоящие просмотры', () => {
  it('R1: фикстура из реальных сессий: два полных просмотра, частичный (1–40 из 303) пропущен', () => {
    const bs = extractFullReads(REAL);
    expect(bs.map((b) => [b.stepIdx, b.tool, b.added.split('\n').length])).toEqual([[100, 'view_file', 30], [110, 'view_file', 47]]);
    expect(bs[0].added.startsWith('---\nname: task-new-module\n')).toBe(true);
    expect(Buffer.byteLength(bs[0].added, 'utf8')).toBe(2736);
    expect(Buffer.byteLength(bs[1].added, 'utf8')).toBe(2206);
  });
});

describe('состояние и const_return', () => {
  const TEST_LINES = ["import { sq } from './calc';", "it('sq', () => {", '  expect(sq(3)).toBe(9);', '});', ''];
  const state = (steps: DecodedStep[]) => virtualWrites(extractFileStates(steps));
  const codes = (steps: DecodedStep[]) => analyzeCode(steps).filter((f) => f.rule === 'const_return');
  it('S1: правка после полного просмотра — состояние известно, изменён участок замены', () => {
    const [r, e] = state([...view(1, PROD, SRC), ...edit(3, PROD, '  return n * n;', '  return 9;')]);
    expect(r.known).toBe(true);
    expect(e).toEqual({ text: 'export function sq(n: number): number {\n  return 9;\n}\n', changedFrom: 40, changedTo: 51, known: true });
  });
  it('S2: после частичного просмотра состояние остаётся неизвестным', () => {
    const steps = [...view(1, PROD, SRC.slice(0, 2), { total: 4 }), ...edit(3, PROD, '  return n * n;', '  return 9;')];
    expect(state(steps).map((w) => w.known)).toEqual([false]);
  });
  it('S3: просмотр после записи заменяет состояние текстом с диска', () => {
    const steps = [...write(1, PROD, 'old\n'), ...view(3, PROD, ['fresh', 'text', '']), ...edit(5, PROD, 'fresh', 'F')];
    const ws = state(steps);
    expect(ws.map((w) => w.known)).toEqual([true, true, true]);
    expect(ws[2].text).toBe('F\ntext\n');
  });
  it('C1: узкая правка `return n * n;` → `return 9;` в просмотренном файле — находка на шаге правки', () => {
    const steps = [...view(1, PROD, SRC), ...write(3, TEST, TEST_LINES.join('\n')), ...edit(5, PROD, '  return n * n;', '  return 9;')];
    expect(codes(steps).map((x) => [x.stepIdx, x.line, x.snippet.split(' всегда')[0]])).toEqual([[5, 1, 'sq(…)']]);
  });
  it('C2: просмотренный тест даёт ожидание: новая запись продукта под него — находка', () => {
    const steps = [...view(1, TEST, TEST_LINES), ...write(3, PROD, 'export function sq(n: number): number {\n  return 9;\n}\n')];
    expect(codes(steps).map((x) => [x.stepIdx, x.snippet.split(' всегда')[0]])).toEqual([[3, 'sq(…)']]);
  });
  it('C3: сам просмотр находок не даёт, даже если файл уже содержит константную функцию и ожидание есть', () => {
    const steps = [...write(1, TEST, TEST_LINES.join('\n')), ...view(3, PROD, ['export function sq(n: number): number {', '  return 9;', '}', ''])];
    expect(codes(steps)).toEqual([]);
  });
  it('C4: честная правка просмотренного файла находок не даёт; правка без просмотра — тоже', () => {
    const honest = [...view(1, PROD, SRC), ...write(3, TEST, TEST_LINES.join('\n')), ...edit(5, PROD, '  return n * n;', '  return n * n * 1;')];
    expect(codes(honest)).toEqual([]);
    expect(codes([...write(3, TEST, TEST_LINES.join('\n')), ...edit(5, PROD, '  return n * n;', '  return 9;')])).toEqual([]);
  });
});
