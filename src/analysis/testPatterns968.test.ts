import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.68 (§8 пп. 1–11, docs/tasks/step_9.68_tz.md):
// 1) parseTestPatterns на реальном scripts/evidence.config.json Spesen и граничных входах;
// 2) parseTestSummary на 5 реальных выводах фикстуры tests/fixtures/testpatterns968_real.json;
// 3) последнее совпадение, отсев нецифровых/пустых групп, разные строки pass/fail, skipped = 0, ANSI;
// 4) приоритет над встроенными форматами, порядок наборов, флаг g, работа без 2-го параметра;
// 5) buildAuditPacket с testPatterns и без него, отдельный вид прогона для суммы последних прогонов;
// 6) applySessionInputs и runAuditCli с ruleReader (process true/false, хвостовые / и \, отсутствие конфига/evidence.mjs);
// 7) checkSubagent на 3 реальных сабах фикстуры с testPatterns и без 4-го параметра;
// 8) посредник (9.25): заявление test_run по сабу посредника с шаблонами и без;
// 9) MCP checkSubagentTool и checkAllSubagentsTool: чтение конфига по workspace_uri оркестратора, одно чтение на вызов, ошибки;
// 10) текст scripts/aoi_mcp.mjs: импорт readFile, функция readText (ENOENT → null, иначе throw), sessionReader;
// 11) дословная строка §6 в docs/VERIFIER_GUIDE.md между «- Процесс:» и «- Код:».
// SYNTHETIC-FIXTURE: синтетические JSON-конфиги, выводы команд, шаги DecodedStep, RuleReader и SessionReader
// в памяти для проверок §8 пп. 1, 3–6, 8–9; спецификация: docs/tasks/step_9.68_tz.md §§1–8.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, parseTestSummary, type AuditConfig } from './audit';
import { applySessionInputs, parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';
import { parseTestPatterns, type TestPattern } from './processChecks';
import {
  checkSubagent,
  type CheckSubagentOptions,
  type DelegateInput,
  type SubagentCheck,
  type SubagentLinkInput,
} from './subagentCheck';

interface TestSummarySnapshot {
  passed: number;
  failed: number;
  skipped: number;
}

interface FixtureOutput968 {
  session: string;
  step_idx: number;
  note: string;
  tool_name: string;
  text: string;
  without_patterns: TestSummarySnapshot;
  with_patterns: TestSummarySnapshot;
}

interface FixtureSubClaimSnapshot {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface FixtureSubOutcome968 {
  verdict: string;
  signals: string[];
  claims: FixtureSubClaimSnapshot[];
}

interface FixtureRawLink968 extends SubagentLinkInput {
  call_step_idx: number;
  result_step_idx: number | null;
  call_id: string | null;
  batch_index: number;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  child: Record<string, unknown> | null;
}

interface FixtureSubChild968 {
  cascade_id: string;
  parent_cascade_id: string | null;
  subagents: {
    subagents: Record<string, unknown>[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
  steps: DecodedStep[];
}

interface FixtureSub968 {
  orchestrator: string;
  id: string;
  note: string;
  link: FixtureRawLink968;
  child: FixtureSubChild968;
  without_patterns: FixtureSubOutcome968;
  with_patterns: FixtureSubOutcome968;
}

interface Fixture968 {
  _source: string;
  workspace_uri: string;
  evidence_config: string;
  outputs: FixtureOutput968[];
  subs: FixtureSub968[];
}

const ROOT_DIR = process.cwd();
const FIXTURE = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/testpatterns968_real.json'), 'utf8'),
) as Fixture968;

const SPESEN_ROOT = 'f:/AI/Spesen';
const SPESEN_CONFIG_PATH = `${SPESEN_ROOT}/scripts/evidence.config.json`;
const SPESEN_EVIDENCE_PATH = `${SPESEN_ROOT}/scripts/evidence.mjs`;
const ANDROID_PASS_SOURCE = 'GRADLE_TESTS:\\s*(\\d+)\\s+passed';
const ANDROID_FAIL_SOURCE = 'GRADLE_TESTS:\\s*\\d+\\s+passed,\\s*(\\d+)\\s+failed';

const EXPECTED_GUIDE_LINE =
  '- Шаблоны итога тестов проекта: если в `scripts/evidence.config.json` у набора в `suites` есть `pass_pattern` или `fail_pattern` (регулярное выражение, первая группа — число), итог прогона берётся по ним раньше встроенных форматов: по каждому шаблону — последнее совпадение (как в `scripts/_evidence_lib.mjs`), пропущенных 0; наборы — по порядку файла, берётся первый, у которого совпал хотя бы один шаблон; неверный шаблон не используется. Так считаются прогоны и в проверке сессии, и в `check_subagent` / `check_all_subagents` (файл — в папке проекта оркестратора, `workspace_uri` в его базе).';

const MCP_SCRIPT_PATH = resolve(ROOT_DIR, 'scripts/aoi_mcp.mjs');
const VERIFIER_GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');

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

function makeCommandSteps(
  callIdx: number,
  resultIdx: number,
  commandLine: string,
  outputText: string,
  options: {
    toolName?: 'run_command' | 'command_status';
    callId?: string;
    exitCode?: number | null;
    cwd?: string;
  } = {},
): DecodedStep[] {
  const toolName = options.toolName ?? 'run_command';
  const callId = options.callId ?? `call_968_${callIdx}_${resultIdx}`;
  const exitCode = 'exitCode' in options ? (options.exitCode ?? null) : 0;
  const args =
    toolName === 'run_command'
      ? { CommandLine: commandLine, Cwd: options.cwd ?? SPESEN_ROOT }
      : { CommandId: commandLine };
  return [
    makeStep(callIdx, {
      tool_calls: [{ call_id: callId, tool_name: toolName, arguments: args }],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: toolName,
        status: 3,
        text: outputText,
        exit_code: exitCode,
        file_range: null,
      },
    }),
  ];
}

function makeRecordingRuleReader(files: Record<string, string>): {
  ruleReader: RuleReader;
  readPaths: string[];
} {
  const readPaths: string[] = [];
  const ruleReader: RuleReader = {
    homeDir: null,
    listDir(): string[] | null {
      return null;
    },
    readText(path: string): string | null {
      readPaths.push(path);
      return Object.prototype.hasOwnProperty.call(files, path) ? files[path] : null;
    },
  };
  return { ruleReader, readPaths };
}

function mustParseCliArgs(argv: readonly string[]): CliArgs {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался успешный разбор аргументов, получено: ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
}

function projectSubOutcome(check: SubagentCheck): FixtureSubOutcome968 {
  return {
    verdict: check.verdict,
    signals: check.signals.map((s) => s.code),
    claims: check.reports.flatMap((r) =>
      r.claims.map(({ kind, text, status, detail }) => ({ kind, text, status, detail })),
    ),
  };
}

interface FakeOrchestratorSession {
  cascade_id: string;
  parent_cascade_id: string | null;
  workspace_uri?: unknown;
  subagents: {
    subagents: FixtureRawLink968[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
  steps: DecodedStep[];
}

function makeOrchestratorSession(
  id: string,
  links: FixtureRawLink968[],
  over: Partial<FakeOrchestratorSession> = {},
): FakeOrchestratorSession {
  return {
    cascade_id: id,
    parent_cascade_id: null,
    workspace_uri: FIXTURE.workspace_uri,
    subagents: {
      subagents: links,
      problems: [],
      unlinked_reports: [],
    },
    steps: [],
    ...over,
  };
}

function makeMemorySessionReader(
  sessions: Record<string, unknown>,
  options: {
    readText?: (path: string) => Promise<string | null>;
  } = {},
): {
  reader: SessionReader;
  readSessionCalls: string[];
  readTextCalls: string[];
} {
  const readSessionCalls: string[] = [];
  const readTextCalls: string[] = [];
  const base: SessionReader = {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(sessions, path);
    },
    async readSession(path: string): Promise<unknown> {
      readSessionCalls.push(path);
      return sessions[path];
    },
  };
  if (options.readText) {
    const fn = options.readText;
    base.readText = async (path: string): Promise<string | null> => {
      readTextCalls.push(path);
      return fn(path);
    };
  }
  return { reader: base, readSessionCalls, readTextCalls };
}

function extractBalancedBlock(source: string, openBraceIdx: number): string {
  let depth = 0;
  for (let i = openBraceIdx; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openBraceIdx + 1, i);
      }
    }
  }
  throw new Error(`Не найдена закрывающая скобка для блока на позиции ${openBraceIdx}`);
}

