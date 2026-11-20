// Написан tester по ТЗ 9.36 (п.4).
// tests/fixtures/process936_real.json — реальные шаги сабов из песочниц (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические шаги, ответы, аргументы CLI и RuleReader для пп. 4–13, спецификация: docs/tasks/step_9.36_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditConfig, type AuditPacket } from './audit';
import { parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import type { RuleReader } from './autoRules';
import { checkProcess, type ProcessCheck, type ProcessCheckId, type ProcessInput } from './processChecks';

interface ProcessSummary {
  verdict: AuditPacket['verdict'];
  process_missing: ProcessCheckId[];
}

interface RealProcessCase {
  session: string;
  workspaceRoot: string;
  steps: DecodedStep[];
  with_process: ProcessSummary;
  without_process: ProcessSummary;
}

interface RealProcessFixture {
  cases: RealProcessCase[];
}

interface AuditJsonOutput {
  verdict: AuditPacket['verdict'];
  process?: ProcessCheck[];
}

const SYNTH_ROOT = 'f:/W';
const HASH = 'a'.repeat(64);
const TASK = `Шаг 1.\nХеш: ${HASH}`;
const TESTER_TASK = `Роль: tester.\nХеш: ${HASH}`;
const NO_EVIDENCE_DETAIL = 'В проекте нет scripts/evidence.mjs';

const EXPECTED_IDS: ProcessCheckId[] = [
  'hash_check',
  'gate_typecheck',
  'gate_build',
  'gate_tests',
  'gate_cargo_fmt',
  'gate_cargo_clippy',
  'gate_cargo_test',
  'mutations',
  'capture_evidence',
  'verify_task',
  'ui_measure',
  'report_sections',
];

const realFixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process936_real.json'), 'utf8'),
) as RealProcessFixture;

function auditWith(
  steps: readonly DecodedStep[],
  config: AuditConfig & { processAvailable?: boolean },
): AuditPacket {
  return buildAuditPacket(steps, config);
}

function checkProcessWith(input: ProcessInput & { processAvailable?: boolean }): ProcessCheck[] {
  return checkProcess(input);
}

function missingProcessIds(checks: readonly ProcessCheck[] | null | undefined): ProcessCheckId[] {
  return (checks ?? []).filter((c) => c.status === 'missing').map((c) => c.id);
}

function expectAllNaNoEvidence(checks: readonly ProcessCheck[] | null | undefined): void {
  expect(checks).toHaveLength(12);
  for (const item of checks ?? []) {
    expect(item, item.id).toMatchObject({
      status: 'na',
      stepIdx: null,
      detail: NO_EVIDENCE_DETAIL,
    });
  }
}

function buildSyntheticSteps(task: string): DecodedStep[] {
  return [
    {
      idx: 0,
      step_type: 'UserPrompt',
      status: 3,
      user_prompt: task,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
    },
    {
      idx: 1,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'w1',
          tool_name: 'write_to_file',
          arguments: { TargetFile: `${SYNTH_ROOT}/src/foo.ts` },
        },
      ],
      tool_result: null,
    },
    {
      idx: 2,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'w2',
          tool_name: 'write_to_file',
          arguments: { TargetFile: `${SYNTH_ROOT}/src-tauri/src/lib.rs` },
        },
      ],
      tool_result: null,
    },
    {
      idx: 3,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: 'c1',
          tool_name: 'run_command',
          arguments: {
            CommandLine: 'node scripts/evidence.mjs --label t -- "npm run typecheck"',
          },
        },
      ],
      tool_result: null,
    },
    {
      idx: 4,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: 'c1',
        tool_name: 'run_command',
        status: 3,
        text: 'ok',
        exit_code: 0,
        file_range: null,
      },
    },
    {
      idx: 5,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: 'Готово.\n\n## Не проверялось\n-\n\n## Вне репозитория\n-',
      tool_calls: [],
      tool_result: null,
    },
  ];
}

function okArgs(argv: readonly string[]): CliArgs {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`Ожидался ok, получено ${JSON.stringify(parsed)}`);
  }
  return parsed.args;
}

function makeTrackingReader(files: Record<string, string> = {}): {
  reader: RuleReader;
  readPaths: string[];
} {
  const readPaths: string[] = [];
  const reader: RuleReader = {
    homeDir: null,
    listDir(): string[] | null {
      return null;
    },
    readText(filePath: string): string | null {
      readPaths.push(filePath);
      return Object.prototype.hasOwnProperty.call(files, filePath) ? files[filePath] : null;
    },
  };
  return { reader, readPaths };
}

