// Написан tester по ТЗ 9.38 (п.4).
// tests/fixtures/process938_real.json — реальные сессии (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические входы для пп. 4–21, спецификация: docs/tasks/step_9.38_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { CommandRecord, FileAccess } from './audit';
import { parseCliArgs, runAuditCli } from './auditCli';
import type { RuleReader } from './autoRules';
import {
  checkProcess,
  parseProcessRules,
  projectGlobMatch,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

const SEVEN_IDS = [
  'gate_typecheck',
  'gate_build',
  'gate_tests',
  'gate_cargo_fmt',
  'gate_cargo_clippy',
  'gate_cargo_test',
  'mutations',
] as const;

type SevenId = (typeof SEVEN_IDS)[number];
type CheckStatus = ProcessCheck['status'];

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

interface RealCase {
  session: string;
  writes: RealWrite[];
  commands: RealCommand[];
  before: Record<SevenId, CheckStatus>;
  after: Record<SevenId, CheckStatus>;
  after_mutations_detail: string;
}

interface RealFixture {
  workspaceRoot: string;
  rules_text: string;
  cases: RealCase[];
}

const SYNTH_ROOT = 'f:/W';
const NA_RULES = 'Не требуется по scripts/evidence.config.json';
const RULES_PATH = 'f:/W/scripts/evidence.config.json';
const EVIDENCE_PATH = 'f:/W/scripts/evidence.mjs';

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process938_real.json'), 'utf8'),
) as RealFixture;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function requireRules(): ProcessRules {
  const parsed = parseProcessRules(REAL_FIXTURE.rules_text);
  expect(parsed).not.toBeNull();
  return parsed!;
}

function fixtureInput(
  c: RealCase,
  processRules?: ProcessRules | null,
): ProcessInput {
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
    ...(processRules !== undefined ? { processRules } : {}),
  };
}

function pickSeven(checks: readonly ProcessCheck[]): Record<SevenId, CheckStatus> {
  const byId = new Map(checks.map((c) => [c.id, c.status]));
  return {
    gate_typecheck: byId.get('gate_typecheck')!,
    gate_build: byId.get('gate_build')!,
    gate_tests: byId.get('gate_tests')!,
    gate_cargo_fmt: byId.get('gate_cargo_fmt')!,
    gate_cargo_clippy: byId.get('gate_cargo_clippy')!,
    gate_cargo_test: byId.get('gate_cargo_test')!,
    mutations: byId.get('mutations')!,
  };
}

function getCheck(checks: readonly ProcessCheck[], id: ProcessCheck['id']): ProcessCheck {
  const found = checks.find((c) => c.id === id);
  if (!found) {
    throw new Error(`process check not found: ${id}`);
  }
  return found;
}

function mkWrite(relPath: string, stepIdx: number, callIdx = stepIdx): FileAccess {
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
  stepIdx: number,
  exitCode: number | null = 0,
  output = '',
  callIdx = stepIdx,
): CommandRecord {
  return {
    stepIdx,
    callId: `c${callIdx}`,
    commandLine,
    cwd: null,
    exitCode,
    status: null,
    output,
  };
}

function mkGateCmd(inner: string, stepIdx: number, exitCode: number | null = 0): CommandRecord {
  return mkCmd(`node scripts/evidence.mjs --label "g" -- "${inner}"`, stepIdx, exitCode, '');
}

function mkMutCmd(
  file: string,
  stepIdx: number,
  mutNum: number,
  verdict: 'KILLED' | 'SURVIVED' = 'KILLED',
): CommandRecord {
  const id = `MUT-${String(mutNum).padStart(3, '0')}`;
  const output =
    verdict === 'KILLED'
      ? `[mutation] ${id}: KILLED (1 failed)`
      : `[mutation] ${id}: SURVIVED (0 failed)`;
  return mkCmd(
    `node scripts/mutation_check.mjs --file ${file} --find "a" --replace "b" -- "npx vitest run"`,
    stepIdx,
    verdict === 'KILLED' ? 0 : 1,
    output,
  );
}

const RUST_WRITE_STEPS: DecodedStep[] = [
  {
    idx: 0,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: 'w1',
        tool_name: 'write_file',
        arguments: { Path: `${SYNTH_ROOT}/src-tauri/src/a.rs`, Content: 'fn f() {}' },
      },
    ],
    tool_result: null,
  },
  {
    idx: 1,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: {
      call_id: 'w1',
      tool_name: 'write_file',
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
  },
];

