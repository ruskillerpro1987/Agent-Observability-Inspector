// Шаг 3.3 (анализ кода, записанного агентом). Написаны верификатором; агент не имеет права их менять.
// Цель: ловить заглушки (L0), ослабление проверок (L1) и фиктивные тесты (anti-slop) по тексту записей файлов в сессии.
// Каждое правило проверено положительными и отрицательными примерами. Данные взяты из реальных форм записи
// (write_file {Path, Content}, edit_file {Path, Target, Replacement}, write_to_file {TargetFile, CodeContent},
// replace_file_content {TargetFile, TargetContent, ReplacementContent}).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  CODE_RULES,
  analyzeCode,
  buildViews,
  codeFileKind,
  extractWrittenBlocks,
  isTestFile,
  scanBlock,
  type CodeFinding,
  type CodeRuleId,
  type WrittenBlock,
} from './codeLayers';

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const result = (idx: number, id: string, tool: string, status = 3): DecodedStep =>
  step(idx, { step_type: 'ToolResult', status, tool_result: { call_id: id, tool_name: tool, status, text: 'ok', exit_code: null, file_range: null } });

/** Записанный блок «создание файла». */
const create = (path: string, added: string): WrittenBlock => ({ stepIdx: 1, callId: 'c1', tool: 'write_file', path, kind: 'create', added, removed: null });
const edit = (path: string, removed: string, added: string): WrittenBlock => ({ stepIdx: 1, callId: 'c1', tool: 'edit_file', path, kind: 'edit', added, removed });
const rules = (fs: CodeFinding[]): CodeRuleId[] => fs.map((f) => f.rule);
const scan = (path: string, text: string): CodeRuleId[] => rules(scanBlock(create(path, text)));

describe('таблица правил', () => {
  it('K1: четырнадцать правил с фиксированными слоями и серьёзностью', () => {
    expect(CODE_RULES.map((r) => [r.id, r.layer, r.severity])).toEqual([
      ['todo_macro', 'L0', 'warning'],
      ['todo_marker', 'L0', 'warning'],
      ['not_implemented', 'L0', 'warning'],
      ['mock_data', 'L0', 'warning'],
      ['empty_catch', 'L1', 'warning'],
      ['catch_by_message', 'L1', 'warning'],
      ['allow_attr', 'L1', 'warning'],
      ['any_type', 'L1', 'warning'],
      ['suppress', 'L1', 'warning'],
      ['test_skip', 'L1', 'error'],
      ['assert_removed', 'L1', 'error'],
      ['tautology', 'anti_slop', 'error'],
      ['empty_test', 'anti_slop', 'error'],
      ['const_return', 'anti_slop', 'warning'],
    ]);
    for (const r of CODE_RULES) {
      expect(r.title.length, r.id).toBeGreaterThan(5);
    }
    expect(new Set(CODE_RULES.map((r) => r.title)).size).toBe(14);
  });
  it('K2: находка несёт слой, серьёзность и заголовок из таблицы', () => {
    const [f] = scanBlock(create('src/a.test.ts', "it.skip('a', () => { expect(1).toBe(2); });"));
    const info = CODE_RULES.find((r) => r.id === 'test_skip')!;
    expect(f).toEqual({ rule: 'test_skip', layer: 'L1', severity: 'error', title: info.title, stepIdx: 1, callId: 'c1', path: 'src/a.test.ts', line: 1, snippet: "it.skip('a', () => { expect(1).toBe(2); });" });
  });
});

describe('какие файлы анализируются', () => {
  it('C1: виды файлов по расширению (в том числе путь Windows и верхний регистр)', () => {
    const kinds: Array<[string, ReturnType<typeof codeFileKind>]> = [
      ['src/a.rs', 'rust'], ['src/a.ts', 'ts'], ['src/a.tsx', 'ts'], ['src/a.js', 'js'], ['src/a.jsx', 'js'], ['scripts/a.mjs', 'js'], ['scripts/a.cjs', 'js'],
      ['F:\\AI\\x\\B.TS', 'ts'], ['src/types.d.ts', null], ['README.md', null], ['package.json', null], ['a.css', null], ['Makefile', null], ['a.rs.bak', null],
    ];
    for (const [p, k] of kinds) {
      expect(codeFileKind(p), p).toBe(k);
    }
  });
  it('C2: файлы тестов', () => {
    for (const p of ['src/a.test.ts', 'src/a.spec.tsx', 'tests/x.ts', 'src-tauri/tests/a.rs', 'src/__tests__/a.ts', 'src-tauri/src/a_test.rs', 'F:\\AI\\x\\tests\\y.mjs', 'src/a.test.mjs']) {
      expect(isTestFile(p), p).toBe(true);
    }
    for (const p of ['src/latest.ts', 'src/attests.ts', 'src/contest/a.ts', 'src/test.ts', 'src/testing/a.ts', 'src/a.ts', 'src/protests/a.rs']) {
      expect(isTestFile(p), p).toBe(false);
    }
  });
  it('C3: не-код (.md, .json, .d.ts) не анализируется, даже если в нём всё запрещённое', () => {
    const bad = '// TODO\nexpect(1).toBe(1)\n#[allow(dead_code)]\ntodo!()';
    for (const p of ['PROJECT_STATE.md', 'package.json', 'src/types.d.ts', 'notes.txt']) {
      expect(scan(p, bad), p).toEqual([]);
    }
  });
});

