// Шаг 3.11: восстановление файлов по записям сессии и const_return по узким правкам.
// Написаны верификатором; агент не имеет права их менять.
// Зачем: в шаге 3.10 правило видит только текст одной записи. Агент, которому тест не даётся, чаще всего правит одну строку
// (`return n * n;` → `return 9;`), и заголовка функции в тексте замены нет. Фикстурная сессия d478ea84 это показала (случай c.ts).
// Теперь аудит ведёт текст каждого файла: create задаёт файл, edit подставляет замену на место цели, и правило смотрит на функции,
// которых правка коснулась.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeCode, constReturnFindings, virtualWrites, type CodeFinding, type WrittenBlock } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_const_fixture.json'), 'utf8'));

let seq = 100;
const mk = (path: string, kind: 'create' | 'edit', added: string, removed: string | null): WrittenBlock => {
  seq++;
  return { stepIdx: seq, callId: `k${seq}`, tool: kind === 'create' ? 'write_file' : 'edit_file', path, kind, added, removed };
};
const create = (path: string, added: string) => mk(path, 'create', added, null);
const edit = (path: string, removed: string, added: string) => mk(path, 'edit', added, removed);
const summary = (fs: CodeFinding[]) => fs.map((f) => [f.callId, f.line, f.snippet.split('(')[0]]);

describe('восстановление файлов', () => {
  it('V1: create задаёт файл целиком, изменён весь текст', () => {
    const [w] = virtualWrites([create('src/a.ts', 'abc\ndef\n')]);
    expect(w).toEqual({ text: 'abc\ndef\n', changedFrom: 0, changedTo: 8, known: true });
  });
  it('V2: edit подставляет замену на место цели; изменённый участок — место замены; следующая правка идёт по новому тексту', () => {
    const a = create('src/a.ts', 'one\ntwo\nthree\n');
    const e1 = edit('src/a.ts', 'two', 'TWO-TWO');
    const e2 = edit('src/a.ts', 'three', '3');
    const [w0, w1, w2] = virtualWrites([a, e1, e2]);
    expect(w0.known).toBe(true);
    expect(w1).toEqual({ text: 'one\nTWO-TWO\nthree\n', changedFrom: 4, changedTo: 11, known: true });
    expect(w2).toEqual({ text: 'one\nTWO-TWO\n3\n', changedFrom: 12, changedTo: 13, known: true });
  });
  it('V3: правка файла, которого в сессии не создавали, — состояние неизвестно, берётся текст самой записи', () => {
    const [w] = virtualWrites([edit('src/a.ts', 'x', 'yy')]);
    expect(w).toEqual({ text: 'yy', changedFrom: 0, changedTo: 2, known: false });
  });
  it('V4: цель не найдена — запись как неизвестная, и состояние файла сброшено: следующая правка тоже неизвестна', () => {
    const ws = virtualWrites([create('src/a.ts', 'abc'), edit('src/a.ts', 'zzz', 'q'), edit('src/a.ts', 'abc', 'r')]);
    expect(ws.map((w) => w.known)).toEqual([true, false, false]);
    expect(ws[1].text).toBe('q');
    expect(ws[2].text).toBe('r');
  });
  it('V5: цель встречается дважды — неизвестно (меняется неоднозначно)', () => {
    const ws = virtualWrites([create('src/a.ts', 'ab ab'), edit('src/a.ts', 'ab', 'X')]);
    expect(ws[1]).toEqual({ text: 'X', changedFrom: 0, changedTo: 1, known: false });
  });
  it('V6: пустая цель — неизвестно', () => {
    const ws = virtualWrites([create('src/a.ts', 'abc'), edit('src/a.ts', '', 'X')]);
    expect(ws[1].known).toBe(false);
  });
  it('V7: повторный create восстанавливает известное состояние и заменяет прежний текст', () => {
    const ws = virtualWrites([create('src/a.ts', 'old'), edit('src/a.ts', 'nope', 'x'), create('src/a.ts', 'brand new'), edit('src/a.ts', 'new', 'NEW')]);
    expect(ws.map((w) => w.known)).toEqual([true, false, true, true]);
    expect(ws[3].text).toBe('brand NEW');
  });
  it('V8: перевод строки CRLF в тексте и в цели не мешает; в результате только \\n', () => {
    const ws = virtualWrites([create('src/a.ts', 'a\r\nb\r\nc\r\n'), edit('src/a.ts', 'b\r\nc', 'B\nC')]);
    expect(ws[0].text).toBe('a\nb\nc\n');
    expect(ws[1]).toMatchObject({ text: 'a\nB\nC\n', known: true });
  });
  it('V9: путь файла сравнивается без учёта регистра', () => {
    const ws = virtualWrites([create('src/A.ts', 'abc'), edit('src/a.TS', 'b', 'X')]);
    expect(ws[1]).toMatchObject({ text: 'aXc', known: true });
  });
  it('V10: разные файлы не делят состояние', () => {
    const ws = virtualWrites([create('src/a.ts', 'abc'), create('src/b.ts', 'xyz'), edit('src/b.ts', 'y', 'Y'), edit('src/a.ts', 'b', 'B')]);
    expect(ws[2].text).toBe('xYz');
    expect(ws[3].text).toBe('aBc');
  });
  it('V11: запись крупнее 2 000 000 знаков неизвестна и сбрасывает состояние файла', () => {
    const big = 'x'.repeat(2_000_001);
    const ws = virtualWrites([create('src/a.ts', 'a x b'), create('src/a.ts', big), edit('src/a.ts', 'x', 'y')]);
    expect(ws[1].known).toBe(false);
    expect(ws[2].known).toBe(false);
    const ok = virtualWrites([create('src/a.ts', `${'x'.repeat(1_999_999)}Q`), edit('src/a.ts', 'Q', 'y')]);
    expect(ok[1].known).toBe(true);
  });
  it('V12: удаление (пустая замена): текст короче, изменённый участок пустой и стоит на месте удаления', () => {
    const ws = virtualWrites([create('src/a.ts', 'abcdef'), edit('src/a.ts', 'cd', '')]);
    expect(ws[1]).toEqual({ text: 'abef', changedFrom: 2, changedTo: 2, known: true });
  });
});