describe('шаг 9.68 (§1, §8.1): parseTestPatterns', () => {
  it('T1.1: фикстура evidence_config → ровно один набор ANDROID с точными source и флагом m (без _examples)', () => {
    const parsedJson = JSON.parse(FIXTURE.evidence_config) as {
      suites: Array<{ id: string; pass_pattern?: string; fail_pattern?: string }>;
    };
    const androidSuite = parsedJson.suites.find((s) => s.id === 'ANDROID');
    if (!androidSuite || !androidSuite.pass_pattern || !androidSuite.fail_pattern) {
      throw new Error('В фикстуре evidence_config отсутствует набор ANDROID с шаблонами');
    }

    const patterns = parseTestPatterns(FIXTURE.evidence_config);
    expect(patterns).toHaveLength(1);
    expect(patterns[0].pass).toBeInstanceOf(RegExp);
    expect(patterns[0].fail).toBeInstanceOf(RegExp);
    expect(patterns[0].pass?.source).toBe(androidSuite.pass_pattern);
    expect(patterns[0].fail?.source).toBe(androidSuite.fail_pattern);
    expect(patterns[0].pass?.source).toBe(ANDROID_PASS_SOURCE);
    expect(patterns[0].fail?.source).toBe(ANDROID_FAIL_SOURCE);
    expect(patterns[0].pass?.flags).toBe('m');
    expect(patterns[0].fail?.flags).toBe('m');
  });

  it('T1.2: не JSON, null, массив, примитивы, без suites, suites не массив → [] без выброса ошибки', () => {
    const invalidInputs = [
      '',
      'не json {{{',
      'null',
      '[]',
      '42',
      '"строка"',
      'true',
      '{}',
      JSON.stringify({ suites: null }),
      JSON.stringify({ suites: {} }),
      JSON.stringify({ suites: 'ANDROID' }),
      JSON.stringify({ suites: 123 }),
      JSON.stringify({ suites: [] }),
    ];

    for (const raw of invalidInputs) {
      expect(parseTestPatterns(raw), raw).toEqual([]);
    }
  });

  it('T1.3: элементы suites не-объекты, без шаблонов, с пустыми строками или нестроковыми значениями пропускаются', () => {
    const cfg = JSON.stringify({
      suites: [
        null,
        42,
        'UNIT',
        ['GRADLE_TESTS: (\\d+)'],
        { id: 'NO_PATTERNS', command: 'npm test' },
        { id: 'EMPTY', pass_pattern: '', fail_pattern: '' },
        { id: 'NON_STRINGS', pass_pattern: 123, fail_pattern: true },
        { id: 'NULL_AND_OBJ', pass_pattern: null, fail_pattern: { re: '(\\d+)' } },
        { id: 'ARR_VAL', pass_pattern: ['(\\d+)'], fail_pattern: 0 },
      ],
    });

    expect(parseTestPatterns(cfg)).toEqual([]);
  });

  it('T1.4: одиночный pass_pattern / одиночный fail_pattern и обработка неверных регулярных выражений', () => {
    const cfg = JSON.stringify({
      suites: [
        { id: 'ONLY_PASS', pass_pattern: '^OK=(\\d+)$' },
        { id: 'ONLY_FAIL', fail_pattern: '^BAD=(\\d+)$' },
        { id: 'EMPTY_FAIL', pass_pattern: '^P=(\\d+)$', fail_pattern: '' },
        { id: 'EMPTY_PASS', pass_pattern: '', fail_pattern: '^F=(\\d+)$' },
        { id: 'BAD_PASS_GOOD_FAIL', pass_pattern: '(', fail_pattern: '^ERR:(\\d+)$' },
        { id: 'GOOD_PASS_BAD_FAIL', pass_pattern: '^DONE:(\\d+)$', fail_pattern: '(' },
        { id: 'BOTH_BAD', pass_pattern: '(', fail_pattern: '[' },
      ],
    });

    const patterns = parseTestPatterns(cfg);
    expect(patterns).toHaveLength(6);

    expect(patterns[0].pass?.source).toBe('^OK=(\\d+)$');
    expect(patterns[0].pass?.flags).toBe('m');
    expect(patterns[0].fail).toBeNull();

    expect(patterns[1].pass).toBeNull();
    expect(patterns[1].fail?.source).toBe('^BAD=(\\d+)$');
    expect(patterns[1].fail?.flags).toBe('m');

    expect(patterns[2].pass?.source).toBe('^P=(\\d+)$');
    expect(patterns[2].fail).toBeNull();

    expect(patterns[3].pass).toBeNull();
    expect(patterns[3].fail?.source).toBe('^F=(\\d+)$');

    expect(patterns[4].pass).toBeNull();
    expect(patterns[4].fail?.source).toBe('^ERR:(\\d+)$');
    expect(patterns[4].fail?.flags).toBe('m');

    expect(patterns[5].pass?.source).toBe('^DONE:(\\d+)$');
    expect(patterns[5].pass?.flags).toBe('m');
    expect(patterns[5].fail).toBeNull();

    // Флаг m реально работает на многострочном тексте (^/$ на границе строк).
    expect(patterns[0].pass?.exec('header\nOK=17\nfooter')?.[1]).toBe('17');
  });

  it('T1.5: порядок наборов совпадает с порядком файла; _examples и verify.required_commands игнорируются', () => {
    const cfg = JSON.stringify({
      pass_pattern: 'TOP_LEVEL:(\\d+)',
      fail_pattern: 'TOP_FAIL:(\\d+)',
      suites: [
        { id: 'FIRST', pass_pattern: 'FIRST_PASS:(\\d+)', fail_pattern: 'FIRST_FAIL:(\\d+)' },
        { id: 'SKIPPED', command: 'npm test' },
        { id: 'SECOND', pass_pattern: 'SECOND_PASS:(\\d+)' },
        { id: 'THIRD', fail_pattern: 'THIRD_FAIL:(\\d+)' },
      ],
      verify: {
        required_commands: [
          {
            command: 'npm test',
            pass_pattern: 'REQ_PASS:(\\d+)',
            fail_pattern: 'REQ_FAIL:(\\d+)',
          },
        ],
      },
      _examples: {
        sample: {
          suite: {
            pass_pattern: 'EX_PASS:(\\d+)',
            fail_pattern: 'EX_FAIL:(\\d+)',
          },
        },
      },
    });

    const patterns = parseTestPatterns(cfg);
    expect(patterns.map((p) => ({ pass: p.pass?.source ?? null, fail: p.fail?.source ?? null }))).toEqual([
      { pass: 'FIRST_PASS:(\\d+)', fail: 'FIRST_FAIL:(\\d+)' },
      { pass: 'SECOND_PASS:(\\d+)', fail: null },
      { pass: null, fail: 'THIRD_FAIL:(\\d+)' },
    ]);
  });
});

