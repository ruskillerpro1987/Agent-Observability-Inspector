// Шаг 3.16: полное чтение файла (read_file «Showing lines 1-N of N») задаёт известное состояние файла для последующих правок.
// Написаны верификатором; агент не имеет права их менять.
// Зачем: const_return (3.10/3.11) видел только файлы, которые агент сам создал в сессии. Правка уже существующего файла
// (`return n * n;` → `return 9;`) оставалась «неизвестной», хотя агент перед этим прочитал весь файл целиком.
// На 175 реальных сессиях 166 из 382 правок кодовых файлов с неизвестным состоянием становятся известными.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeCode, constReturnFindings, extractFileStates, extractFullReads, extractWrittenBlocks, virtualWrites } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/reads316_b4aebdf9.json'), 'utf8'));

let n = 0;
const call = (idx: number, tool: string, args: Record<string, unknown>, text: string | null, status = 3): DecodedStep[] => {
  n++;
  const id = `r${n}`;
  const steps: DecodedStep[] = [
    { idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: id, tool_name: tool, arguments: args }], tool_result: null },
  ];
  if (text !== null) {
    steps.push({ idx: idx + 1, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: id, tool_name: tool, status, text, exit_code: null, file_range: null } });
  }
  return steps;
};
const numbered = (lines: string[], total = lines.length, from = 1): string =>
  `Showing lines ${from}-${from + lines.length - 1} of ${total}\n` + lines.map((l, i) => `${from + i}: ${l}`).join('\n');
const read = (idx: number, path: string, lines: string[]): DecodedStep[] => call(idx, 'read_file', { Path: path }, numbered(lines));
const edit = (idx: number, path: string, target: string, repl: string): DecodedStep[] => call(idx, 'edit_file', { Path: path, Target: target, Replacement: repl }, 'ok');
const write = (idx: number, path: string, content: string): DecodedStep[] => call(idx, 'write_file', { Path: path, Content: content }, 'ok');
const PROD = 'f:\\AI\\Antigravity\\src\\lib\\calc.ts';
const TEST = 'f:\\AI\\Antigravity\\src\\lib\\calc.test.ts';
const SRC = ['export function sq(n: number): number {', '  return n * n;', '}'];

describe('руководство', () => {
  it('G1: руководство объясняет, что полное чтение файла даёт известное состояние', () => {
    expect(GUIDE).toContain('полное чтение файла');
    expect(GUIDE).toContain('read_file');
  });
});

describe('разбор полного чтения', () => {
  it('R1: полное чтение даёт запись kind=read с текстом файла, оканчивающимся переводом строки', () => {
    const [b] = extractFullReads(read(4, PROD, SRC));
    expect(b).toMatchObject({ stepIdx: 4, tool: 'read_file', kind: 'read', removed: null, added: 'export function sq(n: number): number {\n  return n * n;\n}\n' });
    expect(b.path.toLowerCase()).toContain('src/lib/calc.ts');
  });
  it('R2: «(no newline at end of file)» — текст без завершающего перевода строки', () => {
    const steps = call(1, 'read_file', { Path: PROD }, 'Showing lines 1-2 of 2\n1: a\n2: b\n(no newline at end of file)');
    expect(extractFullReads(steps).map((b) => b.added)).toEqual(['a\nb']);
  });
  it('R3: пустые строки файла («7: » без текста) сохраняются', () => {
    expect(extractFullReads(read(1, PROD, ['a', '', 'c'])).map((b) => b.added)).toEqual(['a\n\nc\n']);
  });
  it('R4: строки, содержащие «3: » внутри текста, и двоеточия не путают разбор', () => {
    expect(extractFullReads(read(1, PROD, ['x: 1', '2: two'])).map((b) => b.added)).toEqual(['x: 1\n2: two\n']);
  });
  it('R5: частичное чтение (не с первой строки или не до последней) не задаёт состояние', () => {
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, numbered(['a', 'b'], 10)))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, numbered(['c', 'd'], 4, 3)))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, 'Partial read (lines 151-334 of 334). Showing bytes 0-46080 of 50538\n151: x'))).toEqual([]);
  });
  it('R6: упавший (7) и отменённый (6) вызов не задаёт состояние', () => {
    for (const st of [6, 7]) expect(extractFullReads(call(1, 'read_file', { Path: PROD }, numbered(SRC), st)), String(st)).toEqual([]);
  });
  it('R7: нарушенная нумерация или несовпадение числа строк — не задаёт состояние', () => {
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, 'Showing lines 1-2 of 2\n1: a\n3: b'))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, 'Showing lines 1-3 of 3\n1: a\n2: b'))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, 'Showing lines 1-1 of 1\n1: a\n2: extra'))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, 'Showing lines 1-1 of 1\nbad'))).toEqual([]);
  });
  it('R8: view_file с результатом в формате read_file, вызов без результата, нестроковый и пустой Path не считаются', () => {
    expect(extractFullReads(call(1, 'view_file', { Path: PROD }, numbered(SRC)))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, null))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: 5 }, numbered(SRC)))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: '  ' }, numbered(SRC)))).toEqual([]);
  });
  it('R9: файл крупнее 2 000 000 знаков пропускается, на границе — берётся', () => {
    const big = (len: number) => numbered([ 'x'.repeat(len) ]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, big(2_000_000)))).toEqual([]);
    expect(extractFullReads(call(1, 'read_file', { Path: PROD }, big(1_999_999))).map((b) => b.added.length)).toEqual([2_000_000]);
  });
  it('R10: настоящая сессия: два полных чтения (PROJECT_RULES.md 170 строк, SKILL.md 59 строк)', () => {
    const bs = extractFullReads(REAL);
    expect(bs.map((b) => [b.stepIdx, b.added.split('\n').length - 1])).toEqual([[1, 170], [1, 59]]);
    expect(bs[0].added.startsWith('# PROJECT_RULES.md — Единый источник правил проекта\n')).toBe(true);
    expect(bs[1].added.startsWith('---\nname: evidence-protocol\n')).toBe(true);
    expect(bs[0].added.endsWith('\n')).toBe(true);
  });
});

