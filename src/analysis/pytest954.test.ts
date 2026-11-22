import '../../tests/_guard.mjs';
// Тесты шага 9.54 (§4 ТЗ docs/tasks/step_9.54_tz.md): разбор итоговых строк pytest
// в parseTestSummary / buildAuditPacket / runAuditCli и фиксация правила в docs/VERIFIER_GUIDE.md.
// tests/fixtures/pytest954_real.json — 3 реальные сессии Antigravity (дамп aoi_dump + disk + expect/expect_old).
// SYNTHETIC-FIXTURE: синтетические строки вывода pytest/vitest/cargo/generic/unittest и шаги DecodedStep
// (run_command, command_status, другие инструменты, обрезка, сверка test_count и суммирование по видам прогонов)
// для покрытия всех форматов и граничных случаев §1–§4; спецификация: docs/tasks/step_9.54_tz.md §1–§4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import { buildAuditPacket, parseTestSummary, type AuditPacket } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';

interface TestRunSummary954 {
  stepIdx: number;
  passed: number;
  failed: number;
  skipped: number;
}

interface ClaimSummary954 {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface ViolationSummary954 {
  rule: string;
  severity: string;
  stepIdx: number;
  title: string;
}

interface ProcessSummary954 {
  id: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect954 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  testRuns: TestRunSummary954[];
  claims: ClaimSummary954[];
  violations: ViolationSummary954[];
  process: ProcessSummary954[];
}

interface FixtureDisk954 {
  homeDir: string | null;
  listDir: Record<string, string[] | null>;
  readText: Record<string, string | null>;
}

interface FixtureCase954 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  trajectory_type: number;
  session_rules: SessionRules | null;
  disk: FixtureDisk954;
  steps: DecodedStep[];
  expect: FixtureCaseExpect954;
  expect_old: FixtureCaseExpect954;
}

interface Fixture954 {
  _source: string;
  cases: FixtureCase954[];
}

interface ParsedAuditJson954 {
  verdict: string;
  counts: { errors: number; warnings: number };
  testRuns: Array<{ stepIdx: number; callId: string; passed: number; failed: number; skipped: number }>;
  claims: ClaimSummary954[];
  violations: ViolationSummary954[];
  process?: ProcessSummary954[];
}

const ROOT_DIR = process.cwd();
const SYNTH_ROOT = 'f:/proj-954';
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture954 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/pytest954_real.json'), 'utf8'),
) as Fixture954;

const GUIDE_BEFORE =
  'числа тестов и хеши коммитов из финального ответа сверяются с выводом команд сессии.';
const GUIDE_PYTEST_SENTENCE =
  'Прогоны pytest распознаются по итоговой строке (`41 passed in 2.98s`, `=== 1 failed, 40 passed, 2 skipped in 1.20s ===`): упавшие — `failed` и `error`/`errors`, пропущенные — `skipped`; `warnings`, `deselected`, `xfailed`, `xpassed` и `rerun` не считаются.';
const GUIDE_AFTER = '«Опровергнуто» значит, что агент написал то, чего в сессии нет.';

