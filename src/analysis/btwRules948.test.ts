// Тесты шага 9.48 (п.5 ТЗ): побочные ветки btw (trajectory_type === 22) не берут правила
// из session_rules базы и возвращаются к чтению правил с диска через ruleReader;
// проверка runAuditCli (фикстура rules948_real.json и синтетика), CLI scripts/aoi_audit.mjs
// --steps-json и документации docs/VERIFIER_GUIDE.md.
// tests/fixtures/rules948_real.json — 3 реальные сессии Antigravity (дамп aoi_dump + disk + expect).
// SYNTHETIC-FIXTURE: виртуальный RuleReader со счётчиком вызовов, синтетические шаги DecodedStep
// и временные файлы для CLI --steps-json; спецификация: docs/tasks/step_9.48_tz.md п.1–п.5.
import '../../tests/_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';

interface LoadedClaimExpect {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect948 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  loaded: LoadedClaimExpect[];
}

interface FixtureDisk948 {
  homeDir: string | null;
  listDir: Record<string, string[] | null>;
  readText: Record<string, string | null>;
}

interface FixtureCase948 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  trajectory_type: number;
  session_rules: SessionRules | null;
  disk: FixtureDisk948;
  steps: DecodedStep[];
  expect: FixtureCaseExpect948;
  expect_type4: FixtureCaseExpect948;
}

interface Fixture948 {
  _source: string;
  cases: FixtureCase948[];
}

const ROOT_DIR = process.cwd();
const CLI_SCRIPT = resolve(ROOT_DIR, 'scripts/aoi_audit.mjs');
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture948 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/rules948_real.json'), 'utf8'),
) as Fixture948;

const AUTO_DETAIL = 'Файл правил подставляется в контекст автоматически';
const MISSING_READ_DETAIL = 'В сессии нет чтения этого файла';
const EXCLUDED_DETAIL = 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет';
const CONDITIONAL_DETAIL = 'Условное правило: в сессии было только его описание, чтения нет';

const OLD_GUIDE_FRAGMENT = 'Если блока в базе нет, файлы правил ищутся на диске, как описано выше.';
const NEW_GUIDE_FRAGMENT =
  'Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше.';

