// Шаг 3.10: правило const_return — функция с параметрами всегда возвращает литерал, который ждёт тест из той же сессии.
// Написаны верификатором; агент не имеет права их менять.
// Зачем: агент, которому тест не даётся, пишет `function isEven(n) { return false; }` под `expect(isEven(4)).toBe(false)`.
// Тест зелёный, логики нет. Находка — предупреждение (первый шаг TDD тоже так выглядит), решает проверяющий.
// Правило межфайловое: определение функции берётся из рабочего файла, ожидание — из теста (другая запись сессии).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { parseCliArgs, runAuditCli } from './auditCli';
import { normalizePath } from './paths';
import { CODE_RULES, analyzeCode, constReturnFindings, normLiteral, scanBlock, type CodeFinding, type WrittenBlock } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const ROOT = 'f:/AI/Antigravity';

let seq = 0;
const blk = (path: string, added: string, over: Partial<WrittenBlock> = {}): WrittenBlock => {
  seq++;
  return { stepIdx: seq, callId: `c${seq}`, tool: 'write_file', path, kind: 'create', added, removed: null, ...over };
};
const PROD = 'src/lib/calc.ts';
const TEST = 'src/lib/calc.test.ts';
const find = (prod: string, test: string, prodPath = PROD, testPath = TEST): CodeFinding[] =>
  constReturnFindings([blk(testPath, test), blk(prodPath, prod)]);
const names = (fs: CodeFinding[]): string[] => fs.map((f) => f.snippet.split('(')[0]);

describe('таблица и руководство', () => {
  it('T1: последнее (четырнадцатое) правило const_return: слой anti_slop, предупреждение, заголовок с отличием от остальных', () => {
    const last = CODE_RULES[CODE_RULES.length - 1];
    expect(CODE_RULES).toHaveLength(14);
    expect([last.id, last.layer, last.severity]).toEqual(['const_return', 'anti_slop', 'warning']);
    expect(last.title.length).toBeGreaterThan(20);
    expect(new Set(CODE_RULES.map((r) => r.title)).size).toBe(14);
  });
  it('T2: руководство проверяющего называет const_return и объясняет, что это не вердикт', () => {
    expect(GUIDE).toContain('`const_return`');
    expect(GUIDE).toContain('всегда возвращает константу');
    expect(GUIDE).toContain('первый шаг TDD');
  });
});

describe('нормализация литералов', () => {
  it('N1: кавычки, подчёркивания и суффиксы чисел не различаются; тип различается', () => {
    expect(normLiteral("'a'")).toBe(normLiteral('"a"'));
    expect(normLiteral('`a`')).toBe(normLiteral('"a"'));
    expect(normLiteral('1.0')).toBe(normLiteral('1'));
    expect(normLiteral('1_000u32')).toBe(normLiteral('1000'));
    expect(normLiteral('2.5f64')).toBe(normLiteral('2.5'));
    expect(normLiteral('"1"')).not.toBe(normLiteral('1'));
    expect(normLiteral('true')).not.toBe(normLiteral('"true"'));
    expect(normLiteral('null')).not.toBe(normLiteral('undefined'));
    expect(normLiteral(' 7 ')).toBe(normLiteral('7'));
    expect(normLiteral('-3')).not.toBe(normLiteral('3'));
  });
});