function runCli(argv: string[], files: Record<string, string>) {
  const parsed = parseCliArgs(argv);
  if (parsed.kind !== 'ok') {
    throw new Error(`parseCliArgs failed: ${JSON.stringify(parsed)}`);
  }
  const readPaths: string[] = [];
  const reader: RuleReader = {
    homeDir: null,
    listDir: () => null,
    readText: (p: string) => {
      readPaths.push(p);
      return Object.prototype.hasOwnProperty.call(files, p) ? files[p] : null;
    },
  };
  const res = runAuditCli({
    steps: RUST_WRITE_STEPS,
    sessionId: 's938',
    args: parsed.args,
    requireFileText: null,
    promptText: null,
    ruleReader: reader,
  });
  const json = JSON.parse(res.stdout) as { process?: ProcessCheck[] };
  return { res, json, readPaths };
}

describe('шаг 9.38: реальные данные (п.4.1–4.3)', () => {
  it('1. 9 реальных случаев: статусы семи пунктов без правил = before, с правилами = after, mutations.detail = after_mutations_detail', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(9);
    for (const c of REAL_FIXTURE.cases) {
      const withoutRules = checkProcess(fixtureInput(c));
      expect(pickSeven(withoutRules), `${c.session} before`).toEqual(c.before);
    }
    const rules = requireRules();
    for (const c of REAL_FIXTURE.cases) {
      const withRules = checkProcess(fixtureInput(c, rules));
      expect(pickSeven(withRules), `${c.session} after`).toEqual(c.after);
      expect(getCheck(withRules, 'mutations').detail, `${c.session} mutations detail`).toBe(
        c.after_mutations_detail,
      );
    }
  });

  it('2. before ≠ after ровно у 8 указанных сессий в этом порядке; у контрольной 520209cb равны', () => {
    const rules = requireRules();
    const changed: string[] = [];
    let controlBefore: Record<SevenId, CheckStatus> | null = null;
    let controlAfter: Record<SevenId, CheckStatus> | null = null;

    for (const c of REAL_FIXTURE.cases) {
      const before = pickSeven(checkProcess(fixtureInput(c)));
      const after = pickSeven(checkProcess(fixtureInput(c, rules)));
      const shortId = c.session.slice(0, 8);
      if (SEVEN_IDS.some((id) => before[id] !== after[id])) {
        changed.push(shortId);
      }
      if (shortId === '520209cb') {
        controlBefore = before;
        controlAfter = after;
      }
    }

    expect(changed).toEqual([
      '55a0438d',
      '79cb574f',
      '92b76f63',
      'f1bd296a',
      'f860b947',
      '05b3a8d3',
      '7363ff4a',
      'cbcc7a58',
    ]);
    expect(controlBefore).not.toBeNull();
    expect(controlAfter).toEqual(controlBefore);
  });

  it('3. RULES из фикстуры: mutationPaths, 6 mutationExclude, маски гейтов и их длины', () => {
    const rules = requireRules();
    expect(rules.mutationPaths).toEqual([
      'src/**',
      'src-tauri/src/**/*.rs',
      'scripts/aoi_audit.mjs',
      'scripts/repo_reader.mjs',
      'scripts/aoi_mcp.mjs',
    ]);
    expect(rules.mutationExclude).toHaveLength(6);
    expect(rules.gates.gate_cargo_fmt).toEqual(['src-tauri/**/*.rs']);
    expect(rules.gates.gate_cargo_test).toEqual(['src-tauri/**']);
    expect(rules.gates.gate_tests).toBeDefined();
    expect(rules.gates.gate_tests).toEqual(rules.gates.gate_typecheck);
    expect(rules.gates.gate_build).toHaveLength(10);
  });
});