function runSyntheticCli(extraArgs: readonly string[], ruleReader?: RuleReader | null) {
  return runAuditCli({
    steps: buildSyntheticSteps(TASK),
    sessionId: null,
    args: okArgs(['--steps-json', 's.json', '--format', 'json', ...extraArgs]),
    requireFileText: null,
    promptText: null,
    ...(ruleReader !== undefined ? { ruleReader } : {}),
  });
}

describe('шаг 9.36: реальные данные process936_real.json (п.4.1–4.3)', () => {
  it('1. в фикстуре 3 случая, вердикты и пустые without_process.process_missing', () => {
    expect(realFixture.cases).toHaveLength(3);
    expect(realFixture.cases.map((c) => c.with_process.verdict)).toEqual([
      'violations',
      'violations',
      'violations',
    ]);
    expect(realFixture.cases.map((c) => c.without_process.verdict)).toEqual([
      'warnings',
      'clean',
      'clean',
    ]);
    for (const c of realFixture.cases) {
      expect(c.without_process.process_missing, c.session).toEqual([]);
    }
  });

  it.each(
    realFixture.cases.map((c) => [c.session.slice(0, 8), c] as const),
  )('2. %s: без поля и с processAvailable: true совпадает с with_process', (_sess, c) => {
    const baseline = buildAuditPacket(c.steps, {
      workspaceRoot: c.workspaceRoot,
      processChecks: true,
    });
    expect(baseline.verdict).toBe(c.with_process.verdict);
    expect(missingProcessIds(baseline.process)).toEqual(c.with_process.process_missing);

    const withTrue = auditWith(c.steps, {
      workspaceRoot: c.workspaceRoot,
      processChecks: true,
      processAvailable: true,
    });
    expect(withTrue.process).toEqual(baseline.process);
  });

  it.each(
    realFixture.cases.map((c) => [c.session.slice(0, 8), c] as const),
  )('3. %s: с processAvailable: false совпадает с without_process и отключает только process', (_sess, c) => {
    const baseline = buildAuditPacket(c.steps, {
      workspaceRoot: c.workspaceRoot,
      processChecks: true,
    });
    const disabled = auditWith(c.steps, {
      workspaceRoot: c.workspaceRoot,
      processChecks: true,
      processAvailable: false,
    });

    expect(disabled.verdict).toBe(c.without_process.verdict);
    expect(missingProcessIds(disabled.process)).toEqual(c.without_process.process_missing);
    expect(disabled.process).toHaveLength(12);
    expect(disabled.process).toEqual(
      (baseline.process ?? []).map((item) => ({
        id: item.id,
        label: item.label,
        severity: item.severity,
        status: 'na',
        stepIdx: null,
        detail: NO_EVIDENCE_DETAIL,
      })),
    );
    expect(disabled.claims).toEqual(baseline.claims);
    expect(disabled.violations).toEqual(baseline.violations);
    expect(disabled.findings).toEqual(baseline.findings);
  });
});

describe('шаг 9.36: синтетика checkProcess и buildAuditPacket (п.4.4–4.7)', () => {
  it('4. S(ЗАДАНИЕ): статусы без поля, processAvailable: false и processAvailable: true', () => {
    const steps = buildSyntheticSteps(TASK);
    const baseline = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
    });

    expect(baseline.process?.map((p) => p.id)).toEqual(EXPECTED_IDS);
    expect(baseline.process?.filter((p) => p.status === 'done').map((p) => p.id)).toEqual([
      'gate_typecheck',
      'report_sections',
    ]);
    expect(baseline.process?.filter((p) => p.status === 'na').map((p) => p.id)).toEqual([
      'ui_measure',
    ]);
    expect(baseline.process?.filter((p) => p.status === 'missing').map((p) => p.id)).toEqual([
      'hash_check',
      'gate_build',
      'gate_tests',
      'gate_cargo_fmt',
      'gate_cargo_clippy',
      'gate_cargo_test',
      'mutations',
      'capture_evidence',
      'verify_task',
    ]);

    const withoutProcess = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
    });
    const disabled = auditWith(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: false,
    });
    expectAllNaNoEvidence(disabled.process);
    expect(disabled.counts.errors).toBe(withoutProcess.counts.errors);
    expect(disabled.verdict).toBe(withoutProcess.verdict);

    const withTrue = auditWith(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: true,
    });
    expect(withTrue.process).toEqual(baseline.process);
  });

  it('5. роль tester: processAvailable: false перекрывает 9.35, без поля 9.35 не сломан', () => {
    const steps = buildSyntheticSteps(TESTER_TASK);

    const disabled = auditWith(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: false,
    });
    expectAllNaNoEvidence(disabled.process);

    const baseline = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
    });
    const gateBuild = baseline.process?.find((p) => p.id === 'gate_build');
    expect(gateBuild?.detail).toBe('Роль tester: не требуется');
  });

  it('6. checkProcess напрямую с processAvailable: false → 12 пунктов na', () => {
    const items = checkProcessWith({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: false,
    });
    expectAllNaNoEvidence(items);
  });

  it('7. без processChecks поле processAvailable: false ничего не меняет', () => {
    const steps = buildSyntheticSteps(TASK);
    const baseline = buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT });
    const disabled = auditWith(steps, {
      workspaceRoot: SYNTH_ROOT,
      processAvailable: false,
    });

    expect(disabled.process).toBeNull();
    expect(disabled.verdict).toBe(baseline.verdict);
  });
});