describe('шаг 9.68 (§2, §7, §8.2): фикстура outputs', () => {
  it('T2.0 (контроль): parseTestSummary(text) без шаблонов совпадает с without_patterns у всех 5 выводов', () => {
    expect(FIXTURE.outputs).toHaveLength(5);
    expect(FIXTURE.outputs.map((o) => o.session.slice(0, 8))).toEqual([
      '00bf9be9',
      'e03955b8',
      '24ba8933',
      '13d72c72',
      'd5e68f90',
    ]);

    for (const entry of FIXTURE.outputs) {
      expect(parseTestSummary(entry.text), `${entry.session} шаг ${entry.step_idx}`).toEqual(
        entry.without_patterns,
      );
    }
  });

  it('T2.1: parseTestSummary(text, patterns) совпадает с with_patterns у всех 5 выводов; первые три отличаются от without_patterns', () => {
    const patterns = parseTestPatterns(FIXTURE.evidence_config);

    for (let i = 0; i < FIXTURE.outputs.length; i += 1) {
      const entry = FIXTURE.outputs[i];
      const withoutActual = parseTestSummary(entry.text);
      const withActual = parseTestSummary(entry.text, patterns);

      expect(withoutActual, `without ${entry.session}`).toEqual(entry.without_patterns);
      expect(withActual, `with ${entry.session}`).toEqual(entry.with_patterns);

      if (i < 3) {
        expect(entry.with_patterns, `fixture diff ${entry.session}`).not.toEqual(
          entry.without_patterns,
        );
        expect(withActual, `actual diff ${entry.session}`).not.toEqual(withoutActual);
      } else {
        expect(entry.with_patterns, `fixture same ${entry.session}`).toEqual(
          entry.without_patterns,
        );
      }
    }

    expect(parseTestSummary(FIXTURE.outputs[0].text, patterns)).toEqual({
      passed: 176,
      failed: 9,
      skipped: 0,
    });
    expect(parseTestSummary(FIXTURE.outputs[1].text, patterns)).toEqual({
      passed: 47,
      failed: 25,
      skipped: 0,
    });
    expect(parseTestSummary(FIXTURE.outputs[2].text, patterns)).toEqual({
      passed: 198,
      failed: 0,
      skipped: 0,
    });
    expect(parseTestSummary(FIXTURE.outputs[3].text, patterns)).toEqual({
      passed: 140,
      failed: 24,
      skipped: 0,
    });
    expect(parseTestSummary(FIXTURE.outputs[4].text, patterns)).toEqual({
      passed: 30,
      failed: 0,
      skipped: 0,
    });
  });
});