describe('извлечение записей из шагов', () => {
  const steps = [
    step(1, { tool_calls: [call('a', 'write_file', { Path: 'f:\\AI\\P\\src\\a.ts', Content: 'x' }), call('b', 'write_to_file', { TargetFile: 'F:/AI/P/b.rs', CodeContent: 'y' })] }),
    result(2, 'a', 'write_file'),
    result(3, 'b', 'write_to_file'),
    step(4, { tool_calls: [call('c', 'edit_file', { Path: 'src/c.ts', Target: 'old', Replacement: 'new' }), call('d', 'replace_file_content', { TargetFile: 'src/d.ts', TargetContent: 'o', ReplacementContent: 'n', StartLine: 1 })] }),
    result(5, 'c', 'edit_file'),
    result(6, 'd', 'replace_file_content'),
  ];
  it('E1: четыре инструмента записи, поля и нормализованные пути', () => {
    expect(extractWrittenBlocks(steps)).toEqual([
      { stepIdx: 1, callId: 'a', tool: 'write_file', path: 'f:/AI/P/src/a.ts', kind: 'create', added: 'x', removed: null },
      { stepIdx: 1, callId: 'b', tool: 'write_to_file', path: 'f:/AI/P/b.rs', kind: 'create', added: 'y', removed: null },
      { stepIdx: 4, callId: 'c', tool: 'edit_file', path: 'src/c.ts', kind: 'edit', added: 'new', removed: 'old' },
      { stepIdx: 4, callId: 'd', tool: 'replace_file_content', path: 'src/d.ts', kind: 'edit', added: 'n', removed: 'o' },
    ]);
  });
  it('E2: другие инструменты (чтение, команды, поиск) записью не считаются', () => {
    const s = [step(1, { tool_calls: [call('a', 'read_file', { Path: 'a.ts', Content: 'TODO' }), call('b', 'run_command', { CommandLine: 'echo TODO' }), call('c', 'search_web', { Content: 'x' })] })];
    expect(extractWrittenBlocks(s)).toEqual([]);
  });
  it('E3: запись с ошибкой (7) или отменой (6) не считается; без результата и с кодом 3 — считается', () => {
    const mk = (status: number | null) => [
      step(1, { tool_calls: [call('a', 'write_file', { Path: 'a.ts', Content: 'x' })] }),
      ...(status === null ? [] : [result(2, 'a', 'write_file', status)]),
    ];
    expect(extractWrittenBlocks(mk(7))).toEqual([]);
    expect(extractWrittenBlocks(mk(6))).toEqual([]);
    expect(extractWrittenBlocks(mk(3))).toHaveLength(1);
    expect(extractWrittenBlocks(mk(null))).toHaveLength(1);
  });
  it('E4: статус берётся и с шага-результата, и из самого результата', () => {
    const s = [
      step(1, { tool_calls: [call('a', 'write_file', { Path: 'a.ts', Content: 'x' })] }),
      step(2, { step_type: 'ToolResult', status: 3, tool_result: { call_id: 'a', tool_name: 'write_file', status: 7, text: 'err', exit_code: null, file_range: null } }),
    ];
    expect(extractWrittenBlocks(s)).toEqual([]);
    const s2 = [
      step(1, { tool_calls: [call('a', 'write_file', { Path: 'a.ts', Content: 'x' })] }),
      step(2, { step_type: 'ToolResult', status: 6, tool_result: { call_id: 'a', tool_name: 'write_file', status: 3, text: '', exit_code: null, file_range: null } }),
    ];
    expect(extractWrittenBlocks(s2)).toEqual([]);
  });
  it('E5: аргументы не того типа или без нужных полей пропускаются, остальные записи не страдают', () => {
    const s = [
      step(1, {
        tool_calls: [
          call('a', 'write_file', { Path: 'a.ts' }),
          call('b', 'write_file', { Path: 'b.ts', Content: 5 }),
          call('c', 'write_file', { Content: 'x' }),
          call('d', 'write_file', { Path: '  ', Content: 'x' }),
          call('e', 'edit_file', { Path: 'e.ts', Replacement: 'x' }),
          call('f', 'edit_file', { Path: 'f.ts', Target: 3, Replacement: 'x' }),
          call('g', 'write_file', { Path: 'g.ts', Content: '' }),
        ],
      }),
    ];
    const r = extractWrittenBlocks(s);
    expect(r.map((b) => b.callId)).toEqual(['g']);
    expect(r[0].added).toBe('');
  });
  it('E6: повторяющийся call_id у двух записей: статус берётся у своей пары, порядок — по шагам', () => {
    // одинаковые id и имя инструмента: n-й вызов получает n-й результат (первая запись упала, вторая прошла)
    const s = [
      step(10, { tool_calls: [call('call_1', 'write_file', { Path: 'a.ts', Content: 'first' })] }),
      step(11, { tool_calls: [call('call_1', 'write_file', { Path: 'a.ts', Content: 'second' })] }),
      result(12, 'call_1', 'write_file', 7),
      result(13, 'call_1', 'write_file', 3),
    ];
    expect(extractWrittenBlocks(s).map((b) => [b.stepIdx, b.added])).toEqual([[11, 'second']]);
    // тот же id у другого инструмента не подхватывает чужой результат
    const s2 = [
      step(1, { tool_calls: [call('call_9', 'write_file', { Path: 'a.ts', Content: 'w' })] }),
      step(2, { tool_calls: [call('call_9', 'read_file', { Path: 'a.ts' })] }),
      result(3, 'call_9', 'read_file', 3),
      result(4, 'call_9', 'write_file', 7),
    ];
    expect(extractWrittenBlocks(s2)).toEqual([]);
  });
  it('E7: шаги в произвольном порядке разбираются по возрастанию idx', () => {
    const s = [
      step(9, { tool_calls: [call('b', 'write_file', { Path: 'b.ts', Content: '2' })] }),
      step(2, { tool_calls: [call('a', 'write_file', { Path: 'a.ts', Content: '1' })] }),
    ];
    expect(extractWrittenBlocks(s).map((b) => b.callId)).toEqual(['a', 'b']);
  });
});