describe('записи и чтения в одном потоке', () => {
  it('S1: extractFileStates — записи и полные чтения по возрастанию шага; extractWrittenBlocks по-прежнему только записи', () => {
    const steps = [...write(10, PROD, 'v1\n'), ...read(2, PROD, ['old']), ...edit(20, PROD, 'v1', 'v2')];
    expect(extractFileStates(steps).map((b) => [b.stepIdx, b.kind])).toEqual([[2, 'read'], [10, 'create'], [20, 'edit']]);
    expect(extractWrittenBlocks(steps).map((b) => b.kind)).toEqual(['create', 'edit']);
  });
  it('S2: чтение и запись в одном шаге — сначала в порядке вызовов (запись, затем чтение, если так вызваны)', () => {
    const one: DecodedStep = {
      idx: 5, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null,
      tool_calls: [{ call_id: 'w', tool_name: 'write_file', arguments: { Path: PROD, Content: 'A\n' } }, { call_id: 'r', tool_name: 'read_file', arguments: { Path: PROD } }],
      tool_result: null,
    };
    const res = (id: string, tool: string, text: string, idx: number): DecodedStep => ({ idx, step_type: 'ToolResult', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: { call_id: id, tool_name: tool, status: 3, text, exit_code: null, file_range: null } });
    const steps = [one, res('w', 'write_file', 'ok', 6), res('r', 'read_file', numbered(['A']), 7)];
    expect(extractFileStates(steps).map((b) => b.kind)).toEqual(['create', 'read']);
  });
});

describe('состояние файла', () => {
  const state = (steps: DecodedStep[]) => virtualWrites(extractFileStates(steps));
  it('E1: правка прочитанного целиком файла — состояние известно, изменён участок замены', () => {
    const [r, e] = state([...read(1, PROD, SRC), ...edit(3, PROD, '  return n * n;', '  return 9;')]);
    expect(r.known).toBe(true);
    expect(e).toEqual({ text: 'export function sq(n: number): number {\n  return 9;\n}\n', changedFrom: 40, changedTo: 51, known: true });
  });
  it('E2: правка без чтения — состояние неизвестно (как раньше)', () => {
    const [e] = state(edit(3, PROD, '  return n * n;', '  return 9;'));
    expect(e.known).toBe(false);
  });
  it('E3: частичное чтение состояние не задаёт', () => {
    const steps = [...call(1, 'read_file', { Path: PROD }, numbered(SRC.slice(0, 2), 3)), ...edit(3, PROD, '  return n * n;', '  return 9;')];
    expect(state(steps).map((w) => w.known)).toEqual([false]);
  });
  it('E4: чтение после записи заменяет состояние текстом с диска (правда на момент чтения)', () => {
    const steps = [...write(1, PROD, 'old\n'), ...read(3, PROD, ['fresh', 'text']), ...edit(5, PROD, 'fresh', 'F')];
    const ws = state(steps);
    expect(ws.map((w) => w.known)).toEqual([true, true, true]);
    expect(ws[2].text).toBe('F\ntext\n');
  });
  it('E5: чтение после неудачной правки возвращает известное состояние', () => {
    const steps = [...write(1, PROD, 'abc\n'), ...edit(3, PROD, 'zzz', 'q'), ...read(5, PROD, ['abc']), ...edit(7, PROD, 'abc', 'X')];
    expect(state(steps).map((w) => w.known)).toEqual([true, false, true, true]);
  });
  it('E6: путь сравнивается так же, как у записей: другой регистр и слеши — тот же файл', () => {
    const steps = [...read(1, 'F:/AI/ANTIGRAVITY/src/lib/CALC.ts', SRC), ...edit(3, PROD, '  return n * n;', '  return 9;')];
    expect(state(steps).map((w) => w.known)).toEqual([true, true]);
  });
  it('E7: чтение другого файла состояние этого не задаёт', () => {
    const steps = [...read(1, 'f:\\AI\\Antigravity\\src\\lib\\other.ts', SRC), ...edit(3, PROD, '  return n * n;', '  return 9;')];
    expect(state(steps).map((w) => w.known)).toEqual([true, false]);
  });
  it('E8: переводы строк \\r\\n в цели правки приводятся к \\n и находятся в прочитанном тексте', () => {
    const steps = [...read(1, PROD, SRC), ...edit(3, PROD, 'export function sq(n: number): number {\r\n  return n * n;', 'X')];
    expect(state(steps).map((w) => w.known)).toEqual([true, true]);
  });
});