describe('шаг 9.38: parseProcessRules (п.4.4–4.6)', () => {
  it('4. невалидный JSON, не объект, нет verify или mutation_paths не массив строк → null', () => {
    const invalidInputs = [
      'не json',
      '[]',
      'null',
      '{}',
      '{"verify":null}',
      '{"verify":"x"}',
      '{"verify":{}}',
      '{"verify":[]}',
      '{"verify":{"mutation_paths":"src/**"}}',
      '{"verify":{"mutation_paths":["a",1]}}',
    ];
    for (const raw of invalidInputs) {
      expect(parseProcessRules(raw), raw).toBeNull();
    }
  });

  it('5. пустой verify.mutation_paths и невалидный mutation_exclude', () => {
    expect(parseProcessRules('{"verify":{"mutation_paths":[]}}')).toEqual({
      mutationPaths: [],
      mutationExclude: [],
      gates: {},
    });
    expect(
      parseProcessRules('{"verify":{"mutation_paths":[],"mutation_exclude":"x"}}'),
    ).toEqual({
      mutationPaths: [],
      mutationExclude: [],
      gates: {},
    });
  });

  it('6. приоритет required_commands перед suites, отбор записей и валидация applies_to', () => {
    const raw = JSON.stringify({
      suites: [
        { command: 'npm test', applies_to: ['b/**'] },
        { command: 'cargo test --x', applies_to: 'src' },
        { command: 'cargo fmt', applies_to: ['a', 1] },
      ],
      verify: {
        mutation_paths: [],
        required_commands: [
          { command: 'npm test -- --run', applies_to: ['a/**'] },
          { command: 'npm run typecheck' },
          { command: 'npm run lint', applies_to: ['x'] },
          { applies_to: ['y'] },
          { command: 5, applies_to: ['z'] },
          'npm run build',
        ],
      },
    });
    const parsed = parseProcessRules(raw);
    expect(parsed).not.toBeNull();
    expect(parsed!.gates).toEqual({
      gate_tests: ['a/**'],
      gate_typecheck: null,
      gate_cargo_test: null,
      gate_cargo_fmt: null,
    });
    expect(Object.keys(parsed!.gates).sort()).toEqual([
      'gate_cargo_fmt',
      'gate_cargo_test',
      'gate_tests',
      'gate_typecheck',
    ]);
  });
});

describe('шаг 9.38: projectGlobMatch (п.4.7)', () => {
  it('7. таблица совпадений масок без учёта регистра и с нормализацией слэшей', () => {
    const cases: [string, string, boolean][] = [
      ['src/a.ts', 'src/**', true],
      ['src/a/b/c.ts', 'src/**', true],
      ['srcx/a.ts', 'src/**', false],
      ['x/src/a.ts', 'src/**', false],
      ['src-tauri/src/lib.rs', 'src-tauri/src/**/*.rs', true],
      ['src-tauri/src/a/b.rs', 'src-tauri/src/**/*.rs', true],
      ['src-tauri/tests/x.rs', 'src-tauri/src/**/*.rs', false],
      ['src/a.test.ts', '*.test.*', true],
      ['a.test.ts', '*.test.*', true],
      ['src/App.CSS', 'src/**/*.css', true],
      ['SRC/a.ts', 'src/**', true],
      ['src\\a.ts', 'src/**', true],
      ['src/a.ts', 'src/*', true],
      ['src/a/b.ts', 'src/*', false],
      ['scripts/aoi_auditxmjs', 'scripts/aoi_audit.mjs', false],
      ['src/a1.ts', 'src/a?.ts', true],
      ['src/a12.ts', 'src/a?.ts', false],
      ['src/a/b.ts', 'src/a?b.ts', false],
      ['src/a+b.ts', 'src/a+b.ts', true],
      ['src/aab.ts', 'src/a+b.ts', false],
    ];
    for (const [rel, glob, expected] of cases) {
      expect(projectGlobMatch(rel, glob), `${rel} vs ${glob}`).toBe(expected);
    }
  });
});