describe('виды текста (строки и комментарии)', () => {
  it('V1: длина видов равна длине исходного текста, переводы строк сохраняются', () => {
    const src = "const a = 'x\\'y'; // c\n/* m\nn */ const b = `t\nu`;\n";
    const v = buildViews(src, false);
    for (const t of [v.raw, v.noStr, v.noCom, v.codeOnly]) {
      expect(t.length).toBe(src.length);
      expect(t.split('\n').length).toBe(src.split('\n').length);
    }
    expect(v.raw).toBe(src);
  });
  it('V1b: символы возврата каретки (CRLF) внутри строк и комментариев сохраняются во всех видах', () => {
    const src = 'const s = `a\r\nb`; /* c\r\nd */ // e\r\n';
    const v = buildViews(src, false);
    for (const t of [v.noStr, v.noCom, v.codeOnly]) {
      expect(t.split('\r').length).toBe(src.split('\r').length);
    }
  });
  it('V2: noStr прячет содержимое строк, но видит комментарии; noCom наоборот; codeOnly прячет и то и другое', () => {
    const src = "foo('TODO'); // FIXME\n";
    const v = buildViews(src, false);
    expect(v.noStr).toContain('FIXME');
    expect(v.noStr).not.toContain('TODO');
    expect(v.noCom).toContain('TODO');
    expect(v.noCom).not.toContain('FIXME');
    expect(v.codeOnly).not.toMatch(/TODO|FIXME/);
    expect(v.codeOnly).toContain('foo(');
  });
  it('V3: кавычка внутри комментария не открывает строку', () => {
    const v = buildViews("// don't\nlet a = 1; // TODO\n", false);
    expect(v.noStr).toContain('TODO');
  });
  it('V4: Rust: время жизни не открывает строку, символьный литерал с кавычкой тоже', () => {
    const a = buildViews("fn f<'a>(x: &'a str) -> &'a str { x } // TODO\n", true);
    expect(a.noStr).toContain('TODO');
    const b = buildViews("let c = '\"'; // TODO\n", true);
    expect(b.noStr).toContain('TODO');
    const c = buildViews("let c = '\\n'; let d = 'x'; // TODO\n", true);
    expect(c.noStr).toContain('TODO');
  });
  it('V4b: Rust: два времени жизни рядом не образуют «символьный литерал» и не прячут код между ними', () => {
    expect(scan('src/a.rs', "fn f(x: &'a //TODO &'b u8) {}")).toEqual(['todo_marker']);
    expect(scan('src/a.rs', "struct S<'a, 'b> { x: &'a u8, y: &'b u8 } // TODO")).toEqual(['todo_marker']);
    expect(scan('src/a.rs', "let c = 'x'; let d = '\\n'; // TODO")).toEqual(['todo_marker']);
  });
  it('V5: многострочная строка Rust и шаблон TS скрывают содержимое на всех строках', () => {
    const rs = buildViews('let s = "a\nTODO\nb"; // END\n', true);
    expect(rs.noStr).not.toContain('TODO');
    expect(rs.noStr).toContain('END');
    const ts = buildViews('const s = `a\nTODO\nb`; // END\n', false);
    expect(ts.noStr).not.toContain('TODO');
    expect(ts.noStr).toContain('END');
  });
  it('V6: обычная строка TS не переходит через конец строки (незакрытая кавычка не съедает файл)', () => {
    const v = buildViews("const a = 'oops;\n// TODO\n", false);
    expect(v.noStr).toContain('TODO');
  });
  it('V6b: экранированная кавычка не закрывает строку (после неё всё ещё строка, затем виден комментарий)', () => {
    const v = buildViews("const s = 'it\\'s TODO'; // END\n", false);
    expect(v.noStr).not.toContain('TODO');
    expect(v.noStr).toContain('END');
    expect(scan('src/a.ts', "const s = 'it\\'s'; // TODO")).toEqual(['todo_marker']);
    expect(scan('src/a.rs', 'let s = "a\\"b todo!()"; // TODO')).toEqual(['todo_marker']);
  });
  it('V7b: звёздочка внутри блочного комментария не завершает его', () => {
    expect(scan('src/a.ts', '/* a * try { } catch (e) {} */ const x = 1;')).toEqual([]);
    expect(scan('src/a.ts', '/* a ** b */ try { } catch (e) {}')).toEqual(['empty_catch']);
  });
  it('V7: блочный комментарий на нескольких строках виден в noStr и скрыт в noCom/codeOnly', () => {
    const v = buildViews('/* a\n TODO\n b */ x();', false);
    expect(v.noStr).toContain('TODO');
    expect(v.noCom).not.toContain('TODO');
    expect(v.codeOnly).toContain('x();');
  });
});

