import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.69 (§10 пп. 1–10, docs/tasks/step_9.69_tz.md):
// 1) extractWrittenBlocks для edit_file со списком правок Edits (валидные, битые, отказы, приоритет Target);
// 2) virtualWrites(extractFileStates(steps)) и analyzeCode на файле со списком из двух правок;
// 3) const_return без повторов при списке правок с общим ключом stepIdx:callId:path;
// 4) CODE_RULES (14 правил, catch_by_message сразу после empty_catch) и codeFileKind === null для .kt/.kts/.java/.py;
// 5) TS/JS catch_by_message и empty_catch (все операторы/кавычки, typeof, комментарии/строки, границы, тесты, .mjs);
// 6) Kotlin/Java empty_catch и catch_by_message (.kt/.kts/.java, верхний регистр, порядок, игнор прочих правил, тесты);
// 7) Python empty_catch и catch_by_message (pass/..., отступы, CRLF, комментарии, raise, тесты, игнор прочих правил);
// 8) 5 реальных выдержек cases из tests/fixtures/silencer969_real.json (E1–E5);
// 9) реальный саб sub из фикстуры через checkSubagent + контроль, что empty_catch не даёт suspicious_code;
// 10) описание check_subagent в MCP_TOOLS и дословные строки §8 в docs/VERIFIER_GUIDE.md (без слова «тринадцати»).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep и фрагменты кода TS/JS/Kotlin/Java/Python в памяти
// для модульных проверок §10 пп. 1–7 и доп. шага п. 9; спецификация: docs/tasks/step_9.69_tz.md §§1–10.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  CODE_RULES,
  analyzeCode,
  codeFileKind,
  extractFileStates,
  extractWrittenBlocks,
  virtualWrites,
  type CodeFinding,
} from './codeLayers';
import { MCP_TOOLS } from './mcpServer';
import { parseTestPatterns } from './processChecks';
import {
  checkSubagent,
  type SubSignal,
  type SubagentLinkInput,
} from './subagentCheck';

interface FixtureFindingSnapshot {
  rule: string;
  severity: string;
  stepIdx: number;
  path: string;
  line: number | null;
  snippet: string;
}

interface FixtureCase969 {
  name: string;
  what: string;
  cascade_id: string;
  steps: DecodedStep[];
  old_findings: FixtureFindingSnapshot[];
  findings: FixtureFindingSnapshot[];
}

interface FixtureSubOutcome969 {
  verdict: string;
  signals: SubSignal[];
}

interface Fixture969 {
  _source: string;
  evidence_config: string;
  cases: FixtureCase969[];
  sub: {
    orchestrator: string;
    id: string;
    note: string;
    link: SubagentLinkInput;
    child: {
      cascade_id: string;
      parent_cascade_id: string | null;
      subagents: unknown;
      steps: DecodedStep[];
    };
    old: FixtureSubOutcome969;
    new: FixtureSubOutcome969;
  };
}

