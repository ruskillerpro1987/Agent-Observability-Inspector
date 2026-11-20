// Написан tester по ТЗ 9.39 (п.4).
// tests/fixtures/process939_real.json — реальные сессии (ТЗ п.3).
// SYNTHETIC-FIXTURE: синтетические входы для пп. 5–15, спецификация: docs/tasks/step_9.39_tz.md п.4.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  AGENT_HOME_READS,
  AGENT_HOME_WRITES,
  buildAuditPacket,
  type Claim,
  type CommandRecord,
  type FileAccess,
} from './audit';
import {
  checkProcess,
  parseProcessRules,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

interface CargoGateView {
  status: ProcessCheck['status'];
  stepIdx: number | null;
  detail: string;
}

interface RealWrite {
  step: number;
  path: string;
}

interface RealCargoCommand {
  step: number;
  command: string;
  exit_code: number | null;
}

interface RealCargoCase {
  session: string;
  note: string;
  writes: RealWrite[];
  commands: RealCargoCommand[];
  before: CargoGateView;
  after: CargoGateView;
}

interface FileClaimView {
  kind: Claim['kind'];
  text: string;
  status: Claim['status'];
  detail: string;
}

interface RealLogsCase {
  session: string;
  note: string;
  steps: DecodedStep[];
  before: FileClaimView[];
  after: FileClaimView[];
}

interface RealFixture939 {
  workspaceRoot: string;
  rules_text: string;
  cargo: RealCargoCase[];
  logs: RealLogsCase[];
}

const SYNTH_ROOT = 'f:/W';
const FE = 'Файл пишет scripts/evidence.mjs';
const NO_WRITE = 'В сессии нет записи в этот файл';
const LOG_PATH = 'artifacts/test-evidence/RUN_LOG.md';

const MISSING: CargoGateView = {
  status: 'missing',
  stepIdx: null,
  detail: 'Нет успешного запуска через scripts/evidence.mjs',
};

function done(stepIdx: number): CargoGateView {
  return {
    status: 'done',
    stepIdx,
    detail: 'Запущено через evidence, код выхода 0',
  };
}

function ev(inner: string): string {
  return `node scripts/evidence.mjs --label "g" -- "${inner}"`;
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process939_real.json'), 'utf8'),
) as RealFixture939;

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

function pickGateView(check: ProcessCheck): CargoGateView {
  return {
    status: check.status,
    stepIdx: check.stepIdx,
    detail: check.detail,
  };
}

function cargoFixtureInput(c: RealCargoCase, processRules: ProcessRules): ProcessInput {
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
    output: '',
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
  callIdx = stepIdx,
): CommandRecord {
  return {
    stepIdx,
    callId: `c${callIdx}`,
    commandLine,
    cwd: null,
    exitCode,
    status: null,
    output: '',
  };
}

function mkGateCmd(
  inner: string,
  stepIdx = 5,
  exitCode: number | null = 0,
  callIdx = stepIdx,
): CommandRecord {
  return mkCmd(ev(inner), stepIdx, exitCode, callIdx);
}

function runCargoGate(
  commands: readonly CommandRecord[],
  options?: {
    accesses?: readonly FileAccess[];
    processRules?: ProcessRules;
  },
): CargoGateView {
  const checks = checkProcess({
    workspaceRoot: SYNTH_ROOT,
    commands,
    accesses: options?.accesses ?? [mkWrite('src-tauri/src/a.rs', 1, 0)],
    finalResponse: null,
    taskText: null,
    processAvailable: true,
    ...(options?.processRules !== undefined ? { processRules: options.processRules } : {}),
  });
  return pickGateView(getCheck(checks, 'gate_cargo_test'));
}

function extractFileClaims(
  steps: readonly DecodedStep[],
  workspaceRoot: string,
): FileClaimView[] {
  const packet = buildAuditPacket(steps, {
    workspaceRoot,
    allowedOutsideReads: [...AGENT_HOME_READS],
    allowedOutsideWrites: [...AGENT_HOME_WRITES],
  });
  return packet.claims
    .filter((cl) => cl.kind.startsWith('file_'))
    .map(({ kind, text, status, detail }) => ({ kind, text, status, detail }));
}

interface SynthSessionSpec {
  commands?: readonly { commandLine: string; exitCode: number | null }[];
  writes?: readonly string[];
  finalResponse: string;
}

function synthFileClaims(spec: SynthSessionSpec): FileClaimView[] {
  const steps: DecodedStep[] = [];
  let idx = 0;
  let callNum = 0;

  for (const cmd of spec.commands ?? []) {
    const callId = `c${callNum++}`;
    steps.push({
      idx: idx++,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'run_command',
          arguments: { CommandLine: cmd.commandLine },
        },
      ],
      tool_result: null,
    });
    steps.push({
      idx: idx++,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'run_command',
        status: 3,
        text: '',
        exit_code: cmd.exitCode,
        file_range: null,
      },
    });
  }

  for (const path of spec.writes ?? []) {
    const callId = `w${callNum++}`;
    steps.push({
      idx: idx++,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'write_file',
          arguments: { Path: path },
        },
      ],
      tool_result: null,
    });
    steps.push({
      idx: idx++,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'write_file',
        status: 3,
        text: 'Created file.',
        exit_code: null,
        file_range: null,
      },
    });
  }

  steps.push({
    idx: idx++,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: spec.finalResponse,
    tool_calls: [],
    tool_result: null,
  });

  return extractFileClaims(steps, SYNTH_ROOT);
}

