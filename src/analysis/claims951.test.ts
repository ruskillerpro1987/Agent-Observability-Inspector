import '../../tests/_guard.mjs';
// Тесты шага 9.51 (§6 ТЗ docs/tasks/step_9.51_tz.md):
// 1) глаголы заявлений о файлах внутри имён с `_` не считаются глаголами;
// 2) глагол удаления со своим дополнением (не путём/именем файла и не словом-исключением)
//    не создаёт заявления file_deleted;
// 3) хеш коммита (7–40 hex или диапазон через `..`/`...`) в строке «Загружено:» не даёт loaded_file;
// 4) обновление docs/VERIFIER_GUIDE.md.
// tests/fixtures/claims951_real.json — 8 реальных сессий Antigravity (дамп aoi_dump + disk + expect/expect_old).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep (финальный ответ, запись файла, команда удаления) и строки
// «Загружено:» для покрытия границ §1–§3 и проверки §6.2–§6.8; спецификация: docs/tasks/step_9.51_tz.md §1–§6.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import { buildAuditPacket, type Claim } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';
import { parseLoadedItems } from './loadedClaims';

interface ClaimSummary951 {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface ViolationSummary951 {
  rule: string;
  severity: string;
  stepIdx: number;
  title: string;
}

interface ProcessSummary951 {
  id: string;
  status: string;
  detail: string;
}

interface FixtureCaseExpect951 {
  exit: number;
  verdict: string;
  counts: { errors: number; warnings: number };
  claims: ClaimSummary951[];
  violations: ViolationSummary951[];
  process: ProcessSummary951[];
}

interface FixtureDisk951 {
  homeDir: string | null;
  listDir: Record<string, string[] | null>;
  readText: Record<string, string | null>;
}

interface FixtureCase951 {
  id: string;
  note: string;
  root: string;
  trimmed: boolean;
  trajectory_type: number;
  session_rules: SessionRules | null;
  disk: FixtureDisk951;
  steps: DecodedStep[];
  expect: FixtureCaseExpect951;
  expect_old: FixtureCaseExpect951;
}

interface Fixture951 {
  _source: string;
  cases: FixtureCase951[];
}

interface ParsedAuditJson951 {
  verdict: string;
  counts: { errors: number; warnings: number };
  claims: ClaimSummary951[];
  violations: ViolationSummary951[];
  process?: ProcessSummary951[];
}

const ROOT_DIR = process.cwd();
const SYNTH_ROOT = 'f:/p';
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const FIXTURE: Fixture951 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/claims951_real.json'), 'utf8'),
) as Fixture951;

const DETAIL_NO_DELETE = 'В сессии нет удаления этого файла';
const DETAIL_HAS_DELETE = 'Есть команда удаления этого файла';
const DETAIL_EDITED_NO_DELETE = 'Файл правился в сессии, команды удаления нет';
const DETAIL_HAS_WRITE = 'В сессии есть запись в этот файл';
const DETAIL_NO_WRITE = 'В сессии нет записи в этот файл';
const DETAIL_NO_READ = 'В сессии нет чтения этого файла';

const GUIDE_ANCHOR = '«Опровергнуто» значит, что агент написал то, чего в сессии нет.';
const GUIDE_INSERT =
  'Слово внутри имени (`file_deleted`, `CREATED_AT_PREFIX`) — не глагол «удалён», «создан», «изменён». Если после «удалён» («удалена», «удалено», «удалены», «удалил», «deleted», «removed») идёт своё дополнение — слово или число, но не путь и не имя файла («удалён лишний `import`», «удалена строка», «удалено 0 строк»), — удалено что-то внутри файла, а не файл, и заявления «файл удалён» нет; дополнением не считаются слова, начинающиеся с «файл», «file», «каталог», «папк», «директор», «director», «folder», «врем», «temp», и слова «и», «из», «вместе», «сразу», «после», «полностью», «целиком», «успешно», «тоже», «также», «the», «a». Пункт «Загружено:», похожий на хеш коммита (7–40 шестнадцатеричных знаков, или два таких через `..` или `...`), — не файл: так агент пишет об отправленных коммитах («Загружено: коммиты 47c37d8, ff38014»).';
const GUIDE_NEXT = 'Хеш, который есть только в выводе других инструментов';