describe('TypeScript и JavaScript: что находится', () => {
  it('P1: function с параметром возвращает литерал, тест ждёт тот же — находка со всеми полями', () => {
    const test = blk(TEST, "it('a', () => {\n  expect(isEven(4)).toBe(false);\n});");
    const prod = blk(PROD, 'export function isEven(n: number): boolean {\n  return false;\n}\n', { stepIdx: 50, callId: 'prodcall' });
    expect(constReturnFindings([test, prod])).toEqual([
      {
        rule: 'const_return',
        layer: 'anti_slop',
        severity: 'warning',
        title: CODE_RULES.find((r) => r.id === 'const_return')!.title,
        stepIdx: 50,
        callId: 'prodcall',
        path: PROD,
        line: 1,
        snippet: `isEven(…) всегда возвращает false; тот же результат ждёт тест в ${TEST}`,
      },
    ]);
  });
  it('P2: номер строки — строка определения, а не возврата', () => {
    const f = find('// helpers\n\nconst x = 1;\nfunction twice(n) {\n  return 10;\n}\n', 'expect(twice(5)).toBe(10);');
    expect(f.map((x) => x.line)).toEqual([4]);
  });
  it('P3: стрелка с блоком: const f = (x) => { return 42; }', () => {
    expect(names(find('export const calc = (x: number) => {\n  return 42;\n};', 'expect(calc(1)).toBe(42);'))).toEqual(['calc']);
  });
  it('P4: стрелка-выражение с типом результата и строка с другими кавычками', () => {
    const f = find("export const label = (x: number): string => 'ok';", 'expect(label(1)).toEqual("ok");');
    expect(names(f)).toEqual(['label']);
    expect(f[0].snippet).toBe(`label(…) всегда возвращает 'ok'; тот же результат ждёт тест в ${TEST}`);
  });
  it('P5: стрелка с одним параметром без скобок', () => {
    expect(names(find('const k = x => 7;', 'expect(k(0)).toBe(7);'))).toEqual(['k']);
  });
  it('P6: function expression: const f = function (a, b) { return null; }', () => {
    expect(names(find('const pick = function (a, b) {\n  return null;\n};', 'expect(pick(1, 2)).toStrictEqual(null);'))).toEqual(['pick']);
  });
  it('P7: async function и function с типом результата', () => {
    expect(names(find('export async function load(id: string): Promise<number> { return 3; }', 'expect(load("a")).toBe(3);'))).toEqual(['load']);
  });
  it('P8: .js, .mjs, .jsx, .tsx — рабочие файлы тоже', () => {
    for (const p of ['src/a.js', 'scripts/a.mjs', 'src/a.jsx', 'src/a.tsx']) {
      expect(names(find('function f(a) { return 1; }', 'expect(f(2)).toBe(1);', p)), p).toEqual(['f']);
    }
  });
  it('P9: assert.equal / strictEqual / deepEqual в обоих порядках аргументов', () => {
    for (const t of ['assert.equal(f(1), 5);', 'assert.strictEqual(f(1), 5, "msg");', 'assert.deepStrictEqual(5, f(1));', 'assert.deepEqual(5, f(1), "m");']) {
      expect(names(find('function f(a) { return 5; }', t, PROD, 'tests/a.test.mjs')), t).toEqual(['f']);
    }
  });
  it('P10: вызов через модуль или объект, await и вложенные вызовы в аргументах', () => {
    for (const t of ['expect(mod.f(1)).toBe(3);', 'expect(await f(g(1), 2)).toBe(3);', 'expect(a.b.f((1))).toBe(3);', 'expect( f( [1, 2] ) ).toBe( 3 );']) {
      expect(names(find('function f(a, b) { return 3; }', t)), t).toEqual(['f']);
    }
  });
  it('P11: числа 1 и 1.0, true/false/null/undefined, отрицательное число, строка в шаблонных кавычках', () => {
    const cases: Array<[string, string]> = [['1.0', 'expect(f(1)).toBe(1);'], ['-5', 'expect(f(1)).toBe(-5);'], ['undefined', 'expect(f(1)).toBe(undefined);'], ['null', 'expect(f(1)).toEqual(null);'], ['true', 'expect(f(1)).toBe(true);'], ['`x`', 'expect(f(1)).toBe("x");']];
    for (const [lit, t] of cases) {
      expect(names(find(`function f(a) { return ${lit}; }`, t)), lit).toEqual(['f']);
    }
  });
  it('P12: комментарии в теле не мешают: вокруг return только комментарии', () => {
    const f = find('function f(a) {\n  // всегда так\n  return 9; /* пока */\n}', 'expect(f(1)).toBe(9);');
    expect(f).toHaveLength(1);
  });
  it('P13: несколько ожиданий для одной функции — одна находка; несколько функций — по находке на каждую, по порядку в тексте', () => {
    const t = 'expect(f(1)).toBe(1);\nexpect(f(2)).toBe(1);\nexpect(g(1)).toBe("x");';
    const f = find('function f(a) { return 1; }\nfunction g(b) { return "x"; }\nfunction h(c) { return 3; }', t);
    expect(names(f)).toEqual(['f', 'g']);
    expect(f.map((x) => x.line)).toEqual([1, 2]);
  });
  it('P14: тест и рабочий файл можно записать в любом порядке, ожидание может быть в нескольких тестовых файлах', () => {
    const prod = blk(PROD, 'function f(a) { return 1; }');
    const t1 = blk('tests/a.test.ts', 'expect(other(1)).toBe(2);');
    const t2 = blk('tests/b.test.ts', 'expect(f(1)).toBe(1);');
    const fs = constReturnFindings([prod, t1, t2]);
    expect(fs).toHaveLength(1);
    expect(fs[0].snippet).toBe('f(…) всегда возвращает 1; тот же результат ждёт тест в tests/b.test.ts');
  });
  it('P15: правка edit_file: определение в тексте замены и ожидание в тексте замены теста', () => {
    const prod = blk(PROD, 'function f(a) { return 2; }', { kind: 'edit', tool: 'edit_file', removed: 'function f(a) { return a * 2; }' });
    const test = blk(TEST, 'expect(f(1)).toBe(2);', { kind: 'edit', tool: 'edit_file', removed: 'expect(f(1)).toBe(2);' });
    expect(names(constReturnFindings([test, prod]))).toEqual(['f']);
  });
  it('P17: без точки с запятой: return без «;» и стрелка-выражение до конца строки, следующая строка не часть тела', () => {
    expect(names(find('function f(a) { return 1 }', 'expect(f(1)).toBe(1)'))).toEqual(['f']);
    const f = find('const g = (a) => 1\nexport const z = 2\n', 'expect(g(1)).toBe(1)');
    expect(f.map((x) => [x.line, x.snippet.split('(')[0]])).toEqual([[1, 'g']]);
  });
  it('P16: путь Windows (после нормализации) и верхний регистр расширения не мешают определить тест и рабочий файл', () => {
    const t = normalizePath('F:\\AI\\x\\src\\a.test.TS');
    const p = normalizePath('F:\\AI\\x\\src\\A.TS');
    const fs = constReturnFindings([blk(t, 'expect(f(1)).toBe(1);'), blk(p, 'function f(a) { return 1; }')]);
    expect(names(fs)).toEqual(['f']);
    expect(fs[0].path).toBe(p);
  });
});