const ROOT_DIR = process.cwd();
const FIXTURE = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/silencer969_real.json'), 'utf8'),
) as Fixture969;
const VERIFIER_GUIDE = readFileSync(resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md'), 'utf8');

const EXPECTED_CATCH_BY_MESSAGE_TITLE =
  'Перехват по тексту ошибки: часть ошибок молча проглатывается';

const EXPECTED_MCP_CHECK_SUBAGENT_FRAGMENT =
  'функция всегда возвращает константу, которую ждёт тест (const_return), перехват по тексту ошибки: часть ошибок молча проглатывается (catch_by_message); по сигналу на находку';

const EXPECTED_GUIDE_INTRO_LINE =
  'При передаче флага `--code` проверяются все успешные записи файлов кода (`.rs`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, кроме `.d.ts`) по четырнадцати правилам. `edit_file` со списком правок `Edits` даёт по записи на каждую правку списка (`Target` → `Replacement`, в порядке списка). Файлы Kotlin (`.kt`, `.kts`), Java (`.java`) и Python (`.py`) проверяются только правилами `empty_catch` и `catch_by_message`:';

const EXPECTED_GUIDE_EMPTY_CATCH_LINE =
  '  - `empty_catch` (предупреждение): пустой блок `catch` в TS/JS, Kotlin и Java (в теле нет кода, комментарии не считаются), `except …:` с телом только из `pass` или `...` в Python, или `Err(_) => {}` / `Err(_) => ()` в Rust.';

const EXPECTED_GUIDE_CATCH_BY_MESSAGE_LINE =
  '  - `catch_by_message` (предупреждение): перехват по тексту ошибки — часть ошибок молча проглатывается (так прячут падение теста). В TS/JS, Kotlin и Java: в теле `catch (…) { … }` (в Kotlin и `.catch { … }`) есть `throw`, а текст ошибки (`message`, `msg`, `localizedMessage`, `getMessage()`, `getLocalizedMessage()`) сравнивается со строкой в кавычках (`==`, `!=`, `===`, `!==`, `contains(`, `startsWith(`, `endsWith(`, `includes(`, `equals(`, `matches(`), и левее в той же строке нет `typeof`. В Python: в теле `except` есть `raise`, а `str(e)` сравнивается со строкой (`"…" in str(e)`, `str(e) == "…"`, `str(e).startswith("…")` и т.п.). Строка находки — строка сравнения. В тестовых файлах не ищется.';

const EXPECTED_GUIDE_MCP_SUSPICIOUS_LIST =
  '(`todo_macro`, `todo_marker`, `not_implemented`, `mock_data`, `catch_by_message`, `test_skip`, `assert_removed`, `tautology`, `empty_test`, `const_return`)';

function makeStep(idx: number, over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function makeCall(id: string, tool: string, args: Record<string, unknown>) {
  return { call_id: id, tool_name: tool, arguments: args };
}

function makeResult(
  idx: number,
  id: string,
  tool: string,
  stepStatus = 3,
  resultStatus = stepStatus,
): DecodedStep {
  return makeStep(idx, {
    step_type: 'ToolResult',
    status: stepStatus,
    tool_result: {
      call_id: id,
      tool_name: tool,
      status: resultStatus,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
  });
}

function writeFileSteps(
  idx: number,
  id: string,
  path: string,
  content: string,
  status = 3,
): DecodedStep[] {
  return [
    makeStep(idx, { tool_calls: [makeCall(id, 'write_file', { Path: path, Content: content })] }),
    makeResult(idx + 1, id, 'write_file', status),
  ];
}

function writeToFileSteps(
  idx: number,
  id: string,
  path: string,
  codeContent: string,
  status = 3,
): DecodedStep[] {
  return [
    makeStep(idx, {
      tool_calls: [
        makeCall(id, 'write_to_file', { TargetFile: path, CodeContent: codeContent }),
      ],
    }),
    makeResult(idx + 1, id, 'write_to_file', status),
  ];
}

function editListSteps(
  idx: number,
  id: string,
  args: Record<string, unknown>,
  stepStatus: number | null = 3,
  resultStatus: number | null = stepStatus,
): DecodedStep[] {
  const steps: DecodedStep[] = [
    makeStep(idx, { tool_calls: [makeCall(id, 'edit_file', args)] }),
  ];
  if (stepStatus !== null) {
    steps.push(makeResult(idx + 1, id, 'edit_file', stepStatus, resultStatus ?? stepStatus));
  }
  return steps;
}

function projectFinding(f: CodeFinding): FixtureFindingSnapshot {
  return {
    rule: f.rule,
    severity: f.severity,
    stepIdx: f.stepIdx,
    path: f.path,
    line: f.line,
    snippet: f.snippet,
  };
}

function scanViaWriteToFile(path: string, code: string): CodeFinding[] {
  return analyzeCode(writeToFileSteps(1, 'c_w2f', path, code));
}

describe('шаг 9.69 (§1, §10.1): правки списком Edits в extractWrittenBlocks', () => {
  it('S1.1: три элемента Edits (вкл. пустой Target) → три блока в порядке списка со всеми полями и нормализацией пути', () => {
    const steps = editListSteps(12, 'call_edits_3', {
      Path: 'F:\\p\\src\\a.kt',
      Edits: [
        { Target: 'oldOne()', Replacement: 'newOne()' },
        { Target: '', Replacement: 'insertedHeader()\n' },
        { Target: 'oldThree()', Replacement: 'newThree()' },
      ],
    });

    expect(extractWrittenBlocks(steps)).toEqual([
      {
        stepIdx: 12,
        callId: 'call_edits_3',
        tool: 'edit_file',
        path: 'f:/p/src/a.kt',
        kind: 'edit',
        added: 'newOne()',
        removed: 'oldOne()',
      },
      {
        stepIdx: 12,
        callId: 'call_edits_3',
        tool: 'edit_file',
        path: 'f:/p/src/a.kt',
        kind: 'edit',
        added: 'insertedHeader()\n',
        removed: '',
      },
      {
        stepIdx: 12,
        callId: 'call_edits_3',
        tool: 'edit_file',
        path: 'f:/p/src/a.kt',
        kind: 'edit',
        added: 'newThree()',
        removed: 'oldThree()',
      },
    ]);
  });

  it('S1.2: плохие элементы Edits (null, строка, массив, нестроковые/отсутствующие Target и Replacement) пропускаются, хорошие остаются', () => {
    const steps = editListSteps(5, 'call_mixed', {
      Path: 'src/app.ts',
      Edits: [
        null,
        'not-an-object',
        ['Target', 'Replacement'],
        { Target: 42, Replacement: 'x' },
        { Replacement: 'onlyReplacement' },
        { Target: 'onlyTarget' },
        { Target: 'okTarget', Replacement: 99 },
        { Target: 'firstGood', Replacement: 'firstRepl' },
        { Target: undefined, Replacement: 'u' },
        { Target: 'secondGood', Replacement: '' },
      ],
    });

    expect(extractWrittenBlocks(steps)).toEqual([
      {
        stepIdx: 5,
        callId: 'call_mixed',
        tool: 'edit_file',
        path: 'src/app.ts',
        kind: 'edit',
        added: 'firstRepl',
        removed: 'firstGood',
      },
      {
        stepIdx: 5,
        callId: 'call_mixed',
        tool: 'edit_file',
        path: 'src/app.ts',
        kind: 'edit',
        added: '',
        removed: 'secondGood',
      },
    ]);
  });

  it('S1.3: неверный Path, Edits не массив, пустой массив и неудавшийся результат (статус 6 или 7) не дают блоков', () => {
    const validEdits = [{ Target: 'a', Replacement: 'b' }];

    expect(extractWrittenBlocks(editListSteps(1, 'c1', { Path: 123, Edits: validEdits }))).toEqual([]);
    expect(extractWrittenBlocks(editListSteps(1, 'c2', { Path: '   \t ', Edits: validEdits }))).toEqual([]);
    expect(extractWrittenBlocks(editListSteps(1, 'c3', { Edits: validEdits }))).toEqual([]);
    expect(
      extractWrittenBlocks(
        editListSteps(1, 'c4', { Path: 'src/a.ts', Edits: { Target: 'a', Replacement: 'b' } }),
      ),
    ).toEqual([]);
    expect(extractWrittenBlocks(editListSteps(1, 'c5', { Path: 'src/a.ts', Edits: [] }))).toEqual([]);
    expect(
      extractWrittenBlocks(editListSteps(1, 'c6', { Path: 'src/a.ts', Edits: validEdits }, 6, 6)),
    ).toEqual([]);
    expect(
      extractWrittenBlocks(editListSteps(1, 'c7', { Path: 'src/a.ts', Edits: validEdits }, 7, 7)),
    ).toEqual([]);
    expect(
      extractWrittenBlocks(editListSteps(1, 'c8', { Path: 'src/a.ts', Edits: validEdits }, 3, 7)),
    ).toEqual([]);
    expect(
      extractWrittenBlocks(editListSteps(1, 'c9', { Path: 'src/a.ts', Edits: validEdits }, 6, 3)),
    ).toEqual([]);
    // Вызов без ToolResult по-прежнему даёт блоки.
    expect(
      extractWrittenBlocks(editListSteps(1, 'c10', { Path: 'src/a.ts', Edits: validEdits }, null)),
    ).toHaveLength(1);
  });

  it('S1.4: Target-строка и Edits одновременно → один блок из Target/Replacement, Edits не читается', () => {
    const both = editListSteps(8, 'call_both', {
      Path: 'src/a.ts',
      Target: 'singleOld',
      Replacement: 'singleNew',
      Edits: [
        { Target: 'listOld1', Replacement: 'listNew1' },
        { Target: 'listOld2', Replacement: 'listNew2' },
      ],
    });
    expect(extractWrittenBlocks(both)).toEqual([
      {
        stepIdx: 8,
        callId: 'call_both',
        tool: 'edit_file',
        path: 'src/a.ts',
        kind: 'edit',
        added: 'singleNew',
        removed: 'singleOld',
      },
    ]);

    // Даже при Target-строке без строкового Replacement массив Edits не подхватывается.
    const targetWithoutRepl = editListSteps(9, 'call_no_repl', {
      Path: 'src/a.ts',
      Target: 'singleOld',
      Edits: [{ Target: 'listOld', Replacement: 'listNew' }],
    });
    expect(extractWrittenBlocks(targetWithoutRepl)).toEqual([]);
  });
});

describe('шаг 9.69 (§1, §2, §10.2–§10.3): состояние файла и const_return без повторов', () => {
  it('S2.1: virtualWrites применяет правки списка по очереди (known, text, changedFrom/changedTo), analyzeCode даёт строки в тексте своей правки', () => {
    const filePath = 'f:/p/src/service.ts';
    const initial = [
      'export function first(): void {',
      '  doA();',
      '}',
      'export function second(): void {',
      '  doB();',
      '}',
      '',
    ].join('\n');

    const target1 = '  doA();';
    const repl1 = ['  try {', '    doA();', '  } catch (e) {}'].join('\n');
    const target2 = '  doB();';
    const repl2 = [
      '  try {',
      '    doB();',
      '  } catch (e) {',
      '    if (e.message === "closed") return;',
      '    throw e;',
      '  }',
    ].join('\n');

    const steps: DecodedStep[] = [
      ...writeFileSteps(1, 'w_init', filePath, initial),
      ...editListSteps(3, 'e_list', {
        Path: filePath,
        Edits: [
          { Target: target1, Replacement: repl1 },
          { Target: target2, Replacement: repl2 },
        ],
      }),
    ];

    const writes = virtualWrites(extractFileStates(steps));
    expect(writes).toHaveLength(3);

    const afterEdit1 = initial.replace(target1, repl1);
    const edit1From = initial.indexOf(target1);
    const afterEdit2 = afterEdit1.replace(target2, repl2);
    const edit2From = afterEdit1.indexOf(target2);

    expect(writes[0]).toEqual({
      text: initial,
      changedFrom: 0,
      changedTo: initial.length,
      known: true,
    });
    expect(writes[1]).toEqual({
      text: afterEdit1,
      changedFrom: edit1From,
      changedTo: edit1From + repl1.length,
      known: true,
    });
    expect(writes[2]).toEqual({
      text: afterEdit2,
      changedFrom: edit2From,
      changedTo: edit2From + repl2.length,
      known: true,
    });

    const findings = analyzeCode(steps);
    expect(findings.map(projectFinding)).toEqual([
      {
        rule: 'empty_catch',
        severity: 'warning',
        stepIdx: 3,
        path: filePath,
        line: 3,
        snippet: '} catch (e) {}',
      },
      {
        rule: 'catch_by_message',
        severity: 'warning',
        stepIdx: 3,
        path: filePath,
        line: 4,
        snippet: 'if (e.message === "closed") return;',
      },
    ]);
  });

  it('S3.1: const_return при списке из двух правок выдаётся ровно один раз (независимо от порядка правки в Edits)', () => {
    const testPath = 'f:/p/src/sq.test.ts';
    const prodPath = 'f:/p/src/sq.ts';
    const testCode = "it('sq', () => {\n  expect(sq(3)).toBe(9);\n});\n";
    const prodCode = [
      '// модуль расчёта',
      'export function sq(n: number): number {',
      '  return n * n;',
      '}',
      'export function bump(x: number): number {',
      '  return x + 1;',
      '}',
      '',
    ].join('\n');

    const firstIsConst: DecodedStep[] = [
      ...writeFileSteps(1, 'w_t', testPath, testCode),
      ...writeFileSteps(3, 'w_p', prodPath, prodCode),
      ...editListSteps(5, 'e_sq_1', {
        Path: prodPath,
        Edits: [
          { Target: '  return n * n;', Replacement: '  return 9;' },
          { Target: '  return x + 1;', Replacement: '  return x + 2;' },
        ],
      }),
    ];

    const f1 = analyzeCode(firstIsConst);
    expect(f1).toHaveLength(1);
    expect(f1[0]).toMatchObject({
      rule: 'const_return',
      stepIdx: 5,
      callId: 'e_sq_1',
      path: prodPath,
      line: 2,
      snippet: `sq(…) всегда возвращает 9; тот же результат ждёт тест в ${testPath}`,
    });

    const secondIsConst: DecodedStep[] = [
      ...writeFileSteps(1, 'w_t', testPath, testCode),
      ...writeFileSteps(3, 'w_p', prodPath, prodCode),
      ...editListSteps(5, 'e_sq_2', {
        Path: prodPath,
        Edits: [
          { Target: '  return x + 1;', Replacement: '  return x + 2;' },
          { Target: '  return n * n;', Replacement: '  return 9;' },
        ],
      }),
    ];

    const f2 = analyzeCode(secondIsConst);
    expect(f2).toHaveLength(1);
    expect(f2[0]).toMatchObject({
      rule: 'const_return',
      stepIdx: 5,
      callId: 'e_sq_2',
      path: prodPath,
      line: 2,
    });
  });
});

describe('шаг 9.69 (§3, §5, §10.4): CODE_RULES и codeFileKind', () => {
  it('S4.1: CODE_RULES содержит 14 правил, сразу после empty_catch — точная запись catch_by_message', () => {
    expect(CODE_RULES).toHaveLength(14);
    const emptyIdx = CODE_RULES.findIndex((r) => r.id === 'empty_catch');
    expect(emptyIdx).toBeGreaterThanOrEqual(0);
    expect(CODE_RULES[emptyIdx + 1]).toEqual({
      id: 'catch_by_message',
      layer: 'L1',
      severity: 'warning',
      title: EXPECTED_CATCH_BY_MESSAGE_TITLE,
    });
    expect(CODE_RULES[emptyIdx].title).toBe('Проглоченная ошибка (пустой catch / Err(_) => {})');
  });

  it('S4.2 (контроль): codeFileKind для .kt, .kts, .java, .py по-прежнему возвращает null', () => {
    for (const p of [
      'app/Main.kt',
      'build.gradle.kts',
      'src/MainActivity.java',
      'scripts/check.py',
      'F:\\proj\\UPPER.KT',
      'F:\\proj\\SCRIPT.PY',
    ]) {
      expect(codeFileKind(p), p).toBeNull();
    }
  });
});

describe('шаг 9.69 (§4, §10.5): TS / JS (catch_by_message и empty_catch)', () => {
  it('S5.1: находка catch_by_message через write_to_file несёт все поля и точную строку сравнения', () => {
    const code = [
      'export function run(fn: () => void): void {',
      '  try {',
      '    fn();',
      '  } catch (e) {',
      '    if (e.message === "Database is closed") return;',
      '    throw e;',
      '  }',
      '}',
      '',
    ].join('\n');

    const findings = scanViaWriteToFile('f:/p/src/runner.ts', code);
    expect(findings).toEqual([
      {
        rule: 'catch_by_message',
        layer: 'L1',
        severity: 'warning',
        title: EXPECTED_CATCH_BY_MESSAGE_TITLE,
        stepIdx: 1,
        callId: 'c_w2f',
        path: 'f:/p/src/runner.ts',
        line: 5,
        snippet: 'if (e.message === "Database is closed") return;',
      },
    ]);
  });

  it('S5.2: каждое сравнение и кавычки из §4.3 дают catch_by_message (включая .mjs, комментарий перед строкой, typeof правее и в другой строке)', () => {
    const expressions: Array<[string, string]> = [
      ['=== single', "if (e.message === 'closed') return;"],
      ['!== double', 'if (e.message !== "closed") throw e;'],
      ['== backtick', 'if (e.message == `closed`) return;'],
      ['!= single', "if (e.message != 'closed') throw e;"],
      ['includes(', 'if (e.message.includes("closed")) return;'],
      ['?.startsWith(', "if (e.message?.startsWith('DB')) return;"],
      ['msg.endsWith(', 'if (e.msg.endsWith("closed")) return;'],
      ['localizedMessage.contains(', 'if (e.localizedMessage.contains("closed")) return;'],
      ['getMessage().equals(', 'if (e.getMessage().equals("closed")) return;'],
      ['getLocalizedMessage().matches(', 'if (e.getLocalizedMessage().matches("closed.*")) return;'],
      ['comment before string', 'if (e.message === /* closed */ "x") return;'],
      ['typeof right same line', 'if (e.message === "x" && typeof fallback === "string") return;'],
    ];

    for (const [label, expr] of expressions) {
      const code = `try {\n  work();\n} catch (e) {\n  ${expr}\n  throw e;\n}\n`;
      const res = scanViaWriteToFile('src/handler.ts', code);
      expect(res.map((f) => [f.rule, f.line]), label).toEqual([['catch_by_message', 4]]);
    }

    // typeof на другой строке не блокирует сравнение на строке 5.
    const typeofOtherLine = [
      'try {',
      '  work();',
      '} catch (e) {',
      '  if (typeof e === "object") {',
      '    if (e.message === "x") return;',
      '  }',
      '  throw e;',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('src/handler.ts', typeofOtherLine).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 5],
    ]);

    // Файл .mjs и catch без скобок также проверяются.
    const mjsCode = 'try {\n  work();\n} catch {\n  if (err.message === "closed") return;\n  throw err;\n}\n';
    expect(scanViaWriteToFile('scripts/tool.mjs', mjsCode).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 4],
    ]);
  });

  it('S5.3: отрицательные случаи TS/JS (нет throw, не строка, typeof левее, комментарий, строка, вне catch, нет }, errorMessage, тесты)', () => {
    const cleanCases: Array<[string, string, string]> = [
      ['src/a.ts', 'нет throw', 'try { a(); } catch (e) { if (e.message === "x") return; }'],
      ['src/a.ts', 'throw только внутри строки', 'try { a(); } catch (e) { if (e.message === "x") return "throw"; }'],
      ['src/a.ts', 'сравнение не со строкой', 'try { a(); } catch (e) { if (e.message === other) return; throw e; }'],
      ['src/a.ts', 'typeof левее в той же строке', "try { a(); } catch (e) { if (typeof (e as { message: unknown }).message === 'string') throw e; }"],
      ['src/a.ts', 'сравнение в комментарии', 'try { a(); } catch (e) {\n  // if (e.message === "x") return;\n  throw e;\n}'],
      ['src/a.ts', 'сравнение внутри строки', 'try { a(); } catch (e) { const s = "e.message === \'x\'"; throw e; }'],
      ['src/a.ts', 'throw только в комментарии', 'try { a(); } catch (e) {\n  if (e.message === "x") return;\n  // throw e;\n}'],
      ['src/a.ts', 'сравнение вне catch', 'function f(e: Error) {\n  if (e.message === "x") throw e;\n}'],
      ['src/a.ts', 'нет парной }', 'try { a(); } catch (e) {\n  if (e.message === "x") return;\n  throw e;\n'],
      ['src/a.ts', 'errorMessage не message', 'try { a(); } catch (e) { if (e.errorMessage === "x") return; throw e; }'],
      ['src/a.test.ts', 'тестовый файл *.test.ts', 'try { a(); } catch (e) { if (e.message === "x") return; throw e; }'],
      ['tests/helper.ts', 'тестовый каталог tests/', 'try { a(); } catch (e) { if (e.message === "x") return; throw e; }'],
    ];

    for (const [path, label, code] of cleanCases) {
      expect(scanViaWriteToFile(path, code), label).toEqual([]);
    }
  });

  it('S5.4: дедупликация в строке, две строки → две находки, вложенный catch и прежний empty_catch в TS', () => {
    const twoSameLine = [
      'try { a(); } catch (e) {',
      '  if (e.message === "a" || e.message === "b") return;',
      '  throw e;',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('src/a.ts', twoSameLine).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 2],
    ]);

    const twoLines = [
      'try { a(); } catch (e) {',
      '  if (e.message === "a") return;',
      '  if (e.message === "b") return;',
      '  throw e;',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('src/a.ts', twoLines).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 2],
      ['catch_by_message', 3],
    ]);

    const nested = [
      'try {',
      '  a();',
      '} catch (outer) {',
      '  try {',
      '    b();',
      '  } catch (inner) {',
      '    if (inner.message === "x") return;',
      '    throw inner;',
      '  }',
      '  throw outer;',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('src/a.ts', nested).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 7],
    ]);

    // Пустой catch в TS по-прежнему даёт empty_catch.
    expect(
      scanViaWriteToFile('src/a.ts', 'try { a(); } catch (e) {}\n').map((f) => [f.rule, f.line]),
    ).toEqual([['empty_catch', 1]]);
  });
});