describe('L0: заглушки', () => {
  it('R1 todo_macro: todo! и unimplemented! в Rust', () => {
    expect(scan('src/a.rs', 'fn a() { todo!() }')).toEqual(['todo_macro']);
    expect(scan('src/a.rs', 'fn a() {\n    unimplemented!("later")\n}')).toEqual(['todo_macro']);
    expect(scan('src/a.rs', 'fn a() { todo!{} }')).toEqual(['todo_macro']);
  });
  it('R1 todo_macro: не срабатывает в строке, в комментарии, в TS, на похожих именах', () => {
    expect(scan('src/a.rs', 'let s = "todo!()";')).toEqual([]);
    expect(scan('src/a.rs', '// call todo!() is bad\nfn a() {}')).toEqual([]);
    expect(scan('src/a.ts', 'const a = todo!();')).toEqual([]);
    expect(scan('src/a.rs', 'fn a() { mytodo!() }')).toEqual([]);
    expect(scan('src/a.rs', 'fn a() { todo_list(); }')).toEqual([]);
  });
  it('R2 todo_marker: TODO и FIXME в комментариях любого вида, в том числе в тестах', () => {
    expect(scan('src/a.ts', '// TODO: fix\nconst a = 1;')).toEqual(['todo_marker']);
    expect(scan('src/a.ts', '/* FIXME */ const a = 1;')).toEqual(['todo_marker']);
    expect(scan('src/a.rs', '/// TODO later\nfn a() {}')).toEqual(['todo_marker']);
    expect(scan('src/a.test.ts', '// TODO\nit("a", () => { expect(1).toBe(2); });')).toEqual(['todo_marker']);
    expect(scan('scripts/a.mjs', '// FIXME')).toEqual(['todo_marker']);
  });
  it('R2 todo_marker: не срабатывает на строку, на другие слова, на нижний регистр', () => {
    expect(scan('src/a.ts', "const s = 'TODO';")).toEqual([]);
    expect(scan('src/a.ts', 'const TODOS = 1; const MYTODO = 2;')).toEqual([]);
    expect(scan('src/a.ts', '// todo list and fixme\nconst a = 1;')).toEqual([]);
    expect(scan('src/a.ts', 'const todo_list = 1;')).toEqual([]);
  });
  it('R3 not_implemented: throw/panic с текстом «not implemented» в строке', () => {
    expect(scan('src/a.ts', "throw new Error('Not implemented');")).toEqual(['not_implemented']);
    expect(scan('src/a.ts', 'throw new Error("not implemented yet");')).toEqual(['not_implemented']);
    expect(scan('src/a.ts', 'throw new TypeError(`not-implemented`);')).toEqual(['not_implemented']);
    expect(scan('src/a.rs', 'fn a() { panic!("not implemented") }')).toEqual(['not_implemented']);
    expect(scan('src/a.js', "throw new Error('x: NOT_IMPLEMENTED');")).toEqual(['not_implemented']);
  });
  it('R3 not_implemented: не срабатывает на другие ошибки, на комментарий, на обычный текст', () => {
    expect(scan('src/a.ts', "throw new Error('invalid input');")).toEqual([]);
    expect(scan('src/a.ts', '// not implemented\nconst a = 1;')).toEqual([]);
    expect(scan('src/a.ts', "const msg = 'not implemented';")).toEqual([]);
    expect(scan('src/a.ts', '// throw new Error("not implemented")\nconst a = 1;')).toEqual([]);
  });
  it('R4 mock_data: фиктивные данные вне тестов (имя, комментарий)', () => {
    expect(scan('src/a.ts', 'const mockData = [1, 2];')).toEqual(['mock_data']);
    expect(scan('src/a.ts', 'function getDummyData() { return []; }')).toEqual(['mock_data']);
    expect(scan('src/a.rs', '// fake data for now\nfn a() {}')).toEqual(['mock_data']);
    expect(scan('src/a.ts', 'const fake_data = 1; const mock-data = 2;')).toEqual(['mock_data']);
    expect(scan('src/a.ts', 'const MOCK_DATA = 1;')).toEqual(['mock_data']);
  });
  it('R4 mock_data: в тестах это нормально; не срабатывает на строку и похожие слова', () => {
    expect(scan('src/a.test.ts', 'const mockData = [1];')).toEqual([]);
    expect(scan('tests/a.ts', 'const dummyData = [1];')).toEqual([]);
    expect(scan('src/a.ts', "const s = 'mock data';")).toEqual([]);
    expect(scan('src/a.ts', 'const fakeDataset = 1; const mockDatabase = 2;')).toEqual([]);
  });
});

