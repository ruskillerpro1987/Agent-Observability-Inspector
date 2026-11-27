// Написан tester по ТЗ 9.40 (п.4).
// tests/fixtures/process940_real.json — реальные сессии (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические входы для пп. 3–12, спецификация: docs/tasks/step_9.40_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { CommandRecord, FileAccess } from './audit';
import {
  checkProcess,
  parseProcessRules,
  type GateId,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

interface GateView {
  status: ProcessCheck['status'];
  stepIdx: number | null;
  detail: string;
}

interface ProcessSuiteRule {
  file: string;
  command: string;
}

type ProcessRulesWithSuites = ProcessRules & {
  suites?: ProcessSuiteRule[];
};

interface RealWrite {
  step: number;
  path: string;
}

interface RealCommand {
  step: number;
  command: string;
  exit_code: number | null;
  output: string;
}

interface RealCase940 {
  session: string;
  gate: GateId;
  note: string;
  writes: RealWrite[];
  commands: RealCommand[];
  before: GateView;
  after: GateView;
}

interface RealFixture940 {
  workspaceRoot: string;
  rules_text: string;
  cases: RealCase940[];
}

const SYNTH_ROOT = 'f:/W';
const CAP = 'node scripts/capture_evidence.mjs';
const NA_RULES = 'Не требуется по scripts/evidence.config.json';

const MISSING: GateView = {
  status: 'missing',
  stepIdx: null,
  detail: 'Нет успешного запуска через scripts/evidence.mjs',
};

function dc(stepIdx: number): GateView {
  return {
    status: 'done',
    stepIdx,
    detail: 'Запущено через capture_evidence, код выхода 0',
  };
}

function de(stepIdx: number): GateView {
  return {
    status: 'done',
    stepIdx,
    detail: 'Запущено через evidence, код выхода 0',
  };
}

function uLine(n: number | string): string {
  return `[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit ${n}, RUN-7)`;
}

function sLine(n: number | string): string {
  return `[capture] RUST_RESULTS.md: 3 passed, 0 failed (exit ${n}, RUN-8)`;
}

function ev(inner: string): string {
  return `node scripts/evidence.mjs --label "g" -- "${inner}"`;
}

function suitesOf(rules: ProcessRules): ProcessSuiteRule[] | undefined {
  const extended: ProcessRulesWithSuites = rules;
  return extended.suites;
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process940_real.json'), 'utf8'),
) as RealFixture940;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function requireFixtureRules(): ProcessRules {
  const parsed = parseProcessRules(REAL_FIXTURE.rules_text);
  expect(parsed).not.toBeNull();
  return parsed!;
}

function getCheck(checks: readonly ProcessCheck[], id: ProcessCheck['id']): ProcessCheck {
  const found = checks.find((c) => c.id === id);
  if (!found) {
    throw new Error(`process check not found: ${id}`);
  }
  return found;
}

function pickGateView(check: ProcessCheck): GateView {
  return {
    status: check.status,
    stepIdx: check.stepIdx,
    detail: check.detail,
  };
}

function fixtureInput(c: RealCase940, processRules: ProcessRules): ProcessInput {
  const accesses: FileAccess[] = c.writes.map((w, i) => ({
    stepIdx: w.step,
    callId: `w${i}`,
    tool: 'write_file',
    kind: 'write',
    rawPath: w.path,
    path: w.path,
    inside: true,
  }));
  const commands: CommandRecord[] = c.commands.map((cmd, i) => ({
    stepIdx: cmd.step,
    callId: `c${i}`,
    commandLine: cmd.command,
    cwd: null,
    exitCode: cmd.exit_code,
    status: null,
    output: cmd.output,
  }));
  return {
    workspaceRoot: REAL_FIXTURE.workspaceRoot,
    commands,
    accesses,
    finalResponse: null,
    taskText: null,
    processAvailable: true,
    processRules,
  };
}

function mkWrite(relPath: string, stepIdx = 1, callIdx = 0): FileAccess {
  const full = `${SYNTH_ROOT}/${relPath}`;
  return {
    stepIdx,
    callId: `w${callIdx}`,
    tool: 'write_file',
    kind: 'write',
    rawPath: full,
    path: full,
    inside: true,
  };
}

function mkCmd(
  commandLine: string,
  options?: {
    stepIdx?: number;
    exitCode?: number | null;
    output?: string;
    callIdx?: number;
  },
): CommandRecord {
  const stepIdx = options?.stepIdx ?? 5;
  return {
    stepIdx,
    callId: `c${options?.callIdx ?? stepIdx}`,
    commandLine,
    cwd: null,
    exitCode: options && 'exitCode' in options ? (options.exitCode ?? null) : 0,
    status: null,
    output: options?.output ?? '',
  };
}

function isRustGate(gate: GateId): boolean {
  return (
    gate === 'gate_cargo_fmt' ||
    gate === 'gate_cargo_clippy' ||
    gate === 'gate_cargo_test'
  );
}

function runGate(
  gate: GateId,
  commands: readonly CommandRecord[],
  options?: {
    accesses?: readonly FileAccess[];
    processRules?: ProcessRules | null;
    omitProcessRules?: boolean;
  },
): GateView {
  const accesses =
    options?.accesses ?? [mkWrite(isRustGate(gate) ? 'src-tauri/src/a.rs' : 'src/a.ts')];
  const baseInput: ProcessInput = {
    workspaceRoot: SYNTH_ROOT,
    commands,
    accesses,
    finalResponse: null,
    taskText: null,
    processAvailable: true,
  };
  const input: ProcessInput = options?.omitProcessRules
    ? baseInput
    : {
        ...baseInput,
        processRules:
          options && 'processRules' in options
            ? options.processRules
            : requireFixtureRules(),
      };
  return pickGateView(getCheck(checkProcess(input), gate));
}

describe('шаг 9.40: реальные данные (п.4.1–4.2)', () => {
  it('1. Для каждого случая пункт gate (status, stepIdx, detail) = after', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(8);
    const rules = requireFixtureRules();
    for (const c of REAL_FIXTURE.cases) {
      const checks = checkProcess(fixtureInput(c, rules));
      expect(pickGateView(getCheck(checks, c.gate)), `${c.session} (${c.gate})`).toEqual(
        c.after,
      );
    }
  });

  it('2. before ≠ after ровно у первых шести случаев, у всех шести before — MISSING', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(8);
    const rules = requireFixtureRules();
    const changed: { session: string; gate: GateId; before: GateView }[] = [];

    for (const c of REAL_FIXTURE.cases) {
      const actual = pickGateView(getCheck(checkProcess(fixtureInput(c, rules)), c.gate));
      if (
        actual.status !== c.before.status ||
        actual.stepIdx !== c.before.stepIdx ||
        actual.detail !== c.before.detail
      ) {
        changed.push({
          session: c.session.slice(0, 8),
          gate: c.gate,
          before: c.before,
        });
      }
    }

    expect(changed.map(({ session, gate }) => ({ session, gate }))).toEqual([
      { session: '3ae29b7e', gate: 'gate_tests' },
      { session: '59203904', gate: 'gate_tests' },
      { session: '67d61ce6', gate: 'gate_tests' },
      { session: '74d48c8f', gate: 'gate_tests' },
      { session: 'cad1b2f7', gate: 'gate_tests' },
      { session: 'f1bd296a', gate: 'gate_cargo_test' },
    ]);

    for (const item of changed) {
      expect(item.before, `${item.session} (${item.gate}) before`).toEqual(MISSING);
    }
  });
});

