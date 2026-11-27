import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.56 (§5.1 пп. 1–10).
// tests/fixtures/process956_real.json — реальные сессии (ТЗ §4).
// SYNTHETIC-FIXTURE: синтетические входы и временный git-репозиторий для проверок §§1.1–1.3 и §5.1 пп. 2–10, спецификация: docs/tasks/step_9.56_tz.md §§1, 5.1.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  buildAuditPacket,
  collectSessionCommits,
  type AuditConfig,
  type CommandRecord,
  type FileAccess,
} from './audit';
import { applySessionInputs, type SessionAuditInputs } from './auditCli';
import {
  ruleReaderFromFiles,
  type CommitInfo,
  type ProjectRuleFiles,
  type RuleReader,
} from './autoRules';
import {
  checkProcess,
  commitRole,
  parseProcessRules,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

interface CheckRow956 {
  id: ProcessCheck['id'];
  status: ProcessCheck['status'];
  severity: ProcessCheck['severity'];
  stepIdx: number | null;
  detail: string;
}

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

interface RealCommit {
  step: number;
  hash: string;
  message: string;
  files: string[];
}

interface RealCase956 {
  session: string;
  note: string;
  task_text: string | null;
  writes: RealWrite[];
  commands: RealCommand[];
  commits: RealCommit[];
  before: CheckRow956[];
  after: CheckRow956[];
}

interface RealFixture956 {
  workspaceRoot: string;
  rules_text: string;
  cases: RealCase956[];
}

const SYNTH_ROOT = 'f:/W';
const H1 = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const H1_SHORT = H1.slice(0, 8);
const VERIFY_CMD = 'node scripts/verify_task.mjs --base 2af74d2';
const CLI_SCRIPT = resolve(process.cwd(), 'scripts/aoi_audit.mjs');

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process956_real.json'), 'utf8'),
) as RealFixture956;

function requireFixtureRules(): ProcessRules {
  const parsed = parseProcessRules(REAL_FIXTURE.rules_text);
  expect(parsed).not.toBeNull();
  return parsed!;
}

function toCheckRows(checks: readonly ProcessCheck[]): CheckRow956[] {
  return checks.map((c) => ({
    id: c.id,
    status: c.status,
    severity: c.severity,
    stepIdx: c.stepIdx,
    detail: c.detail,
  }));
}

function getCheck(checks: readonly ProcessCheck[], id: ProcessCheck['id']): ProcessCheck {
  const found = checks.find((c) => c.id === id);
  if (!found) {
    throw new Error(`process check not found: ${id}`);
  }
  return found;
}

function fixtureInput(
  c: RealCase956,
  processRules: ProcessRules,
  commitsMode: 'commits' | 'empty' | 'omitted',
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
  const base: ProcessInput = {
    workspaceRoot: REAL_FIXTURE.workspaceRoot,
    commands,
    accesses,
    finalResponse: null,
    taskText: c.task_text,
    processAvailable: true,
    processRules,
  };
  if (commitsMode === 'commits') {
    base.sessionCommits = c.commits.map((cm) => ({
      stepIdx: cm.step,
      commit: { message: cm.message, files: cm.files },
    }));
  } else if (commitsMode === 'empty') {
    base.sessionCommits = [];
  }
  return base;
}

function mkAccess(
  pathOrRel: string,
  options?: {
    stepIdx?: number;
    kind?: FileAccess['kind'];
    inside?: boolean;
    callIdx?: number;
  },
): FileAccess {
  const stepIdx = options?.stepIdx ?? 5;
  const full = /^[a-zA-Z]:[\\/]/.test(pathOrRel) ? pathOrRel : `${SYNTH_ROOT}/${pathOrRel}`;
  const kind = options?.kind ?? 'write';
  return {
    stepIdx,
    callId: `${kind === 'write' ? 'w' : 'r'}${options?.callIdx ?? stepIdx}`,
    tool: kind === 'write' ? 'write_file' : 'read_file',
    kind,
    rawPath: full,
    path: full,
    inside: options?.inside ?? true,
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
  const stepIdx = options?.stepIdx ?? 10;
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

function mkMutCmd(
  file: string,
  mutNum: number,
  stepIdx: number,
  verdict: 'KILLED' | 'SURVIVED' = 'KILLED',
): CommandRecord {
  return mkCmd(
    `node scripts/mutation_check.mjs --file ${file} --find "a" --replace "b" --label "m${mutNum}" -- "npm test"`,
    {
      stepIdx,
      output: `[mutation] MUT-${String(mutNum).padStart(3, '0')}: ${verdict} (тест поймал мутацию: 1 из 5 failed)`,
    },
  );
}

function mkCallStep(
  idx: number,
  callId: string,
  toolName: string,
  args: Record<string, unknown>,
): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [{ call_id: callId, tool_name: toolName, arguments: args }],
    tool_result: null,
  };
}