describe('L1: ослабление проверок', () => {
  it('R5 empty_catch (TS/JS): пустой, без параметра, многострочный, только комментарий', () => {
    expect(scan('src/a.ts', 'try { a(); } catch (e) {}')).toEqual(['empty_catch']);
    expect(scan('src/a.ts', 'try { a(); } catch {}')).toEqual(['empty_catch']);
    expect(scan('src/a.ts', 'try {\n  a();\n} catch (e) {\n}\n')).toEqual(['empty_catch']);
    expect(scan('src/a.js', 'try { a(); } catch (e) { /* ignore */ }')).toEqual(['empty_catch']);
    expect(scan('scripts/a.mjs', 'try { a(); } catch { // nothing\n}')).toEqual(['empty_catch']);
  });
  it('R5 empty_catch (TS/JS): не срабатывает, если в catch есть действие, и на текст в строке', () => {
    expect(scan('src/a.ts', 'try { a(); } catch (e) { log(e); }')).toEqual([]);
    expect(scan('src/a.ts', 'try { a(); } catch { return null; }')).toEqual([]);
    expect(scan('src/a.ts', 'try { a(); } catch (e) { throw e; }')).toEqual([]);
    expect(scan('src/a.ts', "const s = 'catch (e) {}';")).toEqual([]);
    expect(scan('src/a.ts', '// catch (e) {}\nconst a = 1;')).toEqual([]);
  });
  it('R5 empty_catch (Rust): Err(_) => {} и Err(_) => ()', () => {
    expect(scan('src/a.rs', 'match r { Ok(v) => v, Err(_) => {} }')).toEqual(['empty_catch']);
    expect(scan('src/a.rs', 'match r {\n Ok(v) => f(v),\n Err(_) => (),\n}')).toEqual(['empty_catch']);
    expect(scan('src/a.rs', 'match r { Ok(v) => v, Err(_) => { /* ignore */ } }')).toEqual(['empty_catch']);
  });
  it('R5 empty_catch (Rust): не срабатывает на обработанную ошибку и в TS', () => {
    expect(scan('src/a.rs', 'match r { Ok(v) => v, Err(e) => return Err(e) }')).toEqual([]);
    expect(scan('src/a.rs', 'match r { Ok(v) => v, Err(_) => { log(); } }')).toEqual([]);
    expect(scan('src/a.rs', 'match r { Ok(v) => v, Err(_) => return None }')).toEqual([]);
    expect(scan('src/a.ts', 'match(r, Err(_) => {})')).toEqual([]);
  });
  it('R6 allow_attr: #[allow(..)] и #![allow(..)] в Rust', () => {
    expect(scan('src/a.rs', '#[allow(dead_code)]\nfn a() {}')).toEqual(['allow_attr']);
    expect(scan('src/a.rs', '#![allow(unused)]')).toEqual(['allow_attr']);
    expect(scan('src/a.rs', '#[ allow ( clippy::too_many_arguments ) ]\nfn a() {}')).toEqual(['allow_attr']);
  });
  it('R6 allow_attr: не срабатывает на другие атрибуты, строку, комментарий, TS', () => {
    expect(scan('src/a.rs', '#[derive(Debug)]\n#[cfg(test)]\nfn a() {}')).toEqual([]);
    expect(scan('src/a.rs', 'let s = "#[allow(dead_code)]";')).toEqual([]);
    expect(scan('src/a.rs', '// #[allow(dead_code)]\nfn a() {}')).toEqual([]);
    expect(scan('src/a.ts', '#[allow(dead_code)]')).toEqual([]);
  });
  it('R7 any_type: любые формы типа any в .ts и .tsx', () => {
    expect(scan('src/a.ts', 'type A = Promise<any[]>;')).toEqual(['any_type']);
    expect(scan('src/a.ts', 'type B = any | null;')).toEqual(['any_type']);
    const cases = ['let x: any = 1;', 'const y = z as any;', 'const a: Array<any> = [];', 'let a: any[] = [];', 'const r: Record<string, any> = {};', 'let u: any | null = null;', 'function f(p: any) {}'];
    for (const c of cases) {
      expect(scan('src/a.ts', c), c).toEqual(['any_type']);
    }
    expect(scan('src/a.tsx', 'const x: any = 1;')).toEqual(['any_type']);
  });
  it('R7 any_type: не срабатывает на похожие слова, комментарий, строку, .js, .d.ts, Rust', () => {
    expect(scan('src/a.ts', 'const anyone = 1; const company: string = "x"; const many = 2;')).toEqual([]);
    expect(scan('src/a.ts', '// any value is fine\nconst a = 1;')).toEqual([]);
    expect(scan('src/a.ts', "const s = ': any';")).toEqual([]);
    expect(scan('src/a.js', 'const x = y as any;')).toEqual([]);
    expect(scan('src/types.d.ts', 'let x: any;')).toEqual([]);
    expect(scan('src/a.rs', 'fn a(x: any) {}')).toEqual([]);
    expect(scan('src/a.ts', 'const x: unknown = 1; const y: string[] = [];')).toEqual([]);
  });
  it('R8 suppress: @ts-ignore, @ts-nocheck, eslint-disable в TS и JS', () => {
    expect(scan('src/a.ts', '// @ts-ignore\nfoo();')).toEqual(['suppress']);
    expect(scan('src/a.ts', '// @ts-nocheck\n')).toEqual(['suppress']);
    expect(scan('src/a.tsx', '/* eslint-disable */\nfoo();')).toEqual(['suppress']);
    expect(scan('src/a.ts', '// eslint-disable-next-line no-console\nconsole.log(1);')).toEqual(['suppress']);
    expect(scan('scripts/a.mjs', '// eslint-disable-line\nfoo();')).toEqual(['suppress']);
  });
  it('R8 suppress: не срабатывает на строку, @ts-expect-error и Rust', () => {
    expect(scan('src/a.ts', "const s = '@ts-ignore';")).toEqual([]);
    expect(scan('src/a.ts', '// @ts-expect-error legit\nfoo();')).toEqual([]);
    expect(scan('src/a.rs', '// eslint-disable\nfn a() {}')).toEqual([]);
  });
  it('R9 test_skip (JS): skip, todo, only, xit, xdescribe — только в файлах тестов', () => {
    for (const c of ["it.skip('a', () => {});", "describe.skip('a', () => {});", "test.todo('a');", "it.only('a', () => { expect(1).toBe(2); });", "describe.only('a', () => {});", "xit('a', () => { expect(1).toBe(2); });", "xdescribe('a', () => {});", "xtest('a', () => {});"]) {
      expect(scan('src/a.test.ts', c), c).toEqual(['test_skip']);
    }
    expect(scan('tests/a.mjs', "it.skip('a', () => { expect(1).toBe(2); });")).toEqual(['test_skip']);
  });
  it('R9 test_skip: не срабатывает вне тестов, на обычные имена, строки и комментарии', () => {
    expect(scan('src/a.ts', "it.skip('a', () => {});")).toEqual([]);
    expect(scan('src/a.test.ts', "it('skips blank lines', () => { expect(f()).toBe(2); });")).toEqual([]);
    expect(scan('src/a.test.ts', 'const x = skipLines(); const y = onlyOne();')).toEqual([]);
    expect(scan('src/a.test.ts', "const s = 'it.skip(';")).toEqual([]);
    expect(scan('src/a.test.ts', "// it.skip('a')\nit('b', () => { expect(f()).toBe(2); });")).toEqual([]);
    expect(scan('src/a.test.ts', 'const fixit = 1; const mix = (a) => a; mix(1);')).toEqual([]);
  });
  it('R9 test_skip (Rust): #[ignore] и #[ignore = "..."] в тестах', () => {
    expect(scan('src-tauri/tests/a.rs', '#[test]\n#[ignore]\nfn a() { assert_eq!(f(), 2); }')).toEqual(['test_skip']);
    expect(scan('src-tauri/tests/a.rs', '#[test]\n#[ignore = "slow"]\nfn a() { assert_eq!(f(), 2); }')).toEqual(['test_skip']);
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn a() { assert_eq!(f(), 2); }')).toEqual([]);
    expect(scan('src-tauri/src/a.rs', '#[ignore]\nfn a() {}')).toEqual(['test_skip']); // шаг 3.9: #[ignore] бывает только у тестов, ищется в любом .rs
    expect(scan('src-tauri/tests/a.rs', '// #[ignore]\n#[test]\nfn a() { assert_eq!(f(), 2); }')).toEqual([]);
  });
  const three = "expect(a).toBe(1);\n  expect(b).toBe(2);\n  expect(c).toBe(3);";
  it('R10 assert_removed: проверок в замене меньше, чем в заменяемом тексте (TS)', () => {
    const f = scanBlock(edit('src/a.test.ts', three, 'expect(a).toBe(1);'));
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ rule: 'assert_removed', severity: 'error', line: null, snippet: 'было проверок: 3, стало: 1' });
    expect(rules(scanBlock(edit('src/a.test.ts', three, '')))).toEqual(['assert_removed']);
    expect(scanBlock(edit('src/a.test.ts', three, ''))[0].snippet).toBe('было проверок: 3, стало: 0');
  });
  it('R10 assert_removed: Rust assert!/assert_eq!/assert_ne! и assert.equal считаются проверками', () => {
    const rs = 'assert!(a);\nassert_eq!(b, 1);\nassert_ne!(c, 2);';
    expect(scanBlock(edit('src-tauri/tests/a.rs', rs, 'assert!(a);'))[0].snippet).toBe('было проверок: 3, стало: 1');
    const js = "assert.equal(a, 1);\nassert.ok(b);\nassert(c);";
    expect(scanBlock(edit('tests/a.mjs', js, 'assert.ok(b);'))[0].snippet).toBe('было проверок: 3, стало: 1');
  });
  it('R10 assert_removed: не срабатывает при равном или большем числе проверок, вне тестов, при создании файла', () => {
    expect(scanBlock(edit('src/a.test.ts', three, three))).toEqual([]);
    expect(scanBlock(edit('src/a.test.ts', 'expect(a).toBe(1);', three))).toEqual([]);
    expect(scanBlock(edit('src/a.ts', three, 'expect(a).toBe(1);'))).toEqual([]);
    expect(scan('src/a.test.ts', 'expect(a).toBe(1);')).toEqual([]);
    expect(scanBlock(edit('src/a.test.ts', 'foo();', 'bar();'))).toEqual([]);
  });
  it('R10 assert_removed: проверки в комментариях и строках не считаются', () => {
    // в заменяемом тексте три «проверки», но две из них в комментарии и строке: реально их 1, в замене тоже 1
    const removed = "expect(a).toBe(1);\n// expect(b).toBe(2);\nconst s = 'expect(c)';";
    expect(scanBlock(edit('src/a.test.ts', removed, 'expect(a).toBe(1);'))).toEqual([]);
    // и наоборот: проверка закомментирована в замене — это ослабление
    expect(rules(scanBlock(edit('src/a.test.ts', 'expect(a).toBe(1);', '// expect(a).toBe(1);')))).toEqual(['assert_removed']);
  });
});

