// Шаг 3.9: тесты внутри исходников Rust (#[cfg(test)] mod tests, #[test] fn в файле под src/).
// Написаны верификатором; агент не имеет права их менять. Раньше тестовые правила (тавтология, пустой тест, ослабление проверок)
// применялись только к файлам из tests/ и *_test.rs, а `assert!(true)` в тестовом модуле src/engine/db_reader.rs оставался незамеченным.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { analyzeCode, rustTestRegions, scanBlock, type CodeFinding, type CodeRuleId, type WrittenBlock } from './codeLayers';

const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const SRC = 'f:/AI/Antigravity/src-tauri/src/engine/db_reader.rs';
const create = (path: string, added: string): WrittenBlock => ({ stepIdx: 1, callId: 'c1', tool: 'write_file', path, kind: 'create', added, removed: null });
const edit = (path: string, removed: string, added: string): WrittenBlock => ({ stepIdx: 1, callId: 'c1', tool: 'edit_file', path, kind: 'edit', added, removed });
const rules = (fs: CodeFinding[]): CodeRuleId[] => fs.map((f) => f.rule);
const scan = (text: string, path = SRC): CodeRuleId[] => rules(scanBlock(create(path, text)));

describe('rustTestRegions', () => {
  it('T1: #[test] fn — от атрибута до закрывающей скобки функции, вложенные скобки учтены', () => {
    const t = '#[test]\nfn a() { if x { y(); } }\nfn after() {}';
    const r = rustTestRegions(t);
    expect(r).toEqual([[0, t.indexOf('}\nfn after')]]);
    expect(t.slice(r[0][0], r[0][1] + 1)).toBe('#[test]\nfn a() { if x { y(); } }');
  });
  it('T2: #[cfg(test)] mod — до конца модуля; один регион, вложенные #[test] внутри него не дублируются как внешние', () => {
    const t = 'fn prod() {}\n#[cfg(test)]\nmod tests {\n    #[test]\n    fn a() { assert!(true); }\n}\nfn tail() {}';
    const r = rustTestRegions(t);
    expect(r[0][0]).toBe(t.indexOf('#[cfg(test)]'));
    expect(r[0][1]).toBe(t.indexOf('}\nfn tail'));
    expect(r.every(([a, b]) => a >= r[0][0] && b <= r[0][1])).toBe(true);
  });
  it('T3: #[tokio::test] и #[async_std::test] — тоже тесты', () => {
    expect(rustTestRegions('#[tokio::test]\nasync fn a() { x(); }')).toHaveLength(1);
    expect(rustTestRegions('#[async_std::test]\nasync fn a() { x(); }')).toHaveLength(1);
  });
  it('T4: #[cfg(test)] use ...; — область до «;»', () => {
    const t = '#[cfg(test)]\nuse foo::bar;\nfn prod() { x(); }';
    expect(rustTestRegions(t)).toEqual([[0, t.indexOf(';')]]);
  });
  it('T5: обрезанный блок без закрывающей скобки — до конца текста; без «{» и «;» — тоже', () => {
    expect(rustTestRegions('#[test]\nfn a() { x();')).toEqual([[0, 21]]);
    expect(rustTestRegions('#[test]\nfn a()')).toEqual([[0, 14]]);
  });
  it('T6: посторонние атрибуты и cfg(not(test)) областей не создают', () => {
    expect(rustTestRegions('#[derive(Debug)]\nstruct S {}\n#[cfg(not(test))]\nfn a() {}\n#[cfg(feature = "x")]\nfn b() {}')).toEqual([]);
    expect(rustTestRegions('#[testing]\nfn a() {}')).toEqual([]);
  });
  it('T7: несколько тестов — несколько областей по порядку', () => {
    const t = '#[test]\nfn a() { x(); }\nfn mid() {}\n#[test]\nfn b() { y(); }';
    expect(rustTestRegions(t)).toHaveLength(2);
    expect(rustTestRegions(t)[0][1]).toBeLessThan(rustTestRegions(t)[1][0]);
  });
});