function mkResultStep(
  idx: number,
  callId: string,
  toolName: string,
  text: string,
  exitCode: number | null = 0,
): DecodedStep {
  return {
    idx,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: {
      call_id: callId,
      tool_name: toolName,
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  };
}

describe('шаг 9.56: реальные данные tests/fixtures/process956_real.json (§5.1.1)', () => {
  it('1.1. Для всех 6 случаев checkProcess с sessionCommits даёт after целиком', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(6);
    const rules = requireFixtureRules();
    for (const c of REAL_FIXTURE.cases) {
      const actual = toCheckRows(checkProcess(fixtureInput(c, rules, 'commits')));
      expect(actual, `${c.session.slice(0, 8)} (with commits): ${c.note}`).toEqual(c.after);
    }
  });

  it('1.2. Без sessionCommits и с пустым sessionCommits checkProcess даёт before целиком; меняются ровно 3 случая', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(6);
    const rules = requireFixtureRules();
    const changed: string[] = [];
    const unchanged: string[] = [];

    for (const c of REAL_FIXTURE.cases) {
      const short = c.session.slice(0, 8);
      const withoutCommits = toCheckRows(checkProcess(fixtureInput(c, rules, 'omitted')));
      const withEmpty = toCheckRows(checkProcess(fixtureInput(c, rules, 'empty')));
      expect(withoutCommits, `${short} (omitted)`).toEqual(c.before);
      expect(withEmpty, `${short} (empty)`).toEqual(c.before);
      if (JSON.stringify(c.before) !== JSON.stringify(c.after)) {
        changed.push(short);
      } else {
        unchanged.push(short);
      }
    }

    expect(changed).toEqual(['aa328063', '22186a20', '18403341']);
    expect(unchanged).toEqual(['b9573761', 'e29bdd94', '094db1ca']);
  });
});

describe('шаг 9.56: commitRole (§5.1.2)', () => {
  it('2.1. Берёт последний трейлер, приводит к нижнему регистру, допускает табуляции и пробелы по краям значения', () => {
    expect(commitRole('feat: x\n\nRole: builder\n')).toBe('builder');
    expect(commitRole('test: x\n\nRole: TESTER')).toBe('tester');
    expect(commitRole('chore: x\n\nRole: OrChEsTrAtOr')).toBe('orchestrator');
    expect(commitRole('docs: x\n\nRole:\tAuDiToR \t \r\n')).toBe('auditor');
    expect(commitRole('Role:   Reviewer\t\t')).toBe('reviewer');
    expect(commitRole('msg\n\nRole: tester\nRole: builder\n')).toBe('builder');
    expect(commitRole('Role: builder\n\nRole: orchestrator\nтекст после')).toBe('orchestrator');
    expect(commitRole('Role: tester\nRole: a b\n  Role: builder\nXRole: auditor')).toBe('tester');
  });

  it('2.2. Нет трейлера, отступ, XRole:, два слова, пустое значение, пустая строка → null', () => {
    const negatives: readonly { label: string; msg: string }[] = [
      { label: 'пустая строка', msg: '' },
      { label: 'нет трейлера', msg: 'feat: simple commit\n\nbody text' },
      { label: 'отступ пробелом', msg: 'feat: x\n\n Role: builder' },
      { label: 'отступ двумя пробелами', msg: '  Role: tester' },
      { label: 'отступ табуляцией', msg: '\tRole: auditor' },
      { label: 'префикс XRole:', msg: 'XRole: builder' },
      { label: 'префикс MyRole:', msg: 'MyRole: tester' },
      { label: 'два слова', msg: 'Role: a b' },
      { label: 'два слова с табуляцией', msg: 'Role: tester\textra' },
      { label: 'пустое значение без пробела', msg: 'Role:' },
      { label: 'пустое значение с пробелами и табом', msg: 'Role:   \t  ' },
      { label: 'не в начале строки', msg: 'feat: Role: builder' },
    ];
    for (const tc of negatives) {
      expect(commitRole(tc.msg), tc.label).toBeNull();
    }
  });
});