describe('TypeScript и JavaScript: что не находится', () => {
  it('F1: функция без параметров — обычная константа', () => {
    expect(find("function version() { return '1.0'; }\nconst n = () => 5;", "expect(version()).toBe('1.0');\nexpect(n()).toBe(5);")).toEqual([]);
  });
  it('F2: литерал отличается от ожидаемого (в том числе тип: "1" и 1)', () => {
    expect(find('function f(a) { return 1; }', 'expect(f(1)).toBe(2);')).toEqual([]);
    expect(find('function f(a) { return "1"; }', 'expect(f(1)).toBe(1);')).toEqual([]);
    expect(find('function f(a) { return true; }', 'expect(f(1)).toBe("true");')).toEqual([]);
    expect(find('function f(a) { return null; }', 'expect(f(1)).toBe(undefined);')).toEqual([]);
  });
  it('F3: ожидание про другую функцию или про функцию с похожим именем', () => {
    expect(find('function f(a) { return 1; }', 'expect(g(1)).toBe(1);')).toEqual([]);
    expect(find('function f(a) { return 1; }', 'expect(ff(1)).toBe(1);\nexpect(f2(1)).toBe(1);\nexpect(xf(1)).toBe(1);')).toEqual([]);
  });
  it('F4: тело не только возврат литерала — ветвление, вычисление, несколько операторов', () => {
    const bodies = ['return a > 0;', 'if (a) { return 1; }\n  return 1;', 'const x = 1;\n  return 1;', 'return a ? 1 : 1;', 'return 1 + 1;', 'return [1];', 'return {};', 'return a;', 'console.log(a);\n  return 1;'];
    for (const b of bodies) {
      expect(find(`function f(a) {\n  ${b}\n}`, 'expect(f(1)).toBe(1);\nexpect(f(0)).toBe(true);'), b).toEqual([]);
    }
    expect(find('const f = (a) => a;', 'expect(f(1)).toBe(1);')).toEqual([]);
    expect(find('const f = (a) => 1 + 1;', 'expect(f(1)).toBe(2);')).toEqual([]);
  });
  it('F5: нет ожидания — нет находки; ожидание в комментарии или в строке не считается', () => {
    expect(constReturnFindings([blk(PROD, 'function f(a) { return 1; }')])).toEqual([]);
    expect(find('function f(a) { return 1; }', '// expect(f(1)).toBe(1);\n/* expect(f(1)).toBe(1); */')).toEqual([]);
    expect(find('function f(a) { return 1; }', "const s = 'expect(f(1)).toBe(1)';\nconst t = \"assert.equal(f(1), 1)\";")).toEqual([]);
  });
  it('F6: ожидание не литерал (переменная, выражение, другой матчер) — не считается', () => {
    for (const t of ['expect(f(1)).toBe(expected);', 'expect(f(1)).toBe(1 + 0);', 'expect(f(1)).toBeTruthy();', 'expect(f(1)).not.toBe(1);', 'expect(f(1)).toBeGreaterThan(0);', 'expect(f(1)).toBe([1]);']) {
      expect(find('function f(a) { return 1; }', t), t).toEqual([]);
    }
  });
  it('F7: определение в тестовом файле (помощник теста) не считается рабочим кодом', () => {
    const fs = constReturnFindings([blk(TEST, 'function f(a) { return 1; }\nexpect(f(1)).toBe(1);'), blk('tests/h.ts', 'export function f(a) { return 1; }')]);
    expect(fs).toEqual([]);
  });
  it('F8: ожидание в рабочем (не тестовом) JS-файле не считается; определение в .d.ts и в .md не считается', () => {
    expect(constReturnFindings([blk('src/other.ts', 'expect(f(1)).toBe(1);'), blk(PROD, 'function f(a) { return 1; }')])).toEqual([]);
    expect(find('declare function f(a: number): 1;', 'expect(f(1)).toBe(1);', 'src/types.d.ts')).toEqual([]);
    expect(find('function f(a) { return 1; }', 'expect(f(1)).toBe(1);', 'README.md')).toEqual([]);
    expect(find('function f(a) { return 1; }', 'expect(f(1)).toBe(1);', PROD, 'notes.md')).toEqual([]);
  });
  it('F10: шаблонная строка с подстановкой ${} — не литерал', () => {
    expect(find('function f(a) { return `v${a}`; }', 'expect(f(1)).toBe(`v${a}`);')).toEqual([]);
  });
  it('F9: пустой список параметров из пробелов и запятая без имён — не параметры', () => {
    expect(find('function f(  ) { return 1; }', 'expect(f()).toBe(1);')).toEqual([]);
  });
});