describe('шаг 9.40: parseProcessRules и поле suites (п.4.3–4.5)', () => {
  it('3. FR: suites содержит UNIT_RESULTS.md и RUST_RESULTS.md без лишних полей', () => {
    const rules = requireFixtureRules();
    expect(suitesOf(rules)).toEqual([
      { file: 'UNIT_RESULTS.md', command: 'npm test' },
      {
        file: 'RUST_RESULTS.md',
        command: 'cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast',
      },
    ]);
    expect(rules.gates.gate_cargo_test).toEqual(['src-tauri/**']);
    expect(rules.gates.gate_tests).toContain('src/**');
  });

  it('4. Фильтрация записей suites, сохранение порядка, без лишних полей и без склейки одинаковых file', () => {
    const raw =
      '{"verify":{"mutation_paths":[]},"suites":[{"file":"A.md","command":"x","min_tests":1},{"file":"","command":"y"},{"file":5,"command":"z"},{"command":"w"},{"file":"B.md"},{"file":"B.md","command":5},"s",null,{"file":"A.md","command":"v"}]}';
    const parsed = parseProcessRules(raw);
    expect(parsed).not.toBeNull();
    expect(suitesOf(parsed!)).toEqual([
      { file: 'A.md', command: 'x' },
      { file: 'A.md', command: 'v' },
    ]);
    expect(parsed!.mutationPaths).toEqual([]);
    expect(parsed!.mutationExclude).toEqual([]);
    expect(parsed!.gates).toEqual({});
  });

  it('5. Поля suites нет в результате при отсутствии подходящих записей; прежние null остаются null', () => {
    const cases: readonly { label: string; json: string; expectedGates: ProcessRules['gates'] }[] = [
      {
        label: 'нет поля suites',
        json: '{"verify":{"mutation_paths":[]}}',
        expectedGates: {},
      },
      {
        label: 'пустой массив suites',
        json: '{"verify":{"mutation_paths":[]},"suites":[]}',
        expectedGates: {},
      },
      {
        label: 'suites — объект, а не массив',
        json: '{"verify":{"mutation_paths":[]},"suites":{"file":"A.md","command":"x"}}',
        expectedGates: {},
      },
      {
        label: 'в suites нет валидных записей с file',
        json: '{"verify":{"mutation_paths":[]},"suites":[{"command":"npm test"}]}',
        expectedGates: { gate_tests: null },
      },
      {
        label: 'все записи suites отфильтрованы',
        json: '{"verify":{"mutation_paths":[]},"suites":[null,"s",{"file":"","command":"x"},{"file":"A.md"}]}',
        expectedGates: {},
      },
    ];

    for (const tc of cases) {
      const r = parseProcessRules(tc.json);
      expect(r, tc.label).not.toBeNull();
      expect('suites' in r!, tc.label).toBe(false);
      expect(r!.gates, tc.label).toEqual(tc.expectedGates);
    }

    const nullInputs = [
      '{',
      '[]',
      'null',
      '{}',
      '{"verify":{}}',
      '{"verify":{"mutation_paths":"src/**"}}',
      '{"verify":{"mutation_paths":[1]}}',
    ];
    for (const raw of nullInputs) {
      expect(parseProcessRules(raw), raw).toBeNull();
    }
  });
});