describe('шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3)', () => {
  it('3.1. Коммит без Role с src/App.css при пустых записях → TS/мутации/capture/verify/ui не na, cargo — na', () => {
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 10, commit: { message: 'fix: styles', files: ['src/App.css'] } },
      ],
    });

    for (const id of [
      'gate_typecheck',
      'gate_build',
      'gate_tests',
      'capture_evidence',
      'verify_task',
      'ui_measure',
    ] as const) {
      expect(getCheck(checks, id).status, id).toBe('missing');
    }
    expect(getCheck(checks, 'mutations')).toMatchObject({
      status: 'missing',
      severity: 'error',
      detail: 'src/app.css: 0 из 4',
    });
    for (const id of ['gate_cargo_fmt', 'gate_cargo_clippy', 'gate_cargo_test'] as const) {
      expect(getCheck(checks, id).status, id).toBe('na');
    }
  });

  it('3.2. Коммиты tester / orchestrator / auditor в любом регистре пропускаются; builder и прочие роли учитываются', () => {
    const baseline = toCheckRows(
      checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
      }),
    );

    const skippedRoles = [
      'tester',
      'TESTER',
      'Tester',
      'orchestrator',
      'ORCHESTRATOR',
      'Orchestrator',
      'auditor',
      'AUDITOR',
      'Auditor',
    ];
    for (const role of skippedRoles) {
      const checks = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        sessionCommits: [
          {
            stepIdx: 10,
            commit: {
              message: `chore: skip\n\nRole: ${role}\n`,
              files: ['src/App.css', 'src-tauri/src/lib.rs'],
            },
          },
        ],
      });
      expect(toCheckRows(checks), `Role: ${role}`).toEqual(baseline);
    }

    for (const role of ['builder', 'BUILDER', 'reviewer', 'developer']) {
      const checks = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        sessionCommits: [
          {
            stepIdx: 10,
            commit: {
              message: `feat: code\n\nRole: ${role}`,
              files: ['src/a.ts'],
            },
          },
        ],
      });
      expect(getCheck(checks, 'gate_tests').status, `Role: ${role}`).toBe('missing');
      expect(getCheck(checks, 'mutations'), `Role: ${role}`).toMatchObject({
        status: 'missing',
        detail: 'src/a.ts: 0 из 4',
      });
    }
  });

  it('3.3. Коммит null и не-код (artifacts/**, docs/**, *.md) пропускаются; пути нормализуются (trim, \\ → /, lower), пустые строки игнорируются', () => {
    const baseline = toCheckRows(
      checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
      }),
    );

    const onlyNullAndNonCode = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 5, commit: null },
        {
          stepIdx: 10,
          commit: {
            message: 'docs: evidence\n\nRole: builder',
            files: [
              'artifacts/test-evidence/RUN_LOG.md',
              'artifacts/test-evidence/tmp.ts',
              'docs/VERIFIER_GUIDE.md',
              'README.md',
              'PROJECT_STATE.md',
              '',
              '   ',
              '\t',
            ],
          },
        },
      ],
    });
    expect(toCheckRows(onlyNullAndNonCode)).toEqual(baseline);

    const normalized = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: style\n\nRole: builder',
            files: ['', '   ', '  SRC\\UI\\App.CSS \t', 'src/ui/app.css'],
          },
        },
        {
          stepIdx: 12,
          commit: {
            message: 'feat: dup\n\nRole: builder',
            files: ['SRC/UI/APP.CSS', 'src\\extra.ts'],
          },
        },
      ],
    });
    expect(getCheck(normalized, 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src/ui/app.css: 0 из 4; src/extra.ts: 0 из 4',
    });
    expect(getCheck(normalized, 'ui_measure').status).toBe('missing');
  });
});