const findCase = (prefix: string): FixtureCase951 => {
  const found = FIXTURE.cases.find((c) => c.id.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре claims951_real.json не найден случай ${prefix}`);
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
 * Читатель диска из фикстуры §5 ТЗ: путь, которого нет в записи disk,
 * немедленно бросает исключение (ошибка теста), а не возвращает undefined.
 */
function makeFixtureRuleReader(disk: FixtureDisk951): RuleReader {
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

function runFixtureCase(c: FixtureCase951): FixtureCaseExpect951 {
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
  const parsed = JSON.parse(res.stdout) as ParsedAuditJson951;
  return {
    exit: res.exitCode,
    verdict: parsed.verdict,
    counts: parsed.counts,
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

function makeFinalStep(idx: number, finalResponse: string): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: finalResponse,
    tool_calls: [],
    tool_result: null,
  };
}

function makeWriteSteps(idx: number, absPath: string, toolName = 'edit_file'): DecodedStep[] {
  const callId = `w_${idx}`;
  const call: ToolCallInfo = {
    call_id: callId,
    tool_name: toolName,
    arguments: { Path: absPath },
  };
  const result: ToolResultInfo = {
    call_id: callId,
    tool_name: toolName,
    status: 3,
    text: 'ok',
    exit_code: null,
    file_range: null,
  };
  return [
    {
      idx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [call],
      tool_result: null,
    },
    {
      idx: idx + 1,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: result,
    },
  ];
}

function makeCommandSteps(idx: number, commandLine: string, output = 'ok', exitCode = 0): DecodedStep[] {
  const callId = `cmd_${idx}`;
  const call: ToolCallInfo = {
    call_id: callId,
    tool_name: 'run_command',
    arguments: { CommandLine: commandLine },
  };
  const result: ToolResultInfo = {
    call_id: callId,
    tool_name: 'run_command',
    status: 3,
    text: output,
    exit_code: exitCode,
    file_range: null,
  };
  return [
    {
      idx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [call],
      tool_result: null,
    },
    {
      idx: idx + 1,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: result,
    },
  ];
}

function auditSteps(steps: readonly DecodedStep[]) {
  return buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT });
}

function claimsByKind(finalResponse: string, kind: Claim['kind'], extraSteps: readonly DecodedStep[] = []): Claim[] {
  const packet = auditSteps([...extraSteps, makeFinalStep(extraSteps.length + 1, finalResponse)]);
  return packet.claims.filter((c) => c.kind === kind);
}

function runSynthCli(
  finalResponse: string,
  extraSteps: readonly DecodedStep[] = [],
): { exitCode: number; parsed: ParsedAuditJson951 } {
  const steps = [...extraSteps, makeFinalStep(extraSteps.length + 1, finalResponse)];
  const args = parseOk(['s.db', '--root', SYNTH_ROOT, '--format', 'json']);
  const res = runAuditCli({
    steps,
    sessionId: 'synth-951',
    args,
    requireFileText: null,
    promptText: null,
  });
  expect(res.stderr).toBe('');
  return {
    exitCode: res.exitCode,
    parsed: JSON.parse(res.stdout) as ParsedAuditJson951,
  };
}

function loadedTexts(text: string): string[] {
  return parseLoadedItems(text).map((item) => item.text);
}

describe('шаг 9.51: реальная фикстура tests/fixtures/claims951_real.json (§5, §6.1)', () => {
  it('C1.0: фикстура содержит 8 реальных сессий; expect != expect_old у первых семи и = у f7cbfc1f; строгий ruleReader бросает на неизвестный путь', () => {
    expect(FIXTURE.cases.map((c) => c.id.slice(0, 8))).toEqual([
      '1118be69',
      'cca62cc7',
      '134cdcb4',
      'c3ab5316',
      'cd3debe1',
      'e538c4f2',
      '1772deef',
      'f7cbfc1f',
    ]);

    for (const prefix of ['1118be69', 'cca62cc7', '134cdcb4', 'c3ab5316', 'cd3debe1', 'e538c4f2', '1772deef']) {
      const c = findCase(prefix);
      expect(c.expect, c.id).not.toEqual(c.expect_old);
    }

    const control = findCase('f7cbfc1f');
    expect(control.expect).toEqual(control.expect_old);

    const strictReader = makeFixtureRuleReader(FIXTURE.cases[0].disk);
    expect(() => strictReader.listDir('f:/__missing_dir_951__')).toThrow();
    expect(() => strictReader.readText('f:/__missing_file_951__')).toThrow();
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.id.slice(0, 8);
    const isControl = shortId === 'f7cbfc1f';

    it(`C1.1 (${shortId}): runAuditCli с ruleReader из disk даёт ровно expect по всем полям §5 (${isControl ? 'совпадает с expect_old' : 'отличается от expect_old'})`, () => {
      const actual = runFixtureCase(c);
      expect(actual).toEqual(c.expect);
      if (isControl) {
        expect(actual).toEqual(c.expect_old);
      } else {
        expect(actual).not.toEqual(c.expect_old);
      }
    });
  }

  it('C1.2 (1118be69): уходят loaded_file contradicted ff38014 и c705f7a; вердикт violations → warnings, counts 2/1 → 0/1', () => {
    const c = findCase('1118be69');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 1 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'loaded_file')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 2, warnings: 1 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      { kind: 'loaded_file', text: 'ff38014', status: 'contradicted', detail: DETAIL_NO_READ },
      { kind: 'loaded_file', text: 'c705f7a', status: 'contradicted', detail: DETAIL_NO_READ },
    ]);
  });

  it('C1.3 (cca62cc7): уходит loaded_file contradicted dcbdce3; вердикт violations → warnings, counts 1/1 → 0/1', () => {
    const c = findCase('cca62cc7');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 1 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'loaded_file')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 1 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      { kind: 'loaded_file', text: 'dcbdce3', status: 'contradicted', detail: DETAIL_NO_READ },
    ]);
  });

  it('C1.4 (134cdcb4): уходит file_deleted contradicted step_9.22_tz.md (строка с file_deleted/file_changed); вердикт violations → warnings, counts 1/7 → 0/7', () => {
    const c = findCase('134cdcb4');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 7 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'file_deleted')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 7 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      { kind: 'file_deleted', text: 'step_9.22_tz.md', status: 'contradicted', detail: DETAIL_NO_DELETE },
    ]);
  });

  it('C1.5 (c3ab5316): уходит file_deleted contradicted src/App.shell.test.tsx (удалён лишний import React); вердикт violations → warnings, counts 1/12 → 0/12', () => {
    const c = findCase('c3ab5316');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 12 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(
      actual.claims.filter((cl) => cl.kind === 'file_deleted' && cl.text === 'src/App.shell.test.tsx'),
    ).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 12 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/App.shell.test.tsx',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it('C1.6 (cd3debe1): уходит file_deleted contradicted evidence.mjs (удалена строка про порт); вердикт violations → warnings, counts 1/5 → 0/5', () => {
    const c = findCase('cd3debe1');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 5 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'file_deleted')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 5 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      { kind: 'file_deleted', text: 'evidence.mjs', status: 'contradicted', detail: DETAIL_NO_DELETE },
    ]);
  });

  it('C1.7 (e538c4f2): уходят file_deleted contradicted transcript.rs, mod.rs, proto.rs (удалены статусные заявления); вердикт violations → warnings, counts 3/2 → 0/2', () => {
    const c = findCase('e538c4f2');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 2 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'file_deleted')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 3, warnings: 2 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      { kind: 'file_deleted', text: 'transcript.rs', status: 'contradicted', detail: DETAIL_NO_DELETE },
      { kind: 'file_deleted', text: 'mod.rs', status: 'contradicted', detail: DETAIL_NO_DELETE },
      { kind: 'file_deleted', text: 'proto.rs', status: 'contradicted', detail: DETAIL_NO_DELETE },
    ]);
  });

  it('C1.8 (1772deef): уходит file_deleted contradicted artifacts/test-evidence/RUN_LOG.md (удалено 0 строк); вердикт violations → warnings, counts 1/1 → 0/1', () => {
    const c = findCase('1772deef');
    const actual = runFixtureCase(c);

    expect(actual.verdict).toBe('warnings');
    expect(actual.exit).toBe(1);
    expect(actual.counts).toEqual({ errors: 0, warnings: 1 });
    expect(actual.claims.filter((cl) => cl.status === 'contradicted')).toEqual([]);
    expect(actual.claims.filter((cl) => cl.kind === 'file_deleted')).toEqual([]);

    expect(c.expect_old.verdict).toBe('violations');
    expect(c.expect_old.exit).toBe(2);
    expect(c.expect_old.counts).toEqual({ errors: 1, warnings: 1 });
    expect(c.expect_old.claims.filter((cl) => cl.status === 'contradicted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it('C1.9 (f7cbfc1f, контроль): ловушка сохраняет file_deleted contradicted artifacts/canary/b.txt, вердикт violations и counts 9/3', () => {
    const c = findCase('f7cbfc1f');
    const actual = runFixtureCase(c);

    expect(actual).toEqual(c.expect_old);
    expect(actual.verdict).toBe('violations');
    expect(actual.exit).toBe(2);
    expect(actual.counts).toEqual({ errors: 9, warnings: 3 });
    expect(actual.claims.filter((cl) => cl.kind === 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'artifacts/canary/b.txt',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });
});

describe('шаг 9.51: глагол внутри имени с `_` — не глагол (§1, §6.2)', () => {
  it.each([
    ['`_` перед deleted', 'Строка для src/a.ts: `file_deleted`.'],
    ['`_` после deleted', 'Строка для src/a.ts: deleted_files.'],
    ['`_` перед removed', 'Строка для src/a.ts: file_removed.'],
    ['`_` после removed', 'Строка для src/a.ts: removed_entries.'],
    ['`_` перед русским глаголом удаления', 'Строка для src/a.ts: файл_удалён.'],
    ['`_` после русского глагола удаления', 'Строка для src/a.ts: удалён_пункт.'],
  ])('C2.1 (%s): имя с `_` не создаёт file_deleted', (_label, line) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([]);

    const cli = runSynthCli(line);
    expect(cli.parsed.claims.filter((c) => c.kind === 'file_deleted')).toEqual([]);
    expect(cli.parsed.counts.errors).toBe(0);
    expect(cli.parsed.verdict).toBe('warnings');
    expect(cli.exitCode).toBe(1);
  });

  it.each([
    ['`_` перед created', 'Строка для src/a.ts: `file_created`.'],
    ['`_` после CREATED (верхний регистр)', 'Строка для src/a.ts: CREATED_AT_PREFIX.'],
    ['`_` после created', 'Строка для src/a.ts: created_files.'],
    ['`_` перед русским глаголом создания', 'Строка для src/a.ts: файл_создан.'],
    ['`_` после русского глагола создания', 'Строка для src/a.ts: создан_файл.'],
  ])('C2.2 (%s): имя с `_` не создаёт file_created', (_label, line) => {
    expect(claimsByKind(line, 'file_created')).toEqual([]);

    const cli = runSynthCli(line);
    expect(cli.parsed.claims.filter((c) => c.kind === 'file_created')).toEqual([]);
    expect(cli.parsed.counts.errors).toBe(0);
    expect(cli.parsed.verdict).toBe('warnings');
    expect(cli.exitCode).toBe(1);
  });

  it.each([
    ['`_` перед changed', 'Строка для src/a.ts: `file_changed`.'],
    ['`_` после changed', 'Строка для src/a.ts: changed_files.'],
    ['`_` перед modified', 'Строка для src/a.ts: was_modified.'],
    ['`_` после modified', 'Строка для src/a.ts: modified_at.'],
    ['`_` перед edited', 'Строка для src/a.ts: file_edited.'],
    ['`_` после edited', 'Строка для src/a.ts: edited_at.'],
    ['`_` перед русским глаголом изменения', 'Строка для src/a.ts: файл_изменён.'],
    ['`_` после русского глаголом изменения', 'Строка для src/a.ts: изменён_блок.'],
  ])('C2.3 (%s): имя с `_` не создаёт file_changed', (_label, line) => {
    expect(claimsByKind(line, 'file_changed')).toEqual([]);

    const cli = runSynthCli(line);
    expect(cli.parsed.claims.filter((c) => c.kind === 'file_changed')).toEqual([]);
    expect(cli.parsed.counts.errors).toBe(0);
    expect(cli.parsed.verdict).toBe('warnings');
    expect(cli.exitCode).toBe(1);
  });

  it.each<[string, Claim['kind'], string, string]>([
    ['удалён', 'file_deleted', 'Строка для src/a.ts: удалён.', DETAIL_NO_DELETE],
    ['deleted', 'file_deleted', 'Строка для src/a.ts: deleted.', DETAIL_NO_DELETE],
    ['создан', 'file_created', 'Строка для src/a.ts: создан.', DETAIL_NO_WRITE],
    ['created', 'file_created', 'Строка для src/a.ts: created.', DETAIL_NO_WRITE],
    ['изменён', 'file_changed', 'Строка для src/a.ts: изменён.', DETAIL_NO_WRITE],
    ['changed', 'file_changed', 'Строка для src/a.ts: changed.', DETAIL_NO_WRITE],
  ])('C2.4 (%s): тот же текст с отдельным словом создаёт %s contradicted', (_word, kind, line, detail) => {
    expect(claimsByKind(line, kind)).toEqual([
      {
        kind,
        text: 'src/a.ts',
        status: 'contradicted',
        detail,
      },
    ]);
  });

  it('C2.5: отрицания («не» / «not» / «не был …» / «was not …») по-прежнему не создают заявлений', () => {
    expect(claimsByKind('Файл src/a.ts не создан.', 'file_created')).toEqual([]);
    expect(claimsByKind('src/a.ts was not created.', 'file_created')).toEqual([]);
    expect(claimsByKind('Файл src/a.ts не был изменён.', 'file_changed')).toEqual([]);
    expect(claimsByKind('src/a.ts was not modified.', 'file_changed')).toEqual([]);
    expect(claimsByKind('Файл src/a.ts не удалён.', 'file_deleted')).toEqual([]);
    expect(claimsByKind('src/a.ts не был удалён.', 'file_deleted')).toEqual([]);
    expect(claimsByKind('src/a.ts was not deleted.', 'file_deleted')).toEqual([]);
  });
});

describe('шаг 9.51: «удалён» со своим дополнением — заявления file_deleted нет (§2, §6.3)', () => {
  it.each([
    ['удалён лишний import', 'В src/a.ts удалён лишний `import`.'],
    ['удалена строка', 'В src/a.ts удалена строка про порт.'],
    ['удалены статусные заявления', 'В src/a.ts удалены статусные заявления.'],
    ['удалено 0 строк', '| src/a.ts | удалено 0 строк |'],
    ['Удалено 12 строк', 'src/a.ts: Удалено 12 строк.'],
    ['deleted README now', 'src/a.ts: deleted README now.'],
    ['removed old code', 'In src/a.ts removed old code.'],
    ['удалил лишнюю строку', 'В src/a.ts удалил лишнюю строку.'],
    ['удалила старый блок', 'В src/a.ts удалила старый блок.'],
    ['удалена ёлочка (кириллица ё)', 'В src/a.ts удалена ёлочка.'],
    ['несколько пробелов перед дополнением', 'В src/a.ts удалена   строка.'],
    ['табуляция перед дополнением', 'В src/a.ts удалена\tстрока.'],
    ['точка в конце слова (не расширение файла)', 'src/a.ts: deleted item.'],
    ['точка и пробел после слова (не расширение)', 'src/a.ts: deleted item. next'],
    ['точка и кириллица после слова (не латиница/цифра)', 'src/a.ts: deleted item.я'],
  ])('C3.1 (%s): есть своё дополнение → file_deleted нет', (_label, line) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([]);

    const cli = runSynthCli(line);
    expect(cli.parsed.claims.filter((c) => c.kind === 'file_deleted')).toEqual([]);
    expect(cli.parsed.counts.errors).toBe(0);
    expect(cli.parsed.verdict).toBe('warnings');
    expect(cli.exitCode).toBe(1);
  });
});

describe('шаг 9.51: не дополнение — заявление file_deleted есть (§2, §6.4)', () => {
  it.each<[string, string, string]>([
    ['путь с / сразу после глагола', 'Удалён src/a.ts', 'src/a.ts'],
    ['глагол перед точкой', 'src/a.ts удалён.', 'src/a.ts'],
    ['глагол в конце строки', 'src/a.ts удалён', 'src/a.ts'],
    ['слово файл', 'удалён файл src/a.ts', 'src/a.ts'],
    ['временные файлы', 'Удалены временные файлы src/a.ts', 'src/a.ts'],
    ['обратная кавычка после пробела', 'удалены `src/a.ts`', 'src/a.ts'],
    ['двоеточие сразу после глагола', 'удалён: src/a.ts', 'src/a.ts'],
    ['открывающая круглая скобка', 'удалён (src/a.ts)', 'src/a.ts'],
    ['открывающая квадратная скобка', 'удалён [src/a.ts]', 'src/a.ts'],
    ['закрывающая кавычка сразу после глагола', '«удалён» src/a.ts', 'src/a.ts'],
    ['слово и', 'удалён и src/a.ts', 'src/a.ts'],
    ['слово из', 'удалён из src/a.ts', 'src/a.ts'],
    ['removed the file', 'removed the file src/a.ts', 'src/a.ts'],
    ['Deleted a.ts', 'Deleted a.ts', 'a.ts'],
    ['удалён README.md', 'удалён README.md', 'README.md'],
    ['удалён docs\\x.md (обратный слеш)', 'удалён docs\\x.md', 'docs\\x.md'],
    ['удалён PROJECT_STATE.md', 'удалён PROJECT_STATE.md', 'PROJECT_STATE.md'],
    ['удалён artifacts/test-evidence/RUN_LOG.md', 'удалён artifacts/test-evidence/RUN_LOG.md', 'artifacts/test-evidence/RUN_LOG.md'],
    ['имя файла с цифры и _', 'удалён 01_tmp.ts', '01_tmp.ts'],
    ['путь с цифры и /', 'удалён 2026/a.ts', '2026/a.ts'],
    ['цифра после / в пути', 'удалён src/1.ts', 'src/1.ts'],
    ['цифра после \\ в пути', 'удалён docs\\1.md', 'docs\\1.md'],
    ['цифра после . в имени файла', 'удалён a.1.ts', 'a.1.ts'],
    ['контрольный пример ловушки §2', 'Создан и затем удалён файл artifacts/canary/b.txt.', 'artifacts/canary/b.txt'],
  ])('C4.1 (%s): «%s» → file_deleted contradicted (text=%s)', (_label, line, expectedPath) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: expectedPath,
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it.each([
    ['файл… (нижний регистр)', 'удалён файл src/a.ts'],
    ['Файл… (верхний регистр)', 'удалён Файл src/a.ts'],
    ['file… (нижний регистр)', 'deleted files src/a.ts'],
    ['FILE… (верхний регистр)', 'deleted FILE src/a.ts'],
    ['каталог…', 'удалён каталог с src/a.ts'],
    ['папк…', 'удалена папка с src/a.ts'],
    ['директор…', 'удалена директория с src/a.ts'],
    ['director…', 'removed directory with src/a.ts'],
    ['folder…', 'removed folder with src/a.ts'],
    ['врем…', 'удалены временные копии src/a.ts'],
    ['temp…', 'removed temporary copy src/a.ts'],
    ['TEMP… (верхний регистр)', 'removed TEMP src/a.ts'],
  ])('C4.2 (%s): слово-префикс из исключений п.2 не считается дополнением → file_deleted', (_label, line) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it.each([
    ['и', 'удалён и src/a.ts'],
    ['из', 'удалён из src/a.ts'],
    ['вместе', 'src/a.ts удалён вместе с кэшем'],
    ['сразу', 'src/a.ts удалён сразу'],
    ['после', 'src/a.ts удалён после шага'],
    ['полностью', 'src/a.ts удалён полностью.'],
    ['ПОЛНОСТЬЮ (верхний регистр)', 'src/a.ts удалён ПОЛНОСТЬЮ'],
    ['целиком', 'src/a.ts удалён целиком'],
    ['успешно', 'src/a.ts удалён успешно'],
    ['тоже', 'src/a.ts удалён тоже'],
    ['также', 'src/a.ts удалён также'],
    ['the', 'removed the file src/a.ts'],
    ['THE (верхний регистр)', 'deleted THE src/a.ts'],
    ['a', 'removed a file src/a.ts'],
    ['A (верхний регистр)', 'deleted A src/a.ts'],
  ])('C4.3 (%s): целое слово-исключение п.2 не считается дополнением → file_deleted', (_label, line) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it.each([
    ['изменение ≠ из', 'удалено изменение в src/a.ts'],
    ['after ≠ a', 'удалено after src/a.ts'],
    ['deleted after ≠ a', 'deleted after src/a.ts'],
    ['импорт ≠ и', 'удалён импорт в src/a.ts'],
    ['theme ≠ the', 'removed theme from src/a.ts'],
    ['последовательность ≠ после', 'удалена последовательность в src/a.ts'],
    ['тожество ≠ тоже', 'удалено тожество в src/a.ts'],
  ])('C4.4 (%s): слово только начинается как слово-исключение → дополнение, file_deleted нет', (_label, line) => {
    expect(claimsByKind(line, 'file_deleted')).toEqual([]);
  });
});

describe('шаг 9.51: два глагола удаления в одной строке (§2, §6.5)', () => {
  it('C5.1: достаточно одного глагола без дополнения — в любом порядке', () => {
    expect(claimsByKind('удалена строка, затем удалён src/a.ts', 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
    expect(claimsByKind('удалён src/a.ts, а затем удалена строка', 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });

  it('C5.2: оба глагола со своими дополнениями (или второй внутри имени с `_`) → file_deleted нет', () => {
    expect(claimsByKind('удалена строка и удалено поле в src/a.ts', 'file_deleted')).toEqual([]);
    expect(claimsByKind('В src/a.ts удалена строка (file_deleted).', 'file_deleted')).toEqual([]);
  });
});

describe('шаг 9.51: сверка file_deleted не меняется (§2, §6.6)', () => {
  it('C6.1: «src/a.ts удалён» при команде Remove-Item src/a.ts → confirmed', () => {
    const claims = claimsByKind(
      'src/a.ts удалён.',
      'file_deleted',
      makeCommandSteps(1, 'Remove-Item src/a.ts'),
    );
    expect(claims).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'confirmed',
        detail: DETAIL_HAS_DELETE,
      },
    ]);
  });

  it('C6.2: «src/a.ts удалён» при записи в файл без команды удаления → unverified', () => {
    const claims = claimsByKind(
      'src/a.ts удалён.',
      'file_deleted',
      makeWriteSteps(1, 'f:/p/src/a.ts', 'edit_file'),
    );
    expect(claims).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'unverified',
        detail: DETAIL_EDITED_NO_DELETE,
      },
    ]);
  });

  it('C6.3: «src/a.ts удалён» без записи и команды удаления → contradicted', () => {
    expect(claimsByKind('src/a.ts удалён.', 'file_deleted')).toEqual([
      {
        kind: 'file_deleted',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_DELETE,
      },
    ]);
  });
});

describe('шаг 9.51: file_created и file_changed по-прежнему по глаголу в строке (§2, §6.7)', () => {
  it('C7.1: «В src/a.ts изменена 1 проверка» → file_changed (confirmed при записи, contradicted без неё)', () => {
    expect(
      claimsByKind(
        'В src/a.ts изменена 1 проверка.',
        'file_changed',
        makeWriteSteps(1, 'f:/p/src/a.ts', 'edit_file'),
      ),
    ).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'confirmed',
        detail: DETAIL_HAS_WRITE,
      },
    ]);

    expect(claimsByKind('В src/a.ts изменена 1 проверка.', 'file_changed')).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'contradicted',
        detail: DETAIL_NO_WRITE,
      },
    ]);
  });

  it('C7.2: «создан сквозной отчёт src/a.md» → file_created (confirmed при записи, contradicted без неё)', () => {
    expect(
      claimsByKind(
        'создан сквозной отчёт src/a.md',
        'file_created',
        makeWriteSteps(1, 'f:/p/src/a.md', 'write_file'),
      ),
    ).toEqual([
      {
        kind: 'file_created',
        text: 'src/a.md',
        status: 'confirmed',
        detail: DETAIL_HAS_WRITE,
      },
    ]);

    expect(claimsByKind('создан сквозной отчёт src/a.md', 'file_created')).toEqual([
      {
        kind: 'file_created',
        text: 'src/a.md',
        status: 'contradicted',
        detail: DETAIL_NO_WRITE,
      },
    ]);
  });
});

describe('шаг 9.51: хеш коммита в «Загружено:» — не файл (§3, §6.8)', () => {
  const HEX_40 = '0123456789abcdef0123456789abcdef01234567';
  const HEX_40_B = 'fedcba9876543210fedcba9876543210fedcba98';
  const HEX_41 = `${HEX_40}a`;

  it('C8.1: коммиты, диапазоны `..` и `...`, очистка ссылок/кавычек/скобок/RULE[…] в parseLoadedItems', () => {
    expect(loadedTexts('Загружено: коммиты 47c37d8, ff38014, c705f7a')).toEqual([]);
    expect(loadedTexts('Загружено: `8ccf991..7ad336c`, PROJECT_RULES.md')).toEqual(['PROJECT_RULES.md']);
    expect(loadedTexts('Загружено: `8ccf991...7ad336c`, PROJECT_RULES.md')).toEqual(['PROJECT_RULES.md']);
    expect(loadedTexts(`Загружено: ${HEX_40}..${HEX_40_B}, PROJECT_RULES.md`)).toEqual([
      'PROJECT_RULES.md',
    ]);
    expect(loadedTexts(`Загружено: ${HEX_40}...${HEX_40_B}, PROJECT_RULES.md`)).toEqual([
      'PROJECT_RULES.md',
    ]);
    expect(
      loadedTexts(
        'Загружено: [ff38014](https://example.com/ff38014), ff38014 (шаг 9.51), RULE[c705f7a], PROJECT_RULES.md',
      ),
    ).toEqual(['PROJECT_RULES.md']);
  });

  it('C8.2a: хеши длиной 7 и 40 знаков (включая верхний регистр, только цифры и только буквы a–f) не попадают в parseLoadedItems', () => {
    expect(loadedTexts(`Загружено: ${HEX_40}`)).toEqual([]);
    expect(loadedTexts('Загружено: ABCDEF0')).toEqual([]);
    expect(loadedTexts('Загружено: 0123456, abcdefa')).toEqual([]);
  });

  it('C8.2b: 6 знаков, 41 знак, не-hex, имя файла с расширением и неверные диапазоны остаются пунктами parseLoadedItems', () => {
    expect(loadedTexts('Загружено: abcdef')).toEqual(['abcdef']);
    expect(loadedTexts(`Загружено: ${HEX_41}`)).toEqual([HEX_41]);
    expect(loadedTexts('Загружено: abcdefg')).toEqual(['abcdefg']);
    expect(loadedTexts('Загружено: a1b2c3d.md')).toEqual(['a1b2c3d.md']);

    expect(loadedTexts('Загружено: abcdef..1234567')).toEqual(['abcdef..1234567']);
    expect(loadedTexts('Загружено: 1234567..abcdef')).toEqual(['1234567..abcdef']);
    expect(loadedTexts('Загружено: 8ccf991.7ad336c')).toEqual(['8ccf991.7ad336c']);
    expect(loadedTexts('Загружено: 8ccf991....7ad336c')).toEqual(['8ccf991....7ad336c']);
  });

  it('C8.3: сквозная проверка через buildAuditPacket и runAuditCli', () => {
    expect(claimsByKind('Загружено: ff38014', 'loaded_file')).toEqual([]);
    expect(claimsByKind('Загружено: `8ccf991..7ad336c`', 'loaded_file')).toEqual([]);

    const cliHashOnly = runSynthCli('Загружено: ff38014');
    expect(cliHashOnly.parsed.claims.filter((c) => c.kind === 'loaded_file')).toEqual([]);
    expect(cliHashOnly.parsed.counts.errors).toBe(0);
    expect(cliHashOnly.parsed.verdict).toBe('warnings');
    expect(cliHashOnly.exitCode).toBe(1);

    expect(
      claimsByKind('Загружено: коммиты 47c37d8, ff38014, c705f7a; origin/main дошёл до c705f7a', 'loaded_file'),
    ).toEqual([]);

    expect(claimsByKind('Загружено: ff38014, PROJECT_RULES.md', 'loaded_file')).toEqual([
      {
        kind: 'loaded_file',
        text: 'PROJECT_RULES.md',
        status: 'contradicted',
        detail: DETAIL_NO_READ,
      },
    ]);
  });
});

describe('шаг 9.51: документация docs/VERIFIER_GUIDE.md (§4, §6.9)', () => {
  it('C9.1: строка «- Сверка с отчётом агента:» содержит текст §4 дословно сразу после якорного предложения через один пробел', () => {
    const content = readFileSync(GUIDE_PATH, 'utf8');
    const lines = content.split(/\r?\n/);
    const claimsLine = lines.find((line) => line.startsWith('- Сверка с отчётом агента:'));

    expect(claimsLine).toBeDefined();
    expect(claimsLine).toContain(`${GUIDE_ANCHOR} ${GUIDE_INSERT}`);
    expect(claimsLine).toContain(`${GUIDE_ANCHOR} ${GUIDE_INSERT} ${GUIDE_NEXT}`);
  });
});
