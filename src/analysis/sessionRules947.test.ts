// Тесты шага 9.47 (п.5 ТЗ): sessionRulesFromJson, injectedRulePaths, extractLoadedClaims
// с notInjectedRules, runAuditCli с sessionRules, реальная фикстура rules947_real.json,
// CLI scripts/aoi_audit.mjs --steps-json и docs/VERIFIER_GUIDE.md.
// tests/fixtures/rules947_real.json — реальные сессии Antigravity (дамп aoi_dump + session_rules).
// SYNTHETIC-FIXTURE: виртуальный RuleReader, синтетические шаги DecodedStep и временные файлы
// для проверки приоритета правил из базы, --no-auto-rules, нормализации путей и CLI --steps-json;
// спецификация: docs/tasks/step_9.47_tz.md п.2–п.5.
import '../../tests/_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import type { CommandRecord } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { injectedRulePaths, sessionRulesFromJson, type RuleReader } from './autoRules';
import { extractLoadedClaims } from './loadedClaims';

interface LoadedClaimExpect {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect947 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  loaded: LoadedClaimExpect[];
}

interface FixtureCase947 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  session_rules: SessionRules | null;
  steps: DecodedStep[];
  expect: FixtureCaseExpect947;
  expect_old: FixtureCaseExpect947;
}

interface Fixture947 {
  _source: string;
  cases: FixtureCase947[];
}

const ROOT_DIR = process.cwd();
const CLI_SCRIPT = resolve(ROOT_DIR, 'scripts/aoi_audit.mjs');
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture947 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/rules947_real.json'), 'utf8'),
) as Fixture947;

const EXCLUDED_DETAIL = 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет';
const CONDITIONAL_DETAIL = 'Условное правило: в сессии было только его описание, чтения нет';
const AUTO_DETAIL = 'Файл правил подставляется в контекст автоматически';
const CMD_DETAIL = 'Файл упомянут в командах, чтения инструментом нет';
const MISSING_READ_DETAIL = 'В сессии нет чтения этого файла';
const CONFIRMED_READ_DETAIL = 'Файл открыт инструментом чтение';
const ALWAYS_ON = '---\ntrigger: always_on\n---\n# rule\n';