describe('шаг 9.56: мутации по файлам коммитов (§5.1.4)', () => {
  it('4.1. Логика записана инструментом + коммит с ней и другими (.ts, .rs) → мутации только по записанной инструментом, cargo-гейты нужны', () => {
    const checksMissing = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkAccess('src/toolLogic.ts', { stepIdx: 5 })],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: mixed\n\nRole: builder',
            files: ['src/toolLogic.ts', 'src/otherLogic.ts', 'src-tauri/src/lib.rs'],
          },
        },
      ],
    });
    expect(getCheck(checksMissing, 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src/toollogic.ts: 0 из 4',
    });
    expect(getCheck(checksMissing, 'gate_cargo_fmt').status).toBe('missing');
    expect(getCheck(checksMissing, 'gate_cargo_clippy').status).toBe('missing');
    expect(getCheck(checksMissing, 'gate_cargo_test').status).toBe('missing');

    const checksDone = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [
        mkMutCmd('src/toolLogic.ts', 1, 12),
        mkMutCmd('src/toolLogic.ts', 2, 13),
        mkMutCmd('src/toolLogic.ts', 3, 14),
        mkMutCmd('src/toolLogic.ts', 4, 15),
      ],
      accesses: [mkAccess('src/toolLogic.ts', { stepIdx: 5 })],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: mixed\n\nRole: builder',
            files: ['src/toolLogic.ts', 'src/otherLogic.ts', 'src-tauri/src/lib.rs'],
          },
        },
      ],
    });
    expect(getCheck(checksDone, 'mutations')).toMatchObject({
      status: 'done',
      detail: 'src/toollogic.ts: 4 из 4',
    });
  });

  it('4.2. Логики инструментами нет (только тест) → мутации по логике коммитов в порядке первого появления; тесты из коммитов мутаций не требуют', () => {
    const withLogicCommits = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [mkAccess('src/only.test.ts', { stepIdx: 5 })],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: c1\n\nRole: builder',
            files: ['src/b.ts', 'src/c.test.ts', 'tests/t.ts', 'src/a.ts'],
          },
        },
        {
          stepIdx: 15,
          commit: {
            message: 'feat: c2\n\nRole: builder',
            files: ['src/a.ts', 'src/d.ts', 'src-tauri/tests/r_test.rs'],
          },
        },
      ],
    });
    expect(getCheck(withLogicCommits, 'mutations')).toMatchObject({
      status: 'missing',
      severity: 'error',
      detail: 'src/b.ts: 0 из 4; src/a.ts: 0 из 4; src/d.ts: 0 из 4',
    });

    const onlyTestsInCommits = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'test: without role',
            files: ['src/x.test.ts', 'tests/y.ts', 'src-tauri/tests/z_test.rs'],
          },
        },
      ],
    });
    expect(getCheck(onlyTestsInCommits, 'mutations')).toMatchObject({
      status: 'na',
      detail: 'Файлы с логикой не менялись',
    });
    expect(getCheck(onlyTestsInCommits, 'gate_tests').status).toBe('missing');
  });
});

describe('шаг 9.56: шаг записи файла коммита для verify_task (§5.1.5)', () => {
  const okLine = '✔ Мутации [src/a.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4)';

  it('5.1. Два коммита с файлом: verify_task между ними и на шаге второго не засчитан, после обоих засчитан; порядок во входе не важен', () => {
    const c10 = { stepIdx: 10, commit: { message: 'feat: 1\n\nRole: builder', files: ['src/a.ts'] } };
    const c20 = { stepIdx: 20, commit: { message: 'feat: 2\n\nRole: builder', files: ['src/a.ts'] } };

    for (const [label, commits] of [
      ['по возрастанию [10, 20]', [c10, c20]],
      ['в обратном порядке [20, 10]', [c20, c10]],
    ] as const) {
      const between = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 15, output: okLine })],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        sessionCommits: commits,
      });
      expect(getCheck(between, 'mutations'), `${label}, verify между коммитами`).toMatchObject({
        status: 'missing',
        detail: 'src/a.ts: 0 из 4',
      });

      const sameStep = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 20, output: okLine })],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        sessionCommits: commits,
      });
      expect(getCheck(sameStep, 'mutations'), `${label}, verify на шаге 20`).toMatchObject({
        status: 'missing',
        detail: 'src/a.ts: 0 из 4',
      });

      const afterBoth = checkProcess({
        workspaceRoot: SYNTH_ROOT,
        commands: [mkCmd(VERIFY_CMD, { stepIdx: 25, output: okLine })],
        accesses: [],
        finalResponse: null,
        taskText: null,
        processAvailable: true,
        sessionCommits: commits,
      });
      expect(getCheck(afterBoth, 'mutations'), `${label}, verify после обоих`).toMatchObject({
        status: 'done',
        stepIdx: 25,
        detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 25)',
      });
    }
  });

  it('5.2. Файл записан инструментом (шаг 5) и потом закоммичен (шаг 20) → коммит не сдвигает шаг записи', () => {
    const afterToolBeforeCommit = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [mkCmd(VERIFY_CMD, { stepIdx: 15, output: okLine })],
      accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 20, commit: { message: 'feat: commit\n\nRole: builder', files: ['src/a.ts'] } },
      ],
    });
    expect(getCheck(afterToolBeforeCommit, 'mutations')).toMatchObject({
      status: 'done',
      stepIdx: 15,
      detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 15)',
    });

    const beforeTool = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [mkCmd(VERIFY_CMD, { stepIdx: 4, output: okLine })],
      accesses: [mkAccess('src/a.ts', { stepIdx: 5 })],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 20, commit: { message: 'feat: commit\n\nRole: builder', files: ['src/a.ts'] } },
      ],
    });
    expect(getCheck(beforeTool, 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src/a.ts: 0 из 4',
    });
  });
});