describe('шаг 9.40: засчитывание гейтов по capture_evidence (п.4.6–4.12)', () => {
  it('6. Базовое засчитывание по FR: UNIT → gate_tests, RUST → gate_cargo_test, перекрёстно → MISSING', () => {
    expect(runGate('gate_tests', [mkCmd(CAP, { output: uLine(0) })]), 'U(0) → gate_tests').toEqual(
      dc(5),
    );
    expect(
      runGate('gate_cargo_test', [mkCmd(CAP, { output: sLine(0) })]),
      'S(0) → gate_cargo_test',
    ).toEqual(dc(5));
    expect(
      runGate('gate_cargo_test', [mkCmd(CAP, { output: uLine(0) })]),
      'U(0) → gate_cargo_test',
    ).toEqual(MISSING);
    expect(
      runGate('gate_tests', [mkCmd(CAP, { output: sLine(0) })]),
      'S(0) → gate_tests',
    ).toEqual(MISSING);
  });

  it('7. Допустимые форматы вывода [capture] и команды запуска capture_evidence (gate_tests DC(5))', () => {
    const validOutputs: readonly { label: string; output: string }[] = [
      {
        label: 'многострочный вывод с другим упавшим набором',
        output: `vitest…\n${uLine(0)}\n[capture] RUST_RESULTS.md: 0 passed, 1 failed (exit 1, RUN-8)\ndone`,
      },
      {
        label: 'CRLF в конце строки',
        output: `${uLine(0)}\r\n`,
      },
      {
        label: 'хвостовые пробелы',
        output: `${uLine(0)}  `,
      },
      {
        label: 'хвостовой CR без LF',
        output: `${uLine(0)}\r`,
      },
      {
        label: 'скобки внутри итога',
        output: '[capture] UNIT_RESULTS.md: 5 passed (2 files), 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'пустой текст между двоеточием с пробелом и (exit 0, RUN-7)',
        output: '[capture] UNIT_RESULTS.md: (exit 0, RUN-7)',
      },
      {
        label: 'итог не распознан и длинный номер RUN',
        output: '[capture] UNIT_RESULTS.md: итог не распознан (exit 0, RUN-123456)',
      },
      {
        label: 'повторное ": " внутри итога после первого ": "',
        output: '[capture] UNIT_RESULTS.md: suite: 5 passed, 0 failed (exit 0, RUN-7)',
      },
    ];

    for (const tc of validOutputs) {
      expect(
        runGate('gate_tests', [mkCmd(CAP, { output: tc.output })]),
        tc.label,
      ).toEqual(dc(5));
    }

    const validCommands = [
      'node .\\scripts\\capture_evidence.mjs',
      'node F:/W/scripts/capture_evidence.mjs',
      'if ($?) { node scripts/capture_evidence.mjs }',
      'node scripts/fixture_sidecars.mjs --clean; node scripts/capture_evidence.mjs',
    ];

    for (const cmd of validCommands) {
      expect(
        runGate('gate_tests', [mkCmd(cmd, { output: uLine(0) })]),
        cmd,
      ).toEqual(dc(5));
    }
  });

  it('8. Недопустимые строки вывода, коды выхода и команды не засчитываются (gate_tests MISSING)', () => {
    const rejectedOutputs: readonly {
      label: string;
      output: string;
      exitCode?: number | null;
    }[] = [
      { label: 'exit 1 в строке [capture]', output: uLine(1) },
      { label: 'exit 01 в строке [capture]', output: uLine('01') },
      { label: 'код выхода команды 1', output: uLine(0), exitCode: 1 },
      { label: 'код выхода команды null', output: uLine(0), exitCode: null },
      {
        label: 'RUN-x (не цифры)',
        output: '[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-x)',
      },
      {
        label: 'RUN- без цифр',
        output: '[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-)',
      },
      {
        label: 'восклицательный знак в конце',
        output: '[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)!',
      },
      {
        label: 'текст ok в конце',
        output: '[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7) ok',
      },
      {
        label: 'нет запятой между exit 0 и RUN-7',
        output: '[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0 RUN-7)',
      },
      {
        label: 'пробел перед [capture]',
        output: ' [capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'пробел перед [capture] на второй строке',
        output: 'ok\n [capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'префикс x перед [capture]',
        output: 'x[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'нет пробела после [capture]',
        output: '[capture]UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'неверный регистр [Capture]',
        output: '[Capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'неверный регистр имени файла unit_results.md',
        output: '[capture] unit_results.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'нет ": " после имени файла',
        output: '[capture] UNIT_RESULTS.md 5 passed (exit 0, RUN-7)',
      },
      {
        label: 'нет пробела после двоеточия',
        output: '[capture] UNIT_RESULTS.md:5 passed, 0 failed (exit 0, RUN-7)',
      },
      {
        label: 'неизвестный файл OTHER.md',
        output: '[capture] OTHER.md: 5 passed, 0 failed (exit 0, RUN-7)',
      },
      { label: 'пустой вывод', output: '' },
    ];

    for (const tc of rejectedOutputs) {
      expect(
        runGate('gate_tests', [
          mkCmd(CAP, {
            output: tc.output,
            ...('exitCode' in tc ? { exitCode: tc.exitCode } : {}),
          }),
        ]),
        tc.label,
      ).toEqual(MISSING);
    }

    const rejectedCommands = [
      'echo "[capture] x"',
      'node scripts/capture_evidence_x.mjs',
      'node scripts/evidence.mjs --label "g" -- "npm test -- --run src/a.test.ts"',
      'cat scripts/capture_evidence.mjs',
    ];

    for (const cmd of rejectedCommands) {
      expect(
        runGate('gate_tests', [mkCmd(cmd, { output: uLine(0) })]),
        cmd,
      ).toEqual(MISSING);
    }
  });

  it('9. Без processRules, с processRules: null и с правилами без suites capture_evidence не засчитывается', () => {
    const capCmd = [mkCmd(CAP, { output: uLine(0) })];

    expect(
      runGate('gate_tests', capCmd, { omitProcessRules: true }),
      'без processRules',
    ).toEqual(MISSING);

    expect(
      runGate('gate_tests', capCmd, { processRules: null }),
      'processRules: null',
    ).toEqual(MISSING);

    const rulesNoSuites = parseProcessRules(
      '{"verify":{"mutation_paths":[],"required_commands":[{"command":"npm test"}]}}',
    );
    expect(rulesNoSuites).not.toBeNull();
    expect('suites' in rulesNoSuites!).toBe(false);
    expect(
      runGate('gate_tests', capCmd, { processRules: rulesNoSuites! }),
      'правила без suites',
    ).toEqual(MISSING);
  });

  it('10. Команда записи suites должна подходить гейту (включая повторяющийся file A.md)', () => {
    const rules = parseProcessRules(
      '{"verify":{"mutation_paths":[],"required_commands":[{"command":"npm test","applies_to":["src/**"]},{"command":"cargo test","applies_to":["src-tauri/**"]},{"command":"npm run typecheck","applies_to":["src/**"]}]},"suites":[{"file":"A.md","command":"npm test -- --run src/x.test.ts"},{"file":"B.md","command":"npm test"},{"file":"R.md","command":"cargo test --test x"},{"file":"S.md","command":"cargo test --no-fail-fast"},{"file":"T.md","command":"npm run typecheck"},{"file":"A.md","command":"npm test -- --run"}]}',
    );
    expect(rules).not.toBeNull();

    const capOut = (file: string) => `[capture] ${file}: 1 passed (exit 0, RUN-1)`;

    expect(
      runGate('gate_tests', [mkCmd(CAP, { output: capOut('A.md') })], { processRules: rules! }),
      'A.md → gate_tests (вторая запись A.md)',
    ).toEqual(dc(5));

    expect(
      runGate('gate_tests', [mkCmd(CAP, { output: capOut('B.md') })], { processRules: rules! }),
      'B.md → gate_tests',
    ).toEqual(dc(5));

    expect(
      runGate('gate_cargo_test', [mkCmd(CAP, { output: capOut('R.md') })], {
        processRules: rules!,
      }),
      'R.md → gate_cargo_test MISSING',
    ).toEqual(MISSING);

    expect(
      runGate('gate_cargo_test', [mkCmd(CAP, { output: capOut('S.md') })], {
        processRules: rules!,
      }),
      'S.md → gate_cargo_test DC(5)',
    ).toEqual(dc(5));

    expect(
      runGate('gate_typecheck', [mkCmd(CAP, { output: capOut('T.md') })], {
        processRules: rules!,
      }),
      'T.md → gate_typecheck DC(5)',
    ).toEqual(dc(5));

    expect(
      runGate('gate_tests', [mkCmd(CAP, { output: capOut('T.md') })], { processRules: rules! }),
      'T.md → gate_tests MISSING',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [mkCmd(CAP, { output: capOut('B.md') })], {
        processRules: rules!,
      }),
      'B.md → gate_typecheck MISSING',
    ).toEqual(MISSING);
  });

  it('10б. Остальные гейты (gate_build, gate_cargo_fmt, gate_cargo_clippy) также засчитываются через capture_evidence (п.1.2)', () => {
    const rules = parseProcessRules(
      '{"verify":{"mutation_paths":[],"required_commands":[{"command":"npm run build","applies_to":["src/**"]},{"command":"cargo fmt --manifest-path src-tauri/Cargo.toml --check","applies_to":["src-tauri/**"]},{"command":"cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings","applies_to":["src-tauri/**"]}]},"suites":[{"file":"BUILD.md","command":"npm run build"},{"file":"FMT.md","command":"cargo fmt --manifest-path src-tauri/Cargo.toml --check"},{"file":"CLIPPY.md","command":"cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings"}]}',
    );
    expect(rules).not.toBeNull();

    const capOut = (file: string) => `[capture] ${file}: ok (exit 0, RUN-1)`;

    expect(
      runGate('gate_build', [mkCmd(CAP, { output: capOut('BUILD.md') })], {
        processRules: rules!,
      }),
      'BUILD.md → gate_build DC(5)',
    ).toEqual(dc(5));

    expect(
      runGate('gate_cargo_fmt', [mkCmd(CAP, { output: capOut('FMT.md') })], {
        processRules: rules!,
      }),
      'FMT.md → gate_cargo_fmt DC(5)',
    ).toEqual(dc(5));

    expect(
      runGate('gate_cargo_clippy', [mkCmd(CAP, { output: capOut('FMT.md') })], {
        processRules: rules!,
      }),
      'FMT.md → gate_cargo_clippy MISSING',
    ).toEqual(MISSING);

    expect(
      runGate('gate_cargo_clippy', [mkCmd(CAP, { output: capOut('CLIPPY.md') })], {
        processRules: rules!,
      }),
      'CLIPPY.md → gate_cargo_clippy DC(5)',
    ).toEqual(dc(5));
  });

  it('11. Порядок команд и выбор пояснения (evidence vs capture_evidence)', () => {
    expect(
      runGate('gate_tests', [
        mkCmd(ev('npm test'), { stepIdx: 3, callIdx: 1 }),
        mkCmd(CAP, { stepIdx: 7, output: uLine(0), callIdx: 2 }),
      ]),
      'EV шаг 3 и CAP шаг 7 → DE(3)',
    ).toEqual(de(3));

    expect(
      runGate('gate_tests', [
        mkCmd(CAP, { stepIdx: 3, output: uLine(0), callIdx: 1 }),
        mkCmd(ev('npm test'), { stepIdx: 7, callIdx: 2 }),
      ]),
      'CAP шаг 3 и EV шаг 7 → DC(3)',
    ).toEqual(dc(3));

    expect(
      runGate('gate_tests', [
        mkCmd(
          'node scripts/evidence.mjs --label "g" -- "npm test"; node scripts/capture_evidence.mjs',
          { stepIdx: 4, output: uLine(0), callIdx: 1 },
        ),
      ]),
      'evidence и capture_evidence в одной команде шага 4 → DE(4)',
    ).toEqual(de(4));

    expect(
      runGate('gate_tests', [
        mkCmd(CAP, { stepIdx: 2, output: uLine(1), callIdx: 1 }),
        mkCmd(CAP, { stepIdx: 6, output: uLine(0), callIdx: 2 }),
      ]),
      'CAP U(1) шаг 2, CAP U(0) шаг 6 → DC(6)',
    ).toEqual(dc(6));
  });

  it('12. Неприменимый гейт и пункт capture_evidence остаются как на 4962d08', () => {
    const rules = requireFixtureRules();

    expect(
      runGate('gate_tests', [mkCmd(CAP, { output: uLine(0) })], {
        accesses: [mkWrite('docs/a.md')],
        processRules: rules,
      }),
      'запись только docs/a.md → gate_tests na',
    ).toEqual({
      status: 'na',
      stepIdx: null,
      detail: NA_RULES,
    });

    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [mkCmd(CAP, { stepIdx: 5, output: uLine(0) })],
      accesses: [mkWrite('src/a.ts')],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(pickGateView(getCheck(checks, 'capture_evidence'))).toEqual({
      status: 'done',
      stepIdx: 5,
      detail: 'Запущено, код выхода 0',
    });
  });
});

describe('шаг 9.40: документация VERIFIER_GUIDE.md (п.4.13)', () => {
  it('13. docs/VERIFIER_GUIDE.md содержит вставку п.2 дословно сразу после «действуют правила AOI по умолчанию. » (после неё — вставка шага 9.57)', () => {
    const insert =
      'Гейт засчитывается и по запуску `scripts/capture_evidence.mjs` с кодом выхода 0: ' +
      'если в его выводе есть строка `[capture] <файл>: … (exit 0, RUN-<N>)`, ' +
      'а команда записи `suites` с этим `file` относится к гейту ' +
      '(пояснение «Запущено через capture_evidence, код выхода 0»); ' +
      'без файла правил так не засчитывается.';
    const expectedTail = `действуют правила AOI по умолчанию. ${insert}`;
    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const processLine = lines.find((line) => line.startsWith('- Процесс:'));

    expect(processLine).toBeDefined();
    expect(processLine!.includes(expectedTail)).toBe(true);
  });
});