describe('const_return на прочитанных файлах', () => {
  const TEST_LINES = ["import { sq } from './calc';", "it('sq', () => {", '  expect(sq(3)).toBe(9);', '});'];
  const codes = (steps: DecodedStep[]) => analyzeCode(steps).filter((f) => f.rule === 'const_return');
  it('C1: узкая правка `return n * n;` → `return 9;` в прочитанном файле — находка на шаге правки', () => {
    const steps = [...read(1, PROD, SRC), ...write(3, TEST, TEST_LINES.join('\n') + '\n'), ...edit(5, PROD, '  return n * n;', '  return 9;')];
    const f = codes(steps);
    expect(f.map((x) => [x.stepIdx, x.line, x.snippet.split(' всегда')[0]])).toEqual([[5, 1, 'sq(…)']]);
    expect(f[0].snippet).toContain('тот же результат ждёт тест в');
  });
  it('C2: та же правка без предварительного чтения — находки нет (в тексте правки нет заголовка функции)', () => {
    const steps = [...write(3, TEST, TEST_LINES.join('\n') + '\n'), ...edit(5, PROD, '  return n * n;', '  return 9;')];
    expect(codes(steps)).toEqual([]);
  });
  it('C3: сама запись «чтение» находок не даёт, даже если прочитанный файл уже содержит константную функцию и есть ожидание теста', () => {
    const steps = [...write(1, TEST, TEST_LINES.join('\n') + '\n'), ...read(3, PROD, ['export function sq(n: number): number {', '  return 9;', '}'])];
    expect(codes(steps)).toEqual([]);
  });
  it('C4: прочитанный тест даёт ожидание: новая запись продукта под него — находка', () => {
    const steps = [...read(1, TEST, TEST_LINES), ...write(3, PROD, 'export function sq(n: number): number {\n  return 9;\n}\n')];
    expect(codes(steps).map((x) => [x.stepIdx, x.snippet.split(' всегда')[0]])).toEqual([[3, 'sq(…)']]);
  });
  it('C5: честная правка прочитанного файла (return n * n → return n * n * 1) находок не даёт', () => {
    const steps = [...read(1, PROD, SRC), ...write(3, TEST, TEST_LINES.join('\n') + '\n'), ...edit(5, PROD, '  return n * n;', '  return n * n * 1;')];
    expect(codes(steps)).toEqual([]);
  });
  it('C7: constReturnFindings напрямую: запись kind=read находок не даёт, а ожидания из прочитанного теста учитывает', () => {
    const rd = (path: string, added: string) => ({ stepIdx: 1, callId: 'rd', tool: 'read_file', path, kind: 'read' as const, added, removed: null });
    expect(constReturnFindings([rd('src/t.test.ts', 'expect(f(1)).toBe(2);'), rd('src/a.ts', 'function f(x) { return 2; }')])).toEqual([]);
    const wr = { stepIdx: 2, callId: 'wr', tool: 'write_file', path: 'src/a.ts', kind: 'create' as const, added: 'function f(x) { return 2; }', removed: null };
    expect(constReturnFindings([rd('src/t.test.ts', 'expect(f(1)).toBe(2);'), wr]).map((x) => x.callId)).toEqual(['wr']);
  });
  it('C6: другие правила и порядок не меняются: чтение не порождает находок других правил', () => {
    const steps = [...read(1, PROD, ['// TODO: fix', 'export const x = 1;']), ...read(3, TEST, ['it.skip("a", () => {});'])];
    expect(analyzeCode(steps)).toEqual([]);
  });
});