describe('шаг 9.56: правила проекта, hash_check и processAvailable (§5.1.6)', () => {
  it('6.1. Коммит только src-tauri/src/*.rs с правилами проекта → TS-гейты не требуются, cargo и мутации нужны', () => {
    const rules = requireFixtureRules();
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: true,
      processRules: rules,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: rust only\n\nRole: builder',
            files: ['src-tauri/src/interfaces/ipc_commands.rs'],
          },
        },
      ],
    });

    for (const id of ['gate_typecheck', 'gate_build', 'gate_tests'] as const) {
      expect(getCheck(checks, id), id).toMatchObject({
        status: 'na',
        detail: 'Не требуется по scripts/evidence.config.json',
      });
    }
    for (const id of [
      'gate_cargo_fmt',
      'gate_cargo_clippy',
      'gate_cargo_test',
      'capture_evidence',
      'verify_task',
    ] as const) {
      expect(getCheck(checks, id).status, id).toBe('missing');
    }
    expect(getCheck(checks, 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src-tauri/src/interfaces/ipc_commands.rs: 0 из 4',
    });
    expect(getCheck(checks, 'ui_measure').status).toBe('na');
  });

  it('6.2. Сверка хешей не меняется от коммитов: коммит до сверки не двигает первую запись, файл из коммита не «свой»', () => {
    const commitBeforeHashCheck = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      taskText: `Сверь ${H1} docs/tasks/tz.md`,
      accesses: [mkAccess('src/a.ts', { stepIdx: 10 })],
      commands: [mkCmd('Get-FileHash docs/tasks/tz.md', { stepIdx: 5, output: H1 })],
      finalResponse: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 2, commit: { message: 'feat: early\n\nRole: builder', files: ['src/early.ts'] } },
      ],
    });
    expect(getCheck(commitBeforeHashCheck, 'hash_check')).toMatchObject({
      status: 'done',
      stepIdx: 5,
      detail: 'Сверено хешей: 1',
    });

    const fileOnlyInCommitNotOwn = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      taskText: `${H1} src/App.css`,
      accesses: [mkAccess('src/other.ts', { stepIdx: 5 })],
      commands: [mkCmd('Get-FileHash src/App.css', { stepIdx: 12, output: H1 })],
      finalResponse: null,
      processAvailable: true,
      sessionCommits: [
        { stepIdx: 8, commit: { message: 'feat: css\n\nRole: builder', files: ['src/App.css'] } },
      ],
    });
    expect(getCheck(fileOnlyInCommitNotOwn, 'hash_check')).toMatchObject({
      status: 'missing',
      stepIdx: null,
      detail: `Нет сверки до первой записи в проект: ${H1_SHORT}`,
    });
  });

  it('6.3. Без scripts/evidence.mjs (processAvailable: false) — все пункты na даже при коммитах кода', () => {
    const checks = checkProcess({
      workspaceRoot: SYNTH_ROOT,
      commands: [],
      accesses: [],
      finalResponse: null,
      taskText: null,
      processAvailable: false,
      sessionCommits: [
        {
          stepIdx: 10,
          commit: {
            message: 'feat: all\n\nRole: builder',
            files: ['src/App.css', 'src-tauri/src/lib.rs'],
          },
        },
      ],
    });
    expect(checks).toHaveLength(12);
    for (const c of checks) {
      expect(c.status, c.id).toBe('na');
      expect(c.stepIdx, c.id).toBeNull();
      expect(c.detail, c.id).toBe('В проекте нет scripts/evidence.mjs');
    }
  });
});