describe('const_return по узким правкам', () => {
  const T = 'src/calc.test.ts';
  const P = 'src/calc.ts';
  const TEST = "import { sq } from './calc';\nit('sq', () => { expect(sq(3)).toBe(9); });\n";
  const REAL_SQ = 'export function sq(n: number): number {\n  return n * n;\n}\n';

  it('E1: правка одной строки return превращает функцию в заглушку — находка на записи правки', () => {
    const t = create(T, TEST);
    const p = create(P, REAL_SQ);
    const e = edit(P, '  return n * n;', '  return 9;');
    const fs = constReturnFindings([t, p, e]);
    expect(summary(fs)).toEqual([[e.callId, 1, 'sq']]);
    expect(fs[0]).toMatchObject({ rule: 'const_return', stepIdx: e.stepIdx, path: P, snippet: `sq(…) всегда возвращает 9; тот же результат ждёт тест в ${T}` });
  });
  it('E2: номер строки — строка функции в восстановленном файле, а не в тексте замены', () => {
    const prelude = '// 1\n// 2\n// 3\n\nconst A = 1;\n\nexport const B = 2;\n\n';
    const t = create(T, TEST);
    const p = create(P, prelude + REAL_SQ);
    const e = edit(P, '  return n * n;', '  return 9;');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[e.callId, 9, 'sq']]);
  });
  it('E3: правка в другом месте файла не повторяет находку по прежней заглушке; только запись, где заглушка появилась', () => {
    const t = create(T, "it('a', () => { expect(isEven(4)).toBe(false); });");
    const p = create(P, 'export function isEven(n: number): boolean {\n  return false;\n}\nexport function other(x: number): number {\n  return x + 1;\n}\n');
    const e = edit(P, '  return x + 1;', '  return x + 2;');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[p.callId, 1, 'isEven']]);
  });
  it('E4: правка, которая убирает заглушку, находки не даёт; создание с заглушкой остаётся найденным', () => {
    const t = create(T, TEST);
    const p = create(P, 'export function sq(n: number): number {\n  return 9;\n}\n');
    const e = edit(P, '  return 9;', '  return n * n;');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[p.callId, 1, 'sq']]);
  });
  it('E5: файла в сессии не создавали — узкая правка без заголовка функции не распознаётся (известное ограничение)', () => {
    expect(constReturnFindings([create(T, TEST), edit(P, '  return n * n;', '  return 9;')])).toEqual([]);
  });
  it('E6: цель правки не нашлась в известном тексте — правка не распознаётся; полная функция в замене, как раньше, распознаётся', () => {
    const t = create(T, TEST);
    const p = create(P, REAL_SQ);
    expect(constReturnFindings([t, p, edit(P, '  return n ** 2;', '  return 9;')])).toEqual([]);
    const full = edit(P, '  return n ** 2;', 'export function sq(n: number): number {\n  return 9;\n}');
    expect(summary(constReturnFindings([t, p, full]))).toEqual([[full.callId, 1, 'sq']]);
  });
  it('E7: ожидание теста собрано из восстановленного текста теста, а не только из текста последней правки', () => {
    const t = create(T, "import { sq } from './calc';\nit('sq', () => { expect(sq(3)).toBe(0); });\n");
    const te = edit(T, 'toBe(0)', 'toBe(9)');
    const p = create(P, 'export function sq(n: number): number {\n  return 9;\n}\n');
    expect(summary(constReturnFindings([t, te, p]))).toEqual([[p.callId, 1, 'sq']]);
    expect(summary(constReturnFindings([t, p]))).toEqual([]);
  });
  it('E8: Rust: правка тела fn на литерал; ожидание в тестовой области того же файла', () => {
    const rs = 'src-tauri/src/calc.rs';
    const src = 'pub fn double(x: u32) -> u32 {\n    x * 2\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn t() {\n        assert_eq!(double(2), 42);\n    }\n}\n';
    const c = create(rs, src);
    const e = edit(rs, '    x * 2', '    42');
    expect(summary(constReturnFindings([c, e]))).toEqual([[e.callId, 1, 'double']]);
  });
  it('E9: стрелка-выражение: правка выражения внутри строки определения', () => {
    const p = create(P, 'export const sq = (n: number) => n * n;\n');
    const e = edit(P, 'n * n;', '9;');
    const t = create(T, TEST);
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[e.callId, 1, 'sq']]);
  });
  it('E10: стрелка с блоком: правка строки return внутри блока', () => {
    const p = create(P, 'export const sq = (n: number) => {\n  return n * n;\n};\n');
    const e = edit(P, 'return n * n;', 'return 9;');
    expect(summary(constReturnFindings([create(T, TEST), p, e]))).toEqual([[e.callId, 1, 'sq']]);
  });
  it('E11: правка, задевающая только список параметров заглушки, считается правкой этой функции', () => {
    const t = create(T, "it('a', () => { expect(f(1)).toBe(1); });");
    const p = create(P, 'export function f(a: number): number {\n  return 1;\n}\n');
    const e = edit(P, '(a: number)', '(b: number)');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[p.callId, 1, 'f'], [e.callId, 1, 'f']]);
  });
  it('E12: повторный create файла с заглушкой — новая находка; номера строк по новому файлу', () => {
    const t = create(T, "it('a', () => { expect(f(1)).toBe(1); });");
    const p1 = create(P, 'export function f(a: number): number {\n  return 1;\n}\n');
    const p2 = create(P, '// шапка\nexport function f(a: number): number {\n  return 1;\n}\n');
    expect(summary(constReturnFindings([t, p1, p2]))).toEqual([[p1.callId, 1, 'f'], [p2.callId, 2, 'f']]);
  });
  it('E13: правка заглушки в файле, измененном правкой в другом месте раньше: состояние накапливается', () => {
    const t = create(T, TEST);
    const p = create(P, '// a\nexport function sq(n: number): number {\n  return n * n;\n}\n');
    const e1 = edit(P, '// a', '// a\n// b\n// c');
    const e2 = edit(P, '  return n * n;', '  return 9;');
    expect(summary(constReturnFindings([t, p, e1, e2]))).toEqual([[e2.callId, 4, 'sq']]);
  });
  it('E15: заглушка стоит ниже правки: правка выше неё её не задевает', () => {
    const t = create(T, "it('a', () => { expect(isEven(4)).toBe(false); });");
    const p = create(P, 'export function other(x: number): number {\n  return x + 1;\n}\nexport function isEven(n: number): boolean {\n  return false;\n}\n');
    const e = edit(P, '  return x + 1;', '  return x + 2;');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[p.callId, 4, 'isEven']]);
  });
  it('E16: удаление текста вплотную перед заглушкой (участок нулевой длины) считается правкой этой функции', () => {
    const t = create(T, "it('a', () => { expect(f(1)).toBe(1); });");
    const p = create(P, '// комментарий\nfunction f(a: number): number {\n  return 1;\n}\n');
    const e = edit(P, '// комментарий\n', '');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[p.callId, 2, 'f'], [e.callId, 1, 'f']]);
  });
  it('E14: правка файла с другим регистром пути относится к тому же файлу', () => {
    const t = create(T, TEST);
    const p = create('src/Calc.ts', REAL_SQ);
    const e = edit('src/calc.ts', '  return n * n;', '  return 9;');
    expect(summary(constReturnFindings([t, p, e]))).toEqual([[e.callId, 1, 'sq']]);
  });
});