describe('шаг 9.38: checkProcess с processRules (п.4.8–4.19)', () => {
  it('8. без правил (processRules не передан и null) результат одинаков; запись src-tauri/src/a.rs → gate_typecheck missing', () => {
    const accesses = [mkWrite('src-tauri/src/a.rs', 1)];
    const withoutField = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
    });
    const withNull = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: null,
    });
    expect(withNull).toEqual(withoutField);
    expect(getCheck(withoutField, 'gate_typecheck').status).toBe('missing');
  });

  it('9. с RULES и записью только src-tauri/src/a.rs: TS-гейты na NA_RULES stepIdx null, cargo-гейты missing', () => {
    const rules = requireRules();
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('src-tauri/src/a.rs', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    for (const id of ['gate_typecheck', 'gate_build', 'gate_tests'] as const) {
      expect(getCheck(checks, id), id).toMatchObject({
        status: 'na',
        detail: NA_RULES,
        stepIdx: null,
      });
    }
    for (const id of ['gate_cargo_fmt', 'gate_cargo_clippy', 'gate_cargo_test'] as const) {
      expect(getCheck(checks, id).status, id).toBe('missing');
    }
  });

  it('10. с RULES и записью src-tauri/Cargo.toml: cargo test missing, fmt na NA_RULES; с запуском на шаге 5 — done stepIdx 5', () => {
    const rules = requireRules();
    const accesses = [mkWrite('src-tauri/Cargo.toml', 1)];
    const withoutCmd = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(withoutCmd, 'gate_cargo_test').status).toBe('missing');
    expect(getCheck(withoutCmd, 'gate_cargo_fmt')).toMatchObject({
      status: 'na',
      detail: NA_RULES,
    });

    const withCmd = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [mkGateCmd('cargo test --manifest-path src-tauri/Cargo.toml', 5)],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(withCmd, 'gate_cargo_test')).toMatchObject({
      status: 'done',
      stepIdx: 5,
    });
  });

  it('11. с RULES и записью package.json: typecheck/build/tests missing; без правил typecheck na «Код не менялся»', () => {
    const rules = requireRules();
    const accesses = [mkWrite('package.json', 1)];
    const withRules = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    for (const id of ['gate_typecheck', 'gate_build', 'gate_tests'] as const) {
      expect(getCheck(withRules, id).status, id).toBe('missing');
    }

    const withoutRules = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
    });
    expect(getCheck(withoutRules, 'gate_typecheck')).toMatchObject({
      status: 'na',
      detail: 'Код не менялся',
    });
  });

  it('12. правила с пустым gates и записью src/a.ts → все шесть гейтов na NA_RULES', () => {
    const rules: ProcessRules = {
      mutationPaths: ['src/**'],
      mutationExclude: [],
      gates: {},
    };
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('src/a.ts', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    for (const id of [
      'gate_typecheck',
      'gate_build',
      'gate_tests',
      'gate_cargo_fmt',
      'gate_cargo_clippy',
      'gate_cargo_test',
    ] as const) {
      expect(getCheck(checks, id), id).toMatchObject({
        status: 'na',
        detail: NA_RULES,
      });
    }
  });

  it('13. правила с gate_typecheck: null и gate_cargo_test: null сохраняют прежнюю применимость и пояснения', () => {
    const rules: ProcessRules = {
      mutationPaths: ['src/**'],
      mutationExclude: [],
      gates: { gate_typecheck: null, gate_cargo_test: null },
    };
    const srcChecks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('src/a.ts', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(srcChecks, 'gate_typecheck').status).toBe('missing');
    expect(getCheck(srcChecks, 'gate_cargo_test')).toMatchObject({
      status: 'na',
      detail: 'Rust не менялся',
    });

    const docsChecks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('docs/a.md', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(docsChecks, 'gate_typecheck')).toMatchObject({
      status: 'na',
      detail: 'Код не менялся',
    });
  });

  it('14. с RULES: фильтрация файлов мутаций по mutationPaths / mutationExclude и отличие от «Файлы с логикой не менялись»', () => {
    const rules = requireRules();

    const filteredAll = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [
        mkWrite('scripts/check_roles.mjs', 1),
        mkWrite('src/a.d.ts', 2),
        mkWrite('src/b.test.ts', 3),
      ],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(filteredAll, 'mutations')).toMatchObject({
      status: 'na',
      detail: NA_RULES,
    });

    const partial = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        mkMutCmd('src/a.ts', 10, 1),
        mkMutCmd('src/a.ts', 11, 2),
        mkMutCmd('src/a.ts', 12, 3),
        mkMutCmd('src/a.ts', 13, 4),
      ],
      accesses: [mkWrite('scripts/check_roles.mjs', 1), mkWrite('src/a.ts', 2)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(partial, 'mutations')).toMatchObject({
      status: 'done',
      detail: 'src/a.ts: 4 из 4',
    });

    const noLogic = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('docs/x.md', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(noLogic, 'mutations')).toMatchObject({
      status: 'na',
      detail: 'Файлы с логикой не менялись',
    });
  });

  it('15. с RULES: освобождение Mutation-Exempt в успешном git commit и нормализация вариантов пути', () => {
    const rules = requireRules();
    const accesses = [mkWrite('src/App.css', 1), mkWrite('src/a.ts', 2)];
    const muts = [
      mkMutCmd('src/a.ts', 10, 1),
      mkMutCmd('src/a.ts', 11, 2),
      mkMutCmd('src/a.ts', 12, 3),
      mkMutCmd('src/a.ts', 13, 4),
    ];

    const mainChecks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        ...muts,
        mkCmd(
          'git add -A; git commit -m "s" -m "Mutation-Exempt: src/App.css — только стили"',
          20,
          0,
        ),
      ],
      accesses,
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(mainChecks, 'mutations')).toMatchObject({
      status: 'done',
      detail: 'src/a.ts: 4 из 4; Mutation-Exempt: src/app.css',
    });

    for (const variant of ['SRC/APP.CSS', 'src\\App.css', './src/App.css', 'src/App.css,']) {
      const checks = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [
          ...muts,
          mkCmd(
            `git add -A; git commit -m "s" -m "Mutation-Exempt: ${variant} — только стили"`,
            20,
            0,
          ),
        ],
        accesses,
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        processRules: rules,
      });
      expect(getCheck(checks, 'mutations'), variant).toMatchObject({
        status: 'done',
        detail: 'src/a.ts: 4 из 4; Mutation-Exempt: src/app.css',
      });
    }
  });

  it('16. трейлер Mutation-Exempt не засчитывается при неверной команде/коде выхода и игнорируется для незаписанного файла', () => {
    const rules = requireRules();
    const rejectedCases: [string, CommandRecord][] = [
      [
        'git commit exit 1',
        mkCmd('git commit -m "s" -m "Mutation-Exempt: src/App.css"', 10, 1),
      ],
      [
        'git commit exit null',
        mkCmd('git commit -m "s" -m "Mutation-Exempt: src/App.css"', 10, null),
      ],
      ['echo exit 0', mkCmd('echo "Mutation-Exempt: src/App.css"', 10, 0)],
      [
        'Review-Exempt exit 0',
        mkCmd('git commit -m "Review-Exempt: src/App.css"', 10, 0),
      ],
    ];

    for (const [label, cmd] of rejectedCases) {
      const checks = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [cmd],
        accesses: [mkWrite('src/App.css', 1)],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        processRules: rules,
      });
      expect(getCheck(checks, 'mutations').status, label).toBe('missing');
    }

    const unwrittenChecks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        mkMutCmd('src/a.ts', 10, 1),
        mkMutCmd('src/a.ts', 11, 2),
        mkMutCmd('src/a.ts', 12, 3),
        mkMutCmd('src/a.ts', 13, 4),
        mkCmd('git commit -m "s" -m "Mutation-Exempt: src/b.ts"', 20, 0),
      ],
      accesses: [mkWrite('src/a.ts', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(unwrittenChecks, 'mutations')).toMatchObject({
      status: 'done',
      detail: 'src/a.ts: 4 из 4',
    });
  });

  it('17. с RULES: запись только src/App.css и коммит с трейлером → na с NA_RULES и Mutation-Exempt', () => {
    const rules = requireRules();
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [mkCmd('git commit -m "s" -m "Mutation-Exempt: src/App.css"', 10, 0)],
      accesses: [mkWrite('src/App.css', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(checks, 'mutations')).toMatchObject({
      status: 'na',
      detail: `${NA_RULES}; Mutation-Exempt: src/app.css`,
    });
  });

  it('18. порядок пояснения мутаций: выжившие до Mutation-Exempt', () => {
    const rules = requireRules();
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        mkMutCmd('src/a.ts', 10, 1, 'KILLED'),
        mkMutCmd('src/a.ts', 11, 2, 'KILLED'),
        mkMutCmd('src/a.ts', 12, 3, 'KILLED'),
        mkMutCmd('src/a.ts', 13, 4, 'KILLED'),
        mkMutCmd('src/a.ts', 14, 5, 'SURVIVED'),
        mkCmd('git commit -m "s" -m "Mutation-Exempt: src/App.css"', 20, 0),
      ],
      accesses: [mkWrite('src/a.ts', 1), mkWrite('src/App.css', 2)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(checks, 'mutations').detail).toBe(
      'src/a.ts: 5 из 4, выжило 1; Mutation-Exempt: src/app.css',
    );
  });

  it('19. с RULES: processAvailable: false и роль tester действуют поверх правил', () => {
    const rules = requireRules();

    const noEvidence = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('src/a.ts', 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: false,
      processRules: rules,
    });
    expect(noEvidence).toHaveLength(12);
    for (const c of noEvidence) {
      expect(c, c.id).toMatchObject({
        status: 'na',
        detail: 'В проекте нет scripts/evidence.mjs',
      });
    }

    const testerChecks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkWrite('src/a.ts', 1)],
      finalResponse: null,
      taskText: 'Роль: tester',
      processAvailable: true,
      processRules: rules,
    });
    expect(getCheck(testerChecks, 'gate_typecheck')).toMatchObject({
      status: 'na',
      detail: 'Роль tester: не требуется',
    });
  });
});