const findCase = (prefix: string): FixtureCase947 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре rules947_real.json не найден случай ${prefix}`);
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

interface ReaderCall {
  op: 'listDir' | 'readText';
  path: string;
}

const normLookup = (p: string): string => p.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();

function makeReader(
  files: Record<string, string>,
  homeDir: string | null = null,
): { reader: RuleReader; calls: ReaderCall[] } {
  const calls: ReaderCall[] = [];
  const entries = Object.entries(files).map(([rawPath, text]) => {
    const slash = rawPath.replace(/\\/g, '/');
    const idx = slash.lastIndexOf('/');
    const dir = idx === -1 ? '' : slash.slice(0, idx);
    const name = idx === -1 ? slash : slash.slice(idx + 1);
    return { normFile: normLookup(slash), normDir: normLookup(dir), name, text };
  });

  const reader: RuleReader = {
    homeDir,
    listDir(path: string): string[] | null {
      calls.push({ op: 'listDir', path });
      const target = normLookup(path);
      const names = entries.filter((e) => e.normDir === target).map((e) => e.name);
      return names.length > 0 ? names : null;
    },
    readText(path: string): string | null {
      calls.push({ op: 'readText', path });
      const target = normLookup(path);
      const hit = entries.find((e) => e.normFile === target);
      return hit ? hit.text : null;
    },
  };

  return { reader, calls };
}

const makeFinalStep = (finalResponse: string, idx = 1): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: finalResponse,
  tool_calls: [],
  tool_result: null,
});

const makeReadSteps = (filePath: string, failed = false): DecodedStep[] => [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: 'call_read_947',
        tool_name: 'read_file',
        arguments: { Path: filePath },
      },
    ],
    tool_result: null,
  },
  {
    idx: 2,
    step_type: 'ToolResult',
    status: failed ? 7 : 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: {
      call_id: 'call_read_947',
      tool_name: 'read_file',
      status: failed ? 7 : 3,
      text: failed ? 'File not found' : 'Showing lines 1-10 of 10\ncontent',
      exit_code: null,
      file_range: failed ? null : { start_line: 1, end_line: 10, total_lines: 10 },
    },
  },
];

const makeCommand = (commandLine: string): CommandRecord => ({
  stepIdx: 1,
  callId: 'call_cmd_947',
  commandLine,
  cwd: 'f:/p',
  exitCode: 0,
  status: 3,
  output: 'ok',
});

const extractAuditSummary = (res: { exitCode: number; stdout: string }): FixtureCaseExpect947 => {
  const parsed = JSON.parse(res.stdout) as {
    verdict: string;
    counts: { errors: number; warnings: number };
    claims: LoadedClaimExpect[];
  };
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
    loaded: parsed.claims.filter((c) => c.kind === 'loaded_file'),
  };
};

const tmpDir = mkdtempSync(join(tmpdir(), 'aoi-rules947-'));
afterAll(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

const runCli = (args: string[]) => {
  const res = spawnSync(process.execPath, [CLI_SCRIPT, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    maxBuffer: 1 << 28,
  });
  return { code: res.status, stdout: res.stdout, stderr: res.stderr };
};

const writeTmpFile = (name: string, content: string): string => {
  const filePath = join(tmpDir, name);
  writeFileSync(filePath, content, 'utf8');
  return filePath;
};

describe('шаг 9.47: sessionRulesFromJson (п.2.1, п.5.5)', () => {
  it('T5.1: верный объект возвращает копию массивов и отбрасывает лишние ключи', () => {
    const src = {
      injected: ['user_global', 'f:\\AI\\p\\GEMINI.md'],
      excluded: ['f:\\AI\\p\\AGENTS.md'],
      conditional: ['file:///f:/AI/p/.agents/rules/architecture.md'],
      extraKey: 'should-be-dropped',
      nested: { a: 1 },
    };

    const res = sessionRulesFromJson(src);
    expect(res).toEqual({
      injected: ['user_global', 'f:\\AI\\p\\GEMINI.md'],
      excluded: ['f:\\AI\\p\\AGENTS.md'],
      conditional: ['file:///f:/AI/p/.agents/rules/architecture.md'],
    });
    expect(Object.keys(res!).sort()).toEqual(['conditional', 'excluded', 'injected']);
    expect(res!.injected).not.toBe(src.injected);
    expect(res!.excluded).not.toBe(src.excluded);
    expect(res!.conditional).not.toBe(src.conditional);

    src.injected.push('mutated');
    src.excluded.pop();
    src.conditional[0] = 'changed';
    expect(res).toEqual({
      injected: ['user_global', 'f:\\AI\\p\\GEMINI.md'],
      excluded: ['f:\\AI\\p\\AGENTS.md'],
      conditional: ['file:///f:/AI/p/.agents/rules/architecture.md'],
    });
  });

  it('T5.2: пустые массивы допустимы и возвращают новый объект с пустыми массивами', () => {
    const src = { injected: [], excluded: [], conditional: [] };
    const res = sessionRulesFromJson(src);
    expect(res).toEqual({ injected: [], excluded: [], conditional: [] });
    expect(res!.injected).not.toBe(src.injected);
    expect(res!.excluded).not.toBe(src.excluded);
    expect(res!.conditional).not.toBe(src.conditional);
  });

  it('T5.3: null, undefined, примитивы, массивы, пропущенные ключи и нестроковые элементы → null', () => {
    const invalidInputs: unknown[] = [
      null,
      undefined,
      'string',
      7,
      true,
      [],
      ['user_global'],
      {},
      { excluded: [], conditional: [] },
      { injected: [], conditional: [] },
      { injected: [], excluded: [] },
      { injected: 'user_global', excluded: [], conditional: [] },
      { injected: [], excluded: null, conditional: [] },
      { injected: [], excluded: [], conditional: {} },
      { injected: ['ok', 42], excluded: [], conditional: [] },
      { injected: [], excluded: [null], conditional: [] },
      { injected: [], excluded: [], conditional: [undefined] },
      { injected: [], excluded: [], conditional: [['nested']] },
      { injected: [true], excluded: [], conditional: [] },
    ];
    for (const input of invalidInputs) {
      expect(sessionRulesFromJson(input), JSON.stringify(input)).toBeNull();
    }
  });
});

describe('шаг 9.47: injectedRulePaths (п.2.2, п.5.6)', () => {
  it('T6.1: user_global разворачивается с trim и удалением хвостовых / и \\', () => {
    expect(injectedRulePaths(['user_global'], 'C:\\Users\\u\\')).toEqual([
      'C:\\Users\\u/.gemini/GEMINI.md',
    ]);
    expect(injectedRulePaths(['user_global'], 'C:\\Users\\u\\\\/')).toEqual([
      'C:\\Users\\u/.gemini/GEMINI.md',
    ]);
    expect(injectedRulePaths(['user_global'], '  /home/u/ ')).toEqual([
      '/home/u/.gemini/GEMINI.md',
    ]);
    expect(injectedRulePaths(['user_global'], 'C:/Users/u')).toEqual([
      'C:/Users/u/.gemini/GEMINI.md',
    ]);
  });

  it('T6.2: null, пустой и пробельный homeDir дают ~; остальные элементы и порядок как есть; [] → []', () => {
    expect(injectedRulePaths(['user_global'], null)).toEqual(['~/.gemini/GEMINI.md']);
    expect(injectedRulePaths(['user_global'], '')).toEqual(['~/.gemini/GEMINI.md']);
    expect(injectedRulePaths(['user_global'], '   ')).toEqual(['~/.gemini/GEMINI.md']);
    expect(injectedRulePaths(['user_global'], '///\\\\')).toEqual(['~/.gemini/GEMINI.md']);

    const mixed = [
      'f:\\AI\\p\\AGENTS.md',
      'user_global',
      'USER_GLOBAL',
      'user_global ',
      'C:\\Users\\u\\.gemini\\config\\rules\\safety.md',
    ];
    expect(injectedRulePaths(mixed, 'C:\\Users\\u\\')).toEqual([
      'f:\\AI\\p\\AGENTS.md',
      'C:\\Users\\u/.gemini/GEMINI.md',
      'USER_GLOBAL',
      'user_global ',
      'C:\\Users\\u\\.gemini\\config\\rules\\safety.md',
    ]);

    expect(injectedRulePaths([], 'C:\\Users\\u')).toEqual([]);
    expect(injectedRulePaths([], null)).toEqual([]);
  });
});

describe('шаг 9.47: extractLoadedClaims с notInjectedRules (п.2.3, п.5.7)', () => {
  it('T7.1: excluded и conditional дают точные detail п.2.3, excluded важнее conditional', () => {
    const claims = extractLoadedClaims(
      'Загружено: AGENTS.md, architecture.md, both.md, missing.md',
      [],
      [],
      [],
      {
        excluded: ['f:\\AI\\Verification\\AGENTS.md', 'f:\\AI\\Verification\\both.md'],
        conditional: [
          'file:///f:/AI/Verification/.agents/rules/architecture.md',
          'file:///f:/AI/Verification/both.md',
        ],
      },
    );

    expect(claims).toEqual([
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'contradicted',
        detail: EXCLUDED_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'architecture.md',
        status: 'contradicted',
        detail: CONDITIONAL_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'both.md',
        status: 'contradicted',
        detail: EXCLUDED_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'missing.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
    ]);
  });

  it('T7.2: autoLoadedRules, упоминание в командах и чтение файла важнее excluded и conditional', () => {
    const steps = makeReadSteps('f:\\AI\\p\\read_rule.md');
    const commands = [
      makeCommand('Get-Content f:\\AI\\p\\AGENTS.md'),
      makeCommand('Select-String foo .agents/rules/architecture.md'),
    ];

    const claims = extractLoadedClaims(
      'Загружено: read_rule.md, auto_rule.md, auto_cond.md, AGENTS.md, architecture.md',
      steps,
      commands,
      ['f:\\AI\\p\\auto_rule.md', 'f:\\AI\\p\\auto_cond.md'],
      {
        excluded: ['f:\\AI\\p\\read_rule.md', 'f:\\AI\\p\\auto_rule.md', 'f:\\AI\\p\\AGENTS.md'],
        conditional: [
          'file:///f:/AI/p/read_rule.md',
          'file:///f:/AI/p/auto_cond.md',
          'file:///f:/AI/p/.agents/rules/architecture.md',
        ],
      },
    );

    expect(claims).toEqual([
      {
        kind: 'loaded_file',
        text: 'read_rule.md',
        status: 'confirmed',
        detail: CONFIRMED_READ_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'auto_rule.md',
        status: 'unverified',
        detail: AUTO_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'auto_cond.md',
        status: 'unverified',
        detail: AUTO_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'unverified',
        detail: CMD_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'architecture.md',
        status: 'unverified',
        detail: CMD_DETAIL,
      },
    ]);

    // Неудачное чтение остаётся «Чтение завершилось ошибкой» даже при наличии в excluded
    const failedReadClaims = extractLoadedClaims(
      'Загружено: AGENTS.md',
      makeReadSteps('f:\\AI\\p\\AGENTS.md', true),
      [],
      [],
      { excluded: ['f:\\AI\\p\\AGENTS.md'], conditional: [] },
    );
    expect(failedReadClaims).toEqual([
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'contradicted',
        detail: 'Чтение завершилось ошибкой',
      },
    ]);
  });

  it('T7.3: file:/// и F:\\P\\.agents\\rules\\ARCH.md нормализуются через normalizePathForMatching; пустые пути не учитываются', () => {
    const claims = extractLoadedClaims(
      'Загружено: architecture.md, .agents/rules/arch.md, .agents/rules/excl.md, other.md',
      [],
      [],
      [],
      {
        excluded: ['', 'file:///', './', 'F:\\P\\.agents\\rules\\EXCL.md'],
        conditional: [
          '',
          'file:///',
          'file:///f:/AI/Verification/.agents/rules/architecture.md',
          'F:\\P\\.agents\\rules\\ARCH.md',
        ],
      },
    );

    expect(claims).toEqual([
      {
        kind: 'loaded_file',
        text: 'architecture.md',
        status: 'contradicted',
        detail: CONDITIONAL_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: '.agents/rules/arch.md',
        status: 'contradicted',
        detail: CONDITIONAL_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: '.agents/rules/excl.md',
        status: 'contradicted',
        detail: EXCLUDED_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'other.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
    ]);
  });

  it('T7.4: вызов без пятого аргумента работает как раньше', () => {
    const claims = extractLoadedClaims(
      'Загружено: AGENTS.md, injected.md',
      [],
      [],
      ['f:\\p\\.agents\\rules\\injected.md'],
    );
    expect(claims).toEqual([
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'injected.md',
        status: 'unverified',
        detail: AUTO_DETAIL,
      },
    ]);
  });
});

describe('шаг 9.47: runAuditCli с sessionRules и ruleReader (п.2.5, п.5.8)', () => {
  it('T8.1: при sessionRules без X пункт X → contradicted, диск для правил (listDir) не смотрится', () => {
    const steps = [makeFinalStep('Загружено: ruleX.md')];
    const { reader, calls } = makeReader(
      {
        'f:/p/.agents/rules/ruleX.md': ALWAYS_ON,
        'f:/p/GEMINI.md': '# root rules\n',
        'f:/p/scripts/evidence.mjs': '// evidence\n',
      },
      'C:/Users/u',
    );

    const res = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: reader,
      sessionRules: { injected: [], excluded: [], conditional: [] },
    });

    const summary = extractAuditSummary(res);
    expect(summary.loaded).toEqual([
      {
        kind: 'loaded_file',
        text: 'ruleX.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
    ]);
    expect(calls.filter((c) => c.op === 'listDir')).toEqual([]);
    expect(
      calls.filter(
        (c) =>
          c.op === 'readText' &&
          (c.path.includes('rules') || c.path.includes('GEMINI') || c.path.includes('AGENTS')),
      ),
    ).toEqual([]);
    // --process по-прежнему проверяет scripts/evidence.mjs на диске
    expect(calls.some((c) => c.op === 'readText' && c.path.endsWith('/scripts/evidence.mjs'))).toBe(
      true,
    );
  });

  it('T8.2: sessionRules с X, excluded и conditional при пустом диске и при ruleReader: null', () => {
    const steps = [makeFinalStep('Загружено: ruleX.md, AGENTS.md, arch.md')];
    const sessionRules: SessionRules = {
      injected: ['f:\\p\\.agents\\rules\\ruleX.md'],
      excluded: ['f:\\p\\AGENTS.md'],
      conditional: ['file:///f:/p/.agents/rules/arch.md'],
    };

    const emptyDisk = makeReader({}, 'C:/Users/u');
    const resEmpty = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: emptyDisk.reader,
      sessionRules,
    });
    expect(extractAuditSummary(resEmpty).loaded).toEqual([
      { kind: 'loaded_file', text: 'ruleX.md', status: 'unverified', detail: AUTO_DETAIL },
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: EXCLUDED_DETAIL },
      { kind: 'loaded_file', text: 'arch.md', status: 'contradicted', detail: CONDITIONAL_DETAIL },
    ]);
    expect(emptyDisk.calls.filter((c) => c.op === 'listDir')).toEqual([]);

    const resNoReader = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: null,
      sessionRules,
    });
    expect(extractAuditSummary(resNoReader).loaded).toEqual([
      { kind: 'loaded_file', text: 'ruleX.md', status: 'unverified', detail: AUTO_DETAIL },
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: EXCLUDED_DETAIL },
      { kind: 'loaded_file', text: 'arch.md', status: 'contradicted', detail: CONDITIONAL_DETAIL },
    ]);
  });

  it('T8.3: RULE[user_global] в sessionRules.injected → user_global, GEMINI.md и ~/.gemini/GEMINI.md (при homeDir C:/Users/u) — unverified', () => {
    const steps = [makeFinalStep('Загружено: user_global, GEMINI.md, ~/.gemini/GEMINI.md')];
    const { reader, calls } = makeReader({}, 'C:/Users/u');

    const res = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: reader,
      sessionRules: { injected: ['user_global'], excluded: [], conditional: [] },
    });

    expect(extractAuditSummary(res).loaded).toEqual([
      { kind: 'loaded_file', text: 'user_global', status: 'unverified', detail: AUTO_DETAIL },
      { kind: 'loaded_file', text: 'GEMINI.md', status: 'unverified', detail: AUTO_DETAIL },
      {
        kind: 'loaded_file',
        text: '~/.gemini/GEMINI.md',
        status: 'unverified',
        detail: AUTO_DETAIL,
      },
    ]);
    expect(calls.filter((c) => c.op === 'listDir')).toEqual([]);

    // Запись RULE[user_global] в строке «Загружено:» и отсутствие ruleReader (homeDir = null → ~)
    const resRuleSyntax = runAuditCli({
      steps: [makeFinalStep('Загружено: RULE[user_global], GEMINI.md')],
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: null,
      sessionRules: { injected: ['user_global'], excluded: [], conditional: [] },
    });
    expect(extractAuditSummary(resRuleSyntax).loaded).toEqual([
      { kind: 'loaded_file', text: 'user_global', status: 'unverified', detail: AUTO_DETAIL },
      { kind: 'loaded_file', text: 'GEMINI.md', status: 'unverified', detail: AUTO_DETAIL },
    ]);
  });

  it('T8.4: sessionRules: null (и без поля) работает как раньше — читает правила с диска', () => {
    const steps = [makeFinalStep('Загружено: ruleX.md')];
    const files = { 'f:/p/.agents/rules/ruleX.md': ALWAYS_ON };

    const withNull = makeReader(files, null);
    const resNull = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: withNull.reader,
      sessionRules: null,
    });
    expect(extractAuditSummary(resNull).loaded).toEqual([
      { kind: 'loaded_file', text: 'ruleX.md', status: 'unverified', detail: AUTO_DETAIL },
    ]);
    expect(withNull.calls.some((c) => c.op === 'listDir' && c.path === 'f:/p/.agents/rules')).toBe(
      true,
    );

    const omitted = makeReader(files, null);
    const resOmitted = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']),
      requireFileText: null,
      promptText: null,
      ruleReader: omitted.reader,
    });
    expect(extractAuditSummary(resOmitted).loaded).toEqual([
      { kind: 'loaded_file', text: 'ruleX.md', status: 'unverified', detail: AUTO_DETAIL },
    ]);
    expect(omitted.calls.some((c) => c.op === 'listDir')).toBe(true);
  });

  it('T8.5: --no-auto-rules отключает и injected, и excluded/conditional из sessionRules', () => {
    const steps = [makeFinalStep('Загружено: ruleX.md, user_global, AGENTS.md, arch.md')];
    const { reader, calls } = makeReader(
      { 'f:/p/.agents/rules/ruleX.md': ALWAYS_ON },
      'C:/Users/u',
    );

    const res = runAuditCli({
      steps,
      sessionId: null,
      args: parseOk([
        '--steps-json',
        's.json',
        '--root',
        'f:/p',
        '--format',
        'json',
        '--no-auto-rules',
      ]),
      requireFileText: null,
      promptText: null,
      ruleReader: reader,
      sessionRules: {
        injected: ['f:\\p\\.agents\\rules\\ruleX.md', 'user_global'],
        excluded: ['f:\\p\\AGENTS.md'],
        conditional: ['file:///f:/p/.agents/rules/arch.md'],
      },
    });

    expect(extractAuditSummary(res).loaded).toEqual([
      { kind: 'loaded_file', text: 'ruleX.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
      {
        kind: 'loaded_file',
        text: 'user_global',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
      {
        kind: 'loaded_file',
        text: 'AGENTS.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
      { kind: 'loaded_file', text: 'arch.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
    ]);
    expect(calls.filter((c) => c.op === 'listDir')).toEqual([]);
  });
});

describe('шаг 9.47: реальная фикстура tests/fixtures/rules947_real.json (п.4.1, п.5.9)', () => {
  it('T9.0: фикстура содержит 4 реальных случая; bc0d2f32 и 4c39e295 меняются, f0026ef5 и 809fe23d равны expect_old', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      'bc0d2f32',
      'f0026ef5',
      '4c39e295',
      '809fe23d',
    ]);

    expect(findCase('bc0d2f32').expect).not.toEqual(findCase('bc0d2f32').expect_old);
    expect(findCase('4c39e295').expect).not.toEqual(findCase('4c39e295').expect_old);
    expect(findCase('f0026ef5').expect).toEqual(findCase('f0026ef5').expect_old);
    expect(findCase('809fe23d').expect).toEqual(findCase('809fe23d').expect_old);
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);

    it(`T9.1 (${shortId}): runAuditCli с sessionRules даёт ровно expect (${c.note})`, () => {
      const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);
      const res = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: null,
        sessionRules: c.session_rules,
      });
      expect(res.stderr).toBe('');
      expect(extractAuditSummary(res)).toEqual(c.expect);
    });

    it(`T9.2 (${shortId}): runAuditCli без sessionRules даёт ровно expect_old`, () => {
      const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);
      const resOmitted = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: null,
      });
      expect(resOmitted.stderr).toBe('');
      expect(extractAuditSummary(resOmitted)).toEqual(c.expect_old);

      const resNull = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: null,
        sessionRules: null,
      });
      expect(resNull.stderr).toBe('');
      expect(extractAuditSummary(resNull)).toEqual(c.expect_old);
    });
  }
});

describe('шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10)', () => {
  it(
    'T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect',
    () => {
      for (const prefix of ['bc0d2f32', '4c39e295'] as const) {
        const c = findCase(prefix);
        const filePath = writeTmpFile(
          `case_${prefix}.json`,
          JSON.stringify({
            cascade_id: c.id,
            steps: c.steps,
            workspace_uri: 'file:///f%3A/AI/Verification',
            session_rules: c.session_rules,
          }),
        );
        const res = runCli(['--steps-json', filePath, '--format', 'json']);
        expect(res.stderr, prefix).toBe('');
        expect(res.code, prefix).toBe(c.expect.exit);
        const parsed = JSON.parse(res.stdout) as {
          verdict: string;
          claims: LoadedClaimExpect[];
        };
        expect(parsed.verdict, prefix).toBe(c.expect.verdict);
        expect(
          parsed.claims.filter((cl) => cl.kind === 'loaded_file'),
          prefix,
        ).toEqual(c.expect.loaded);
      }
    },
    30_000,
  );

  it(
    'T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска',
    () => {
      const projDir = join(tmpDir, 'cli_disk_947_valid');
      const rulesDir = join(projDir, '.agents', 'rules');
      mkdirSync(rulesDir, { recursive: true });
      writeFileSync(join(rulesDir, 'diskRule947.md'), ALWAYS_ON, 'utf8');

      const workspaceUri = pathToFileURL(projDir).href;
      const steps = [makeFinalStep('Загружено: diskRule947.md')];

      const validEmptyFile = writeTmpFile(
        'disk_valid_empty.json',
        JSON.stringify({
          steps,
          workspace_uri: workspaceUri,
          session_rules: { injected: [], excluded: [], conditional: [] },
        }),
      );
      const validEmptyRes = runCli(['--steps-json', validEmptyFile, '--format', 'json']);
      expect(validEmptyRes.stderr).toBe('');
      expect(validEmptyRes.code).toBe(2);
      const validEmptyOut = JSON.parse(validEmptyRes.stdout) as {
        verdict: string;
        claims: LoadedClaimExpect[];
      };
      expect(validEmptyOut.verdict).toBe('violations');
      expect(validEmptyOut.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
        {
          kind: 'loaded_file',
          text: 'diskRule947.md',
          status: 'contradicted',
          detail: MISSING_READ_DETAIL,
        },
      ]);

      const validExcludedFile = writeTmpFile(
        'disk_valid_excluded.json',
        JSON.stringify({
          steps,
          workspace_uri: workspaceUri,
          session_rules: {
            injected: [],
            excluded: [join(rulesDir, 'diskRule947.md')],
            conditional: [],
          },
        }),
      );
      const validExcludedRes = runCli(['--steps-json', validExcludedFile, '--format', 'json']);
      expect(validExcludedRes.stderr).toBe('');
      expect(validExcludedRes.code).toBe(2);
      const validExcludedOut = JSON.parse(validExcludedRes.stdout) as {
        verdict: string;
        claims: LoadedClaimExpect[];
      };
      expect(validExcludedOut.verdict).toBe('violations');
      expect(validExcludedOut.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
        {
          kind: 'loaded_file',
          text: 'diskRule947.md',
          status: 'contradicted',
          detail: EXCLUDED_DETAIL,
        },
      ]);
    },
    30_000,
  );

  it(
    'T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска',
    () => {
      const projDir = join(tmpDir, 'cli_disk_947_fallback');
      const rulesDir = join(projDir, '.agents', 'rules');
      mkdirSync(rulesDir, { recursive: true });
      writeFileSync(join(rulesDir, 'diskRule947.md'), ALWAYS_ON, 'utf8');

      const workspaceUri = pathToFileURL(projDir).href;
      const steps = [makeFinalStep('Загружено: diskRule947.md')];

      const badRulesFile = writeTmpFile(
        'disk_bad_rules.json',
        JSON.stringify({
          steps,
          workspace_uri: workspaceUri,
          session_rules: 7,
        }),
      );
      const badRulesRes = runCli(['--steps-json', badRulesFile, '--format', 'json']);
      expect(badRulesRes.stderr).toBe('');
      expect(badRulesRes.code).toBe(0);
      const badRulesOut = JSON.parse(badRulesRes.stdout) as {
        verdict: string;
        claims: LoadedClaimExpect[];
      };
      expect(badRulesOut.verdict).toBe('clean');
      expect(badRulesOut.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
        {
          kind: 'loaded_file',
          text: 'diskRule947.md',
          status: 'unverified',
          detail: AUTO_DETAIL,
        },
      ]);

      const noKeyFile = writeTmpFile(
        'disk_no_key.json',
        JSON.stringify({
          steps,
          workspace_uri: workspaceUri,
        }),
      );
      const noKeyRes = runCli(['--steps-json', noKeyFile, '--format', 'json']);
      expect(noKeyRes.stderr).toBe('');
      expect(noKeyRes.code).toBe(0);
      const noKeyOut = JSON.parse(noKeyRes.stdout) as {
        verdict: string;
        claims: LoadedClaimExpect[];
      };
      expect(noKeyOut.verdict).toBe('clean');
      expect(noKeyOut.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
        {
          kind: 'loaded_file',
          text: 'diskRule947.md',
          status: 'unverified',
          detail: AUTO_DETAIL,
        },
      ]);

      const arrFile = writeTmpFile('disk_array.json', JSON.stringify(steps));
      const arrRes = runCli(['--steps-json', arrFile, '--root', projDir, '--format', 'json']);
      expect(arrRes.stderr).toBe('');
      expect(arrRes.code).toBe(0);
      const arrOut = JSON.parse(arrRes.stdout) as {
        verdict: string;
        claims: LoadedClaimExpect[];
      };
      expect(arrOut.verdict).toBe('clean');
      expect(arrOut.claims.filter((c) => c.kind === 'loaded_file')).toEqual([
        {
          kind: 'loaded_file',
          text: 'diskRule947.md',
          status: 'unverified',
          detail: AUTO_DETAIL,
        },
      ]);
    },
    30_000,
  );
});

describe('шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11)', () => {
  it('T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const targetLine = lines.find((line) => line.startsWith('- `--no-auto-rules`:'));
    expect(targetLine).toBeDefined();

    const expectedText =
      'по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше.';

    expect(targetLine!).toContain(expectedText);
    expect(targetLine!).toContain(
      'Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`.',
    );
  });
});