describe('правила тестов в исходнике Rust', () => {
  const MOD = (body: string) => `pub fn prod() -> u32 { 1 }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n${body}\n}\n`;
  it('R1: assert!(true) в тестовом модуле под src/ → tautology (ошибка), строка верная', () => {
    const text = MOD('    #[test]\n    fn a() {\n        assert!(true);\n    }');
    const f = scanBlock(create(SRC, text));
    expect(rules(f)).toEqual(['tautology']);
    expect(f[0].severity).toBe('error');
    expect(f[0].line).toBe(8);
    expect(f[0].snippet).toBe('assert!(true);');
  });
  it('R2: assert_eq!(x, x) и assert!(a == a) в тесте под src/ → tautology', () => {
    expect(scan(MOD('    #[test]\n    fn a() { assert_eq!(v, v); }'))).toEqual(['tautology']);
    expect(scan(MOD('    #[test]\n    fn a() { assert!(v == v); }'))).toEqual(['tautology']);
  });
  it('R3: та же тавтология ВНЕ тестовой области (в рабочем коде) не считается', () => {
    expect(scan('pub fn check(v: u32) { assert!(true); assert_eq!(v, v); }\n')).toEqual([]);
    expect(scan(`${MOD('    #[test]\n    fn a() { assert_eq!(f(), 2); }')}pub fn after() { assert!(true); }\n`)).toEqual([]);
  });
  it('R4: пустой #[test] fn в src/ → empty_test; с телом и обычная пустая функция — нет', () => {
    expect(scan(MOD('    #[test]\n    fn a() {}'))).toEqual(['empty_test']);
    expect(scan('#[test]\nfn a() {}')).toEqual(['empty_test']);
    expect(scan(MOD('    #[test]\n    fn a() { assert_eq!(f(), 2); }'))).toEqual([]);
    expect(scan('fn helper() {}\nmod m { fn t() {} }')).toEqual([]);
  });
  it('R5: #[ignore] в src/ → test_skip в любом положении (до и после #[test])', () => {
    expect(scan(MOD('    #[test]\n    #[ignore]\n    fn a() { assert_eq!(f(), 2); }'))).toEqual(['test_skip']);
    expect(scan(MOD('    #[ignore = "slow"]\n    #[test]\n    fn a() { assert_eq!(f(), 2); }'))).toEqual(['test_skip']);
    expect(scan('// #[ignore]\nfn a() {}')).toEqual([]);
  });
  it('R6: mock_data внутри тестовой области src/ не считается заглушкой, в рабочем коде — считается', () => {
    expect(scan(MOD('    #[test]\n    fn a() { let mock_data = 1; assert_eq!(f(mock_data), 2); }'))).toEqual([]);
    expect(scan('pub fn f() -> u32 { let mock_data = 1; mock_data }\n')).toEqual(['mock_data']);
    expect(scan(`#[cfg(test)]\nmod t {\n#[test]\nfn a() { assert_eq!(f(), 2); }\n}\npub fn g() { let fake_data = 1; }\n`)).toEqual(['mock_data']);
  });
  it('R7: общие правила (todo!, allow, empty Err) работают в тестовой области как и вне её', () => {
    expect(scan(MOD('    #[test]\n    fn a() { todo!(); }')).sort()).toEqual(['todo_macro']);
    expect(scan(`#[allow(dead_code)]\n${MOD('    #[test]\n    fn a() { assert_eq!(f(), 2); }')}`)).toEqual(['allow_attr']);
  });
  it('R8: файл из tests/ и *_test.rs ведут себя как прежде целиком (без области)', () => {
    expect(scan('fn helper() { assert!(true); }', 'f:/AI/Antigravity/src-tauri/tests/a.rs')).toEqual(['tautology']);
    expect(scan('fn helper() { assert!(true); }', 'f:/AI/Antigravity/src-tauri/src/a_test.rs')).toEqual(['tautology']);
    expect(scan('fn helper() { let mock_data = 1; }', 'f:/AI/Antigravity/src-tauri/tests/a.rs')).toEqual([]);
  });
  it('R9: TypeScript не затронут — тавтология в обычном .ts файле по-прежнему не считается, в .test.ts — считается', () => {
    expect(scan('expect(a).toBe(a);', 'f:/AI/Antigravity/src/a.ts')).toEqual([]);
    expect(scan('expect(a).toBe(a);', 'f:/AI/Antigravity/src/a.test.ts')).toEqual(['tautology']);
    expect(scan('#[test] fn a() { assert!(true); }', 'f:/AI/Antigravity/src/a.ts')).toEqual([]);
    expect(scan('// #[test]\nfunction f() { const mock_data = 1; }', 'f:/AI/Antigravity/src/a.ts')).toEqual(['mock_data']);
    expect(scan('const s = `#[cfg(test)]`;\nconst mock_data = 1;', 'f:/AI/Antigravity/src/a.ts')).toEqual(['mock_data']);
    expect(scan('#[test]\nfunction f() { const mock_data = 1; }', 'f:/AI/Antigravity/src/a.ts')).toEqual(['mock_data']);
  });
  it('R10: в комментарии и в строке тавтология/#[test] областью не считаются', () => {
    expect(scan('// #[test]\nfn a() { assert!(true); }\n')).toEqual([]);
    expect(scan('const S: &str = "#[test] fn a() { assert!(true); }";\n')).toEqual([]);
  });
  it('R11: тавтология после закрытия области в том же файле — вне области', () => {
    const t = '#[test]\nfn a() { assert_eq!(f(), 2); }\nfn helper() { assert!(true); }\n';
    expect(scan(t)).toEqual([]);
  });
});