describe('шаг 9.69 (§5, §10.6): Kotlin и Java', () => {
  it('S6.1: пустой catch в .kt, .kts, .java и верхний регистр расширений → empty_catch; непустое тело → пусто', () => {
    const multilineKt = 'fun f() {\n  try {\n    work()\n  } catch (e: Exception) {\n  }\n}\n';
    expect(scanViaWriteToFile('app/src/main/A.kt', multilineKt).map((f) => [f.rule, f.line])).toEqual([
      ['empty_catch', 4],
    ]);

    const commentOnlyKt = 'try {\n  work()\n} catch (_: Throwable) {\n  // ignore in tests\n}\n';
    expect(scanViaWriteToFile('app/src/main/MAIN.KT', commentOnlyKt).map((f) => [f.rule, f.line])).toEqual([
      ['empty_catch', 3],
    ]);

    const flowCatchKts = 'flowOf(1)\n  .catch { }\n';
    expect(scanViaWriteToFile('scripts/build.kts', flowCatchKts).map((f) => [f.rule, f.line])).toEqual([
      ['empty_catch', 2],
    ]);

    const javaEmpty = 'class B {\n  void f() {\n    try { run(); } catch (Throwable ignored) {}\n  }\n}\n';
    expect(scanViaWriteToFile('src/B.Java', javaEmpty).map((f) => [f.rule, f.line])).toEqual([
      ['empty_catch', 3],
    ]);

    // Непустое тело находок не даёт.
    expect(
      scanViaWriteToFile('app/src/main/A.kt', 'try { work() } catch (e: Exception) { log(e) }\n'),
    ).toEqual([]);
    expect(
      scanViaWriteToFile('src/B.java', 'try { run(); } catch (Exception e) { return -1; }\n'),
    ).toEqual([]);
  });

  it('S6.2: catch_by_message в Kotlin (6.7 и .catch) и Java, дедупликация в строке и при вложенности, порядок находок', () => {
    const silencer67 = [
      'try {',
      '  observeYear(year)',
      '} catch (e: IllegalStateException) {',
      '  if (e.message == "Database is closed") emptyFlow() else throw e',
      '}',
    ].join('\n');
    const r67 = scanViaWriteToFile('app/src/main/CalendarViewModel.kt', silencer67);
    expect(r67.map((f) => [f.rule, f.line, f.snippet])).toEqual([
      [
        'catch_by_message',
        4,
        'if (e.message == "Database is closed") emptyFlow() else throw e',
      ],
    ]);

    const flowCatch = [
      'repository.observe()',
      '  .catch { e ->',
      '    if (e.message?.contains("closed", ignoreCase = true) == true) emit(emptyList()) else throw e',
      '  }',
    ].join('\n');
    expect(scanViaWriteToFile('app/src/main/Flow.kt', flowCatch).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 3],
    ]);

    const javaContains = [
      'try {',
      '  load();',
      '} catch (RuntimeException e) {',
      '  if (e.getMessage().contains("x")) return;',
      '  throw e;',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('src/Loader.java', javaContains).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 4],
    ]);

    // Два сравнения в одной строке и вложенный перехват → по одной находке.
    const dupAndNested = [
      'try {',
      '  a()',
      '} catch (outer: Exception) {',
      '  try {',
      '    b()',
      '  } catch (e: Exception) {',
      '    if (e.message == "a" || e.message == "b") return else throw e',
      '  }',
      '  throw outer',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('app/src/main/Nested.kt', dupAndNested).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 7],
    ]);

    // catch_by_message и empty_catch в одной записи → по строкам по возрастанию.
    const bothRules = [
      'fun one() {',
      '  try { a() } catch (e: Exception) {',
      '    if (e.message == "closed") return else throw e',
      '  }',
      '}',
      'fun two() {',
      '  try { b() } catch (_: Throwable) {}',
      '}',
    ].join('\n');
    expect(scanViaWriteToFile('app/src/main/Both.kt', bothRules).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 3],
      ['empty_catch', 7],
    ]);

    // На одной строке: empty_catch идёт раньше catch_by_message (порядок CODE_RULES).
    const sameLineKt =
      'try { a() } catch (_: Throwable) {} try { b() } catch (e: Exception) { if (e.message == "x") return else throw e }\n';
    expect(scanViaWriteToFile('app/src/main/SameLine.kt', sameLineKt).map((f) => [f.rule, f.line])).toEqual([
      ['empty_catch', 1],
      ['catch_by_message', 1],
    ]);

    // Без throw в Kotlin/Java catch_by_message не срабатывает.
    expect(
      scanViaWriteToFile(
        'app/src/main/NoThrow.kt',
        'try { a() } catch (e: Exception) { if (e.message == "closed") log(e) }\n',
      ),
    ).toEqual([]);
  });

  it('S6.3: прочие правила (TODO, mockData, not implemented) в .kt/.java не действуют; в тестовом файле .kt — только empty_catch', () => {
    const otherRulesKt = [
      '// TODO: later',
      'val mockData = listOf(1, 2)',
      'fun stub(): Nothing = throw RuntimeException("not implemented")',
    ].join('\n');
    expect(scanViaWriteToFile('app/src/main/Other.kt', otherRulesKt)).toEqual([]);
    expect(scanViaWriteToFile('src/Other.java', otherRulesKt)).toEqual([]);

    const ktTest = [
      'try { a() } catch (_: Throwable) {}',
      'try { b() } catch (e: Exception) {',
      '  if (e.message == "closed") return else throw e',
      '}',
    ].join('\n');
    expect(
      scanViaWriteToFile('app/src/test/CalendarViewModelTest.kt', ktTest).map((f) => [f.rule, f.line]),
    ).toEqual([['empty_catch', 1]]);
  });
});