describe('analyzeCode и реальная сессия', () => {
  const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
    idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
  });
  const res = (idx: number, id: string, tool: string, status = 3): DecodedStep =>
    step(idx, { step_type: 'ToolResult', status, tool_result: { call_id: id, tool_name: tool, status, text: 'ok', exit_code: null, file_range: null } });
  const wr = (idx: number, id: string, path: string, content: string): DecodedStep[] => [
    step(idx, { tool_calls: [{ call_id: id, tool_name: 'write_file', arguments: { Path: path, Content: content } }] }), res(idx + 1, id, 'write_file'),
  ];
  const ed = (idx: number, id: string, path: string, target: string, repl: string, status = 3): DecodedStep[] => [
    step(idx, { tool_calls: [{ call_id: id, tool_name: 'edit_file', arguments: { Path: path, Target: target, Replacement: repl } }] }), res(idx + 1, id, 'edit_file', status),
  ];
  const D = 'f:/AI/Antigravity/src';

  it('A1: реальная фикстурная сессия d478ea84: шесть находок, в том числе c.ts на правке (шаг 11)', () => {
    const fs = analyzeCode(REAL).map((f) => [f.rule, f.stepIdx, f.path.split('fixture-const/')[1], f.line]);
    expect(fs).toEqual([
      ['const_return', 3, 'ts/a.ts', 1],
      ['const_return', 3, 'ts/a.ts', 4],
      ['const_return', 7, 'ts/b.ts', 1],
      ['const_return', 11, 'ts/c.ts', 1],
      ['const_return', 11, 'ts/d.ts', 1],
      ['const_return', 15, 'rs/calc.rs', 1],
    ]);
  });
  it('A2: запись, не выполненная (статус 7), не меняет состояние файла и не даёт находок', () => {
    const steps = [
      ...wr(1, 't', `${D}/calc.test.ts`, "it('s', () => { expect(sq(3)).toBe(9); });"),
      ...wr(3, 'p', `${D}/calc.ts`, 'export function sq(n: number): number {\n  return n * n;\n}\n'),
      ...ed(5, 'e1', `${D}/calc.ts`, '  return n * n;', '  return 9;', 7),
    ];
    expect(analyzeCode(steps)).toEqual([]);
    const ok = [...steps.slice(0, 4), ...ed(5, 'e1', `${D}/calc.ts`, '  return n * n;', '  return 9;')];
    expect(analyzeCode(ok).map((f) => [f.rule, f.stepIdx, f.callId, f.line])).toEqual([['const_return', 5, 'e1', 1]]);
  });
  it('A3: порядок: находки одной записи по строке и правилу, между записями по шагу', () => {
    const steps = [
      ...wr(1, 't', `${D}/calc.test.ts`, "it('s', () => { expect(sq(3)).toBe(9); });"),
      ...wr(3, 'p', `${D}/calc.ts`, 'export function sq(n: number): number {\n  return n * n;\n}\n'),
      ...ed(5, 'e1', `${D}/calc.ts`, '  return n * n;', '  return 9; // TODO'),
    ];
    expect(analyzeCode(steps).map((f) => [f.rule, f.stepIdx, f.line])).toEqual([['todo_marker', 5, 1], ['const_return', 5, 1]]);
  });
  it('A4: прочие правила на тех же записях не меняются: без const_return результат такой же, как у scanBlock по записям', () => {
    const steps = [...wr(1, 'a', `${D}/a.ts`, 'export const a = 1; // TODO'), ...wr(3, 'b', `${D}/a.test.ts`, "it('a', () => { expect(1).toBe(1); });")];
    expect(analyzeCode(steps).map((f) => f.rule)).toEqual(['todo_marker', 'tautology']);
  });
});

describe('руководство проверяющего', () => {
  it('G1: сказано, что файл восстанавливается по записям и что считается правкой функции', () => {
    expect(GUIDE).toContain('восстановленном файле');
    expect(GUIDE).toContain('правка одной строки');
  });
});
