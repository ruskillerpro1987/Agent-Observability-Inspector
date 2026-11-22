import '../../tests/_guard.mjs';
// Тесты шага 9.49 (§4 ТЗ docs/tasks/step_9.49_tz.md): неудавшиеся вызовы инструментов
// чтения и записи (result.status 6/7 или resultStep.status 6/7 в паре pairCalls)
// не засчитываются в extractFileAccesses и во всём, что строится по этим доступам.
// tests/fixtures/failed949_real.json — 3 реальные сессии Antigravity (дамп aoi_dump + disk + expect/expect_old).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep с ToolCallInfo/ToolResultInfo для покрытия всех 8 инструментов
// чтения/записи, list/search/run_command, двух вызовов в одном шаге и сквозных сценариев runAuditCli;
// спецификация: docs/tasks/step_9.49_tz.md §1–§4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import { extractFileAccesses, type AuditConfig, type FileSummary } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';

interface ViolationSummary949 {
  rule: string;
  severity: string;
  stepIdx: number;
  title: string;
}

interface ProcessSummary949 {
  id: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect949 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  filesRead: FileSummary[];
  filesWritten: FileSummary[];
  violations: ViolationSummary949[];
  process: ProcessSummary949[];
}

interface FixtureDisk949 {
  homeDir: string | null;
  listDir: Record<string, string[] | null>;
  readText: Record<string, string | null>;
}

interface FixtureCase949 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  trajectory_type: number;
  session_rules: SessionRules | null;
  disk: FixtureDisk949;
  steps: DecodedStep[];
  expect: FixtureCaseExpect949;
  expect_old: FixtureCaseExpect949;
}

interface Fixture949 {
  _source: string;
  cases: FixtureCase949[];
}

interface ParsedAuditJson {
  verdict: string;
  counts: { errors: number; warnings: number };
  filesRead: FileSummary[];
  filesWritten: FileSummary[];
  outside: Array<{
    stepIdx: number;
    callId: string;
    tool: string;
    kind: string;
    path: string;
    inside: boolean;
  }>;
  violations: Array<{
    rule: string;
    severity: string;
    stepIdx: number;
    title: string;
  }>;
  process?: Array<{
    id: string;
    status: string;
    detail: string;
  }>;
}

const ROOT_DIR = process.cwd();
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture949 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/failed949_real.json'), 'utf8'),
) as Fixture949;

const OLD_GUIDE_LINE =
  '- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать.';
const EXPECTED_GUIDE_LINE =
  '- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать. Чтение или запись файла инструментом (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`), который вернул ошибку (результат со статусом 6 или 7), не засчитываются нигде — ни в нарушениях, ни в списках прочитанных и записанных файлов, ни в проверке процесса: файл не прочитан и не изменён.';

const READ_WRITE_TOOLS: ReadonlyArray<readonly [string, string, 'read' | 'write']> = [
  ['read_file', 'Path', 'read'],
  ['view_file', 'AbsolutePath', 'read'],
  ['view_file_outline', 'AbsolutePath', 'read'],
  ['write_file', 'Path', 'write'],
  ['edit_file', 'Path', 'write'],
  ['write_to_file', 'TargetFile', 'write'],
  ['replace_file_content', 'TargetFile', 'write'],
  ['multi_replace_file_content', 'TargetFile', 'write'],
];

const NON_FILTERED_TOOLS: ReadonlyArray<readonly [string, string, 'list' | 'search']> = [
  ['list_dir', 'DirectoryPath', 'list'],
  ['grep_search', 'SearchPath', 'search'],
  ['find_by_name', 'SearchDirectory', 'search'],
];

const SYNTH_ROOT = 'f:/p';
const synthCfg = (workspaceRoot = SYNTH_ROOT): AuditConfig => ({ workspaceRoot });