describe('шаг 9.38: CLI чтение scripts/evidence.config.json (п.4.20–4.21)', () => {
  it('20. CLI читает f:/W/scripts/evidence.config.json при наличии evidence.mjs и при --root f:/W//', () => {
    const files = {
      [EVIDENCE_PATH]: '// evidence',
      [RULES_PATH]: REAL_FIXTURE.rules_text,
    };

    const normal = runCli(['s.db', '--root', 'f:/W', '--format', 'json'], files);
    expect(normal.readPaths).toContain(RULES_PATH);
    expect(getCheck(normal.json.process!, 'gate_typecheck')).toMatchObject({
      status: 'na',
      detail: NA_RULES,
    });

    const trailing = runCli(['s.db', '--root', 'f:/W//', '--format', 'json'], files);
    expect(trailing.readPaths).toContain(RULES_PATH);
    expect(getCheck(trailing.json.process!, 'gate_typecheck')).toMatchObject({
      status: 'na',
      detail: NA_RULES,
    });
  });

  it('21. CLI не читает файл правил без evidence.mjs и с --no-process; без файла правил или при «не json» gate_typecheck missing', () => {
    const noEvidence = runCli(['s.db', '--root', 'f:/W', '--format', 'json'], {
      [RULES_PATH]: REAL_FIXTURE.rules_text,
    });
    expect(noEvidence.readPaths).not.toContain(RULES_PATH);

    const noRulesFile = runCli(['s.db', '--root', 'f:/W', '--format', 'json'], {
      [EVIDENCE_PATH]: '// evidence',
    });
    expect(getCheck(noRulesFile.json.process!, 'gate_typecheck').status).toBe('missing');

    const badJson = runCli(['s.db', '--root', 'f:/W', '--format', 'json'], {
      [EVIDENCE_PATH]: '// evidence',
      [RULES_PATH]: 'не json',
    });
    expect(getCheck(badJson.json.process!, 'gate_typecheck').status).toBe('missing');

    const noProcess = runCli(
      ['s.db', '--root', 'f:/W', '--no-process', '--format', 'json'],
      {
        [EVIDENCE_PATH]: '// evidence',
        [RULES_PATH]: REAL_FIXTURE.rules_text,
      },
    );
    expect(noProcess.readPaths).not.toContain(RULES_PATH);
  });
});