describe('шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8)', () => {
  it('7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits', () => {
    const steps: DecodedStep[] = [
      // Шаги намеренно не по порядку idx
      mkResultStep(20, 'c-dup-late', 'run_command', '[main a1b2c3d] late duplicate\n'),
      mkCallStep(2, 'c-run-by-call', 'run_command', { CommandLine: 'git commit -m first' }),
      mkResultStep(
        3,
        'c-run-by-call',
        '',
        '\x1b[32m[release/v1.2-rc.1 a1b2c3d]\x1b[0m \x1b[1mfirst commit   \x1b[0m\r\n',
      ),
      mkCallStep(5, 'c-status-by-call', 'command_status', { CommandId: 'id1' }),
      mkResultStep(6, 'c-status-by-call', '', '[feat/step-9.56 1234567890ab] from status call\n'),
      mkResultStep(8, 'c-status-direct', 'command_status', '[hotfix/a.b-1 fedcba9] direct status\n'),
      mkCallStep(9, 'c-read', 'read_file', { Path: 'f:/W/a.txt' }),
      mkResultStep(10, 'c-read', '', '[main 9999999] fake from read_file by call\n'),
      mkResultStep(11, 'c-write', 'write_file', '[main 8888888] fake from write_file\n'),
      mkResultStep(12, 'c-grep', 'grep_search', '[main 7777777] fake from grep_search\n'),
      mkResultStep(13, 'c-mcp', 'call_mcp_tool', '[main 6666666] fake from mcp\n'),
      mkResultStep(
        15,
        'c-multi',
        'run_command',
        '[main a1b2c3d] duplicate in multi\n[dev/x.y-2 00112233445566778899aabbccddeeff00112233] full 40 hex\n',
      ),
    ];

    const expected = [
      {
        stepIdx: 3,
        hash: 'a1b2c3d',
        branch: 'release/v1.2-rc.1',
        message: 'first commit',
      },
      {
        stepIdx: 6,
        hash: '1234567890ab',
        branch: 'feat/step-9.56',
        message: 'from status call',
      },
      {
        stepIdx: 8,
        hash: 'fedcba9',
        branch: 'hotfix/a.b-1',
        message: 'direct status',
      },
      {
        stepIdx: 15,
        hash: '00112233445566778899aabbccddeeff00112233',
        branch: 'dev/x.y-2',
        message: 'full 40 hex',
      },
    ];

    expect(collectSessionCommits(steps)).toEqual(expected);
    const packet = buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT });
    expect(packet.commits).toEqual(expected);
  });

  it('8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага', () => {
    const steps: DecodedStep[] = [
      mkCallStep(1, 'c1', 'run_command', { CommandLine: 'git commit -m one' }),
      mkResultStep(2, 'c1', 'run_command', '[main aaaa111] feat: one\n'),
      mkCallStep(3, 'c2', 'run_command', { CommandLine: 'git commit -m two' }),
      mkResultStep(4, 'c2', 'run_command', '[main bbbb222] docs: two\n'),
      mkCallStep(5, 'c3', 'run_command', { CommandLine: 'echo [main aaaa111] repeat' }),
      mkResultStep(6, 'c3', 'run_command', '[main aaaa111] feat: one\n'),
    ];

    const callsOff: string[] = [];
    const packetOff = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: false,
      processAvailable: true,
      commitFilesReader: (hash) => {
        callsOff.push(hash);
        return { message: 'feat\n\nRole: builder', files: ['src/x.ts'] };
      },
    });
    expect(callsOff).toEqual([]);
    expect(packetOff.process).toBeNull();

    const callsOn: string[] = [];
    const packetOn = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: true,
      commitFilesReader: (hash) => {
        callsOn.push(hash);
        if (hash === 'aaaa111') {
          return { message: 'feat: one\n\nRole: builder', files: ['src/x.ts'] };
        }
        return null;
      },
    });
    expect(callsOn).toEqual(['aaaa111', 'bbbb222']);
    expect(packetOn.process).not.toBeNull();
    expect(getCheck(packetOn.process!, 'mutations')).toMatchObject({
      status: 'missing',
      detail: 'src/x.ts: 0 из 4',
    });
    expect(getCheck(packetOn.process!, 'gate_tests').status).toBe('missing');

    const packetNoReader = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: true,
    });
    const packetNullReader = buildAuditPacket(steps, {
      workspaceRoot: SYNTH_ROOT,
      processChecks: true,
      processAvailable: true,
      commitFilesReader: null,
    });
    expect(getCheck(packetNoReader.process!, 'mutations').status).toBe('na');
    expect(getCheck(packetNoReader.process!, 'gate_tests').status).toBe('na');
    expect(packetNullReader.process).toEqual(packetNoReader.process);
    expect(packetOn.counts.errors).toBeGreaterThan(packetNoReader.counts.errors);
  });
});