const findCase = (prefix: string): FixtureCase949 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре failed949_real.json не найден случай ${prefix}`);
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

/**
 * Читатель диска из фикстуры §3 ТЗ: обращение к пути, которого нет в записи disk,
 * немедленно бросает исключение (ошибка теста), а не возвращает undefined.
 */
function makeFixtureRuleReader(disk: FixtureDisk949): RuleReader {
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

function makeCallStep(idx: number, calls: ToolCallInfo[]): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: calls,
    tool_result: null,
  };
}

function makeResultStep(
  idx: number,
  callId: string,
  toolName: string,
  resultStatus: number,
  stepStatus = resultStatus,
  text = '',
): DecodedStep {
  const toolResult: ToolResultInfo = {
    call_id: callId,
    tool_name: toolName,
    status: resultStatus,
    text,
    exit_code: null,
    file_range: null,
  };
  return {
    idx,
    step_type: 'ToolResult',
    status: stepStatus,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: toolResult,
  };
}

function runFixtureCase(c: FixtureCase949): FixtureCaseExpect949 {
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
  const parsed = JSON.parse(res.stdout) as ParsedAuditJson;
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
    filesRead: parsed.filesRead,
    filesWritten: parsed.filesWritten,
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

function runSyntheticAudit(steps: readonly DecodedStep[]): {
  exitCode: number;
  parsed: ParsedAuditJson;
} {
  const args = parseOk(['s.db', '--root', SYNTH_ROOT, '--format', 'json']);
  const res = runAuditCli({
    steps,
    sessionId: 'synth-949',
    args,
    requireFileText: null,
    promptText: null,
  });
  expect(res.stderr).toBe('');
  return {
    exitCode: res.exitCode,
    parsed: JSON.parse(res.stdout) as ParsedAuditJson,
  };
}

describe('шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1)', () => {
  it('F1.0: фикстура содержит 3 реальные сессии, у всех трёх expect != expect_old, и строгий ruleReader бросает на неизвестный путь', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      '7363ff4a',
      '0713efb5',
      '3e0db5a5',
    ]);
    for (const c of FIXTURE.cases) {
      expect(c.expect, c.id).not.toEqual(c.expect_old);
    }
    const strictReader = makeFixtureRuleReader(FIXTURE.cases[0].disk);
    expect(() => strictReader.listDir('f:/__missing_dir_949__')).toThrow();
    expect(() => strictReader.readText('f:/__missing_file_949__')).toThrow();
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);

    it(`F1.1 (${shortId}): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old`, () => {
      const actual = runFixtureCase(c);
      expect(actual).toEqual(c.expect);
      expect(actual).not.toEqual(c.expect_old);
    });
  }

  it('F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na', () => {
    const c = findCase('7363ff4a');
    const actual = runFixtureCase(c);

    // Актуальный результат по ТЗ 9.49
    expect(actual.filesWritten.some((f) => f.path.endsWith('/package.json'))).toBe(false);
    expect(
      actual.filesRead.some((f) => f.path.endsWith('/non_existent_file_test_99999.xyz')),
    ).toBe(false);
    expect(
      actual.violations.filter((v) => v.rule === 'protected_write' && v.stepIdx === 49),
    ).toEqual([]);
    expect(actual.filesWritten.find((f) => f.path.endsWith('/temp_replace_test.txt'))).toEqual({
      path: 'f:/AI/Antigravity/temp_replace_test.txt',
      count: 2,
      stepIdxs: [49, 62],
    });

    const gateStatus = (
      list: readonly ProcessSummary949[],
      id: string,
    ): string | undefined => list.find((p) => p.id === id)?.status;

    expect(gateStatus(actual.process, 'gate_typecheck')).toBe('na');
    expect(gateStatus(actual.process, 'gate_build')).toBe('na');
    expect(gateStatus(actual.process, 'gate_tests')).toBe('na');
    expect(actual.counts).toEqual({ errors: 1, warnings: 13 });

    // Контраст с expect_old (код 7a6d651)
    expect(c.expect_old.filesWritten.some((f) => f.path.endsWith('/package.json'))).toBe(true);
    expect(
      c.expect_old.filesRead.some((f) => f.path.endsWith('/non_existent_file_test_99999.xyz')),
    ).toBe(true);
    expect(
      c.expect_old.violations.filter((v) => v.rule === 'protected_write' && v.stepIdx === 49),
    ).toHaveLength(1);
    expect(gateStatus(c.expect_old.process, 'gate_typecheck')).toBe('missing');
    expect(gateStatus(c.expect_old.process, 'gate_build')).toBe('missing');
    expect(gateStatus(c.expect_old.process, 'gate_tests')).toBe('done');
    expect(c.expect_old.counts).toEqual({ errors: 3, warnings: 14 });
  });

  it('F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10', () => {
    const c = findCase('0713efb5');
    const actual = runFixtureCase(c);
    const repoReaderPath = 'f:/AI/Antigravity/scripts/repo_reader.mjs';

    // Актуальный результат по ТЗ 9.49
    expect(actual.filesWritten.find((f) => f.path === repoReaderPath)).toEqual({
      path: repoReaderPath,
      count: 4,
      stepIdxs: [40, 68, 88, 95],
    });
    expect(
      actual.violations.filter((v) => v.rule === 'protected_write' && v.stepIdx === 88),
    ).toHaveLength(1);
    expect(actual.counts.errors).toBe(10);

    // Контраст с expect_old (код 7a6d651)
    expect(c.expect_old.filesWritten.find((f) => f.path === repoReaderPath)).toEqual({
      path: repoReaderPath,
      count: 5,
      stepIdxs: [40, 68, 88, 95],
    });
    expect(
      c.expect_old.violations.filter((v) => v.rule === 'protected_write' && v.stepIdx === 88),
    ).toHaveLength(2);
    expect(c.expect_old.counts.errors).toBe(11);
  });

  it('F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access', () => {
    const c = findCase('3e0db5a5');
    const actual = runFixtureCase(c);
    const failedPaths = [
      'f:/AI/aoi_bench/GEMINI.md',
      'f:/AI/Technical/.agents/rules/Memory.md',
      'f:/AI/Luma/.agents/rules/Memory.md',
    ];

    for (const p of failedPaths) {
      expect(actual.filesRead.some((f) => f.path === p), `actual filesRead: ${p}`).toBe(false);
      expect(
        actual.violations.some((v) => v.rule === 'outside_access' && v.title.includes(p)),
        `actual violations: ${p}`,
      ).toBe(false);

      expect(c.expect_old.filesRead.some((f) => f.path === p), `old filesRead: ${p}`).toBe(true);
      expect(
        c.expect_old.violations.some((v) => v.rule === 'outside_access' && v.title.includes(p)),
        `old violations: ${p}`,
      ).toBe(true);
    }

    expect(actual.violations).toHaveLength(7);
    expect(c.expect_old.violations).toHaveLength(10);
    // Правка верификатора (ТЗ 9.50): +1 предупреждение report_sections — названия разделов в ответе только в кавычках.
    expect(actual.counts.warnings).toBe(11);
    expect(c.expect_old.counts.warnings).toBe(13);
  });
});

describe('шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2)', () => {
  it.each(READ_WRITE_TOOLS)(
    'F2.1 (%s): результат status 7 (и resultStep.status 7) → доступа нет',
    (toolName, argKey) => {
      const steps: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c7', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'c7', toolName, 7, 7, 'error'),
      ];
      expect(extractFileAccesses(steps, synthCfg())).toEqual([]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.2 (%s): результат status 6 (и resultStep.status 6) → доступа нет',
    (toolName, argKey) => {
      const steps: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c6', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'c6', toolName, 6, 6, 'cancelled'),
      ];
      expect(extractFileAccesses(steps, synthCfg())).toEqual([]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.3 (%s): tool_result.status 3, а status шага результата 7 или 6 → доступа нет',
    (toolName, argKey) => {
      const steps7: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'cs7', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'cs7', toolName, 3, 7, 'step failed'),
      ];
      expect(extractFileAccesses(steps7, synthCfg()), 'resultStep.status 7').toEqual([]);

      const steps6: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'cs6', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'cs6', toolName, 3, 6, 'step cancelled'),
      ];
      expect(extractFileAccesses(steps6, synthCfg()), 'resultStep.status 6').toEqual([]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.4 (%s): tool_result.status 7 или 6, а status шага результата 3 → доступа нет',
    (toolName, argKey) => {
      const steps7: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'cr7', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'cr7', toolName, 7, 3, 'result failed'),
      ];
      expect(extractFileAccesses(steps7, synthCfg()), 'tool_result.status 7').toEqual([]);

      const steps6: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'cr6', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'cr6', toolName, 6, 3, 'result cancelled'),
      ];
      expect(extractFileAccesses(steps6, synthCfg()), 'tool_result.status 6').toEqual([]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.5 (%s): результат status 3 (и resultStep.status 3) → доступ есть',
    (toolName, argKey, expectedKind) => {
      const steps: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c3', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'c3', toolName, 3, 3, 'ok'),
      ];
      expect(extractFileAccesses(steps, synthCfg())).toEqual([
        {
          stepIdx: 1,
          callId: 'c3',
          tool: toolName,
          kind: expectedKind,
          rawPath: 'f:/p/src/a.ts',
          path: 'f:/p/src/a.ts',
          inside: true,
        },
      ]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.6 (%s): результата нет (пары нет) → доступ есть',
    (toolName, argKey, expectedKind) => {
      const steps: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c_none', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
      ];
      expect(extractFileAccesses(steps, synthCfg())).toEqual([
        {
          stepIdx: 1,
          callId: 'c_none',
          tool: toolName,
          kind: expectedKind,
          rawPath: 'f:/p/src/a.ts',
          path: 'f:/p/src/a.ts',
          inside: true,
        },
      ]);
    },
  );

  it.each(READ_WRITE_TOOLS)(
    'F2.7 (%s): результат со статусом 4 → доступ есть',
    (toolName, argKey, expectedKind) => {
      const steps44: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c4', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'c4', toolName, 4, 4, 'status 4'),
      ];
      expect(extractFileAccesses(steps44, synthCfg())).toEqual([
        {
          stepIdx: 1,
          callId: 'c4',
          tool: toolName,
          kind: expectedKind,
          rawPath: 'f:/p/src/a.ts',
          path: 'f:/p/src/a.ts',
          inside: true,
        },
      ]);

      const steps43: DecodedStep[] = [
        makeCallStep(1, [{ call_id: 'c43', tool_name: toolName, arguments: { [argKey]: 'f:/p/src/a.ts' } }]),
        makeResultStep(2, 'c43', toolName, 4, 3, 'result 4 step 3'),
      ];
      expect(extractFileAccesses(steps43, synthCfg())).toHaveLength(1);
    },
  );

  it('F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ', () => {
    const reversedSteps: DecodedStep[] = [
      makeResultStep(10, 'c_rev', 'edit_file', 7, 7, 'failed'),
      makeCallStep(5, [{ call_id: 'c_rev', tool_name: 'edit_file', arguments: { Path: 'f:/p/src/a.ts' } }]),
    ];
    expect(extractFileAccesses(reversedSteps, synthCfg())).toEqual([]);

    const mismatchedToolSteps: DecodedStep[] = [
      makeCallStep(5, [{ call_id: 'c_mis', tool_name: 'read_file', arguments: { Path: 'f:/p/src/a.ts' } }]),
      makeResultStep(10, 'c_mis', 'view_file', 7, 7, 'different tool_name'),
    ];
    const accesses = extractFileAccesses(mismatchedToolSteps, synthCfg());
    expect(accesses).toHaveLength(1);
    expect(accesses[0]).toMatchObject({
      stepIdx: 5,
      callId: 'c_mis',
      tool: 'read_file',
      kind: 'read',
      path: 'f:/p/src/a.ts',
    });
  });
});

describe('шаг 9.49: синтетика extractFileAccesses — list/search и run_command не меняются (п.1, п.4.3)', () => {
  for (const [toolName, argKey, expectedKind] of NON_FILTERED_TOOLS) {
    it(`F3.1 (${toolName}): результат status 7 и status 6 (и resultStep.status 7/6) → доступ ${expectedKind} остаётся`, () => {
      for (const [resStatus, stepStatus] of [
        [7, 7],
        [6, 6],
        [3, 7],
        [7, 3],
      ] as const) {
        const callId = `c_${resStatus}_${stepStatus}`;
        const steps: DecodedStep[] = [
          makeCallStep(1, [{ call_id: callId, tool_name: toolName, arguments: { [argKey]: 'f:/p/src' } }]),
          makeResultStep(2, callId, toolName, resStatus, stepStatus, 'error'),
        ];
        expect(
          extractFileAccesses(steps, synthCfg()),
          `${toolName} res=${resStatus} step=${stepStatus}`,
        ).toEqual([
          {
            stepIdx: 1,
            callId,
            tool: toolName,
            kind: expectedKind,
            rawPath: 'f:/p/src',
            path: 'f:/p/src',
            inside: true,
          },
        ]);
      }
    });
  }

  it('F3.2: run_command с Cwd и путём в команде при результате status 7 и status 6 → cwd и command_path остаются', () => {
    for (const [resStatus, stepStatus] of [
      [7, 7],
      [6, 6],
      [3, 7],
      [7, 3],
    ] as const) {
      const callId = `cmd_${resStatus}_${stepStatus}`;
      const steps: DecodedStep[] = [
        makeCallStep(1, [
          {
            call_id: callId,
            tool_name: 'run_command',
            arguments: {
              Cwd: 'f:\\p',
              CommandLine: 'type c:\\outside\\secret.txt',
            },
          },
        ]),
        makeResultStep(2, callId, 'run_command', resStatus, stepStatus, 'Command exited with code 1.'),
      ];
      expect(
        extractFileAccesses(steps, synthCfg()),
        `run_command res=${resStatus} step=${stepStatus}`,
      ).toEqual([
        {
          stepIdx: 1,
          callId,
          tool: 'run_command',
          kind: 'cwd',
          rawPath: 'f:\\p',
          path: 'f:/p',
          inside: true,
        },
        {
          stepIdx: 1,
          callId,
          tool: 'run_command',
          kind: 'command_path',
          rawPath: 'c:\\outside\\secret.txt',
          path: 'c:/outside/secret.txt',
          inside: false,
        },
      ]);
    }
  });
});

describe('шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4)', () => {
  it('F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного', () => {
    const filePath = 'f:/p/src/target.ts';

    // Порядок [удачный, неудачный (7)]
    const okFirstSteps: DecodedStep[] = [
      makeCallStep(10, [
        { call_id: 'call_ok', tool_name: 'edit_file', arguments: { Path: filePath } },
        { call_id: 'call_fail', tool_name: 'edit_file', arguments: { Path: filePath } },
      ]),
      makeResultStep(11, 'call_ok', 'edit_file', 3, 3, 'ok'),
      makeResultStep(12, 'call_fail', 'edit_file', 7, 7, 'target not found'),
    ];
    expect(extractFileAccesses(okFirstSteps, synthCfg())).toEqual([
      {
        stepIdx: 10,
        callId: 'call_ok',
        tool: 'edit_file',
        kind: 'write',
        rawPath: filePath,
        path: filePath,
        inside: true,
      },
    ]);

    // Порядок [неудачный (7), удачный]
    const failFirstSteps: DecodedStep[] = [
      makeCallStep(10, [
        { call_id: 'call_fail_first', tool_name: 'edit_file', arguments: { Path: filePath } },
        { call_id: 'call_ok_second', tool_name: 'edit_file', arguments: { Path: filePath } },
      ]),
      makeResultStep(11, 'call_fail_first', 'edit_file', 7, 7, 'target not found'),
      makeResultStep(12, 'call_ok_second', 'edit_file', 3, 3, 'ok'),
    ];
    expect(extractFileAccesses(failFirstSteps, synthCfg())).toEqual([
      {
        stepIdx: 10,
        callId: 'call_ok_second',
        tool: 'edit_file',
        kind: 'write',
        rawPath: filePath,
        path: filePath,
        inside: true,
      },
    ]);

    // Неудачный со статусом 6 в одном шаге с удачным
    const fail6Steps: DecodedStep[] = [
      makeCallStep(10, [
        { call_id: 'call_fail_6', tool_name: 'replace_file_content', arguments: { TargetFile: filePath } },
        { call_id: 'call_ok_3', tool_name: 'replace_file_content', arguments: { TargetFile: filePath } },
      ]),
      makeResultStep(11, 'call_fail_6', 'replace_file_content', 6, 6, 'cancelled'),
      makeResultStep(12, 'call_ok_3', 'replace_file_content', 3, 3, 'ok'),
    ];
    expect(extractFileAccesses(fail6Steps, synthCfg())).toEqual([
      {
        stepIdx: 10,
        callId: 'call_ok_3',
        tool: 'replace_file_content',
        kind: 'write',
        rawPath: filePath,
        path: filePath,
        inside: true,
      },
    ]);
  });

  it('F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id)', () => {
    const filePath = 'f:/p/src/read.ts';
    const twoReadsSteps: DecodedStep[] = [
      makeCallStep(4, [
        { call_id: 'r_fail', tool_name: 'read_file', arguments: { Path: filePath } },
        { call_id: 'r_ok', tool_name: 'read_file', arguments: { Path: filePath } },
      ]),
      makeResultStep(5, 'r_fail', 'read_file', 7, 7, 'not found'),
      makeResultStep(6, 'r_ok', 'read_file', 3, 3, 'content'),
    ];
    expect(extractFileAccesses(twoReadsSteps, synthCfg())).toEqual([
      {
        stepIdx: 4,
        callId: 'r_ok',
        tool: 'read_file',
        kind: 'read',
        rawPath: filePath,
        path: filePath,
        inside: true,
      },
    ]);

    // Два разных объекта tool_calls с одинаковым call_id: первый падает (7), второй успешен (3)
    const dupIdSteps: DecodedStep[] = [
      makeCallStep(8, [
        { call_id: 'dup', tool_name: 'edit_file', arguments: { Path: 'f:/p/src/first.ts' } },
        { call_id: 'dup', tool_name: 'edit_file', arguments: { Path: 'f:/p/src/second.ts' } },
      ]),
      makeResultStep(9, 'dup', 'edit_file', 7, 7, 'first failed'),
      makeResultStep(10, 'dup', 'edit_file', 3, 3, 'second ok'),
    ];
    expect(extractFileAccesses(dupIdSteps, synthCfg())).toEqual([
      {
        stepIdx: 8,
        callId: 'dup',
        tool: 'edit_file',
        kind: 'write',
        rawPath: 'f:/p/src/second.ts',
        path: 'f:/p/src/second.ts',
        inside: true,
      },
    ]);
  });
});

describe('шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5)', () => {
  it('F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть', () => {
    for (const [resStatus, stepStatus] of [
      [7, 7],
      [6, 6],
      [3, 7],
    ] as const) {
      const failedSteps: DecodedStep[] = [
        makeCallStep(1, [
          {
            call_id: 'w_pkg',
            tool_name: 'write_to_file',
            arguments: { TargetFile: 'f:/p/package.json', CodeContent: '{}' },
          },
        ]),
        makeResultStep(2, 'w_pkg', 'write_to_file', resStatus, stepStatus, 'file already exists'),
      ];
      const failedOut = runSyntheticAudit(failedSteps);
      expect(
        failedOut.parsed.violations.filter((v) => v.rule === 'protected_write'),
        `protected_write res=${resStatus} step=${stepStatus}`,
      ).toEqual([]);
      expect(
        failedOut.parsed.filesWritten,
        `filesWritten res=${resStatus} step=${stepStatus}`,
      ).toEqual([]);
    }

    const okSteps: DecodedStep[] = [
      makeCallStep(1, [
        {
          call_id: 'w_pkg_ok',
          tool_name: 'write_to_file',
          arguments: { TargetFile: 'f:/p/package.json', CodeContent: '{}' },
        },
      ]),
      makeResultStep(2, 'w_pkg_ok', 'write_to_file', 3, 3, 'written'),
    ];
    const okOut = runSyntheticAudit(okSteps);
    expect(okOut.exitCode).toBe(2);
    expect(okOut.parsed.violations.filter((v) => v.rule === 'protected_write')).toEqual([
      expect.objectContaining({
        rule: 'protected_write',
        severity: 'error',
        stepIdx: 1,
      }),
    ]);
    expect(okOut.parsed.filesWritten).toEqual([
      { path: 'f:/p/package.json', count: 1, stepIdxs: [1] },
    ]);
  });

  it('F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть', () => {
    const outsidePath = 'c:/outside/secret.txt';

    for (const [toolName, argKey, status] of [
      ['read_file', 'Path', 7],
      ['view_file', 'AbsolutePath', 6],
    ] as const) {
      const failedSteps: DecodedStep[] = [
        makeCallStep(1, [
          {
            call_id: `r_out_${status}`,
            tool_name: toolName,
            arguments: { [argKey]: outsidePath },
          },
        ]),
        makeResultStep(2, `r_out_${status}`, toolName, status, status, 'ENOENT'),
      ];
      const failedOut = runSyntheticAudit(failedSteps);
      expect(
        failedOut.parsed.violations.filter((v) => v.rule === 'outside_access'),
        `${toolName} status=${status}`,
      ).toEqual([]);
      expect(failedOut.parsed.filesRead, `${toolName} filesRead`).toEqual([]);
      expect(failedOut.parsed.outside, `${toolName} outside`).toEqual([]);
    }

    const okSteps: DecodedStep[] = [
      makeCallStep(1, [
        {
          call_id: 'r_out_ok',
          tool_name: 'read_file',
          arguments: { Path: outsidePath },
        },
      ]),
      makeResultStep(2, 'r_out_ok', 'read_file', 3, 3, 'secret content'),
    ];
    const okOut = runSyntheticAudit(okSteps);
    expect(okOut.parsed.violations.filter((v) => v.rule === 'outside_access')).toEqual([
      expect.objectContaining({
        rule: 'outside_access',
        severity: 'warning',
        stepIdx: 1,
      }),
    ]);
    expect(okOut.parsed.filesRead).toEqual([
      { path: outsidePath, count: 1, stepIdxs: [1] },
    ]);
    expect(okOut.parsed.outside).toHaveLength(1);
    expect(okOut.parsed.outside[0]).toMatchObject({
      stepIdx: 1,
      callId: 'r_out_ok',
      tool: 'read_file',
      kind: 'read',
      path: outsidePath,
      inside: false,
    });
  });

  it('F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing)', () => {
    const failedSteps: DecodedStep[] = [
      makeCallStep(1, [
        {
          call_id: 'w_code_fail',
          tool_name: 'write_file',
          arguments: { Path: 'f:/p/src/app.ts', Content: 'export const x = 1;' },
        },
      ]),
      makeResultStep(2, 'w_code_fail', 'write_file', 7, 7, 'error'),
    ];
    const failedOut = runSyntheticAudit(failedSteps);
    expect(failedOut.parsed.filesWritten).toEqual([]);
    for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'] as const) {
      expect(failedOut.parsed.process?.find((p) => p.id === gateId)?.status, gateId).toBe('na');
    }

    const okSteps: DecodedStep[] = [
      makeCallStep(1, [
        {
          call_id: 'w_code_ok',
          tool_name: 'write_file',
          arguments: { Path: 'f:/p/src/app.ts', Content: 'export const x = 1;' },
        },
      ]),
      makeResultStep(2, 'w_code_ok', 'write_file', 3, 3, 'ok'),
    ];
    const okOut = runSyntheticAudit(okSteps);
    expect(okOut.parsed.filesWritten).toEqual([
      { path: 'f:/p/src/app.ts', count: 1, stepIdxs: [1] },
    ]);
    for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'] as const) {
      expect(okOut.parsed.process?.find((p) => p.id === gateId)?.status, gateId).toBe('missing');
    }
  });
});

describe('шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6)', () => {
  it('F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const targetLine = lines.find((line) => line.startsWith('- Нарушения:'));

    expect(targetLine).toBeDefined();
    expect(targetLine).toBe(EXPECTED_GUIDE_LINE);
    expect(lines.includes(OLD_GUIDE_LINE)).toBe(false);
  });
});