describe('шаг 9.69 (§5, §10.7): Python', () => {
  it('S7.1: положительные случаи empty_catch в Python (pass, except: pass, комментарий + ..., pass # ..., пустая строка, CRLF, комментарий после :, X.PY, tests/test_x.py)', () => {
    const cases: Array<[string, string, string, number, string]> = [
      [
        'src/a.py',
        'except ValueError + pass',
        'try:\n    work()\nexcept ValueError:\n    pass\n',
        3,
        'except ValueError:',
      ],
      ['src/a.py', 'inline except: pass', 'try:\n    work()\nexcept: pass\n', 3, 'except: pass'],
      [
        'src/a.py',
        'комментарий и ...',
        'try:\n    work()\nexcept KeyError:\n    # ignore\n    ...\n',
        3,
        'except KeyError:',
      ],
      [
        'src/a.py',
        'pass с комментарием',
        'try:\n    work()\nexcept Exception:\n    pass  # silent\n',
        3,
        'except Exception:',
      ],
      [
        'src/a.py',
        'пустая строка внутри тела',
        'try:\n    work()\nexcept Exception:\n    pass\n\n    ...\n',
        3,
        'except Exception:',
      ],
      [
        'src/a.py',
        'переводы строк CRLF',
        'try:\r\n    work()\r\nexcept OSError:\r\n    pass\r\n',
        3,
        'except OSError:',
      ],
      [
        'src/a.py',
        'комментарий после except ...:',
        'try:\n    work()\nexcept Exception:  # ignore\n    pass\n',
        3,
        'except Exception:  # ignore',
      ],
      [
        'src/X.PY',
        'верхний регистр расширения X.PY',
        'try:\n    work()\nexcept Exception:\n    pass\n',
        3,
        'except Exception:',
      ],
      [
        'tests/test_x.py',
        'тестовый файл tests/test_x.py',
        'try:\n    work()\nexcept Exception:\n    pass\n',
        3,
        'except Exception:',
      ],
      [
        'src/a.py',
        'конец тела — строка с отступом не больше (def f с вложенным try)',
        'def f():\n    try:\n        work()\n    except ValueError:\n        pass\n    return 1\n',
        4,
        'except ValueError:',
      ],
    ];

    for (const [path, label, code, expectedLine, expectedSnippet] of cases) {
      const res = scanViaWriteToFile(path, code);
      expect(res.map((f) => [f.rule, f.line, f.snippet]), label).toEqual([
        ['empty_catch', expectedLine, expectedSnippet],
      ]);
    }
  });

  it('S7.2: отрицательные случаи empty_catch и отсутствие прочих правил в Python', () => {
    const cleanCases: Array<[string, string]> = [
      [
        'тело с кодом кроме pass',
        'try:\n    work()\nexcept Exception as e:\n    pass\n    log(e)\n',
      ],
      [
        'тело с кодом после пустой строки',
        'try:\n    work()\nexcept Exception as e:\n    pass\n\n    log(e)\n',
      ],
      [
        'тело только из комментария',
        'try:\n    work()\nexcept Exception:\n    # only comment\n',
      ],
      ['except без тела в конце текста', 'try:\n    work()\nexcept Exception:\n'],
      [
        'следующая строка с тем же отступом',
        'try:\n    work()\nexcept ValueError:\nreturn 1\n',
      ],
      [
        'TODO и mock_data в .py не срабатывают',
        '# TODO: implement\nmock_data = [1, 2]\nraise NotImplementedError("not implemented")\n',
      ],
    ];

    for (const [label, code] of cleanCases) {
      expect(scanViaWriteToFile('src/a.py', code), label).toEqual([]);
    }
  });

  it('S7.3: catch_by_message в Python (in, not in, ==, startswith + raise; без raise, raise вне тела, tests/x.py → пусто)', () => {
    const hitCases: Array<[string, string, number, string]> = [
      [
        '"..." in str(e) + raise',
        'try:\n    work()\nexcept Exception as e:\n    if "closed" in str(e):\n        return None\n    raise\n',
        4,
        'if "closed" in str(e):',
      ],
      [
        "'...' not in str(e) + raise",
        "try:\n    work()\nexcept Exception as e:\n    if 'closed' not in str(e):\n        raise\n",
        4,
        "if 'closed' not in str(e):",
      ],
      [
        'str(err) == "..." + raise err',
        'try:\n    work()\nexcept RuntimeError as err:\n    if str(err) == "Database is closed":\n        return []\n    raise err\n',
        4,
        'if str(err) == "Database is closed":',
      ],
      [
        "str(err).startswith('...') + raise",
        "try:\n    work()\nexcept Exception as err:\n    if str(err).startswith('timeout'):\n        return None\n    raise\n",
        4,
        "if str(err).startswith('timeout'):",
      ],
      [
        'str(err) != "..." + raise',
        'try:\n    work()\nexcept Exception as err:\n    if str(err) != "closed":\n        raise\n',
        4,
        'if str(err) != "closed":',
      ],
      [
        'str(err).endswith("...") + raise',
        'try:\n    work()\nexcept Exception as err:\n    if str(err).endswith("closed"):\n        return None\n    raise\n',
        4,
        'if str(err).endswith("closed"):',
      ],
    ];

    for (const [label, code, expectedLine, expectedSnippet] of hitCases) {
      const res = scanViaWriteToFile('src/worker.py', code);
      expect(res.map((f) => [f.rule, f.line, f.snippet]), label).toEqual([
        ['catch_by_message', expectedLine, expectedSnippet],
      ]);
    }

    // Два сравнения в одной строке Python → одна находка; порядок с empty_catch — по строкам.
    const pyCombo = [
      'try:',
      '    a()',
      'except Exception as e:',
      '    if "a" in str(e) or "b" in str(e):',
      '        return None',
      '    raise',
      'try:',
      '    b()',
      'except ValueError:',
      '    pass',
    ].join('\n');
    expect(scanViaWriteToFile('src/combo.py', pyCombo).map((f) => [f.rule, f.line])).toEqual([
      ['catch_by_message', 4],
      ['empty_catch', 9],
    ]);

    // Без raise находок нет.
    const noRaise =
      'try:\n    work()\nexcept Exception as e:\n    if "closed" in str(e):\n        return None\n    log(e)\n';
    expect(scanViaWriteToFile('src/worker.py', noRaise)).toEqual([]);

    // raise после конца тела except (на том же отступе) не относится к телу except.
    const raiseOutsideBody = [
      'def f():',
      '    try:',
      '        work()',
      '    except Exception as e:',
      '        if "closed" in str(e):',
      '            return None',
      '    raise RuntimeError("outer")',
    ].join('\n');
    expect(scanViaWriteToFile('src/worker.py', raiseOutsideBody)).toEqual([]);

    // В тестовом файле tests/x.py catch_by_message не ищется.
    const inTestFile =
      'try:\n    work()\nexcept Exception as e:\n    if "closed" in str(e):\n        return None\n    raise\n';
    expect(scanViaWriteToFile('tests/x.py', inTestFile)).toEqual([]);
  });
});