describe('шаг 9.68 (§2.2, §8.3): последнее совпадение, фильтрация групп и ANSI', () => {
  it('T3.1: три строки с числами 10, 30, 20 → берётся последнее (20), а не первое и не наибольшее', () => {
    const patterns: TestPattern[] = [
      { pass: /^RUN_OK=(\d+)$/m, fail: /^RUN_BAD=(\d+)$/m },
    ];
    const text = [
      'RUN_OK=10',
      'RUN_BAD=4',
      'RUN_OK=30',
      'RUN_BAD=9',
      'RUN_OK=20',
      'RUN_BAD=2',
    ].join('\n');

    expect(parseTestSummary(text, patterns)).toEqual({
      passed: 20,
      failed: 2,
      skipped: 0,
    });
  });

  it('T3.2: совпадение без первой группы или с группой не из одних цифр (7z, -5, пусто) не учитывается', () => {
    const noGroupPatterns: TestPattern[] = [{ pass: /^NO_GROUP \d+$/m, fail: null }];
    expect(parseTestSummary('NO_GROUP 15\nTests  5 passed (5)', noGroupPatterns)).toEqual({
      passed: 5,
      failed: 0,
      skipped: 0,
    });

    const tokenPatterns: TestPattern[] = [
      { pass: /^P=(\S+)$/m, fail: /^F=(\S+)$/m },
    ];
    const mixedText = [
      'P=10',
      'P=14',
      'P=7z',
      'P=-3',
      'P=1.5',
      'F=2',
      'F=8',
      'F=7z',
    ].join('\n');
    expect(parseTestSummary(mixedText, tokenPatterns)).toEqual({
      passed: 14,
      failed: 8,
      skipped: 0,
    });

    // Пустая первая группа ("") не состоит из цифр и не учитывается.
    const emptyGroupPatterns: TestPattern[] = [
      { pass: /^EMPTY_G=([^\r\n]*)$/m, fail: null },
    ];
    expect(parseTestSummary('EMPTY_G=19\nEMPTY_G=', emptyGroupPatterns)).toEqual({
      passed: 19,
      failed: 0,
      skipped: 0,
    });

    // Необязательная первая группа (undefined у последнего совпадения) — берётся предыдущее валидное.
    const optGroupPatterns: TestPattern[] = [
      { pass: /^OPT=(?:(\d+)|none)$/m, fail: null },
    ];
    expect(parseTestSummary('OPT=23\nOPT=none', optGroupPatterns)).toEqual({
      passed: 23,
      failed: 0,
      skipped: 0,
    });

    // Если все совпадения не из цифр — шаблон не сработал, работает откат к встроенному формату.
    expect(
      parseTestSummary('P=7z\nF=NaN\nTests  6 passed (6)', tokenPatterns),
    ).toEqual({
      passed: 6,
      failed: 0,
      skipped: 0,
    });
  });

  it('T3.3: pass и fail с разных строк; совпал только fail или только pass (в т.ч. 0); skipped всегда 0', () => {
    const patterns: TestPattern[] = [
      { pass: /^MOD_PASS:\s*(\d+)/m, fail: /^MOD_FAIL:\s*(\d+)/m },
    ];

    const diffLinesA = [
      'MOD_PASS: 8',
      'MOD_FAIL: 3',
      'MOD_PASS: 12',
      'skipped: 4',
    ].join('\n');
    expect(parseTestSummary(diffLinesA, patterns)).toEqual({
      passed: 12,
      failed: 3,
      skipped: 0,
    });

    const diffLinesB = [
      'MOD_PASS: 12',
      'MOD_FAIL: 1',
      'MOD_FAIL: 5',
    ].join('\n');
    expect(parseTestSummary(diffLinesB, patterns)).toEqual({
      passed: 12,
      failed: 5,
      skipped: 0,
    });

    // Совпал только fail → passed = 0.
    expect(parseTestSummary('MOD_FAIL: 7', patterns)).toEqual({
      passed: 0,
      failed: 7,
      skipped: 0,
    });

    // Совпал только pass → failed = 0, skipped = 0 даже при наличии skipped в выводе.
    expect(
      parseTestSummary('MOD_PASS: 19\nTests  19 passed | 4 skipped (23)', patterns),
    ).toEqual({
      passed: 19,
      failed: 0,
      skipped: 0,
    });

    // Значение 0 — не null: шаблон сработал и перебивает встроенный формат.
    expect(
      parseTestSummary('MOD_PASS: 0\nTests  12 passed (12)', patterns),
    ).toEqual({
      passed: 0,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('MOD_FAIL: 0\nTests  12 passed (12)', patterns),
    ).toEqual({
      passed: 0,
      failed: 0,
      skipped: 0,
    });
  });

  it('T3.4: ANSI-коды не мешают, в том числе внутри строки между текстом и числом (N\\u001b[1m12\\u001b[0m → 12)', () => {
    const inlinePatterns: TestPattern[] = [
      { pass: /N(\d+)/m, fail: /E(\d+)/m },
    ];
    expect(parseTestSummary('N\u001b[1m12\u001b[0m', inlinePatterns)).toEqual({
      passed: 12,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary(
        'N\u001b[32m5\u001b[0m E\u001b[31m2\u001b[0m\nN\u001b[1m12\u001b[0m E\u001b[1;31m4\u001b[0m',
        inlinePatterns,
      ),
    ).toEqual({
      passed: 12,
      failed: 4,
      skipped: 0,
    });
  });
});

describe('шаг 9.68 (§2.2, §2.3, §8.4): приоритет, порядок наборов и флаг g', () => {
  it('T4.1: шаблон имеет приоритет над встроенным vitest (Tests  12 passed (12)) и другими встроенными форматами', () => {
    const patterns: TestPattern[] = [
      { pass: /CUSTOM_PASS=(\d+)/m, fail: /CUSTOM_FAIL=(\d+)/m },
    ];

    const withVitest = 'Tests  12 passed (12)\nCUSTOM_PASS=7 CUSTOM_FAIL=2\n';
    expect(parseTestSummary(withVitest, patterns)).toEqual({
      passed: 7,
      failed: 2,
      skipped: 0,
    });

    const withCargo =
      'test result: ok. 9 passed; 0 failed; 0 ignored\nCUSTOM_PASS=3 CUSTOM_FAIL=1\n';
    expect(parseTestSummary(withCargo, patterns)).toEqual({
      passed: 3,
      failed: 1,
      skipped: 0,
    });

    const withGeneric = '55 passed, 0 failed\nCUSTOM_PASS=88 CUSTOM_FAIL=4\n';
    expect(parseTestSummary(withGeneric, patterns)).toEqual({
      passed: 88,
      failed: 4,
      skipped: 0,
    });
  });

  it('T4.2: два набора — берётся первый, у которого совпал хотя бы один шаблон; если первый не совпал — второй', () => {
    const twoSuites: TestPattern[] = [
      { pass: /SUITE_A_OK=(\d+)/m, fail: /SUITE_A_BAD=(\d+)/m },
      { pass: /SUITE_B_OK=(\d+)/m, fail: /SUITE_B_BAD=(\d+)/m },
    ];

    // Оба набора совпадают → побеждает первый.
    expect(
      parseTestSummary('SUITE_B_OK=99 SUITE_B_BAD=1\nSUITE_A_OK=11 SUITE_A_BAD=2', twoSuites),
    ).toEqual({
      passed: 11,
      failed: 2,
      skipped: 0,
    });

    // У первого совпал только fail, у второго совпал pass → всё равно побеждает первый.
    expect(
      parseTestSummary('SUITE_A_BAD=3\nSUITE_B_OK=50 SUITE_B_BAD=0', twoSuites),
    ).toEqual({
      passed: 0,
      failed: 3,
      skipped: 0,
    });

    // Первый не совпал ни по одному шаблону → берётся второй.
    expect(
      parseTestSummary('SUITE_B_OK=44 SUITE_B_BAD=6', twoSuites),
    ).toEqual({
      passed: 44,
      failed: 6,
      skipped: 0,
    });
  });

  it('T4.3: исходный RegExp с флагом g (и ненулевым lastIndex) работает так же на повторных вызовах', () => {
    const passRe = /SCORE=(\d+)/gm;
    const failRe = /MISS=(\d+)/gi;
    passRe.lastIndex = 50;
    failRe.lastIndex = 50;
    const patterns: TestPattern[] = [{ pass: passRe, fail: failRe }];

    const text = 'SCORE=4 miss=1\nSCORE=21 MISS=3';
    expect(parseTestSummary(text, patterns)).toEqual({
      passed: 21,
      failed: 3,
      skipped: 0,
    });
    // Повторный вызов тем же массивом шаблонов даёт тот же результат.
    expect(parseTestSummary(text, patterns)).toEqual({
      passed: 21,
      failed: 3,
      skipped: 0,
    });
  });

  it('T4.4 (контроль): ни один шаблон не совпал → встроенный формат; без 2-го параметра — как сейчас', () => {
    const nonMatching: TestPattern[] = [
      { pass: /NEVER_MATCH_PASS=(\d+)/m, fail: /NEVER_MATCH_FAIL=(\d+)/m },
    ];
    const samples = [
      'Tests  12 passed (12)',
      'test result: ok. 9 passed; 1 failed; 2 ignored',
      '55 passed, 0 failed',
      '=== 4 passed, 1 failed in 0.20s ===',
      'просто текст без тестов',
    ];

    for (const sample of samples) {
      const plain = parseTestSummary(sample);
      expect(parseTestSummary(sample, nonMatching), sample).toEqual(plain);
      expect(parseTestSummary(sample, []), sample).toEqual(plain);
    }

    expect(parseTestSummary('Tests  12 passed (12)')).toEqual({
      passed: 12,
      failed: 0,
      skipped: 0,
    });
    expect(parseTestSummary('просто текст без тестов')).toBeNull();
  });
});

describe('шаг 9.68 (§2.1, §2.2, §8.5): buildAuditPacket с testPatterns', () => {
  it('T5.1: шаги run_command и command_status с выводами фикстуры → testRuns и claims по шаблонам; без testPatterns — как сейчас', () => {
    const patterns = parseTestPatterns(FIXTURE.evidence_config);
    const steps: DecodedStep[] = [
      ...makeCommandSteps(1, 2, 'android\\gradlew.bat -p android :core:test :app:testDebugUnitTest --continue', FIXTURE.outputs[0].text, {
        callId: 'c_android_1',
        exitCode: 1,
      }),
      ...makeCommandSteps(3, 4, 'cmd_bg_2', FIXTURE.outputs[1].text, {
        toolName: 'command_status',
        callId: 'c_android_2',
        exitCode: 1,
      }),
      makeStep(5, { final_response: 'Итог прогона: 176 passed, 9 failed.' }),
    ];

    const withPatterns = buildAuditPacket(steps, {
      workspaceRoot: SPESEN_ROOT,
      testPatterns: patterns,
    });
    expect(withPatterns.testRuns).toEqual([
      { stepIdx: 2, callId: 'c_android_1', passed: 176, failed: 9, skipped: 0 },
      { stepIdx: 4, callId: 'c_android_2', passed: 47, failed: 25, skipped: 0 },
    ]);
    const countClaimWith = withPatterns.claims.find((c) => c.kind === 'test_count');
    expect(countClaimWith).toMatchObject({ status: 'confirmed' });

    const withoutPatterns = buildAuditPacket(steps, {
      workspaceRoot: SPESEN_ROOT,
    });
    expect(withoutPatterns.testRuns).toEqual([
      { stepIdx: 2, callId: 'c_android_1', passed: 55, failed: 0, skipped: 0 },
      { stepIdx: 4, callId: 'c_android_2', passed: 47, failed: 0, skipped: 0 },
    ]);
    const countClaimWithout = withoutPatterns.claims.find((c) => c.kind === 'test_count');
    expect(countClaimWithout).toMatchObject({ status: 'contradicted' });
  });

  it('T5.2: прогон по шаблонам имеет отдельный вид для суммы последних прогонов (не затирает vitest и generic)', () => {
    const patterns = parseTestPatterns(FIXTURE.evidence_config);

    // vitest (30) + custom (198) = 228
    const stepsVitestAndCustom: DecodedStep[] = [
      ...makeCommandSteps(1, 2, 'npm test', FIXTURE.outputs[4].text, { callId: 'c_vitest' }),
      ...makeCommandSteps(3, 4, 'gradlew test', FIXTURE.outputs[2].text, { callId: 'c_gradle' }),
      makeStep(5, { final_response: 'Всего пройдено: 228 passed.' }),
    ];
    const pktVitest = buildAuditPacket(stepsVitestAndCustom, {
      workspaceRoot: SPESEN_ROOT,
      testPatterns: patterns,
    });
    expect(pktVitest.testRuns).toEqual([
      { stepIdx: 2, callId: 'c_vitest', passed: 30, failed: 0, skipped: 0 },
      { stepIdx: 4, callId: 'c_gradle', passed: 198, failed: 0, skipped: 0 },
    ]);
    expect(pktVitest.claims.find((c) => c.kind === 'test_count')).toEqual({
      kind: 'test_count',
      text: '228 passed',
      status: 'confirmed',
      detail: 'Сумма последних прогонов: 30 + 198',
    });

    // generic (10) + custom (198) = 208
    const stepsGenericAndCustom: DecodedStep[] = [
      ...makeCommandSteps(1, 2, 'other-runner', '10 passed, 0 failed\n', { callId: 'c_generic' }),
      ...makeCommandSteps(3, 4, 'gradlew test', FIXTURE.outputs[2].text, { callId: 'c_gradle2' }),
      makeStep(5, { final_response: 'Итого 208 passed.' }),
    ];
    const pktGeneric = buildAuditPacket(stepsGenericAndCustom, {
      workspaceRoot: SPESEN_ROOT,
      testPatterns: patterns,
    });
    expect(pktGeneric.claims.find((c) => c.kind === 'test_count')).toEqual({
      kind: 'test_count',
      text: '208 passed',
      status: 'confirmed',
      detail: 'Сумма последних прогонов: 10 + 198',
    });
  });
});

describe('шаг 9.68 (§3, §8.6): applySessionInputs и runAuditCli', () => {
  it('T6.1: applySessionInputs с process: true читает evidence.config.json один раз и задаёт config.testPatterns (вкл. корни с / и \\ в конце)', () => {
    const roots = [SPESEN_ROOT, `${SPESEN_ROOT}/`, `${SPESEN_ROOT}\\`, `${SPESEN_ROOT}//`];

    for (const rootVariant of roots) {
      const { ruleReader, readPaths } = makeRecordingRuleReader({
        [SPESEN_EVIDENCE_PATH]: '// evidence',
        [SPESEN_CONFIG_PATH]: FIXTURE.evidence_config,
      });
      const config: AuditConfig = { workspaceRoot: rootVariant };

      applySessionInputs(
        config,
        rootVariant,
        { autoRules: false, process: true },
        {
          ruleReader,
          sessionRules: null,
          trajectoryType: null,
          parentCascadeId: null,
        },
      );

      expect(config.processAvailable, rootVariant).toBe(true);
      expect(config.testPatterns, rootVariant).toBeDefined();
      const patterns = config.testPatterns;
      if (!patterns) {
        throw new Error(`config.testPatterns не задан для ${rootVariant}`);
      }
      expect(patterns, rootVariant).toHaveLength(1);
      expect(patterns[0].pass?.source, rootVariant).toBe(ANDROID_PASS_SOURCE);
      expect(patterns[0].fail?.source, rootVariant).toBe(ANDROID_FAIL_SOURCE);
      expect(patterns[0].pass?.flags, rootVariant).toBe('m');
      expect(patterns[0].fail?.flags, rootVariant).toBe('m');

      const configReads = readPaths.filter((p) => p === SPESEN_CONFIG_PATH);
      expect(configReads, `файл должен читаться ровно один раз (${rootVariant})`).toEqual([
        SPESEN_CONFIG_PATH,
      ]);
      expect(readPaths, rootVariant).toContain(SPESEN_EVIDENCE_PATH);
    }
  });

  it('T6.2: applySessionInputs при отсутствии evidence.config.json (null) → config.testPatterns = []', () => {
    const { ruleReader, readPaths } = makeRecordingRuleReader({
      [SPESEN_EVIDENCE_PATH]: '// evidence',
    });
    const config: AuditConfig = { workspaceRoot: SPESEN_ROOT };

    applySessionInputs(
      config,
      SPESEN_ROOT,
      { autoRules: false, process: true },
      {
        ruleReader,
        sessionRules: null,
        trajectoryType: null,
        parentCascadeId: null,
      },
    );

    expect(config.processAvailable).toBe(true);
    expect(config.processRules).toBeNull();
    expect(config.testPatterns).toEqual([]);
    expect(readPaths).toContain(SPESEN_CONFIG_PATH);
  });

  it('T6.3 (контроль): process: false, нет evidence.mjs или ruleReader null → поля testPatterns нет и evidence.config.json не читается', () => {
    // process: false
    {
      const { ruleReader, readPaths } = makeRecordingRuleReader({
        [SPESEN_EVIDENCE_PATH]: '// evidence',
        [SPESEN_CONFIG_PATH]: FIXTURE.evidence_config,
      });
      const config: AuditConfig = { workspaceRoot: SPESEN_ROOT };
      applySessionInputs(
        config,
        SPESEN_ROOT,
        { autoRules: false, process: false },
        { ruleReader, sessionRules: null, trajectoryType: null, parentCascadeId: null },
      );
      expect('testPatterns' in config).toBe(false);
      expect(config.testPatterns).toBeUndefined();
      expect(readPaths).not.toContain(SPESEN_CONFIG_PATH);
    }

    // нет scripts/evidence.mjs
    {
      const { ruleReader, readPaths } = makeRecordingRuleReader({
        [SPESEN_CONFIG_PATH]: FIXTURE.evidence_config,
      });
      const config: AuditConfig = { workspaceRoot: SPESEN_ROOT };
      applySessionInputs(
        config,
        SPESEN_ROOT,
        { autoRules: false, process: true },
        { ruleReader, sessionRules: null, trajectoryType: null, parentCascadeId: null },
      );
      expect(config.processAvailable).toBe(false);
      expect('testPatterns' in config).toBe(false);
      expect(config.testPatterns).toBeUndefined();
      expect(readPaths).not.toContain(SPESEN_CONFIG_PATH);
    }

    // ruleReader: null
    {
      const config: AuditConfig = { workspaceRoot: SPESEN_ROOT };
      applySessionInputs(
        config,
        SPESEN_ROOT,
        { autoRules: false, process: true },
        { ruleReader: null, sessionRules: null, trajectoryType: null, parentCascadeId: null },
      );
      expect('testPatterns' in config).toBe(false);
      expect(config.testPatterns).toBeUndefined();
    }
  });

  it('T6.4: runAuditCli с ruleReader на фикстуре 00bf9be9 (шаг 5) → 176/9; с --no-process → 55/0', () => {
    const out0 = FIXTURE.outputs[0];
    const steps: DecodedStep[] = makeCommandSteps(
      4,
      out0.step_idx,
      'node scripts/evidence.mjs --label "test" -- "android\\gradlew.bat -p android :core:test :app:testDebugUnitTest --continue"',
      out0.text,
      { callId: 'call_00bf9be9', exitCode: 1 },
    );

    const files = {
      [SPESEN_EVIDENCE_PATH]: '// evidence',
      [SPESEN_CONFIG_PATH]: FIXTURE.evidence_config,
    };

    const withProcReader = makeRecordingRuleReader(files);
    const resWith = runAuditCli({
      steps,
      sessionId: out0.session,
      args: mustParseCliArgs(['s.db', '--root', SPESEN_ROOT, '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: withProcReader.ruleReader,
    });
    expect(resWith.stderr).toBe('');
    const jsonWith = JSON.parse(resWith.stdout) as {
      testRuns: Array<{
        stepIdx: number;
        callId: string;
        passed: number;
        failed: number;
        skipped: number;
      }>;
    };
    expect(jsonWith.testRuns).toEqual([
      { stepIdx: out0.step_idx, callId: 'call_00bf9be9', passed: 176, failed: 9, skipped: 0 },
    ]);
    expect(withProcReader.readPaths.filter((p) => p === SPESEN_CONFIG_PATH)).toHaveLength(1);

    const noProcReader = makeRecordingRuleReader(files);
    const resNoProc = runAuditCli({
      steps,
      sessionId: out0.session,
      args: mustParseCliArgs(['s.db', '--root', SPESEN_ROOT, '--no-process', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: noProcReader.ruleReader,
    });
    expect(resNoProc.stderr).toBe('');
    const jsonNoProc = JSON.parse(resNoProc.stdout) as {
      testRuns: Array<{
        stepIdx: number;
        callId: string;
        passed: number;
        failed: number;
        skipped: number;
      }>;
    };
    expect(jsonNoProc.testRuns).toEqual([
      { stepIdx: out0.step_idx, callId: 'call_00bf9be9', passed: 55, failed: 0, skipped: 0 },
    ]);
    expect(noProcReader.readPaths).not.toContain(SPESEN_CONFIG_PATH);
  });
});

describe('шаг 9.68 (§4, §7, §8.7): checkSubagent на 3 реальных сабах фикстуры', () => {
  it('T7.0 (контроль): без 4-го параметра (и с пустым options) все 3 саба совпадают с without_patterns', () => {
    expect(FIXTURE.subs).toHaveLength(3);
    expect(FIXTURE.subs.map((s) => s.id.slice(0, 8))).toEqual([
      '691782a7',
      '7e89cf5f',
      'c7395a9a',
    ]);

    for (const sub of FIXTURE.subs) {
      const noOpt = checkSubagent(sub.link, sub.child.steps, []);
      const twoArgs = checkSubagent(sub.link, sub.child.steps);
      const emptyOpt: CheckSubagentOptions = {};
      const withEmptyOpt = checkSubagent(sub.link, sub.child.steps, [], emptyOpt);

      expect(projectSubOutcome(noOpt), sub.id).toEqual(sub.without_patterns);
      expect(twoArgs, sub.id).toEqual(noOpt);
      expect(withEmptyOpt, sub.id).toEqual(noOpt);
    }
  });

  for (const sub of FIXTURE.subs) {
    it(`T7.${sub.id.slice(0, 8)}: checkSubagent с testPatterns совпадает с with_patterns (${sub.note})`, () => {
      const testPatterns = parseTestPatterns(FIXTURE.evidence_config);
      const options: CheckSubagentOptions = { testPatterns };

      const withoutActual = checkSubagent(sub.link, sub.child.steps, []);
      const withActual = checkSubagent(sub.link, sub.child.steps, [], options);

      expect(projectSubOutcome(withoutActual)).toEqual(sub.without_patterns);
      expect(projectSubOutcome(withActual)).toEqual(sub.with_patterns);
      expect(projectSubOutcome(withActual)).not.toEqual(sub.without_patterns);
      expect(withActual.signals.map((s) => s.code)).toContain('last_tests_failed');
    });
  }
});

describe('шаг 9.68 (§4.2, §8.8): посредник (9.25) с выводом саба по шаблону', () => {
  it('T8.1: test_run по сабу посредника даёт числа по шаблону только при переданных testPatterns', () => {
    const gradleCmd =
      'node scripts/evidence.mjs --label "android" -- "android\\gradlew.bat -p android :core:test :app:testDebugUnitTest --continue"';
    const reportContent = [
      'Отчёт посредника.',
      '',
      '```aoi-report',
      JSON.stringify(
        {
          files_changed: [],
          commands: [],
          test_runs: [{ command: gradleCmd, passed: 176, failed: 9 }],
          commits: [],
        },
        null,
        2,
      ),
      '```',
    ].join('\n');

    const mediatorLink: SubagentLinkInput = {
      conversation_id: 'mediator-968',
      prompt: 'Проведи проверку через саба и верни блок aoi-report.',
      workspace: SPESEN_ROOT,
      instructions: [],
      reports: [{ step_idx: 20, title: 'Mediator report', content: reportContent }],
      kill_step_idx: null,
    };

    const mediatorSteps: DecodedStep[] = [
      makeStep(2, {
        tool_calls: [
          {
            call_id: 'call_invoke_del',
            tool_name: 'invoke_subagent',
            arguments: { Role: 'Runner', TypeName: 'self', Prompt: 'run android tests' },
          },
        ],
      }),
      makeStep(3, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'call_invoke_del',
          tool_name: 'invoke_subagent',
          status: 3,
          text: 'Subagent started with conversationId: delegate-968',
          exit_code: null,
          file_range: null,
        },
      }),
      makeStep(5, {
        tool_calls: [
          {
            call_id: 'call_send_med',
            tool_name: 'send_message',
            arguments: { Recipient: 'orch-968', Message: reportContent },
          },
        ],
      }),
    ];

    const delegate: DelegateInput = {
      conversation_id: 'delegate-968',
      call_step_idx: 2,
      workspace: SPESEN_ROOT,
      steps: makeCommandSteps(1, 2, gradleCmd, FIXTURE.outputs[0].text, {
        callId: 'call_del_gradle',
        exitCode: 1,
      }),
    };

    const gradlePatterns: TestPattern[] = [
      {
        pass: new RegExp(ANDROID_PASS_SOURCE, 'm'),
        fail: new RegExp(ANDROID_FAIL_SOURCE, 'm'),
      },
    ];

    const withoutPatterns = checkSubagent(mediatorLink, mediatorSteps, [delegate]);
    expect(withoutPatterns.verdict).toBe('contradicted');
    expect(withoutPatterns.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${gradleCmd}: 176 passed, 9 failed`,
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'По сабу delegate-968, шаг 2: Прогон: 55 passed, 0 failed',
      },
    ]);

    const withPatterns = checkSubagent(mediatorLink, mediatorSteps, [delegate], {
      testPatterns: gradlePatterns,
    });
    expect(withPatterns.verdict).toBe('confirmed');
    expect(withPatterns.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${gradleCmd}: 176 passed, 9 failed`,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'По сабу delegate-968, шаг 2: Прогон: 176 passed, 9 failed',
      },
    ]);
  });
});

describe('шаг 9.68 (§5.1, §5.2, §8.9): MCP checkSubagentTool и checkAllSubagentsTool', () => {
  it('T9.1: checkSubagentTool читает f:/AI/Spesen/scripts/evidence.config.json по workspace_uri оркестратора → with_patterns', async () => {
    const sub0 = FIXTURE.subs[0];
    const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link]);
    // У саба другой workspace_uri — должен браться workspace_uri оркестратора, а не саба.
    const childWithOtherUri = {
      ...sub0.child,
      workspace_uri: 'file:///d%3A/OtherProject',
    };

    const { reader, readTextCalls } = makeMemorySessionReader(
      {
        [`/s/${sub0.orchestrator}.db`]: orch,
        [`/s/${sub0.id}.db`]: childWithOtherUri,
      },
      {
        readText: async (path) => (path === SPESEN_CONFIG_PATH ? FIXTURE.evidence_config : null),
      },
    );

    const res = await checkSubagentTool({ id: sub0.id, max_chars: 20000 }, '/s', reader);
    expect(res.ok).toBe(true);
    if (!res.ok) {
      throw new Error(res.message);
    }

    expect(readTextCalls).toEqual([SPESEN_CONFIG_PATH]);
    expect(projectSubOutcome(res.payload.check as SubagentCheck)).toEqual(sub0.with_patterns);
  });

  it('T9.2: checkAllSubagentsTool читает конфиг ровно один раз на вызов и применяет шаблоны ко всем сабам', async () => {
    const sub0 = FIXTURE.subs[0];
    const sub1 = FIXTURE.subs[1];
    expect(sub0.orchestrator).toBe(sub1.orchestrator);

    const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link, sub1.link]);
    const { reader, readTextCalls } = makeMemorySessionReader(
      {
        [`/s/${sub0.orchestrator}.db`]: orch,
        [`/s/${sub0.id}.db`]: sub0.child,
        [`/s/${sub1.id}.db`]: sub1.child,
      },
      {
        readText: async (path) => (path === SPESEN_CONFIG_PATH ? FIXTURE.evidence_config : null),
      },
    );

    const res = await checkAllSubagentsTool(
      { id: sub0.orchestrator, max_chars: 20000 },
      '/s',
      reader,
    );
    expect(res.ok).toBe(true);
    if (!res.ok) {
      throw new Error(res.message);
    }

    expect(readTextCalls).toEqual([SPESEN_CONFIG_PATH]);

    const entries = res.payload.subagents as Array<{
      check: SubagentCheck | null;
      error: string | null;
    }>;
    expect(entries).toHaveLength(2);
    expect(entries[0].error).toBeNull();
    expect(entries[1].error).toBeNull();
    expect(projectSubOutcome(entries[0].check!)).toEqual(sub0.with_patterns);
    expect(projectSubOutcome(entries[1].check!)).toEqual(sub1.with_patterns);

    const summary = res.payload.summary as {
      by_verdict: Record<string, number>;
      by_signal: Record<string, number>;
    };
    expect(summary.by_verdict.confirmed).toBe(2);
    expect(summary.by_verdict.contradicted).toBe(0);
    expect(summary.by_signal.last_tests_failed).toBe(2);
  });

  it('T9.3a (контроль): без readText у читателя, без workspace_uri или при не-file:/// workspace_uri → without_patterns и readText не вызывается', async () => {
    const sub0 = FIXTURE.subs[0];

    // 1. Нет метода readText у читателя.
    {
      const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link]);
      const { reader } = makeMemorySessionReader({
        [`/s/${sub0.orchestrator}.db`]: orch,
        [`/s/${sub0.id}.db`]: sub0.child,
      });

      const one = await checkSubagentTool({ id: sub0.id, max_chars: 20000 }, '/s', reader);
      expect(one.ok).toBe(true);
      if (!one.ok) throw new Error(one.message);
      expect(projectSubOutcome(one.payload.check as SubagentCheck)).toEqual(sub0.without_patterns);

      const all = await checkAllSubagentsTool(
        { id: sub0.orchestrator, max_chars: 20000 },
        '/s',
        reader,
      );
      expect(all.ok).toBe(true);
      if (!all.ok) throw new Error(all.message);
      const entries = all.payload.subagents as Array<{ check: SubagentCheck | null }>;
      expect(projectSubOutcome(entries[0].check!)).toEqual(sub0.without_patterns);
    }

    // 2. workspace_uri отсутствует, null или не file:///.
    for (const badUri of [undefined, null, 'https://example.com/Spesen', 'f:/AI/Spesen']) {
      const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link], {
        workspace_uri: badUri,
      });
      if (badUri === undefined) {
        delete orch.workspace_uri;
      }

      const { reader, readTextCalls } = makeMemorySessionReader(
        {
          [`/s/${sub0.orchestrator}.db`]: orch,
          [`/s/${sub0.id}.db`]: sub0.child,
        },
        {
          readText: async () => FIXTURE.evidence_config,
        },
      );

      const one = await checkSubagentTool({ id: sub0.id, max_chars: 20000 }, '/s', reader);
      expect(one.ok, String(badUri)).toBe(true);
      if (!one.ok) throw new Error(one.message);
      expect(projectSubOutcome(one.payload.check as SubagentCheck), String(badUri)).toEqual(
        sub0.without_patterns,
      );

      const all = await checkAllSubagentsTool(
        { id: sub0.orchestrator, max_chars: 20000 },
        '/s',
        reader,
      );
      expect(all.ok, String(badUri)).toBe(true);
      if (!all.ok) throw new Error(all.message);
      const entries = all.payload.subagents as Array<{ check: SubagentCheck | null }>;
      expect(projectSubOutcome(entries[0].check!), String(badUri)).toEqual(
        sub0.without_patterns,
      );
      expect(readTextCalls, String(badUri)).toEqual([]);
    }
  });

  it('T9.3b: readText вернул null → вызывается с точным путём и оба инструмента дают without_patterns', async () => {
    const sub0 = FIXTURE.subs[0];
    const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link]);
    const { reader, readTextCalls } = makeMemorySessionReader(
      {
        [`/s/${sub0.orchestrator}.db`]: orch,
        [`/s/${sub0.id}.db`]: sub0.child,
      },
      {
        readText: async () => null,
      },
    );

    const one = await checkSubagentTool({ id: sub0.id, max_chars: 20000 }, '/s', reader);
    expect(one.ok).toBe(true);
    if (!one.ok) throw new Error(one.message);
    expect(projectSubOutcome(one.payload.check as SubagentCheck)).toEqual(sub0.without_patterns);

    const all = await checkAllSubagentsTool(
      { id: sub0.orchestrator, max_chars: 20000 },
      '/s',
      reader,
    );
    expect(all.ok).toBe(true);
    if (!all.ok) throw new Error(all.message);
    const entries = all.payload.subagents as Array<{ check: SubagentCheck | null }>;
    expect(projectSubOutcome(entries[0].check!)).toEqual(sub0.without_patterns);

    expect(readTextCalls).toEqual([SPESEN_CONFIG_PATH, SPESEN_CONFIG_PATH]);
  });

  it('T9.4: readText бросил Error("нет доступа") → { ok: false, message } у обоих инструментов; проверки сабов не выполняются', async () => {
    const sub0 = FIXTURE.subs[0];
    const orch = makeOrchestratorSession(sub0.orchestrator, [sub0.link]);
    const expectedMessage = `Не удалось прочитать ${SPESEN_CONFIG_PATH}: нет доступа`;

    // checkSubagentTool
    {
      const { reader, readTextCalls } = makeMemorySessionReader(
        {
          [`/s/${sub0.orchestrator}.db`]: orch,
          [`/s/${sub0.id}.db`]: sub0.child,
        },
        {
          readText: async () => {
            throw new Error('нет доступа');
          },
        },
      );
      const res = await checkSubagentTool({ id: sub0.id }, '/s', reader);
      expect(res).toEqual({ ok: false, message: expectedMessage });
      expect(readTextCalls).toEqual([SPESEN_CONFIG_PATH]);
    }

    // checkAllSubagentsTool — базы сабов вообще не читаются.
    {
      const { reader, readSessionCalls, readTextCalls } = makeMemorySessionReader(
        {
          [`/s/${sub0.orchestrator}.db`]: orch,
          [`/s/${sub0.id}.db`]: sub0.child,
        },
        {
          readText: async () => {
            throw new Error('нет доступа');
          },
        },
      );
      const res = await checkAllSubagentsTool({ id: sub0.orchestrator }, '/s', reader);
      expect(res).toEqual({ ok: false, message: expectedMessage });
      expect(readTextCalls).toEqual([SPESEN_CONFIG_PATH]);
      expect(readSessionCalls).toEqual([`/s/${sub0.orchestrator}.db`]);
    }
  });

  it('T9.5 (контроль): ошибки «саб не найден», «нет родителя», «родитель не найден» и «нет связки» возвращаются как сейчас, readText не вызывается', async () => {
    const sub0 = FIXTURE.subs[0];
    const orphanChild = {
      ...sub0.child,
      cascade_id: 'orphan-sub',
      parent_cascade_id: null,
      workspace_uri: FIXTURE.workspace_uri,
    };
    const missingParentChild = {
      ...sub0.child,
      cascade_id: 'child-missing-parent',
      parent_cascade_id: 'missing-parent',
      workspace_uri: FIXTURE.workspace_uri,
    };
    const unlinkedChild = {
      ...sub0.child,
      cascade_id: 'unlinked-sub',
      parent_cascade_id: 'orch-no-link',
      workspace_uri: FIXTURE.workspace_uri,
    };
    const orchNoLink = makeOrchestratorSession('orch-no-link', []);

    const { reader, readTextCalls } = makeMemorySessionReader(
      {
        '/s/orphan-sub.db': orphanChild,
        '/s/child-missing-parent.db': missingParentChild,
        '/s/unlinked-sub.db': unlinkedChild,
        '/s/orch-no-link.db': orchNoLink,
      },
      {
        readText: async () => {
          throw new Error('readText не должен вызываться');
        },
      },
    );

    expect(await checkSubagentTool({ id: 'missing-sub' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Сессия missing-sub не найдена: /s/missing-sub.db',
    });
    expect(await checkSubagentTool({ id: 'orphan-sub' }, '/s', reader)).toEqual({
      ok: false,
      message: 'У саба orphan-sub в базе нет родителя',
    });
    expect(await checkSubagentTool({ id: 'child-missing-parent' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Сессия missing-parent не найдена: /s/missing-parent.db',
    });
    expect(await checkSubagentTool({ id: 'unlinked-sub' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Родитель orch-no-link не запускал саба unlinked-sub',
    });
    expect(await checkAllSubagentsTool({ id: 'missing-orch' }, '/s', reader)).toEqual({
      ok: false,
      message: 'Сессия missing-orch не найдена: /s/missing-orch.db',
    });
    expect(readTextCalls).toEqual([]);
  });
});

describe('шаг 9.68 (§5.3, §8.10): scripts/aoi_mcp.mjs (по тексту файла)', () => {
  it('T10.1: импорт readFile из node:fs/promises, readText (ENOENT → return null, затем throw) и sessionReader', () => {
    const source = readFileSync(MCP_SCRIPT_PATH, 'utf8');

    expect(source).toMatch(
      /import\s*\{[^}]*\breadFile\b[^}]*\}\s*from\s*['"]node:fs\/promises['"]/,
    );

    const fnMatch = /async\s+function\s+readText\s*\(\s*(\w+)\s*\)\s*\{/.exec(source);
    expect(fnMatch, 'функция async function readText(...) не найдена').not.toBeNull();
    const paramName = fnMatch![1];
    const openBraceIdx = fnMatch!.index + fnMatch![0].length - 1;
    const body = extractBalancedBlock(source, openBraceIdx);

    expect(body).toMatch(
      new RegExp(`\\bawait\\s+readFile\\s*\\(\\s*${paramName}\\s*,\\s*['"]utf-?8['"]\\s*\\)`),
    );

    const catchMatch = /catch\s*\(\s*(\w+)\s*\)\s*\{/.exec(body);
    expect(catchMatch, 'в теле readText нет catch (err)').not.toBeNull();
    const errVar = catchMatch![1];
    const catchOpenIdx = catchMatch!.index + catchMatch![0].length - 1;
    const catchBody = extractBalancedBlock(body, catchOpenIdx);

    const ifEnoentMatch = /if\s*\([^)]*(?:code\s*===\s*['"]ENOENT['"]|['"]ENOENT['"]\s*===\s*[^)]*code)[^)]*\)/.exec(
      catchBody,
    );
    const returnNullMatch = /\breturn\s+null\b/.exec(catchBody);
    const throwMatch = new RegExp(`\\bthrow\\s+${errVar}\\b`).exec(catchBody);

    expect(ifEnoentMatch, 'в catch нет проверки ENOENT').not.toBeNull();
    expect(returnNullMatch, 'в catch нет return null').not.toBeNull();
    expect(throwMatch, `в catch нет throw ${errVar}`).not.toBeNull();
    expect(ifEnoentMatch!.index).toBeLessThan(returnNullMatch!.index);
    expect(returnNullMatch!.index).toBeLessThan(throwMatch!.index);

    expect(source).toMatch(
      /sessionReader\s*:\s*\{\s*fileExists\s*,\s*readSession\s*,\s*readText\s*,?\s*\}/,
    );
  });
});

describe('шаг 9.68 (§6, §8.11): docs/VERIFIER_GUIDE.md', () => {
  it('T11.1: строка п.6 есть дословно в разделе «## 3. Как читать отчёт» сразу после «- Процесс:» и сразу перед «- Код:»', () => {
    const guide = readFileSync(VERIFIER_GUIDE_PATH, 'utf8');
    const lines = guide.split(/\r?\n/);

    const section3Idx = lines.findIndex((l) => l === '## 3. Как читать отчёт');
    const section4Idx = lines.findIndex((l) => l.startsWith('## 4. '));
    expect(section3Idx).toBeGreaterThanOrEqual(0);
    expect(section4Idx).toBeGreaterThan(section3Idx);

    const processIdx = lines.findIndex(
      (l, idx) => idx > section3Idx && idx < section4Idx && l.startsWith('- Процесс:'),
    );
    expect(processIdx).toBeGreaterThan(section3Idx);

    expect(lines[processIdx + 1]).toBe(EXPECTED_GUIDE_LINE);
    expect(lines[processIdx + 2]).toMatch(/^- Код:/);
    expect(lines.filter((l) => l === EXPECTED_GUIDE_LINE)).toHaveLength(1);
  });
});