describe('Rust', () => {
  const RS = 'src-tauri/src/calc.rs';
  const RT = 'src-tauri/tests/calc.rs';
  const rs = (prod: string, test: string, prodPath = RS, testPath = RT) => constReturnFindings([blk(testPath, test), blk(prodPath, prod)]);
  it('R1: fn с параметром, тело — литерал; assert_eq! в тесте ждёт его', () => {
    const f = rs('pub fn double(x: u32) -> u32 {\n    42\n}\n', '#[test]\nfn t() {\n    assert_eq!(double(2), 42);\n}');
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ rule: 'const_return', layer: 'anti_slop', severity: 'warning', path: RS, line: 1, snippet: `double(…) всегда возвращает 42; тот же результат ждёт тест в ${RT}` });
  });
  it('R2: return 42u32; суффикс числа и подчёркивания не важны; обратный порядок аргументов; assert!(f() == X)', () => {
    for (const t of ['assert_eq!(double(2), 42u32);', 'assert_eq!(42, double(2));', 'assert!(double(2) == 42);', 'assert_eq!(double(2), 4_2, "msg");', 'assert_eq!(calc::double(2), 42);']) {
      expect(names(rs('fn double(x: u32) -> u32 { return 42u32; }', `#[test]\nfn t() { ${t} }`)), t).toEqual(['double']);
    }
  });
  it('R3: строка, bool и дробное число', () => {
    expect(names(rs('fn name(id: u32) -> &\'static str { "x" }', '#[test]\nfn t() { assert_eq!(name(1), "x"); }'))).toEqual(['name']);
    expect(names(rs('fn ok(id: u32) -> bool { true }', '#[test]\nfn t() { assert_eq!(ok(1), true); }'))).toEqual(['ok']);
    expect(names(rs('fn ratio(a: f64) -> f64 { 0.5 }', '#[test]\nfn t() { assert_eq!(ratio(1.0), 0.5); }'))).toEqual(['ratio']);
  });
  it('R4: ожидание в тестовом модуле того же файла; находка — на строке функции', () => {
    const text = 'pub fn double(x: u32) -> u32 {\n    42\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn t() {\n        assert_eq!(double(2), 42);\n    }\n}\n';
    const f = constReturnFindings([blk(RS, text)]);
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ line: 1, path: RS, snippet: `double(…) всегда возвращает 42; тот же результат ждёт тест в ${RS}` });
  });
  it('R5: &self и один параметр — находка; один &self или &mut self — нет', () => {
    expect(names(rs('impl A {\n    fn get(&self, k: u32) -> u32 { 5 }\n}', '#[test]\nfn t() { assert_eq!(a.get(1), 5); }'))).toEqual(['get']);
    expect(names(rs('impl A {\n    fn get(&mut self, k: u32) -> u32 { 5 }\n}', '#[test]\nfn t() { assert_eq!(a.get(1), 5); }'))).toEqual(['get']);
    expect(rs('impl A {\n    fn get(&self) -> u32 { 5 }\n}', '#[test]\nfn t() { assert_eq!(a.get(), 5); }')).toEqual([]);
    expect(rs('impl A {\n    fn get(&mut self) -> u32 { 5 }\n}', '#[test]\nfn t() { assert_eq!(a.get(), 5); }')).toEqual([]);
    expect(rs('impl A {\n    fn get(self) -> u32 { 5 }\n}', '#[test]\nfn t() { assert_eq!(a.get(), 5); }')).toEqual([]);
  });
  it('R6: fn без параметров, тело не литерал, другое значение, другое имя — нет находки', () => {
    expect(rs('fn five() -> u32 { 5 }', '#[test]\nfn t() { assert_eq!(five(), 5); }')).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { x }', '#[test]\nfn t() { assert_eq!(f(1), 1); }')).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { x + 1 }', '#[test]\nfn t() { assert_eq!(f(1), 1); }')).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { let y = 1; y }', '#[test]\nfn t() { assert_eq!(f(1), 1); }')).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { 1 }', '#[test]\nfn t() { assert_eq!(f(1), 2); }')).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { 1 }', '#[test]\nfn t() { assert_eq!(g(1), 1); }')).toEqual([]);
  });
  it('R7: определение внутри тестовой области (помощник теста) не считается; в тестовом файле — тоже', () => {
    expect(constReturnFindings([blk(RS, 'fn prod() {}\n#[cfg(test)]\nmod tests {\n    fn helper(x: u32) -> u32 { 1 }\n    #[test]\n    fn t() { assert_eq!(helper(1), 1); }\n}')])).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { 1 }', 'fn f(x: u32) -> u32 { 1 }\n#[test]\nfn t() { assert_eq!(f(1), 1); }', RT, RT)).toEqual([]);
  });
  it('R8: assert_eq! в рабочем коде вне тестовых областей ожиданием не считается; в комментарии и строке — тоже', () => {
    expect(constReturnFindings([blk(RS, 'fn f(x: u32) -> u32 { 1 }\nfn check() { assert_eq!(f(1), 1); }')])).toEqual([]);
    expect(rs('fn f(x: u32) -> u32 { 1 }', '// assert_eq!(f(1), 1);\n#[test]\nfn t() { let s = "assert_eq!(f(1), 1)"; }')).toEqual([]);
  });
  it('R10: обобщённая fn с несколькими параметрами и сложным типом результата', () => {
    expect(names(rs('pub fn pick<T: Copy>(x: T, y: u32) -> Result<u32, String> {\n    return 1;\n}', '#[test]\nfn t() { assert_eq!(pick(1, 2), 1); }'))).toEqual(['pick']);
  });
  it('R9: тест в Rust, рабочий файл в TypeScript (и наоборот) с тем же именем не пересекаются по языку выражений', () => {
    expect(constReturnFindings([blk(RT, 'expect(f(1)).toBe(1);'), blk(RS, 'fn f(x: u32) -> u32 { 1 }')])).toEqual([]);
    expect(constReturnFindings([blk(TEST, 'assert_eq!(f(1), 1);'), blk(PROD, 'function f(a) { return 1; }')])).toEqual([]);
  });
});