describe('шаг 9.38: документация VERIFIER_GUIDE.md (п.4.22)', () => {
  it('22. docs/VERIFIER_GUIDE.md содержит вставку п.2 дословно', () => {
    const expectedInsert =
      'это правила проекта AOI, в других проектах их нет. ' +
      'Если `scripts/evidence.mjs` есть и есть `scripts/evidence.config.json` (CLI и MCP читают его с диска), гейты и мутации проверяются по его правилам. ' +
      'Гейт нужен, если в сессии записан файл, подходящий под `applies_to` соответствующей команды из `verify.required_commands` или `suites` ' +
      '(команда относится к гейту по тем же правилам, что и запуск через evidence; у команды нет `applies_to` — как без файла правил); ' +
      'если команды для гейта в файле нет или записанные файлы под `applies_to` не подходят, гейт «не применимо» с пояснением «Не требуется по scripts/evidence.config.json». ' +
      'Мутации нужны только тем файлам с логикой, которые подходят под `verify.mutation_paths` и не подходят под `verify.mutation_exclude`, ' +
      'кроме файлов, освобождённых трейлером `Mutation-Exempt: <путь>` в успешной команде `git commit` этой сессии; ' +
      'освобождённые перечисляются в пояснении после `Mutation-Exempt:`. ' +
      'Маски — как в `verify_task` (маска без `/` ищется в любой папке, `**/` — любые папки, в том числе ни одной), регистр букв не учитывается. ' +
      'Если файл правил не читается как JSON или в нём нет `verify.mutation_paths`, действуют правила AOI по умолчанию.';
    expect(VERIFIER_GUIDE).toContain(expectedInsert);
  });
});