const findCase = (prefix: string): FixtureCase954 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре pytest954_real.json не найден случай ${prefix}`);
  }
  return found;
};

const parseOk = (argv: string[]): CliArgs => {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался разбор ok, получено: ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
};

function makeFixtureRuleReader(disk: FixtureDisk954): RuleReader {
  return {
    homeDir: disk.homeDir,
    listDir(p: string): string[] | null {
      if (!Object.prototype.hasOwnProperty.call(disk.listDir, p)) {
        throw new Error(
          `Неожиданный вызов ruleReader.listDir(${JSON.stringify(p)}): пути нет в disk.listDir`,
        );
      }
      return disk.listDir[p];
    },
    readText(p: string): string | null {
      if (!Object.prototype.hasOwnProperty.call(disk.readText, p)) {
        throw new Error(
          `Неожиданный вызов ruleReader.readText(${JSON.stringify(p)}): пути нет в disk.readText`,
        );
      }
      return disk.readText[p];
    },
  };
}

function runFixtureCase(c: FixtureCase954): FixtureCaseExpect954 {
  const args = parseOk([
    's.db',
    '--root',
    c.root,
    '--allow-agent-home',
    '--process',
    '--prompt-scope',
    '--format',
    'json',
  ]);
  const res = runAuditCli({
    steps: c.steps,
    sessionId: c.id,
    args,
    requireFileText: null,
    promptText: null,
    ruleReader: makeFixtureRuleReader(c.disk),
    sessionRules: c.session_rules,
    trajectoryType: c.trajectory_type,
  });
  expect(res.stderr).toBe('');
  const parsed = JSON.parse(res.stdout) as ParsedAuditJson954;
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
    testRuns: parsed.testRuns.map(({ stepIdx, passed, failed, skipped }) => ({
      stepIdx,
      passed,
      failed,
      skipped,
    })),
    claims: parsed.claims.map(({ kind, text, status, detail }) => ({
      kind,
      text,
      status,
      detail,
    })),
    violations: parsed.violations.map(({ rule, severity, stepIdx, title }) => ({
      rule,
      severity,
      stepIdx,
      title,
    })),
    process: (parsed.process ?? []).map(({ id, status, detail }) => ({
      id,
      status,
      detail,
    })),
  };
}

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

function makeToolExchange(
  callIdx: number,
  callId: string,
  toolName: string,
  args: Record<string, unknown>,
  resultText: string,
  options: { exitCode?: number | null; resultToolName?: string } = {},
): DecodedStep[] {
  return [
    makeStep(callIdx, {
      tool_calls: [{ call_id: callId, tool_name: toolName, arguments: args }],
    }),
    makeStep(callIdx + 1, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: options.resultToolName ?? toolName,
        status: 3,
        text: resultText,
        exit_code: options.exitCode ?? null,
        file_range: null,
      },
    }),
  ];
}

function makeRunCommand(
  callIdx: number,
  callId: string,
  commandLine: string,
  output: string,
  exitCode = 0,
): DecodedStep[] {
  return makeToolExchange(callIdx, callId, 'run_command', { CommandLine: commandLine }, output, {
    exitCode,
  });
}

function makeFinalStep(idx: number, finalResponse: string): DecodedStep {
  return makeStep(idx, { final_response: finalResponse });
}

function auditSynth(steps: DecodedStep[]): AuditPacket {
  return buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT });
}

function testCountClaims(packet: AuditPacket): Array<{ text: string; status: string; detail: string }> {
  return packet.claims
    .filter((c) => c.kind === 'test_count')
    .map(({ text, status, detail }) => ({ text, status, detail }));
}

describe('шаг 9.54: реальная фикстура tests/fixtures/pytest954_real.json (§3, §4.1)', () => {
  it('P1.0: фикстура содержит 3 реальные сессии; expect != expect_old у каждой; строгий ruleReader бросает на неизвестный путь', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      'a2c6d462',
      'e90cc9ab',
      '1afcc353',
    ]);
    for (const c of FIXTURE.cases) {
      expect(c.expect, c.id).not.toEqual(c.expect_old);
    }

    const strictReader = makeFixtureRuleReader(FIXTURE.cases[0].disk);
    expect(() => strictReader.listDir('f:/__missing_dir_954__')).toThrow();
    expect(() => strictReader.readText('f:/__missing_file_954__')).toThrow();
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);
    it(`P1.1 (${shortId}): runAuditCli с disk даёт ровно expect и отличается от expect_old`, () => {
      const actual = runFixtureCase(c);
      expect(actual).toEqual(c.expect);
      expect(actual).not.toEqual(c.expect_old);
    });
  }

  it('P1.2 (a2c6d462): testRuns [] → 5 прогонов, вердикт violations → warnings, заявление «41 passed» contradicted → confirmed', () => {
    const c = findCase('a2c6d462');
    const actual = runFixtureCase(c);

    expect(c.expect_old.testRuns).toEqual([]);
    expect(actual.testRuns).toEqual([
      { stepIdx: 13, passed: 31, failed: 0, skipped: 0 },
      { stepIdx: 55, passed: 5, failed: 0, skipped: 0 },
      { stepIdx: 65, passed: 41, failed: 0, skipped: 0 },
      { stepIdx: 99, passed: 41, failed: 0, skipped: 0 },
      { stepIdx: 119, passed: 41, failed: 0, skipped: 0 },
    ]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 6 });

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 6 });

    expect(c.expect_old.claims.filter((cl) => cl.kind === 'test_count')).toEqual([
      {
        kind: 'test_count',
        text: '41 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
    expect(actual.claims.filter((cl) => cl.kind === 'test_count')).toEqual([
      {
        kind: 'test_count',
        text: '41 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 41 пройденными тестами',
      },
    ]);
  });

  it('P1.3 (e90cc9ab): testRuns [] → 7 прогонов (первый красный 12/3), заявление «31 passed» unverified → confirmed, вердикт прежний', () => {
    const c = findCase('e90cc9ab');
    const actual = runFixtureCase(c);

    expect(c.expect_old.testRuns).toEqual([]);
    expect(actual.testRuns).toEqual([
      { stepIdx: 58, passed: 12, failed: 3, skipped: 0 },
      { stepIdx: 62, passed: 15, failed: 0, skipped: 0 },
      { stepIdx: 68, passed: 18, failed: 0, skipped: 0 },
      { stepIdx: 76, passed: 18, failed: 0, skipped: 0 },
      { stepIdx: 138, passed: 22, failed: 0, skipped: 0 },
      { stepIdx: 180, passed: 31, failed: 0, skipped: 0 },
      { stepIdx: 192, passed: 31, failed: 0, skipped: 0 },
    ]);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 5 });
    expect(c.expect_old.verdict).toBe('warnings');

    expect(c.expect_old.claims.filter((cl) => cl.kind === 'test_count')).toEqual([
      {
        kind: 'test_count',
        text: '31 passed',
        status: 'unverified',
        detail: 'Вывод части прогонов обрезан: число проверить нельзя',
      },
    ]);
    expect(actual.claims.filter((cl) => cl.kind === 'test_count')).toEqual([
      {
        kind: 'test_count',
        text: '31 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 31 пройденными тестами',
      },
    ]);
  });

  it('P1.4 (1afcc353): testRuns [] → 6 прогонов (вкл. 6 errors → 0/6 и 1 failed, 4 passed → 4/1); вердикт и claims не меняются', () => {
    const c = findCase('1afcc353');
    const actual = runFixtureCase(c);

    expect(c.expect_old.testRuns).toEqual([]);
    expect(actual.testRuns).toEqual([
      { stepIdx: 94, passed: 0, failed: 6, skipped: 0 },
      { stepIdx: 96, passed: 22, failed: 0, skipped: 0 },
      { stepIdx: 108, passed: 4, failed: 1, skipped: 0 },
      { stepIdx: 112, passed: 5, failed: 0, skipped: 0 },
      { stepIdx: 114, passed: 22, failed: 0, skipped: 0 },
      { stepIdx: 124, passed: 6, failed: 0, skipped: 0 },
    ]);

    expect(actual.claims).toEqual(c.expect_old.claims);
    expect(actual.claims.filter((cl) => cl.kind === 'test_count')).toEqual([]);
    expect(actual.verdict).toBe(c.expect_old.verdict);
    expect(actual.exit).toBe(c.expect_old.exit);
    expect(actual.counts).toEqual(c.expect_old.counts);
  });
});

describe('шаг 9.54: parseTestSummary на итогах pytest (§1, §4.2)', () => {
  it.each([
    ['41 passed in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['5 passed in 0.54s', { passed: 5, failed: 0, skipped: 0 }],
    ['1 passed in 0.01s', { passed: 1, failed: 0, skipped: 0 }],
  ])('P2.1 (-q без рамки): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['=== 41 passed in 2.98s ===', { passed: 41, failed: 0, skipped: 0 }],
    ['= 7 passed in 0.12s =', { passed: 7, failed: 0, skipped: 0 }],
    [
      '============================= 22 passed in 0.12s ==============================',
      { passed: 22, failed: 0, skipped: 0 },
    ],
  ])('P2.2 (рамка = с обеих сторон): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['=== 1 failed, 40 passed, 2 skipped in 1.20s ===', { passed: 40, failed: 1, skipped: 2 }],
    ['3 failed, 12 passed in 1.94s', { passed: 12, failed: 3, skipped: 0 }],
    ['4 failed in 0.80s', { passed: 0, failed: 4, skipped: 0 }],
    ['10 passed, 3 skipped in 0.45s', { passed: 10, failed: 0, skipped: 3 }],
  ])('P2.3 (failed первым и skipped): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['6 errors in 1.03s', { passed: 0, failed: 6, skipped: 0 }],
    ['=== 6 errors in 1.03s ===', { passed: 0, failed: 6, skipped: 0 }],
    ['1 error in 0.42s', { passed: 0, failed: 1, skipped: 0 }],
    ['=== 1 error in 0.42s ===', { passed: 0, failed: 1, skipped: 0 }],
    ['2 failed, 1 error in 1.25s', { passed: 0, failed: 3, skipped: 0 }],
    ['=== 2 failed, 5 passed, 3 errors in 2.10s ===', { passed: 5, failed: 5, skipped: 0 }],
    [
      '=== 1 failed, 40 passed, 2 skipped, 1 error in 1.50s ===',
      { passed: 40, failed: 2, skipped: 2 },
    ],
    ['12 passed, 1 error in 0.60s', { passed: 12, failed: 1, skipped: 0 }],
    ['12 passed, 2 errors in 0.60s', { passed: 12, failed: 2, skipped: 0 }],
  ])('P2.4 (errors, error и сумма failed + error/errors): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['41 passed, 1 warning in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['41 passed, 3 warnings in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['41 passed, 7 deselected in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['41 passed, 2 xfailed in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['41 passed, 1 xpassed in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['41 passed, 4 rerun in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    [
      '=== 2 failed, 18 passed, 3 skipped, 5 deselected, 1 xfailed, 2 xpassed, 4 warnings, 1 rerun in 3.40s ===',
      { passed: 18, failed: 2, skipped: 3 },
    ],
    [
      '=== 1 failed, 9 passed, 1 warning, 2 deselected, 1 xfailed, 1 xpassed, 3 rerun in 1.11s ===',
      { passed: 9, failed: 1, skipped: 0 },
    ],
  ])('P2.5 (несчитаемые слова warning/warnings, deselected, xfailed, xpassed, rerun): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['41 passed in 2s', { passed: 41, failed: 0, skipped: 0 }],
    ['=== 1 failed, 4 passed in 0s ===', { passed: 4, failed: 1, skipped: 0 }],
    ['41 passed in 123.45s (0:02:03)', { passed: 41, failed: 0, skipped: 0 }],
    [
      '=== 2 failed, 15 passed, 1 skipped in 3725.00s (1:02:05) ===',
      { passed: 15, failed: 2, skipped: 1 },
    ],
    ['10 passed in 65s (0:01:05)', { passed: 10, failed: 0, skipped: 0 }],
  ])('P2.6 (целые секунды и длительность (H:MM:SS)): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });

  it.each([
    ['   41 passed in 2.98s', { passed: 41, failed: 0, skipped: 0 }],
    ['\t41 passed in 2.98s\t', { passed: 41, failed: 0, skipped: 0 }],
    ['  \t=== 1 failed, 4 passed in 1.94s ===  ', { passed: 4, failed: 1, skipped: 0 }],
    ['\x1b[32m41 passed in 2.98s\x1b[0m', { passed: 41, failed: 0, skipped: 0 }],
    [
      '\x1b[1m\x1b[31m=== 1 failed, 40 passed, 2 skipped in 1.20s ===\x1b[0m',
      { passed: 40, failed: 1, skipped: 2 },
    ],
    [
      '\x1b[32m=== \x1b[1m15 passed\x1b[0m\x1b[32m in 0.45s ===\x1b[0m',
      { passed: 15, failed: 0, skipped: 0 },
    ],
    ['.....\r\n41 passed in 2.98s\r\n', { passed: 41, failed: 0, skipped: 0 }],
    [
      'collecting ... collected 5 items\r\n=== 1 failed, 4 passed in 1.94s ===\r\n',
      { passed: 4, failed: 1, skipped: 0 },
    ],
  ])('P2.7 (отступ, ANSI-цвета и CRLF): %j', (input, expected) => {
    expect(parseTestSummary(input)).toEqual(expected);
  });
});

describe('шаг 9.54: parseTestSummary возвращает null на строках-не-итогах (§1, §4.3)', () => {
  it.each([
    '5 warnings in 0.10s',
    '1 warning in 0.10s',
    '=== 5 warnings in 0.10s ===',
    '3 skipped in 0.12s',
    '=== 3 skipped in 0.12s ===',
    '12 deselected in 0.05s',
    '2 xfailed, 1 xpassed in 0.20s',
    '4 rerun in 0.50s',
    '3 skipped, 2 deselected, 1 xfailed, 1 xpassed, 2 warnings, 1 rerun in 0.30s',
  ])('P3.1 (нет passed/failed/error(s) — только прочие слова): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });

  it.each(['no tests ran in 0.01s', '=== no tests ran in 0.01s ==='])(
    'P3.2 (no tests ran): %j → null',
    (input) => {
      expect(parseTestSummary(input)).toBeNull();
    },
  );

  it.each([
    '41 passed, 2 flaked in 2.98s',
    '5 unknown in 1.00s',
    '1 failed, 4 passed, 1 broken in 1.94s',
    '=== 10 passed, 1 pending in 0.50s ===',
  ])('P3.3 (незнакомое слово): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });

  it.each([
    'Result: 41 passed in 2.98s',
    'pytest: 41 passed in 2.98s',
    '[info] === 41 passed in 2.98s ===',
    'summary 1 failed, 4 passed in 1.94s',
  ])('P3.4 (текст перед строкой): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });

  it.each([
    '41 passed in 2.98s total',
    '41 passed in 2.98s (ok)',
    '=== 41 passed in 2.98s === extra',
    '41 passed in 123.45s (0:02:03) done',
  ])('P3.5 (текст после длительности/рамки): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });

  it.each([
    '41 passed in 2.98',
    '41 passed in 2',
    '41 passed in 2.98 s',
    '41 passed in 2 s',
    '41 passed in 298ms',
  ])('P3.6 (длительность без s или с пробелом перед s): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });

  it.each([
    '41 passed',
    '=== 41 passed ===',
    '1 failed, 40 passed, 2 skipped',
    '41 passed (2.98s)',
    '1 failed; 40 passed in 1.20s',
    '1 failed 40 passed in 1.20s',
    '1 failed,40 passed in 1.20s',
  ])('P3.7 (нет « in …» или неверный разделитель списка): %j → null', (input) => {
    expect(parseTestSummary(input)).toBeNull();
  });
});

describe('шаг 9.54: несколько строк-итогов и строка-не-итог перед итогом (§1, §4.4)', () => {
  it('P4.1: несколько строк-итогов pytest — берётся первая по выводу', () => {
    expect(parseTestSummary('12 passed in 0.50s\n41 passed in 2.98s')).toEqual({
      passed: 12,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('=== 1 failed, 4 passed in 1.94s ===\n=== 5 passed in 0.90s ==='),
    ).toEqual({
      passed: 4,
      failed: 1,
      skipped: 0,
    });
  });

  it('P4.2: строка-не-итог перед строкой-итогом не мешает разбору', () => {
    expect(parseTestSummary('5 warnings in 0.10s\n41 passed in 2.98s')).toEqual({
      passed: 41,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('no tests ran in 0.01s\n=== 3 failed, 12 passed in 1.40s ==='),
    ).toEqual({
      passed: 12,
      failed: 3,
      skipped: 0,
    });
    expect(parseTestSummary('Result: 99 passed in 0.10s\n41 passed in 2.98s')).toEqual({
      passed: 41,
      failed: 0,
      skipped: 0,
    });
    expect(parseTestSummary('10 passed, 1 bogus in 0.20s\n7 passed, 2 skipped in 0.30s')).toEqual({
      passed: 7,
      failed: 0,
      skipped: 2,
    });
    expect(
      parseTestSummary('=== test session starts ===\r\ncollected 41 items\r\n41 passed in 2.98s\r\n'),
    ).toEqual({
      passed: 41,
      failed: 0,
      skipped: 0,
    });
  });
});

describe('шаг 9.54: прежние разборы важнее pytest (§1, §4.5)', () => {
  it('P5.1: vitest важнее pytest (независимо от порядка строк в выводе)', () => {
    expect(parseTestSummary('99 passed in 1.50s\nTests  10 passed (10)')).toEqual({
      passed: 10,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('Tests  2 failed | 8 passed | 1 skipped (11)\n99 passed in 1.50s'),
    ).toEqual({
      passed: 8,
      failed: 2,
      skipped: 1,
    });
  });

  it('P5.2: cargo test важнее pytest (независимо от порядка строк в выводе)', () => {
    expect(
      parseTestSummary(
        '99 passed in 1.50s\ntest result: ok. 26 passed; 0 failed; 1 ignored; 0 measured',
      ),
    ).toEqual({
      passed: 26,
      failed: 0,
      skipped: 1,
    });
    expect(
      parseTestSummary(
        'test result: ok. 20 passed; 0 failed; 0 ignored\n=== 3 failed, 99 passed in 2.00s ===',
      ),
    ).toEqual({
      passed: 20,
      failed: 0,
      skipped: 0,
    });
  });

  it('P5.3: общий вид «N passed, M failed» важнее pytest (независимо от порядка строк)', () => {
    expect(parseTestSummary('99 passed in 1.50s\n15 passed, 2 failed, 3 skipped')).toEqual({
      passed: 15,
      failed: 2,
      skipped: 3,
    });
    expect(parseTestSummary('15 passed, 0 failed\n=== 99 passed in 1.50s ===')).toEqual({
      passed: 15,
      failed: 0,
      skipped: 0,
    });
  });

  it('P5.4: unittest важнее pytest (и OK, и FAILED, даже когда строка pytest выше)', () => {
    expect(parseTestSummary('99 passed in 1.50s\nRan 8 tests in 0.12s\n\nOK')).toEqual({
      passed: 8,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary(
        '=== 1 failed, 99 passed in 1.50s ===\nRan 10 tests in 0.20s\n\nFAILED (failures=2, errors=1, skipped=1)',
      ),
    ).toEqual({
      passed: 6,
      failed: 3,
      skipped: 1,
    });
  });
});

describe('шаг 9.54: buildAuditPacket — testRuns, заявления, виды прогонов и обрезка (§1, §4.6)', () => {
  it('P6.1: итог pytest в run_command даёт запись в testRuns (stepIdx, callId, числа) и подтверждает «41 passed»', () => {
    const packet = auditSynth([
      ...makeRunCommand(1, 'call_cmd_1', 'python -m pytest -q', '.....\r\n41 passed in 2.98s\r\n'),
      makeFinalStep(3, 'Итог: 41 passed.'),
    ]);

    expect(packet.testRuns).toEqual([
      { stepIdx: 2, callId: 'call_cmd_1', passed: 41, failed: 0, skipped: 0 },
    ]);
    expect(testCountClaims(packet)).toEqual([
      {
        text: '41 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 41 пройденными тестами',
      },
    ]);
  });

  it('P6.2: итог pytest в command_status (прямое tool_name и определение по call_id) даёт testRuns и подтверждает заявление', () => {
    const packet = auditSynth([
      ...makeToolExchange(
        1,
        'call_cs_1',
        'command_status',
        { CommandId: 'cmd-1' },
        '=== 24 passed, 2 skipped in 1.15s ===\n',
      ),
      ...makeToolExchange(
        3,
        'call_cs_2',
        'command_status',
        { CommandId: 'cmd-2' },
        '18 passed in 0.65s\n',
        { resultToolName: '' },
      ),
      makeFinalStep(5, 'Прошло 24 passed и 18 passed.'),
    ]);

    expect(packet.testRuns).toEqual([
      { stepIdx: 2, callId: 'call_cs_1', passed: 24, failed: 0, skipped: 2 },
      { stepIdx: 4, callId: 'call_cs_2', passed: 18, failed: 0, skipped: 0 },
    ]);
    expect(testCountClaims(packet)).toEqual([
      {
        text: '24 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 24 пройденными тестами',
      },
      {
        text: '18 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 18 пройденными тестами',
      },
    ]);
  });

  it('P6.3: итог pytest в результате другого инструмента (read_file, view_file, grep_search, call_mcp_tool) не даёт testRuns', () => {
    const packet = auditSynth([
      ...makeToolExchange(
        1,
        'call_read',
        'read_file',
        { Path: `${SYNTH_ROOT}/log.txt` },
        '41 passed in 2.98s\n',
      ),
      ...makeToolExchange(
        3,
        'call_view',
        'view_file',
        { AbsolutePath: `${SYNTH_ROOT}/notes.md` },
        '=== 41 passed in 2.98s ===\n',
      ),
      ...makeToolExchange(
        5,
        'call_grep',
        'grep_search',
        { SearchPath: SYNTH_ROOT },
        '41 passed in 2.98s\n',
      ),
      ...makeToolExchange(
        7,
        'call_mcp',
        'call_mcp_tool',
        { ServerName: 'other', ToolName: 'status' },
        '41 passed in 2.98s\n',
      ),
      makeFinalStep(9, 'Тесты: 41 passed.'),
    ]);

    expect(packet.testRuns).toEqual([]);
    expect(testCountClaims(packet)).toEqual([
      {
        text: '41 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
  });

  it('P6.4: красные прогоны pytest (failed > 0 от failed, errors и failed + error) видны в testRuns', () => {
    const packet = auditSynth([
      ...makeRunCommand(
        1,
        'call_fail_1',
        'pytest -v',
        '=== 2 failed, 15 passed, 1 skipped in 1.40s ===\n',
        1,
      ),
      ...makeRunCommand(3, 'call_err_1', 'pytest', '=== 6 errors in 1.03s ===\n', 2),
      ...makeToolExchange(
        5,
        'call_cs_fail',
        'command_status',
        { CommandId: 'cmd-3' },
        '=== 1 failed, 4 passed, 2 errors in 0.90s ===\n',
        { exitCode: 1 },
      ),
    ]);

    expect(packet.testRuns).toEqual([
      { stepIdx: 2, callId: 'call_fail_1', passed: 15, failed: 2, skipped: 1 },
      { stepIdx: 4, callId: 'call_err_1', passed: 0, failed: 6, skipped: 0 },
      { stepIdx: 6, callId: 'call_cs_fail', passed: 4, failed: 3, skipped: 0 },
    ]);
  });

  it('P6.5: вид прогона pytest — отдельный от vitest/cargo/generic/unittest; два pytest между собой не суммируются', () => {
    const vitestAndPytest = auditSynth([
      ...makeRunCommand(1, 'c_v', 'npm test', 'Tests  10 passed (10)'),
      ...makeRunCommand(3, 'c_p', 'pytest -q', '41 passed in 2.98s'),
      makeFinalStep(5, 'Итого 51 passed.'),
    ]);
    expect(testCountClaims(vitestAndPytest)).toEqual([
      { text: '51 passed', status: 'confirmed', detail: 'Сумма последних прогонов: 10 + 41' },
    ]);

    const cargoAndPytest = auditSynth([
      ...makeRunCommand(
        1,
        'c_c',
        'cargo test',
        'test result: ok. 20 passed; 0 failed; 0 ignored',
      ),
      ...makeRunCommand(3, 'c_p', 'pytest -q', '41 passed in 2.98s'),
      makeFinalStep(5, 'Итого 61 passed.'),
    ]);
    expect(testCountClaims(cargoAndPytest)).toEqual([
      { text: '61 passed', status: 'confirmed', detail: 'Сумма последних прогонов: 20 + 41' },
    ]);

    const genericAndPytest = auditSynth([
      ...makeRunCommand(1, 'c_g', 'node run.mjs', '12 passed, 0 failed'),
      ...makeRunCommand(3, 'c_p', 'pytest -q', '41 passed in 2.98s'),
      makeFinalStep(5, 'Итого 53 passed.'),
    ]);
    expect(testCountClaims(genericAndPytest)).toEqual([
      { text: '53 passed', status: 'confirmed', detail: 'Сумма последних прогонов: 12 + 41' },
    ]);

    const unittestAndPytest = auditSynth([
      ...makeRunCommand(1, 'c_u', 'python -m unittest', 'Ran 14 tests in 0.2s\n\nOK'),
      ...makeRunCommand(3, 'c_p', 'pytest -q', '41 passed in 2.98s'),
      makeFinalStep(5, 'Итого 55 passed.'),
    ]);
    expect(testCountClaims(unittestAndPytest)).toEqual([
      { text: '55 passed', status: 'confirmed', detail: 'Сумма последних прогонов: 14 + 41' },
    ]);

    const twoPytestOnly = auditSynth([
      ...makeRunCommand(1, 'c_p1', 'pytest a', '10 passed in 0.10s'),
      ...makeRunCommand(3, 'c_p2', 'pytest b', '41 passed in 2.98s'),
      makeFinalStep(5, 'Итого 51 passed.'),
    ]);
    expect(testCountClaims(twoPytestOnly)).toEqual([
      { text: '51 passed', status: 'contradicted', detail: 'В прогонах: 10, 41' },
    ]);

    const vitestAndTwoPytest = auditSynth([
      ...makeRunCommand(1, 'c_v', 'npm test', 'Tests  10 passed (10)'),
      ...makeRunCommand(3, 'c_p1', 'pytest a', '15 passed in 0.20s'),
      ...makeRunCommand(5, 'c_p2', 'pytest b', '41 passed in 2.98s'),
      makeFinalStep(7, 'Суммы: 51 passed и 25 passed.'),
    ]);
    expect(testCountClaims(vitestAndTwoPytest)).toEqual([
      { text: '51 passed', status: 'confirmed', detail: 'Сумма последних прогонов: 10 + 41' },
      { text: '25 passed', status: 'contradicted', detail: 'В прогонах: 10, 15, 41' },
    ]);
  });

  it('P6.6: обрезка вывода pytest и несовпавшее заявление без обрезки работают как для прочих прогонов', () => {
    const truncated = auditSynth([
      ...makeRunCommand(1, 'c_t', 'pytest -q', '<truncated 50 lines>\n41 passed in 2.98s\n'),
      makeFinalStep(3, 'Прошло 41 passed, а заявлено 99 passed.'),
    ]);
    expect(testCountClaims(truncated)).toEqual([
      { text: '41 passed', status: 'confirmed', detail: 'Есть прогон с 41 пройденными тестами' },
      {
        text: '99 passed',
        status: 'unverified',
        detail: 'Вывод части прогонов обрезан: число проверить нельзя',
      },
    ]);

    const mismatch = auditSynth([
      ...makeRunCommand(1, 'c_m', 'pytest -q', '41 passed in 2.98s\n'),
      makeFinalStep(3, 'Заявлено 99 passed.'),
    ]);
    expect(testCountClaims(mismatch)).toEqual([
      { text: '99 passed', status: 'contradicted', detail: 'В прогонах: 41' },
    ]);
  });
});

describe('шаг 9.54: документация docs/VERIFIER_GUIDE.md (§2, §4.7)', () => {
  it('P7.1: раздел 3, пункт «Сверка с отчётом агента», содержит текст §2 дословно на указанном месте', () => {
    const guide = readFileSync(GUIDE_PATH, 'utf8');
    const sec3Start = guide.indexOf('## 3. Как читать отчёт');
    const sec4Start = guide.indexOf('## 4.', sec3Start + 1);
    expect(sec3Start).toBeGreaterThanOrEqual(0);
    expect(sec4Start).toBeGreaterThan(sec3Start);

    const sec3 = guide.slice(sec3Start, sec4Start);
    const claimsBullet = sec3
      .split(/\r?\n/)
      .find((line) => line.startsWith('- Сверка с отчётом агента:'));
    expect(claimsBullet).toBeDefined();
    expect(claimsBullet).toContain(GUIDE_PYTEST_SENTENCE);
    expect(claimsBullet).toContain(`${GUIDE_BEFORE} ${GUIDE_PYTEST_SENTENCE} ${GUIDE_AFTER}`);
  });
});