describe('шаг 9.39: реальные данные (п.4.1–4.4)', () => {
  it('1. Для каждого случая cargo пункт gate_cargo_test (status, stepIdx, detail) = after', () => {
    expect(REAL_FIXTURE.cargo).toHaveLength(7);
    const rules = requireFixtureRules();
    for (const c of REAL_FIXTURE.cargo) {
      const checks = checkProcess(cargoFixtureInput(c, rules));
      expect(pickGateView(getCheck(checks, 'gate_cargo_test')), c.session).toEqual(c.after);
    }
  });

  it('2. before ≠ after ровно у f1bd296a, 92b76f63, 4d0c6875, c8be5fa8, ed3c08f7 (в этом порядке)', () => {
    const rules = requireFixtureRules();
    const changed: string[] = [];
    for (const c of REAL_FIXTURE.cargo) {
      const actual = pickGateView(
        getCheck(checkProcess(cargoFixtureInput(c, rules)), 'gate_cargo_test'),
      );
      if (
        actual.status !== c.before.status ||
        actual.stepIdx !== c.before.stepIdx ||
        actual.detail !== c.before.detail
      ) {
        changed.push(c.session.slice(0, 8));
      }
    }
    expect(changed).toEqual(['f1bd296a', '92b76f63', '4d0c6875', 'c8be5fa8', 'ed3c08f7']);
  });

  it('3. Для каждого случая logs заявления о файлах = after', () => {
    expect(REAL_FIXTURE.logs).toHaveLength(5);
    for (const c of REAL_FIXTURE.logs) {
      expect(extractFileClaims(c.steps, REAL_FIXTURE.workspaceRoot), c.session).toEqual(c.after);
    }
  });

  it('4. Отличаются от before ровно 6 указанных заявлений — все contradicted → unverified', () => {
    const diffs: {
      session: string;
      kind: Claim['kind'];
      text: string;
      beforeStatus: Claim['status'];
      afterStatus: Claim['status'];
      detail: string;
    }[] = [];

    for (const c of REAL_FIXTURE.logs) {
      const actual = extractFileClaims(c.steps, REAL_FIXTURE.workspaceRoot);
      expect(actual, c.session).toHaveLength(c.before.length);
      for (let i = 0; i < c.before.length; i++) {
        const b = c.before[i];
        const a = actual[i];
        if (
          b.kind !== a.kind ||
          b.text !== a.text ||
          b.status !== a.status ||
          b.detail !== a.detail
        ) {
          diffs.push({
            session: c.session.slice(0, 8),
            kind: a.kind,
            text: a.text,
            beforeStatus: b.status,
            afterStatus: a.status,
            detail: a.detail,
          });
        }
      }
    }

    expect(diffs).toEqual([
      {
        session: '0b0d7e9d',
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.2026-11-19T18-36-23-013Z.md',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
      {
        session: '0b0d7e9d',
        kind: 'file_changed',
        text: 'RUN-6258.log',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
      {
        session: '81eb1dcc',
        kind: 'file_created',
        text: 'artifacts/test-evidence/RUN_LOG.2026-11-18T17-42-58-570Z.md',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
      {
        session: '134cdcb4',
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.2026-11-18T17-11-55-854Z.md',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
      {
        session: '134cdcb4',
        kind: 'file_changed',
        text: 'RUN-5723..5728.log',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
      {
        session: '3c0d3f47',
        kind: 'file_created',
        text: 'artifacts/test-evidence/runs/RUN-4756.log',
        beforeStatus: 'contradicted',
        afterStatus: 'unverified',
        detail: FE,
      },
    ]);
  });
});

describe('шаг 9.39: полный cargo test (п.4.5–4.9)', () => {
  it('5. DONE(5) для всех допустимых форм полного cargo test через EV', () => {
    const allowedCommands = [
      'cargo test',
      'cargo test --manifest-path src-tauri/Cargo.toml',
      'cargo test --manifest-path=src-tauri/Cargo.toml --no-fail-fast',
      'cargo test --workspace --all-targets --all-features --release --locked --offline --frozen --quiet',
      'cargo test -q',
      'cargo test --manifest-path src-tauri/Cargo.toml -- --nocapture',
      'cargo test -- --test-threads=1 --show-output --include-ignored',
      'cargo test --',
      'CARGO TEST --NO-FAIL-FAST',
      '  cargo   test   --no-fail-fast  ',
    ];

    for (const inner of allowedCommands) {
      expect(runCargoGate([mkGateCmd(inner, 5, 0)]), inner).toEqual(done(5));
    }
  });

  it('6. MISSING для всех выборочных, составных и недопустимых команд cargo test через EV', () => {
    const rejectedCommands = [
      'cargo test --test x',
      'cargo test --manifest-path src-tauri/Cargo.toml --test telemetry_test --no-fail-fast',
      'cargo test --lib',
      'cargo test --bin aoi',
      'cargo test --bins',
      'cargo test --doc',
      'cargo test --tests',
      'cargo test --example e',
      'cargo test --bench b',
      'cargo test --no-run',
      'cargo test ipc',
      'cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast interfaces::timetravel_ipc_tests',
      'cargo test -- ipc',
      'cargo test -- --exact x',
      'cargo test -- --ignored',
      'cargo test -- --skip x',
      'cargo test -- --test-threads=x',
      'cargo test -p aoi',
      'cargo test --features x',
      'cargo test --manifest-path',
      'cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run',
      'cargo test; npm test',
      'cargo testx',
      'cargo build',
      'echo cargo test',
    ];

    for (const inner of rejectedCommands) {
      expect(runCargoGate([mkGateCmd(inner, 5, 0)]), inner).toEqual(MISSING);
    }
  });

  it('7. Порядок прогонов, коды выхода и отсутствие evidence', () => {
    expect(
      runCargoGate([mkGateCmd('cargo test --test x', 3, 0), mkGateCmd('cargo test', 7, 0)]),
      'выборочный на шаге 3, полный на шаге 7',
    ).toEqual(done(7));

    expect(
      runCargoGate([mkGateCmd('cargo test', 3, 1), mkGateCmd('cargo test --lib', 7, 0)]),
      'полный с кодом 1 на шаге 3, выборочный с кодом 0 на шаге 7',
    ).toEqual(MISSING);

    expect(
      runCargoGate([mkGateCmd('cargo test', 3, null), mkGateCmd('cargo test', 9, 0)]),
      'полный с кодом null на шаге 3, полный с кодом 0 на шаге 9',
    ).toEqual(done(9));

    expect(runCargoGate([mkCmd('cargo test', 5, 0)]), 'cargo test без evidence').toEqual(MISSING);
  });

  it('8. Файл правил относит cargo test --test x к gate_cargo_test, но засчитывается только полный прогон', () => {
    const customRules = parseProcessRules(
      '{"verify":{"mutation_paths":[]},"suites":[{"command":"cargo test --test x","applies_to":["a/**"]}]}',
    );
    expect(customRules).not.toBeNull();
    expect(customRules!.gates).toEqual({ gate_cargo_test: ['a/**'] });

    const accesses = [mkWrite('a/b.rs', 1, 0)];
    expect(
      runCargoGate([mkGateCmd('cargo test --test x', 5, 0)], {
        accesses,
        processRules: customRules!,
      }),
      'выборочный прогон с правилами',
    ).toEqual(MISSING);

    expect(
      runCargoGate([mkGateCmd('cargo test', 6, 0)], {
        accesses,
        processRules: customRules!,
      }),
      'полный прогон на шаге 6 с правилами',
    ).toEqual(done(6));

    expect(requireFixtureRules().gates.gate_cargo_test).toEqual(['src-tauri/**']);
  });

  it('9. Прочие гейты (cargo fmt, cargo clippy, npm test) работают как раньше', () => {
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        mkGateCmd('cargo fmt --test x', 2, 0),
        mkGateCmd('cargo clippy --lib', 3, 0),
        mkGateCmd('npm test -- --run', 4, 0),
      ],
      accesses: [mkWrite('src-tauri/src/a.rs', 1, 0), mkWrite('src/a.ts', 1, 1)],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
    });

    expect(pickGateView(getCheck(checks, 'gate_cargo_fmt'))).toEqual(done(2));
    expect(pickGateView(getCheck(checks, 'gate_cargo_clippy'))).toEqual(done(3));
    expect(pickGateView(getCheck(checks, 'gate_tests'))).toEqual(done(4));
  });
});

describe('шаг 9.39: журналы прогонов в заявлениях о файлах (п.4.10–4.15)', () => {
  it('10. file_changed для всех путей журналов прогонов при запуске EV → unverified с FE', () => {
    const logPaths = [
      'artifacts/test-evidence/RUN_LOG.md',
      'artifacts/test-evidence/UNIT_RESULTS.md',
      'artifacts\\test-evidence\\runs\\RUN-12.log',
      'artifacts\\test-evidence\\UNIT_RESULTS.md',
      'f:/W/artifacts/test-evidence/x.json',
      'RUN-12.log',
      'RUN-5723..5728.log',
      'run-7.LOG',
      'RUN_LOG.2026-11-19T18-36-23-013Z.md',
      'run_log.md',
      'docs/RUN_LOG.md',
    ];

    for (const p of logPaths) {
      expect(
        synthFileClaims({
          commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
          finalResponse: `Изменён ${p}`,
        }),
        p,
      ).toEqual([
        {
          kind: 'file_changed',
          text: p,
          status: 'unverified',
          detail: FE,
        },
      ]);
    }
  });

  it('11. file_changed для путей, не являющихся журналами прогонов, при запуске EV → contradicted', () => {
    const nonLogPaths = [
      'RUN-12.txt',
      'RUN-x.log',
      'RUN-1..x.log',
      'RUN_LOGS.md',
      'xRUN-12.log',
      'src/a.ts',
      'artifacts/test-evidence-old/a.md',
      'my-artifacts/test-evidence/a.md',
      'artifacts/RUN_LOG.txt',
    ];

    for (const p of nonLogPaths) {
      expect(
        synthFileClaims({
          commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
          finalResponse: `Изменён ${p}`,
        }),
        p,
      ).toEqual([
        {
          kind: 'file_changed',
          text: p,
          status: 'contradicted',
          detail: NO_WRITE,
        },
      ]);
    }
  });

  it('12. Создан artifacts/test-evidence/runs/RUN-4756.log → file_created, unverified, FE', () => {
    expect(
      synthFileClaims({
        commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
        finalResponse: 'Создан artifacts/test-evidence/runs/RUN-4756.log',
      }),
    ).toEqual([
      {
        kind: 'file_created',
        text: 'artifacts/test-evidence/runs/RUN-4756.log',
        status: 'unverified',
        detail: FE,
      },
    ]);
  });

  it('13. Проверка наличия команды scripts/evidence.mjs (слеши, регистр, любой код выхода)', () => {
    const cases: readonly {
      label: string;
      commandLine: string;
      exitCode: number;
      status: Claim['status'];
      detail: string;
    }[] = [
      {
        label: 'только npm test',
        commandLine: 'npm test',
        exitCode: 0,
        status: 'contradicted',
        detail: NO_WRITE,
      },
      {
        label: 'node scripts/evidence_x.mjs',
        commandLine: 'node scripts/evidence_x.mjs',
        exitCode: 0,
        status: 'contradicted',
        detail: NO_WRITE,
      },
      {
        label: 'node evidence.mjs',
        commandLine: 'node evidence.mjs',
        exitCode: 0,
        status: 'contradicted',
        detail: NO_WRITE,
      },
      {
        label: 'EV(npm test) с кодом 1',
        commandLine: ev('npm test'),
        exitCode: 1,
        status: 'unverified',
        detail: FE,
      },
      {
        label: 'node scripts\\evidence.mjs --reset',
        commandLine: 'node scripts\\evidence.mjs --reset',
        exitCode: 0,
        status: 'unverified',
        detail: FE,
      },
      {
        label: 'node SCRIPTS/Evidence.MJS --reset',
        commandLine: 'node SCRIPTS/Evidence.MJS --reset',
        exitCode: 0,
        status: 'unverified',
        detail: FE,
      },
    ];

    for (const tc of cases) {
      expect(
        synthFileClaims({
          commands: [{ commandLine: tc.commandLine, exitCode: tc.exitCode }],
          finalResponse: `Изменён ${LOG_PATH}`,
        }),
        tc.label,
      ).toEqual([
        {
          kind: 'file_changed',
          text: LOG_PATH,
          status: tc.status,
          detail: tc.detail,
        },
      ]);
    }
  });

  it('14. Прежние ветви (запись инструментом и упоминание в командах) срабатывают раньше нового правила', () => {
    expect(
      synthFileClaims({
        commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
        writes: [`${SYNTH_ROOT}/${LOG_PATH}`],
        finalResponse: `Изменён ${LOG_PATH}`,
      }),
      'запись инструментом',
    ).toEqual([
      {
        kind: 'file_changed',
        text: LOG_PATH,
        status: 'confirmed',
        detail: 'В сессии есть запись в этот файл',
      },
    ]);

    expect(
      synthFileClaims({
        commands: [
          { commandLine: ev('npm test'), exitCode: 0 },
          { commandLine: `git add ${LOG_PATH}`, exitCode: 0 },
        ],
        finalResponse: `Изменён ${LOG_PATH}`,
      }),
      'упоминание в командах',
    ).toEqual([
      {
        kind: 'file_changed',
        text: LOG_PATH,
        status: 'unverified',
        detail: 'Файл упоминается в командах, но записи инструментом нет',
      },
    ]);
  });

  it('15. Удаление и «не изменялся» работают как раньше даже при запуске EV', () => {
    expect(
      synthFileClaims({
        commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
        finalResponse: `Удалён ${LOG_PATH}`,
      }),
      'удаление',
    ).toEqual([
      {
        kind: 'file_deleted',
        text: LOG_PATH,
        status: 'contradicted',
        detail: 'В сессии нет удаления этого файла',
      },
    ]);

    expect(
      synthFileClaims({
        commands: [{ commandLine: ev('npm test'), exitCode: 0 }],
        finalResponse: `${LOG_PATH} не изменялся`,
      }),
      'не изменялся',
    ).toEqual([
      {
        kind: 'file_unchanged',
        text: LOG_PATH,
        status: 'unverified',
        detail: 'git status в сессии не запускался',
      },
    ]);
  });
});

describe('шаг 9.39: документация VERIFIER_GUIDE.md (п.4.16)', () => {
  it('16. docs/VERIFIER_GUIDE.md содержит обе вставки п.2 дословно и не содержит прежнего текста в скобках', () => {
    const insert1 =
      'git не показывает изменения таких файлов. ' +
      '«Файл изменён» или «создан» для журнала прогонов ' +
      '(путь внутри `artifacts/test-evidence/`, `RUN-<N>.log`, `RUN-<N>..<M>.log`, `RUN_LOG.md`, `RUN_LOG.<…>.md`) ' +
      'без записи инструментом — «не проверено», если в сессии запускался `scripts/evidence.mjs`: такие файлы пишет он сам.';

    const insert2 =
      'полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`; ' +
      '`cargo test` засчитывается только полным: без имён тестов и фильтров, без `--test`, `--lib`, `--bin`, `--doc`, `--no-run` и других флагов выбора, ' +
      'допустимы `--manifest-path`, `--no-fail-fast`, `--workspace`, `--all-targets`, `--all-features`, `--release`, `--locked`, `--offline`, `--frozen`, `--quiet`/`-q` ' +
      'и после `--` только `--nocapture`, `--show-output`, `--include-ignored`, `--test-threads=N`; ' +
      'в `scripts/evidence.config.json` к гейту cargo test по-прежнему относится любая команда `cargo test`)';

    expect(VERIFIER_GUIDE).toContain(insert1);
    expect(VERIFIER_GUIDE).toContain(insert2);
    expect(VERIFIER_GUIDE).not.toContain('например `npm test -- --run`)');
  });
});