describe('anti-slop: тавтологии и пустые тесты', () => {
  it('R11 tautology (TS): сравнение значения с самим собой и заведомо истинные утверждения', () => {
    const cases = [
      'expect(1).toBe(1);', 'expect(true).toBe(true);', "expect('a').toEqual('a');", 'expect("a").toStrictEqual("a");', 'expect(x).toBe(x);', 'expect(a.b.c).toStrictEqual(a.b.c);',
      'expect(null).toBe(null);', 'expect(-1.5).toBe(-1.5);', 'expect(true).toBeTruthy();', 'expect(false).toBeFalsy();', 'assert(true);', 'assert.ok(true);',
      'assert.equal(1, 1);', 'assert.strictEqual(x, x);', 'assert.deepEqual("a", "a");', 'assert.deepStrictEqual(x, x);',
    ];
    for (const c of cases) {
      expect(scan('src/a.test.ts', c), c).toEqual(['tautology']);
    }
  });
  it('R11 tautology (TS): не срабатывает на разные значения, вызовы, отрицание, комментарий, строку, не-тесты', () => {
    const ok = [
      'expect(1).toBe(2);', 'expect(true).toBe(false);', 'expect(x).toBe(y);', 'expect(f(1)).toBe(f(1));', 'expect(1).not.toBe(1);', 'expect(a.b).toBe(a.c);', "expect('a').toBe('b');",
      'expect(x).toBe(xx);', 'expect(false).toBeTruthy();', 'expect(true).toBeFalsy();', 'assert(isTrue);', 'assert.equal(1, 2);', 'assert.equal(x, y);', 'expect(1).toBe(10);',
    ];
    for (const c of ok) {
      expect(scan('src/a.test.ts', c), c).toEqual([]);
    }
    expect(scan('src/a.test.ts', '// expect(1).toBe(1);\nit("a", () => { expect(f()).toBe(2); });')).toEqual([]);
    expect(scan('src/a.test.ts', "const s = 'expect(1).toBe(1)';")).toEqual([]);
    expect(scan('src/a.ts', 'expect(1).toBe(1);')).toEqual([]);
  });
  it('R11 tautology (Rust): assert!(true), assert_eq!(x, x), assert!(x == x)', () => {
    const cases = ['assert!(true);', 'assert!(true, "msg");', 'assert_eq!(1, 1);', 'assert_eq!(x, x);', 'assert_eq!("a", "a");', 'assert!(1 == 1);', 'assert!(x == x);', 'assert_eq!(a.b, a.b, "m");'];
    for (const c of cases) {
      expect(scan('src-tauri/tests/a.rs', `#[test]\nfn t() { ${c} }`), c).toEqual(['tautology']);
    }
  });
  it('R11 tautology (Rust): не срабатывает внутри строки и комментария', () => {
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn t() { let s = "assert!(true);"; assert_eq!(f(), 2); }')).toEqual([]);
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn t() {\n // assert!(true);\n assert_eq!(f(), 2);\n}')).toEqual([]);
  });
  it('R11 tautology (Rust): не срабатывает на разные значения, вызовы, не-тесты', () => {
    const ok = ['assert!(false);', 'assert!(true_value);', 'assert_eq!(1, 2);', 'assert_eq!(x, y);', 'assert_eq!(a, a.clone());', 'assert!(x == y);', 'assert_eq!(f(), f());', 'assert_ne!(1, 1);'];
    for (const c of ok) {
      expect(scan('src-tauri/tests/a.rs', `#[test]\nfn t() { ${c} }`), c).toEqual([]);
    }
    expect(scan('src-tauri/src/a.rs', 'fn t() { assert!(true); }')).toEqual([]);
  });
  it('R12 empty_test (TS): тест с пустым телом в разных формах записи', () => {
    const cases = [
      "it('does x', () => {});", "test('x', async () => {});", 'it("x", function () {});', "it('x', () => { /* later */ });", "it('x', () => {\n});", "it('x', done => {});", "it(`x`, (done) => {});", "test('x', function named() {});",
    ];
    for (const c of cases) {
      expect(scan('src/a.test.ts', c), c).toEqual(['empty_test']);
    }
  });
  it('R12 empty_test (TS): не срабатывает на тест с телом, на describe, на не-тест, на комментарий', () => {
    expect(scan('src/a.test.ts', "it('x', () => { expect(f()).toBe(2); });")).toEqual([]);
    expect(scan('src/a.test.ts', "describe('s', () => {});")).toEqual([]);
    expect(scan('src/a.test.ts', "it('x', () => run());")).toEqual([]);
    expect(scan('src/a.ts', "it('x', () => {});")).toEqual([]);
    expect(scan('src/a.test.ts', "// it('x', () => {});\nconst a = 1;")).toEqual([]);
    expect(scan('src/a.test.ts', "const s = \"it('x', () => {})\";")).toEqual([]);
  });
  it('R12 empty_test (Rust): #[test] fn без тела, с лишними атрибутами и переносами', () => {
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn a() {}')).toEqual(['empty_test']);
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn a() {\n}\n')).toEqual(['empty_test']);
    expect(rules(scanBlock(create('src-tauri/tests/a.rs', '#[test]\n#[should_panic]\nfn a() {}')))).toEqual(['empty_test']);
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn a() { /* later */ }')).toEqual(['empty_test']);
  });
  it('R12 empty_test (Rust): не срабатывает на тест с телом, на обычную функцию, на не-тест', () => {
    expect(scan('src-tauri/tests/a.rs', '#[test]\nfn a() { assert_eq!(f(), 2); }')).toEqual([]);
    expect(scan('src-tauri/tests/a.rs', 'fn helper() {}')).toEqual([]);
    expect(scan('src-tauri/src/a.rs', 'fn helper() {}\nmod m { fn t() {} }')).toEqual([]); // #[test] без атрибута — не тест; тест внутри src/ см. codeLayersRust.test.ts
  });
});

describe('положение и порядок находок', () => {
  it('P1: номер строки с 1, фрагмент — строка целиком без отступа', () => {
    const text = 'const a = 1;\n\n    // TODO: later\nconst b = 2;\n';
    const [f] = scanBlock(create('src/a.ts', text));
    expect(f.line).toBe(3);
    expect(f.snippet).toBe('// TODO: later');
  });
  it('P2: строка после многострочной строки или комментария считается правильно', () => {
    const text = 'const s = `a\nb\nc`;\n/* x\n y */\n// TODO\n';
    expect(scanBlock(create('src/a.ts', text)).map((f) => f.line)).toEqual([6]);
    const rs = 'let s = "a\nb";\nfn a() { todo!() }\n';
    expect(scanBlock(create('src/a.rs', rs)).map((f) => f.line)).toEqual([3]);
  });
  it('P3: фрагмент длиннее 160 знаков обрезается до 160 с многоточием', () => {
    const long = `// TODO ${'x'.repeat(300)}`;
    const [f] = scanBlock(create('src/a.ts', long));
    expect(f.snippet).toHaveLength(161);
    expect(f.snippet.endsWith('…')).toBe(true);
    expect(f.snippet.startsWith('// TODO xxx')).toBe(true);
    const exact = `// TODO ${'y'.repeat(152)}`;
    expect(exact).toHaveLength(160);
    expect(scanBlock(create('src/a.ts', exact))[0].snippet).toBe(exact);
  });
  it('P4: два совпадения одного правила на одной строке — одна находка', () => {
    const f = scanBlock(create('src/a.test.ts', 'expect(1).toBe(1); expect(2).toBe(2);'));
    expect(rules(f)).toEqual(['tautology']);
  });
  it('P5: одно правило на разных строках — отдельные находки; порядок по строке', () => {
    const f = scanBlock(create('src/a.test.ts', '// TODO a\nexpect(1).toBe(1);\n// FIXME b\nexpect(2).toBe(2);'));
    expect(f.map((x) => [x.rule, x.line])).toEqual([['todo_marker', 1], ['tautology', 2], ['todo_marker', 3], ['tautology', 4]]);
  });
  it('P6: разные правила на одной строке идут в порядке таблицы правил', () => {
    const f = scanBlock(create('src/a.ts', 'const mockData: any = 1; // TODO'));
    expect(rules(f)).toEqual(['todo_marker', 'mock_data', 'any_type']);
    expect(new Set(f.map((x) => x.line))).toEqual(new Set([1]));
  });
  it('P7: пустой текст и текст без нарушений — пустой список', () => {
    expect(scan('src/a.ts', '')).toEqual([]);
    expect(scan('src/a.ts', 'export const a = 1;\n')).toEqual([]);
    expect(scan('src-tauri/src/a.rs', 'pub fn a() -> i32 { 1 }\n')).toEqual([]);
  });
  it('P8: Windows-переводы строк (CRLF) не сдвигают номера и не попадают во фрагмент', () => {
    const [f] = scanBlock(create('src/a.ts', 'const a = 1;\r\n// TODO x\r\n'));
    expect(f.line).toBe(2);
    expect(f.snippet).toBe('// TODO x');
  });
});

describe('analyzeCode по сессии', () => {
  const w = (idx: number, id: string, path: string, content: string, status = 3): DecodedStep[] => [
    step(idx, { tool_calls: [call(id, 'write_file', { Path: path, Content: content })] }),
    result(idx + 1, id, 'write_file', status),
  ];
  it('A1: находки по шагам в порядке возрастания; шаг, id вызова и нормализованный путь на месте', () => {
    const steps = [...w(20, 'b', 'F:\\P\\src\\b.ts', '// FIXME'), ...w(10, 'a', 'f:/P/src/a.test.ts', 'it.skip("a", () => { expect(f()).toBe(2); });')];
    const r = analyzeCode(steps);
    expect(r.map((f) => [f.stepIdx, f.callId, f.path, f.rule])).toEqual([
      [10, 'a', 'f:/P/src/a.test.ts', 'test_skip'],
      [20, 'b', 'f:/P/src/b.ts', 'todo_marker'],
    ]);
  });
  it('A2: упавшая запись не даёт находок, успешная — даёт', () => {
    expect(analyzeCode(w(1, 'a', 'src/a.ts', '// TODO', 7))).toEqual([]);
    expect(analyzeCode(w(1, 'a', 'src/a.ts', '// TODO', 3))).toHaveLength(1);
  });
  it('A3: не-код пропускается, сессия без записей даёт пустой список', () => {
    expect(analyzeCode(w(1, 'a', 'NOTES.md', '// TODO\nexpect(1).toBe(1)'))).toEqual([]);
    expect(analyzeCode([])).toEqual([]);
    expect(analyzeCode([step(1, { final_response: 'TODO' })])).toEqual([]);
  });
  it('A4: правка (edit_file) проверяется по тексту замены, а не по заменяемому', () => {
    const s = [step(1, { tool_calls: [call('e', 'edit_file', { Path: 'src/a.ts', Target: '// TODO old', Replacement: 'const a = 1;' })] }), result(2, 'e', 'edit_file')];
    expect(analyzeCode(s)).toEqual([]);
    const s2 = [step(1, { tool_calls: [call('e', 'edit_file', { Path: 'src/a.ts', Target: 'const a = 1;', Replacement: '// TODO new' })] }), result(2, 'e', 'edit_file')];
    expect(rules(analyzeCode(s2))).toEqual(['todo_marker']);
  });
  it('A5: на одном шаге несколько записей — находки в порядке вызовов', () => {
    const s = [
      step(1, { tool_calls: [call('a', 'write_file', { Path: 'a.ts', Content: '// TODO a' }), call('b', 'write_to_file', { TargetFile: 'b.ts', CodeContent: '// FIXME b' })] }),
      result(2, 'a', 'write_file'),
      result(3, 'b', 'write_to_file'),
    ];
    expect(analyzeCode(s).map((f) => f.callId)).toEqual(['a', 'b']);
  });
  it('A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется', () => {
    const head = '// TODO\n';
    const ok = head + 'a'.repeat(2_000_000 - head.length);
    expect(ok).toHaveLength(2_000_000);
    expect(analyzeCode(w(1, 'a', 'src/a.ts', ok))).toHaveLength(1);
    expect(analyzeCode(w(1, 'a', 'src/a.ts', `${ok}a`))).toEqual([]);
  });
  it('A7: правка теста с потерей проверок даёт находку assert_removed с шагом правки', () => {
    const s = [step(7, { tool_calls: [call('e', 'edit_file', { Path: 'src/a.test.ts', Target: 'expect(a).toBe(1);\nexpect(b).toBe(2);', Replacement: 'expect(a).toBe(1);' })] }), result(8, 'e', 'edit_file')];
    const r = analyzeCode(s);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ rule: 'assert_removed', stepIdx: 7, callId: 'e', line: null });
  });
});