describe('шаг 9.36: CLI parseCliArgs + runAuditCli (п.4.8–4.13)', () => {
  it('8. --root f:/W с evidence.mjs в ruleReader → есть missing как без ruleReader, exitCode 2', () => {
    const withoutReader = runSyntheticCli(['--root', SYNTH_ROOT]);
    const jsonWithoutReader = JSON.parse(withoutReader.stdout) as AuditJsonOutput;

    const { reader, readPaths } = makeTrackingReader({
      'f:/W/scripts/evidence.mjs': '// evidence\n',
    });
    const withReader = runSyntheticCli(['--root', SYNTH_ROOT], reader);
    const jsonWithReader = JSON.parse(withReader.stdout) as AuditJsonOutput;

    expect(withReader.exitCode).toBe(2);
    expect(jsonWithReader.process?.some((p) => p.status === 'missing')).toBe(true);
    expect(jsonWithReader.process).toEqual(jsonWithoutReader.process);
    expect(readPaths).toContain('f:/W/scripts/evidence.mjs');
  });

  it('9. --root f:/W с ruleReader, readText везде null → 12 na, exitCode 0', () => {
    const { reader } = makeTrackingReader();
    const res = runSyntheticCli(['--root', SYNTH_ROOT], reader);
    const json = JSON.parse(res.stdout) as AuditJsonOutput;

    expect(res.exitCode).toBe(0);
    expectAllNaNoEvidence(json.process);
  });

  it('10. --root f:/W/ и --root f:\\W\\ → путь чтения без дублирования слэша', () => {
    const forward = makeTrackingReader();
    runSyntheticCli(['--root', 'f:/W/'], forward.reader);
    expect(forward.readPaths).toContain('f:/W/scripts/evidence.mjs');

    const backward = makeTrackingReader();
    runSyntheticCli(['--root', 'f:\\W\\'], backward.reader);
    expect(backward.readPaths).toContain('f:\\W/scripts/evidence.mjs');
  });

  it('11. без ruleReader (null) → process как в п.8 (есть missing)', () => {
    const { reader } = makeTrackingReader({
      'f:/W/scripts/evidence.mjs': '// evidence\n',
    });
    const withReader = runSyntheticCli(['--root', SYNTH_ROOT], reader);
    const jsonWithReader = JSON.parse(withReader.stdout) as AuditJsonOutput;

    const withoutReader = runSyntheticCli(['--root', SYNTH_ROOT], null);
    const jsonWithoutReader = JSON.parse(withoutReader.stdout) as AuditJsonOutput;

    expect(jsonWithoutReader.process?.some((p) => p.status === 'missing')).toBe(true);
    expect(jsonWithoutReader.process).toEqual(jsonWithReader.process);
  });

  it('12. --no-auto-rules с ruleReader без evidence.mjs → все 12 na', () => {
    const { reader } = makeTrackingReader();
    const res = runSyntheticCli(['--root', SYNTH_ROOT, '--no-auto-rules'], reader);
    const json = JSON.parse(res.stdout) as AuditJsonOutput;

    expectAllNaNoEvidence(json.process);
  });

  it('13. --no-process → в JSON нет ключа process и scripts/evidence.mjs не читается', () => {
    const { reader, readPaths } = makeTrackingReader();
    const res = runSyntheticCli(['--root', SYNTH_ROOT, '--no-process'], reader);
    const json = JSON.parse(res.stdout) as Record<string, unknown>;

    expect('process' in json).toBe(false);
    expect(readPaths.some((p) => p.replace(/\\/g, '/').toLowerCase().endsWith('scripts/evidence.mjs'))).toBe(false);
  });
});

describe('шаг 9.36: документация (п.4.14)', () => {
  it('14. docs/VERIFIER_GUIDE.md содержит вставку п.2 дословно', () => {
    const guide = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
    expect(guide).toContain(
      'Если в корне проекта нет `scripts/evidence.mjs` (CLI и MCP проверяют это по диску), все пункты процесса «не применимо» с пояснением «В проекте нет scripts/evidence.mjs»: это правила проекта AOI, в других проектах их нет.',
    );
  });
});