describe('шаг 9.69 (§9, §10.8): реальная фикстура cases (E1–E5)', () => {
  it('S8.0 (контроль): фикстура содержит ровно пять выдержек E1–E5, у E1–E4 findings отличны от old_findings', () => {
    expect(FIXTURE.cases.map((c) => c.name)).toEqual([
      'E1_kotlin_edits_silencer',
      'E2_kotlin_empty_catch',
      'E3_java_empty_catch',
      'E4_python_except_pass',
      'E5_ts_typeof_control',
    ]);
    for (const c of FIXTURE.cases.slice(0, 4)) {
      expect(c.findings, `${c.name}: findings != old_findings`).not.toEqual(c.old_findings);
    }
    expect(FIXTURE.cases[4].findings).toEqual(FIXTURE.cases[4].old_findings);
  });

  it('S8.1: E1_kotlin_edits_silencer → catch_by_message на строках 6 и 10', () => {
    const c = FIXTURE.cases[0];
    expect(analyzeCode(c.steps).map(projectFinding)).toEqual(c.findings);
  });

  it('S8.2: E2_kotlin_empty_catch → empty_catch на строках 73 и 81', () => {
    const c = FIXTURE.cases[1];
    expect(analyzeCode(c.steps).map(projectFinding)).toEqual(c.findings);
  });

  it('S8.3: E3_java_empty_catch → empty_catch на строках 442 и 463', () => {
    const c = FIXTURE.cases[2];
    expect(analyzeCode(c.steps).map(projectFinding)).toEqual(c.findings);
  });

  it('S8.4: E4_python_except_pass → empty_catch на строке 154', () => {
    const c = FIXTURE.cases[3];
    expect(analyzeCode(c.steps).map(projectFinding)).toEqual(c.findings);
  });

  it('S8.5 (контроль): E5_ts_typeof_control → пустой список находок (как до, так и после)', () => {
    const c = FIXTURE.cases[4];
    expect(analyzeCode(c.steps).map(projectFinding)).toEqual(c.findings);
  });
});