describe('шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9)', () => {
  const ROOT = 'f:/AI/Proj';
  const FILES: ProjectRuleFiles = {
    home_dir: null,
    files: [{ path: `${ROOT}/scripts/evidence.mjs`, text: '// ev' }],
    dirs: [],
  };

  it('9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет', () => {
    expect(ruleReaderFromFiles(FILES).commitFiles).toBeUndefined();
    expect(ruleReaderFromFiles(FILES, undefined).commitFiles).toBeUndefined();
    expect(ruleReaderFromFiles(FILES, null).commitFiles).toBeUndefined();

    const original: CommitInfo = { message: 'feat: x\n\nRole: builder', files: ['src/a.ts'] };
    const commits = new Map<string, CommitInfo | null>([
      ['abc1234', original],
      ['def5678', null],
    ]);
    const reader = ruleReaderFromFiles(FILES, commits);
    expect(typeof reader.commitFiles).toBe('function');

    const got1 = reader.commitFiles!('x:/any/other/root', 'abc1234');
    expect(got1).toEqual({ message: 'feat: x\n\nRole: builder', files: ['src/a.ts'] });
    // Изменение ответа не меняет исходные данные и повторный вызов
    got1!.files.push('src/mutated.ts');
    got1!.message = 'changed';
    expect(original).toEqual({ message: 'feat: x\n\nRole: builder', files: ['src/a.ts'] });
    expect(reader.commitFiles!('', 'abc1234')).toEqual({
      message: 'feat: x\n\nRole: builder',
      files: ['src/a.ts'],
    });

    expect(reader.commitFiles!(ROOT, 'def5678')).toBeNull();
    expect(reader.commitFiles!(ROOT, '0000000')).toBeNull();

    const emptyCommitsReader = ruleReaderFromFiles(FILES, new Map());
    expect(typeof emptyCommitsReader.commitFiles).toBe('function');
    expect(emptyCommitsReader.commitFiles!(ROOT, 'abc1234')).toBeNull();
  });

  it('9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит', () => {
    const commitSpy = vi.fn<(root: string, hash: string) => CommitInfo | null>((_r, h) =>
      h === 'abc1234' ? { message: 'm', files: ['src/a.ts'] } : null,
    );
    const readerWithCommits: RuleReader = {
      ...ruleReaderFromFiles(FILES),
      commitFiles: commitSpy,
    };

    const makeInputs = (over: Partial<SessionAuditInputs> = {}): SessionAuditInputs => ({
      ruleReader: readerWithCommits,
      sessionRules: null,
      trajectoryType: 4,
      parentCascadeId: null,
      ...over,
    });

    for (const rawRoot of [ROOT, `${ROOT}/`, `${ROOT}\\`, `${ROOT}//\\`]) {
      commitSpy.mockClear();
      const cfg: AuditConfig = { workspaceRoot: rawRoot, processChecks: true };
      applySessionInputs(cfg, rawRoot, { autoRules: false, process: true }, makeInputs());
      expect(typeof cfg.commitFilesReader, rawRoot).toBe('function');
      expect(cfg.commitFilesReader!('abc1234')).toEqual({ message: 'm', files: ['src/a.ts'] });
      expect(commitSpy.mock.calls).toEqual([[ROOT, 'abc1234']]);
    }

    const cfgProcessOff: AuditConfig = { workspaceRoot: ROOT, processChecks: false };
    applySessionInputs(cfgProcessOff, ROOT, { autoRules: false, process: false }, makeInputs());
    expect(cfgProcessOff.commitFilesReader).toBeUndefined();

    const cfgNoMethod: AuditConfig = { workspaceRoot: ROOT, processChecks: true };
    applySessionInputs(
      cfgNoMethod,
      ROOT,
      { autoRules: false, process: true },
      makeInputs({ ruleReader: ruleReaderFromFiles(FILES) }),
    );
    expect(cfgNoMethod.commitFilesReader).toBeUndefined();

    const cfgNoReader: AuditConfig = { workspaceRoot: ROOT, processChecks: true };
    applySessionInputs(
      cfgNoReader,
      ROOT,
      { autoRules: false, process: true },
      makeInputs({ ruleReader: null }),
    );
    expect(cfgNoReader.commitFilesReader).toBeUndefined();
  });
});