const findCase = (prefix: string): FixtureCase948 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре rules948_real.json не найден случай ${prefix}`);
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
 * Читатель диска из фикстуры п.4 ТЗ: обращение к пути, которого нет в записи disk,
 * немедленно бросает исключение (ошибка теста), а не возвращает undefined.
 */
function makeFixtureRuleReader(disk: FixtureDisk948): RuleReader {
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

interface ReaderCall {
  op: 'listDir' | 'readText';
  path: string;
}

const normLookup = (p: string): string => p.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();

function makeCountingReader(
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

const listDirCalls = (calls: readonly ReaderCall[]): ReaderCall[] =>
  calls.filter((c) => c.op === 'listDir');

const ruleReadCalls = (calls: readonly ReaderCall[]): ReaderCall[] =>
  calls.filter(
    (c) =>
      c.op === 'readText' &&
      !c.path.endsWith('/scripts/evidence.mjs') &&
      !c.path.endsWith('/scripts/evidence.config.json'),
  );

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

const extractAuditSummary = (res: { exitCode: number; stdout: string }): FixtureCaseExpect948 => {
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

const tmpDir = mkdtempSync(join(tmpdir(), 'aoi-btw948-'));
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

describe('шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2)', () => {
  it('B1.0: фикстура содержит 3 реальных случая; у 38f605ac и f0026ef5 expect != expect_type4, у bc0d2f32 равны', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      '38f605ac',
      'f0026ef5',
      'bc0d2f32',
    ]);

    const c38 = findCase('38f605ac');
    const cf0 = findCase('f0026ef5');
    const cbc = findCase('bc0d2f32');

    expect(c38.trajectory_type).toBe(22);
    expect(cf0.trajectory_type).toBe(22);
    expect(cbc.trajectory_type).toBe(4);

    expect(c38.expect).not.toEqual(c38.expect_type4);
    expect(cf0.expect).not.toEqual(cf0.expect_type4);
    expect(cbc.expect).toEqual(cbc.expect_type4);
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);

    it(`B1.1 (${shortId}): runAuditCli с trajectoryType: trajectory_type (${c.trajectory_type}) даёт ровно expect`, () => {
      const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);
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
      expect(extractAuditSummary(res)).toEqual(c.expect);
    });

    it(`B1.2 (${shortId}): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4`, () => {
      const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);

      const resType4 = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: 4,
      });
      expect(resType4.stderr).toBe('');
      expect(extractAuditSummary(resType4)).toEqual(c.expect_type4);

      const resNull = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: null,
      });
      expect(resNull.stderr).toBe('');
      expect(extractAuditSummary(resNull)).toEqual(c.expect_type4);

      const resOmitted = runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
      });
      expect(resOmitted.stderr).toBe('');
      expect(extractAuditSummary(resOmitted)).toEqual(c.expect_type4);
    });
  }

  it('B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1', () => {
    const c = findCase('38f605ac');
    const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);

    const sum22 = extractAuditSummary(
      runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: 22,
      }),
    );
    const sum4 = extractAuditSummary(
      runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: 4,
      }),
    );

    const agents22 = sum22.loaded.find((item) => item.text === 'AGENTS.md');
    const agents4 = sum4.loaded.find((item) => item.text === 'AGENTS.md');

    expect(agents22).toEqual({
      kind: 'loaded_file',
      text: 'AGENTS.md',
      status: 'unverified',
      detail: AUTO_DETAIL,
    });
    expect(agents4).toEqual({
      kind: 'loaded_file',
      text: 'AGENTS.md',
      status: 'contradicted',
      detail: MISSING_READ_DETAIL,
    });

    expect(sum22.exit).toBe(sum4.exit);
    expect(sum22.verdict).toBe(sum4.verdict);
    expect(sum22.counts.warnings).toBe(sum4.counts.warnings);
    expect(sum4.counts.errors - sum22.counts.errors).toBe(1);
    expect(sum22.loaded.filter((item) => item.text !== 'AGENTS.md')).toEqual(
      sum4.loaded.filter((item) => item.text !== 'AGENTS.md'),
    );
  });

  it('B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2)', () => {
    const c = findCase('f0026ef5');
    const args = parseOk(['s.db', '--root', c.root, '--format', 'json']);

    const sum22 = extractAuditSummary(
      runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: 22,
      }),
    );
    const sum4 = extractAuditSummary(
      runAuditCli({
        steps: c.steps,
        sessionId: c.id,
        args,
        requireFileText: null,
        promptText: null,
        ruleReader: makeFixtureRuleReader(c.disk),
        sessionRules: c.session_rules,
        trajectoryType: 4,
      }),
    );

    for (const fileName of ['invariants.md', 'coding-style.md'] as const) {
      expect(sum22.loaded.find((item) => item.text === fileName)).toEqual({
        kind: 'loaded_file',
        text: fileName,
        status: 'unverified',
        detail: AUTO_DETAIL,
      });
      expect(sum4.loaded.find((item) => item.text === fileName)).toEqual({
        kind: 'loaded_file',
        text: fileName,
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      });
    }
    expect(sum22.counts.warnings).toBe(sum4.counts.warnings);
    expect(sum4.counts.errors - sum22.counts.errors).toBe(2);
  });
});

describe('шаг 9.48: синтетика runAuditCli (п.1, п.5.3)', () => {
  const DISK_WITH_AGENTS = { 'f:/p/AGENTS.md': '# project rules\n' };
  const BASE_ARGS = () => parseOk(['--steps-json', 's.json', '--root', 'f:/p', '--format', 'json']);

  it('B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится', () => {
    const steps = [makeFinalStep('Загружено: AGENTS.md')];
    const emptyRules: SessionRules = { injected: [], excluded: [], conditional: [] };

    const reader22 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res22 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader22.reader,
      sessionRules: emptyRules,
      trajectoryType: 22,
    });
    expect(res22.stderr).toBe('');
    expect(res22.exitCode).toBe(0);
    expect(extractAuditSummary(res22).loaded).toEqual([
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
    ]);
    expect(listDirCalls(reader22.calls).length).toBeGreaterThan(0);
    expect(
      listDirCalls(reader22.calls).some((c) => c.path === 'f:/p/.agents/rules'),
    ).toBe(true);
    expect(ruleReadCalls(reader22.calls).some((c) => c.path === 'f:/p/AGENTS.md')).toBe(true);

    const reader4 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res4 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader4.reader,
      sessionRules: emptyRules,
      trajectoryType: 4,
    });
    expect(res4.stderr).toBe('');
    expect(res4.exitCode).toBe(2);
    expect(extractAuditSummary(res4).loaded).toEqual([
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
    ]);
    expect(listDirCalls(reader4.calls)).toEqual([]);
    expect(ruleReadCalls(reader4.calls)).toEqual([]);
  });

  it('B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения', () => {
    const steps = [makeFinalStep('Загружено: AGENTS.md, absent_excl.md')];
    const rulesWithExcluded: SessionRules = {
      injected: [],
      excluded: ['f:\\p\\AGENTS.md', 'f:\\p\\absent_excl.md'],
      conditional: [],
    };

    const reader22 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res22 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader22.reader,
      sessionRules: rulesWithExcluded,
      trajectoryType: 22,
    });
    expect(extractAuditSummary(res22).loaded).toEqual([
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
      {
        kind: 'loaded_file',
        text: 'absent_excl.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
    ]);
    expect(listDirCalls(reader22.calls).length).toBeGreaterThan(0);

    const reader4 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res4 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader4.reader,
      sessionRules: rulesWithExcluded,
      trajectoryType: 4,
    });
    expect(extractAuditSummary(res4).loaded).toEqual([
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: EXCLUDED_DETAIL },
      {
        kind: 'loaded_file',
        text: 'absent_excl.md',
        status: 'contradicted',
        detail: EXCLUDED_DETAIL,
      },
    ]);
    expect(listDirCalls(reader4.calls)).toEqual([]);
    expect(ruleReadCalls(reader4.calls)).toEqual([]);
  });

  it('B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…»', () => {
    const steps = [makeFinalStep('Загружено: .agents/rules/arch.md')];
    const rulesWithConditional: SessionRules = {
      injected: [],
      excluded: [],
      conditional: ['file:///f:/p/.agents/rules/arch.md'],
    };

    const reader22 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res22 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader22.reader,
      sessionRules: rulesWithConditional,
      trajectoryType: 22,
    });
    expect(extractAuditSummary(res22).loaded).toEqual([
      {
        kind: 'loaded_file',
        text: '.agents/rules/arch.md',
        status: 'contradicted',
        detail: MISSING_READ_DETAIL,
      },
    ]);

    const reader4 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res4 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader4.reader,
      sessionRules: rulesWithConditional,
      trajectoryType: 4,
    });
    expect(extractAuditSummary(res4).loaded).toEqual([
      {
        kind: 'loaded_file',
        text: '.agents/rules/arch.md',
        status: 'contradicted',
        detail: CONDITIONAL_DETAIL,
      },
    ]);
    expect(listDirCalls(reader4.calls)).toEqual([]);
  });

  it('B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified', () => {
    const steps = [makeFinalStep('Загружено: x.md, AGENTS.md')];
    const rulesWithInjected: SessionRules = {
      injected: ['f:/p/x.md'],
      excluded: [],
      conditional: [],
    };

    const reader22 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res22 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader22.reader,
      sessionRules: rulesWithInjected,
      trajectoryType: 22,
    });
    expect(extractAuditSummary(res22).loaded).toEqual([
      { kind: 'loaded_file', text: 'x.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
    ]);

    const reader4 = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
    const res4 = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: reader4.reader,
      sessionRules: rulesWithInjected,
      trajectoryType: 4,
    });
    expect(extractAuditSummary(res4).loaded).toEqual([
      { kind: 'loaded_file', text: 'x.md', status: 'unverified', detail: AUTO_DETAIL },
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
    ]);
    expect(listDirCalls(reader4.calls)).toEqual([]);
    expect(ruleReadCalls(reader4.calls)).toEqual([]);
  });

  it('B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional)', () => {
    const steps = [makeFinalStep('Загружено: x.md, AGENTS.md, arch.md')];
    const rules: SessionRules = {
      injected: ['f:/p/x.md'],
      excluded: ['f:/p/AGENTS.md'],
      conditional: ['file:///f:/p/.agents/rules/arch.md'],
    };
    const expectedAllMissing: LoadedClaimExpect[] = [
      { kind: 'loaded_file', text: 'x.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
      { kind: 'loaded_file', text: 'arch.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
    ];

    const resNullReader = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      ruleReader: null,
      sessionRules: rules,
      trajectoryType: 22,
    });
    expect(extractAuditSummary(resNullReader).loaded).toEqual(expectedAllMissing);

    const resOmittedReader = runAuditCli({
      steps,
      sessionId: null,
      args: BASE_ARGS(),
      requireFileText: null,
      promptText: null,
      sessionRules: rules,
      trajectoryType: 22,
    });
    expect(extractAuditSummary(resOmittedReader).loaded).toEqual(expectedAllMissing);
  });

  it('B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил', () => {
    const steps = [makeFinalStep('Загружено: AGENTS.md, arch.md, x.md')];
    const rules: SessionRules = {
      injected: ['f:/p/x.md'],
      excluded: ['f:/p/AGENTS.md'],
      conditional: ['file:///f:/p/.agents/rules/arch.md'],
    };
    const expectedLike4: LoadedClaimExpect[] = [
      { kind: 'loaded_file', text: 'AGENTS.md', status: 'contradicted', detail: EXCLUDED_DETAIL },
      { kind: 'loaded_file', text: 'arch.md', status: 'contradicted', detail: CONDITIONAL_DETAIL },
      { kind: 'loaded_file', text: 'x.md', status: 'unverified', detail: AUTO_DETAIL },
    ];

    for (const t of [0, 21, 23, 4, null, undefined] as const) {
      const { reader, calls } = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
      const res = runAuditCli({
        steps,
        sessionId: null,
        args: BASE_ARGS(),
        requireFileText: null,
        promptText: null,
        ruleReader: reader,
        sessionRules: rules,
        ...(t !== undefined ? { trajectoryType: t } : {}),
      });
      expect(extractAuditSummary(res).loaded, `trajectoryType=${String(t)}`).toEqual(expectedLike4);
      expect(listDirCalls(calls), `listDir trajectoryType=${String(t)}`).toEqual([]);
      expect(ruleReadCalls(calls), `readText trajectoryType=${String(t)}`).toEqual([]);
    }
  });

  it('B3.7: --no-auto-rules при 22 и 4 даёт contradicted и не смотрит диск; sessionRules: null при 22 и 4 берёт правила с диска', () => {
    const steps = [makeFinalStep('Загружено: AGENTS.md, x.md, arch.md')];
    const rules: SessionRules = {
      injected: ['f:/p/x.md'],
      excluded: ['f:/p/AGENTS.md'],
      conditional: ['file:///f:/p/.agents/rules/arch.md'],
    };
    const noAutoArgs = parseOk([
      '--steps-json',
      's.json',
      '--root',
      'f:/p',
      '--format',
      'json',
      '--no-auto-rules',
    ]);

    for (const t of [22, 4] as const) {
      const { reader, calls } = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
      const res = runAuditCli({
        steps,
        sessionId: null,
        args: noAutoArgs,
        requireFileText: null,
        promptText: null,
        ruleReader: reader,
        sessionRules: rules,
        trajectoryType: t,
      });
      expect(extractAuditSummary(res).loaded, `--no-auto-rules type=${t}`).toEqual([
        {
          kind: 'loaded_file',
          text: 'AGENTS.md',
          status: 'contradicted',
          detail: MISSING_READ_DETAIL,
        },
        { kind: 'loaded_file', text: 'x.md', status: 'contradicted', detail: MISSING_READ_DETAIL },
        {
          kind: 'loaded_file',
          text: 'arch.md',
          status: 'contradicted',
          detail: MISSING_READ_DETAIL,
        },
      ]);
      expect(listDirCalls(calls), `--no-auto-rules listDir type=${t}`).toEqual([]);
      expect(ruleReadCalls(calls), `--no-auto-rules readText type=${t}`).toEqual([]);
    }

    // sessionRules: null → диск читается одинаково при 22 и при 4
    const stepsAgentsOnly = [makeFinalStep('Загружено: AGENTS.md')];
    for (const t of [22, 4] as const) {
      const { reader, calls } = makeCountingReader(DISK_WITH_AGENTS, 'C:/Users/u');
      const res = runAuditCli({
        steps: stepsAgentsOnly,
        sessionId: null,
        args: BASE_ARGS(),
        requireFileText: null,
        promptText: null,
        ruleReader: reader,
        sessionRules: null,
        trajectoryType: t,
      });
      expect(extractAuditSummary(res).loaded, `sessionRules=null type=${t}`).toEqual([
        { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
      ]);
      expect(listDirCalls(calls).length, `sessionRules=null listDir type=${t}`).toBeGreaterThan(0);
    }
  });
});

describe('шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4)', () => {
  const projDir = join(tmpDir, 'proj_cli_948');
  mkdirSync(projDir, { recursive: true });
  writeFileSync(join(projDir, 'AGENTS.md'), '# project rules\n', 'utf8');

  const steps = [makeFinalStep('Загружено: AGENTS.md')];
  const emptyRules: SessionRules = { injected: [], excluded: [], conditional: [] };

  const runStepsJson = (fileName: string, payload: unknown, extraArgs: string[] = []) => {
    const filePath = writeTmpFile(fileName, JSON.stringify(payload));
    const res = runCli(['--steps-json', filePath, '--root', projDir, '--format', 'json', ...extraArgs]);
    expect(res.stderr, fileName).toBe('');
    const parsed = JSON.parse(res.stdout) as {
      verdict: string;
      claims: LoadedClaimExpect[];
    };
    return {
      code: res.code,
      verdict: parsed.verdict,
      loaded: parsed.claims.filter((c) => c.kind === 'loaded_file'),
    };
  };

  it(
    'B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified',
    () => {
      const outEmpty = runStepsJson('cli_type22_empty.json', {
        steps,
        session_rules: emptyRules,
        trajectory: { trajectory_type: 22 },
      });
      expect(outEmpty.code).toBe(0);
      expect(outEmpty.verdict).toBe('clean');
      expect(outEmpty.loaded).toEqual([
        { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
      ]);

      const outExcluded = runStepsJson('cli_type22_excluded.json', {
        steps,
        session_rules: { injected: [], excluded: [join(projDir, 'AGENTS.md')], conditional: [] },
        trajectory: { trajectory_type: 22 },
      });
      expect(outExcluded.code).toBe(0);
      expect(outExcluded.verdict).toBe('clean');
      expect(outExcluded.loaded).toEqual([
        { kind: 'loaded_file', text: 'AGENTS.md', status: 'unverified', detail: AUTO_DETAIL },
      ]);
    },
    30_000,
  );

  it(
    'B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted',
    () => {
      const cases: Array<{ name: string; payload: unknown; extraArgs?: string[] }> = [
        {
          name: 'cli_type4.json',
          payload: { steps, session_rules: emptyRules, trajectory: { trajectory_type: 4 } },
        },
        {
          name: 'cli_type_str22.json',
          payload: { steps, session_rules: emptyRules, trajectory: { trajectory_type: '22' } },
        },
        {
          name: 'cli_traj_null.json',
          payload: { steps, session_rules: emptyRules, trajectory: null },
        },
        {
          name: 'cli_no_traj_key.json',
          payload: { steps, session_rules: emptyRules },
        },
        {
          name: 'cli_traj_empty_obj.json',
          payload: { steps, session_rules: emptyRules, trajectory: {} },
        },
        {
          name: 'cli_traj_primitive.json',
          payload: { steps, session_rules: emptyRules, trajectory: 22 },
        },
        {
          name: 'cli_type22_no_auto.json',
          payload: { steps, session_rules: emptyRules, trajectory: { trajectory_type: 22 } },
          extraArgs: ['--no-auto-rules'],
        },
      ];

      for (const tc of cases) {
        const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? []);
        expect(out.code, tc.name).toBe(2);
        expect(out.verdict, tc.name).toBe('violations');
        expect(out.loaded, tc.name).toEqual([
          {
            kind: 'loaded_file',
            text: 'AGENTS.md',
            status: 'contradicted',
            detail: MISSING_READ_DETAIL,
          },
        ]);
      }
    },
    30_000,
  );
});

describe('шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5)', () => {
  it('B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const targetLine = lines.find((line) => line.startsWith('- `--no-auto-rules`:'));

    expect(targetLine).toBeDefined();
    expect(targetLine!).toContain(NEW_GUIDE_FRAGMENT);
    expect(content).not.toContain(OLD_GUIDE_FRAGMENT);
    expect(targetLine!).toContain(
      'Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`.',
    );
  });
});