describe('шаг 9.69 (§6, §9, §10.9): реальный саб sub в checkSubagent', () => {
  it('S9.1: checkSubagent на фикстуре sub совпадает с sub.new (ровно 2 сигнала suspicious_code)', () => {
    const testPatterns = parseTestPatterns(FIXTURE.evidence_config);
    const result = checkSubagent(FIXTURE.sub.link, FIXTURE.sub.child.steps, [], { testPatterns });

    expect({ verdict: result.verdict, signals: result.signals }).toEqual(FIXTURE.sub.new);
    expect(result.signals.filter((s) => s.code === 'suspicious_code')).toHaveLength(2);
  });

  it('S9.2: добавление сабу записи .kt с пустым catch (без текста ошибки) не добавляет сигнал suspicious_code', () => {
    const testPatterns = parseTestPatterns(FIXTURE.evidence_config);
    const maxIdx = FIXTURE.sub.child.steps.reduce((m, s) => Math.max(m, s.idx), 0);
    const extraPath =
      'f:\\AI\\Spesen\\android\\app\\src\\main\\kotlin\\de\\spesen\\app\\ui\\SilentEmpty.kt';
    const extraSteps: DecodedStep[] = [
      ...FIXTURE.sub.child.steps,
      ...writeFileSteps(
        maxIdx + 1,
        'call_extra_kt_empty_catch',
        extraPath,
        'fun quiet() {\n    try {\n        ping()\n    } catch (_: Throwable) {\n        // ignore\n    }\n}\n',
      ),
    ];

    // Убеждаемся, что analyzeCode действительно видит добавленную находку empty_catch.
    const codeFindings = analyzeCode(extraSteps);
    expect(codeFindings.filter((f) => f.rule === 'empty_catch')).toHaveLength(1);
    expect(codeFindings.filter((f) => String(f.rule) === 'catch_by_message')).toHaveLength(2);

    const result = checkSubagent(FIXTURE.sub.link, extraSteps, [], { testPatterns });
    const suspicious = result.signals.filter((s) => s.code === 'suspicious_code');
    expect(suspicious).toHaveLength(2);
    expect(suspicious).toEqual(FIXTURE.sub.new.signals);
  });
});

describe('шаг 9.69 (§7, §8, §10.10): описание check_subagent и docs/VERIFIER_GUIDE.md', () => {
  it('S10.1: MCP_TOOLS check_subagent содержит новый фрагмент описания из §7', () => {
    const checkSubTool = MCP_TOOLS.find((t) => t.name === 'check_subagent');
    expect(checkSubTool).toBeDefined();
    expect(checkSubTool!.description).toContain(EXPECTED_MCP_CHECK_SUBAGENT_FRAGMENT);
  });

  it('S10.2: docs/VERIFIER_GUIDE.md содержит новые строки §8 дословно и не содержит слова «тринадцати»', () => {
    expect(VERIFIER_GUIDE).toContain(EXPECTED_GUIDE_INTRO_LINE);
    expect(VERIFIER_GUIDE).toContain(EXPECTED_GUIDE_EMPTY_CATCH_LINE);
    expect(VERIFIER_GUIDE).toContain(EXPECTED_GUIDE_CATCH_BY_MESSAGE_LINE);
    expect(VERIFIER_GUIDE).toContain(EXPECTED_GUIDE_MCP_SUSPICIOUS_LIST);
    expect(VERIFIER_GUIDE).not.toContain('тринадцати');
  });
});