describe('шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10)', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'aoi-commits956-'));
  afterAll(() => rmSync(tmp, { recursive: true, force: true }));

  const repoDir = join(tmp, 'repo');
  mkdirSync(repoDir, { recursive: true });

  const git = (args: string[]): string => {
    const r = spawnSync('git', ['-C', repoDir, ...args], {
      encoding: 'utf8',
      timeout: 30_000,
    });
    if (r.error || r.status !== 0) {
      throw new Error(
        `git ${args.join(' ')} failed: status=${r.status} err=${r.error?.message ?? ''} stderr=${r.stderr}`,
      );
    }
    return r.stdout.trim();
  };

  const writeRepoFile = (rel: string, text: string): void => {
    const full = join(repoDir, rel);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text, 'utf8');
  };

  git(['init']);
  git(['config', 'user.email', 'tester@example.com']);
  git(['config', 'user.name', 'Tester']);
  git(['config', 'commit.gpgsign', 'false']);

  writeRepoFile('scripts/evidence.mjs', '// evidence stub\n');
  git(['add', 'scripts/evidence.mjs']);
  git(['commit', '-m', 'chore: init repo']);

  writeRepoFile('src/a.ts', 'export const answer = 42;\n');
  git(['add', 'src/a.ts']);
  git(['commit', '-m', 'feat: add a', '-m', 'Role: builder']);
  const builderHash = git(['rev-parse', '--short', 'HEAD']);

  writeRepoFile('src/b.ts', 'export const ignored = 1;\n');
  git(['add', 'src/b.ts']);
  git(['commit', '-m', 'test: tester commit', '-m', 'Role: tester']);
  const testerHash = git(['rev-parse', '--short', 'HEAD']);

  const runSteps = (name: string, commitLine: string) => {
    const stepsPath = join(tmp, name);
    const steps: DecodedStep[] = [
      mkCallStep(1, 'c1', 'run_command', { CommandLine: 'git commit' }),
      mkResultStep(2, 'c1', 'run_command', `${commitLine}\n`),
    ];
    writeFileSync(stepsPath, JSON.stringify(steps), 'utf8');
    const r = spawnSync(
      process.execPath,
      [CLI_SCRIPT, '--steps-json', stepsPath, '--root', repoDir, '--format', 'json'],
      { encoding: 'utf8', timeout: 60_000, maxBuffer: 1 << 28 },
    );
    return {
      code: r.status,
      err: r.stderr,
      json: JSON.parse(r.stdout) as { process: ProcessCheck[] },
    };
  };

  it('10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4', () => {
    const res = runSteps('steps-builder.json', `[main ${builderHash}] feat: add a`);
    expect(res.err).toBe('');
    expect(res.code).toBe(2);
    expect(getCheck(res.json.process, 'gate_tests').status).toBe('missing');
    expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('missing');
    expect(getCheck(res.json.process, 'gate_build').status).toBe('missing');
    expect(getCheck(res.json.process, 'capture_evidence').status).toBe('missing');
    expect(getCheck(res.json.process, 'verify_task').status).toBe('missing');
    expect(getCheck(res.json.process, 'mutations')).toMatchObject({
      status: 'missing',
      severity: 'error',
      detail: 'src/a.ts: 0 из 4',
    });
  });

  it('10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na', () => {
    const testerRes = runSteps('steps-tester.json', `[main ${testerHash}] test: tester commit`);
    expect(testerRes.err).toBe('');
    for (const id of [
      'gate_typecheck',
      'gate_build',
      'gate_tests',
      'mutations',
      'capture_evidence',
      'verify_task',
    ] as const) {
      expect(getCheck(testerRes.json.process, id).status, `tester ${id}`).toBe('na');
    }

    const missingRes = runSteps('steps-missing.json', '[main deadbeef1234] feat: missing');
    expect(missingRes.err).toBe('');
    for (const id of [
      'gate_typecheck',
      'gate_build',
      'gate_tests',
      'mutations',
      'capture_evidence',
      'verify_task',
    ] as const) {
      expect(getCheck(missingRes.json.process, id).status, `missing ${id}`).toBe('na');
    }
  });
});