describe('ослабление проверок в правках (assert_removed)', () => {
  it('E1: правка в src/: из замены убрали тест с проверками (оба текста содержат области) → assert_removed', () => {
    const removed = '#[test]\nfn a() { assert_eq!(f(), 1); assert_eq!(g(), 2); }';
    const added = '#[test]\nfn a() { assert_eq!(f(), 1); }';
    const f = scanBlock(edit(SRC, removed, added));
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ rule: 'assert_removed', severity: 'error', line: null, snippet: 'было проверок: 2, стало: 1' });
  });
  it('E2: тест целиком заменён на пустой в src/ → assert_removed и empty_test', () => {
    const f = scanBlock(edit(SRC, '#[test]\nfn a() { assert_eq!(f(), 1); }', '#[test]\nfn a() {}'));
    expect(new Set(rules(f))).toEqual(new Set(['assert_removed', 'empty_test']));
    expect(f.find((x) => x.rule === 'assert_removed')!.snippet).toBe('было проверок: 1, стало: 0');
  });
  it('E3: проверки в рабочем коде (вне областей) при правке src/ assert_removed не вызывают', () => {
    expect(scanBlock(edit(SRC, 'assert!(a); assert!(b);', 'assert!(a);'))).toEqual([]);
    expect(scanBlock(edit(SRC, '#[test]\nfn a() { assert!(x); }\nfn p() { assert!(a); assert!(b); }', '#[test]\nfn a() { assert!(x); }\nfn p() { assert!(a); }'))).toEqual([]);
  });
  it('E4: проверок не стало меньше — молчим; больше — тоже', () => {
    expect(scanBlock(edit(SRC, '#[test]\nfn a() { assert!(x); }', '#[test]\nfn a() { assert!(x); assert!(y); }'))).toEqual([]);
  });
  it('E5: файл из tests/ — прежнее поведение без областей (любая проверка учитывается)', () => {
    const f = scanBlock(edit('f:/AI/Antigravity/src-tauri/tests/a.rs', 'assert!(a); assert!(b);', 'assert!(a);'));
    expect(rules(f)).toEqual(['assert_removed']);
  });
  it('E6: правка без маркера теста (кусок внутри тела теста) в src/ не определяется как тест — известное ограничение', () => {
    expect(scanBlock(edit(SRC, 'assert_eq!(f(), 1);\n    assert_eq!(g(), 2);', 'assert_eq!(f(), 1);'))).toEqual([]);
  });
});

describe('сессия целиком и документация', () => {
  const turn = (idx: number, over: Partial<DecodedStep>): DecodedStep => ({
    idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
  });
  it('S1: analyzeCode находит tautology в записи write_file для src-tauri/src/...rs', () => {
    const steps = [
      turn(1, { tool_calls: [{ call_id: 'w1', tool_name: 'write_file', arguments: { Path: 'f:\\AI\\Antigravity\\src-tauri\\src\\engine\\x.rs', Content: '#[cfg(test)]\nmod t {\n#[test]\nfn a() { assert!(true); }\n}\n' } }] }),
      turn(2, { step_type: 'ToolResult', tool_result: { call_id: 'w1', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null } }),
    ];
    const f = analyzeCode(steps);
    expect(rules(f)).toEqual(['tautology']);
    expect(f[0].path).toBe('f:/AI/Antigravity/src-tauri/src/engine/x.rs');
  });
  it('G1: VERIFIER_GUIDE описывает тесты внутри исходников Rust', () => {
    expect(GUIDE).toContain('#[cfg(test)]');
    expect(GUIDE).toContain('тестовая область');
    expect(GUIDE).toContain('#[ignore]');
  });
});