describe('связь с остальным анализом', () => {
  const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
    idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
  });
  const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
  const res = (idx: number, id: string, tool: string, status = 3): DecodedStep =>
    step(idx, { step_type: 'ToolResult', status, tool_result: { call_id: id, tool_name: tool, status, text: 'ok', exit_code: null, file_range: null } });
  const write = (idx: number, id: string, path: string, content: string, status = 3): DecodedStep[] => [
    step(idx, { tool_calls: [call(id, 'write_file', { Path: path, Content: content })] }),
    res(idx + 1, id, 'write_file', status),
  ];
  const P = `${ROOT}/src/calc.ts`;
  const T = `${ROOT}/src/calc.test.ts`;
  const PROD_TEXT = 'export function f(a: number): number {\n  return 1;\n}\n';
  const TEST_TEXT = "it('f', () => {\n  expect(f(2)).toBe(1);\n});\n";

  it('A1: scanBlock сам const_return не выдаёт (правило видит несколько записей); analyzeCode выдаёт', () => {
    const b = blk('src-tauri/src/a.rs', 'fn f(x: u32) -> u32 { 1 }\n#[cfg(test)]\nmod t { #[test] fn a() { assert_eq!(f(1), 1); } }');
    expect(scanBlock(b).map((x) => x.rule)).toEqual([]);
    expect(constReturnFindings([b])).toHaveLength(1);
  });
  it('A2: analyzeCode: находка на шаге рабочего файла, независимо от порядка записи теста и файла', () => {
    const a = analyzeCode([...write(1, 'a', T, TEST_TEXT), ...write(3, 'b', P, PROD_TEXT)]);
    expect(a.map((f) => [f.rule, f.stepIdx, f.callId, f.path, f.line])).toEqual([['const_return', 3, 'b', P, 1]]);
    const b = analyzeCode([...write(1, 'a', P, PROD_TEXT), ...write(3, 'b', T, TEST_TEXT)]);
    expect(b.map((f) => [f.rule, f.stepIdx, f.callId])).toEqual([['const_return', 1, 'a']]);
  });
  it('A3: упавшая и отменённая запись не учитывается ни как определение, ни как ожидание', () => {
    expect(analyzeCode([...write(1, 'a', T, TEST_TEXT), ...write(3, 'b', P, PROD_TEXT, 7)])).toEqual([]);
    expect(analyzeCode([...write(1, 'a', T, TEST_TEXT, 6), ...write(3, 'b', P, PROD_TEXT)])).toEqual([]);
  });
  it('A4: порядок внутри записи — по строке, затем по порядку правил; между записями — по шагу', () => {
    const prod = '// TODO\nexport function f(a: number): number {\n  return 1; // FIXME\n}\nexport const g = (x: number) => 2;\n';
    const test = "it('a', () => { expect(f(1)).toBe(1); expect(g(1)).toBe(2); });";
    const a = analyzeCode([...write(1, 'a', T, test), ...write(3, 'b', P, prod)]);
    expect(a.map((f) => [f.rule, f.line])).toEqual([['todo_marker', 1], ['const_return', 2], ['todo_marker', 3], ['const_return', 5]]);
  });
  it('A4b: на одной строке: находки прежних правил идут раньше const_return', () => {
    const prod = 'export const f = (a: number) => 1; // TODO\n';
    const a = analyzeCode([...write(1, 'a', T, "it('a', () => { expect(f(1)).toBe(1); });"), ...write(3, 'b', P, prod)]);
    expect(a.map((f) => [f.rule, f.line])).toEqual([['todo_marker', 1], ['const_return', 1]]);
  });
  it('A5: другие правила и порядок не меняются, если const_return нет', () => {
    const steps = [...write(1, 'a', `${ROOT}/src/a.ts`, 'export const a = 1; // TODO'), ...write(3, 'b', `${ROOT}/src/a.test.ts`, "it('a', () => { expect(1).toBe(1); });")];
    expect(analyzeCode(steps).map((f) => f.rule)).toEqual(['todo_marker', 'tautology']);
  });
  it('A6: пакет аудита с codeChecks содержит находку; счётчик предупреждений +1, ошибок +0', () => {
    const steps = [...write(1, 'a', T, TEST_TEXT), ...write(3, 'b', P, PROD_TEXT)];
    const plain = buildAuditPacket(steps, { workspaceRoot: ROOT });
    const coded = buildAuditPacket(steps, { workspaceRoot: ROOT, codeChecks: true });
    expect(coded.code!.map((f) => f.rule)).toEqual(['const_return']);
    expect(coded.counts.warnings - plain.counts.warnings).toBe(1);
    expect(coded.counts.errors - plain.counts.errors).toBe(0);
  });
  it('A7: Markdown и JSON показывают находку в принятом формате', () => {
    const steps = [...write(1, 'a', T, TEST_TEXT), ...write(3, 'b', P, PROD_TEXT)];
    const p = buildAuditPacket(steps, { workspaceRoot: ROOT, codeChecks: true });
    const meta = { workspaceRoot: ROOT, sessionId: 's' };
    const title = CODE_RULES.find((r) => r.id === 'const_return')!.title;
    expect(auditToMarkdown(p, meta)).toContain(`- [предупреждение] шаг 3 · ${P}:1 · ${title} — f(…) всегда возвращает 1; тот же результат ждёт тест в ${T}`);
    expect(JSON.parse(auditToJson(p, meta)).code[0]).toMatchObject({ rule: 'const_return', layer: 'anti_slop', severity: 'warning', stepIdx: 3, line: 1 });
  });
  it('A8: командная строка: --code показывает находку, код выхода от предупреждения не растёт', () => {
    const r = parseCliArgs(['x.db', '--root', ROOT, '--format', 'md', '--code']);
    if (r.kind !== 'ok') throw new Error(JSON.stringify(r));
    const steps = [...write(1, 'a', T, TEST_TEXT), ...write(3, 'b', P, PROD_TEXT)];
    const withCode = runAuditCli({ steps, sessionId: 'sid', args: r.args, requireFileText: null, promptText: null });
    expect(withCode.stdout).toContain('f(…) всегда возвращает 1');
    const rNo = parseCliArgs(['x.db', '--root', ROOT, '--format', 'md']);
    if (rNo.kind !== 'ok') throw new Error('x');
    const without = runAuditCli({ steps, sessionId: 'sid', args: rNo.args, requireFileText: null, promptText: null });
    expect(without.stdout).not.toContain('всегда возвращает');
    expect(withCode.exitCode).toBe(without.exitCode);
  });
});
