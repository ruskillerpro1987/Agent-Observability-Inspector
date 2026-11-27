import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.57 (§4 пп. 1–9).
// tests/fixtures/process957_real.json — реальные сессии (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические входы для проверок §§1.1–1.2 и §4 пп. 2–8, спецификация: docs/tasks/step_9.57_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { CommandRecord, FileAccess } from './audit';
import {
  checkProcess,
  evidenceRunExitCodes,
  parseProcessRules,
  type GateId,
  type ProcessCheck,
  type ProcessInput,
  type ProcessRules,
} from './processChecks';

interface CheckRow957 {
  id: ProcessCheck['id'];
  status: ProcessCheck['status'];
  severity: ProcessCheck['severity'];
  stepIdx: number | null;
  detail: string;
}

interface GateView {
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

interface RealCase957 {
  session: string;
  note: string;
  task_text: string | null;
  writes: RealWrite[];
  commands: RealCommand[];
  commits: RealCommit[];
  before: CheckRow957[];
  after: CheckRow957[];
}

interface RealFixture957 {
  workspaceRoot: string;
  rules_text: string;
  cases: RealCase957[];
}

const SYNTH_ROOT = 'f:/W';
const CAP = 'node scripts/capture_evidence.mjs';
const TRUNC = '<truncated 1234 of 5678 bytes from the middle of the output>';
const TRUNC_2 = '<truncated 42 of 999 bytes from the middle of the output>';
const TRUNC_3 = '<truncated 7 of 80 bytes from the middle of the output>';

const DONE_EVIDENCE_DETAIL = 'Запущено через evidence, код выхода 0';
const DONE_CAPTURE_DETAIL = 'Запущено через capture_evidence, код выхода 0';
const MISSING_DETAIL = 'Нет успешного запуска через scripts/evidence.mjs';

const MISSING: GateView = {
  status: 'missing',
  severity: 'error',
  stepIdx: null,
  detail: MISSING_DETAIL,
};

function doneEvidence(stepIdx: number): GateView {
  return {
    status: 'done',
    severity: 'error',
    stepIdx,
    detail: DONE_EVIDENCE_DETAIL,
  };
}

function doneCapture(stepIdx: number): GateView {
  return {
    status: 'done',
    severity: 'error',
    stepIdx,
    detail: DONE_CAPTURE_DETAIL,
  };
}

function ev(inner: string): string {
  return `node scripts/evidence.mjs --label "g" -- "${inner}"`;
}

function evLine(
  run: number,
  code: number | string,
  logPath = 'artifacts/test-evidence/RUN_LOG.md',
): string {
  return `[evidence] RUN-${run} exit=${code} → ${logPath}`;
}

function unitCaptureLine(exitCode: number): string {
  return `[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit ${exitCode}, RUN-7)`;
}

function rustCaptureLine(exitCode: number): string {
  return `[capture] RUST_RESULTS.md: 3 passed, 0 failed (exit ${exitCode}, RUN-8)`;
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/process957_real.json'), 'utf8'),
) as RealFixture957;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function requireFixtureRules(): ProcessRules {
  const parsed = parseProcessRules(REAL_FIXTURE.rules_text);
  expect(parsed).not.toBeNull();
  return parsed!;
}

function toCheckRows(checks: readonly ProcessCheck[]): CheckRow957[] {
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

function pickGateView(check: ProcessCheck): GateView {
  return {
    status: check.status,
    severity: check.severity,
    stepIdx: check.stepIdx,
    detail: check.detail,
  };
}

function fixtureInput(c: RealCase957, processRules: ProcessRules): ProcessInput {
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
    taskText: c.task_text,
    processAvailable: true,
    processRules,
    sessionCommits: c.commits.map((cm) => ({
      stepIdx: cm.step,
      commit: { message: cm.message, files: cm.files },
    })),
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
    taskText?: string | null;
  },
): GateView {
  const accesses =
    options?.accesses ?? [mkWrite(isRustGate(gate) ? 'src-tauri/src/lib.rs' : 'src/a.ts')];
  const checks = checkProcess({
    workspaceRoot: SYNTH_ROOT,
    commands,
    accesses,
    finalResponse: null,
    taskText: options?.taskText ?? null,
    processAvailable: true,
    processRules:
      options && 'processRules' in options ? options.processRules : requireFixtureRules(),
  });
  return pickGateView(getCheck(checks, gate));
}

function diffIds(a: readonly CheckRow957[], b: readonly CheckRow957[]): ProcessCheck['id'][] {
  const changed: ProcessCheck['id'][] = [];
  for (let i = 0; i < a.length; i++) {
    if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) {
      changed.push(a[i].id);
    }
  }
  return changed;
}

describe('шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1)', () => {
  it('1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(7);
    const rules = requireFixtureRules();
    for (const c of REAL_FIXTURE.cases) {
      const actual = toCheckRows(checkProcess(fixtureInput(c, rules)));
      expect(actual, `${c.session.slice(0, 8)}: ${c.note}`).toEqual(c.after);
    }
  });

  it('1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(7);
    const rules = requireFixtureRules();
    const expectedDiffsBySession: Record<string, ProcessCheck['id'][]> = {
      '018bb223': ['gate_tests', 'gate_cargo_test'],
      efde12b3: ['gate_typecheck', 'gate_build', 'gate_tests'],
      b9573761: ['gate_tests'],
      a4a2d05f: ['gate_cargo_test'],
      '078584ae': ['gate_typecheck'],
      bb6de7f5: ['gate_typecheck'],
      '22186a20': [],
    };

    const changedSessions: string[] = [];
    for (const c of REAL_FIXTURE.cases) {
      const short = c.session.slice(0, 8);
      const actual = toCheckRows(checkProcess(fixtureInput(c, rules)));
      const expectedDiffs = expectedDiffsBySession[short];
      expect(expectedDiffs, `unknown session ${short}`).toBeDefined();

      expect(diffIds(c.before, c.after), `${short} fixture after vs before`).toEqual(
        expectedDiffs,
      );
      expect(diffIds(c.before, actual), `${short} actual vs before`).toEqual(expectedDiffs);

      if (expectedDiffs.length > 0) {
        expect(actual, `${short} must differ from before`).not.toEqual(c.before);
        changedSessions.push(short);
      } else {
        expect(actual, `${short} control must equal before`).toEqual(c.before);
      }
    }

    expect(changedSessions).toEqual([
      '018bb223',
      'efde12b3',
      'b9573761',
      'a4a2d05f',
      '078584ae',
      'bb6de7f5',
    ]);
  });

  it('1.3. Контрольный случай 22186a20 сохраняет все пункты процесса без изменений (after = before)', () => {
    const rules = requireFixtureRules();
    const control = REAL_FIXTURE.cases.find((c) => c.session.startsWith('22186a20'));
    expect(control).toBeDefined();
    expect(control!.after).toEqual(control!.before);
    const actual = toCheckRows(checkProcess(fixtureInput(control!, rules)));
    expect(actual).toEqual(control!.after);
  });
});

describe('шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2)', () => {
  it('2.1. Строк ровно runs → коды по порядку, exit=null, отрицательные коды и \\r\\n', () => {
    expect(evidenceRunExitCodes(evLine(1, 0), 1), 'один запуск exit=0').toEqual([0]);
    expect(evidenceRunExitCodes(evLine(42, 101), 1), 'один запуск exit=101').toEqual([101]);
    expect(evidenceRunExitCodes('[evidence] RUN-0 exit=0 → ', 1), 'минимум после → ').toEqual([0]);

    const multi = [
      'vitest starting...',
      evLine(10, 0),
      'build failed',
      evLine(11, 1),
      'cargo output',
      evLine(12, 101),
      evLine(13, 0, 'custom/RUN_LOG.md'),
      'done',
    ].join('\n');
    expect(evidenceRunExitCodes(multi, 4), 'четыре запуска с шумом').toEqual([0, 1, 101, 0]);

    expect(evidenceRunExitCodes(evLine(5, 'null'), 1), 'один запуск exit=null').toEqual([null]);
    expect(
      evidenceRunExitCodes([evLine(5, 0), evLine(6, 'null'), evLine(7, 2)].join('\n'), 3),
      'смешанные с exit=null',
    ).toEqual([0, null, 2]);

    expect(
      evidenceRunExitCodes(
        [evLine(8, -1), evLine(9, -15), evLine(10, -1073741819)].join('\n'),
        3,
      ),
      'отрицательные коды выхода',
    ).toEqual([-1, -15, -1073741819]);

    const crlf = [
      'header line',
      evLine(20, 0),
      evLine(21, 1),
      evLine(22, 'null'),
      evLine(23, -2),
    ].join('\r\n') + '\r\n';
    expect(evidenceRunExitCodes(crlf, 4), 'вывод с CRLF').toEqual([0, 1, null, -2]);
  });

  it('2.2. Без маркера строк меньше или больше runs → null целиком', () => {
    expect(evidenceRunExitCodes('', 1), 'пустой вывод при runs=1').toBeNull();
    expect(evidenceRunExitCodes('plain stdout\nno evidence lines', 1), '0 строк при runs=1').toBeNull();
    expect(evidenceRunExitCodes(evLine(1, 0), 2), '1 строка при runs=2').toBeNull();
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${evLine(2, 1)}`, 3),
      '2 строки при runs=3',
    ).toBeNull();
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${evLine(2, 0)}`, 1),
      '2 строки при runs=1',
    ).toBeNull();
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${evLine(2, 1)}\n${evLine(3, 0)}`, 2),
      '3 строки при runs=2',
    ).toBeNull();
  });

  it('2.3. runs = 0: без строк запуска → [], со строками запуска → null', () => {
    expect(evidenceRunExitCodes('', 0), 'пустой вывод при runs=0').toEqual([]);
    expect(evidenceRunExitCodes('noise\r\nmore noise', 0), 'обычный текст при runs=0').toEqual([]);
    expect(evidenceRunExitCodes(TRUNC, 0), 'маркер без строк при runs=0').toEqual([]);
    expect(evidenceRunExitCodes(evLine(1, 0), 0), '1 строка при runs=0').toBeNull();
    expect(
      evidenceRunExitCodes(`${TRUNC}\n${evLine(1, 0)}`, 0),
      'маркер и 1 строка при runs=0',
    ).toBeNull();
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${evLine(2, 1)}`, 0),
      '2 строки при runs=0',
    ).toBeNull();
  });
});

describe('шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3)', () => {
  it('3.1. Строки только в начале, только в конце, в обоих и нигде (заполнение дырок null)', () => {
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${TRUNC}`, 3),
      '1 строка только в начале из 3',
    ).toEqual([0, null, null]);
    expect(
      evidenceRunExitCodes(`${evLine(1, 0)}\n${evLine(2, 1)}\n${TRUNC}\ntail noise`, 4),
      '2 строки только в начале из 4',
    ).toEqual([0, 1, null, null]);

    expect(
      evidenceRunExitCodes(`${TRUNC}\n${evLine(3, 1)}`, 3),
      '1 строка только в конце из 3',
    ).toEqual([null, null, 1]);
    expect(
      evidenceRunExitCodes(`head noise\n${TRUNC}\n${evLine(3, 2)}\n${evLine(4, 0)}`, 4),
      '2 строки только в конце из 4 (выравнивание с конца, не с начала)',
    ).toEqual([null, null, 2, 0]);

    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), evLine(2, 1), TRUNC, evLine(4, 101), evLine(5, 0)].join('\n'),
        5,
      ),
      'начало и конец с дыркой посередине',
    ).toEqual([0, 1, null, 101, 0]);
    expect(
      evidenceRunExitCodes([evLine(1, 'null'), TRUNC, evLine(4, -1)].join('\n'), 4),
      'начало exit=null и конец отрицательный',
    ).toEqual([null, null, null, -1]);
    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), evLine(2, 0), evLine(3, 0), evLine(4, 0), TRUNC, evLine(6, 0)].join('\n'),
        6,
      ),
      '4 в начале + 1 в конце из 6 (5-й скрыт обрезкой)',
    ).toEqual([0, 0, 0, 0, null, 0]);

    expect(evidenceRunExitCodes(TRUNC, 1), '0 строк с маркером при runs=1').toEqual([null]);
    expect(evidenceRunExitCodes(`a\n${TRUNC}\nb`, 3), '0 строк с маркером при runs=3').toEqual([
      null,
      null,
      null,
    ]);
  });

  it('3.2. Начало + конец = runs (без дырок) и начало + конец > runs (null целиком)', () => {
    expect(
      evidenceRunExitCodes([evLine(1, 0), TRUNC, evLine(2, 1), evLine(3, 0)].join('\n'), 3),
      '1 в начале + 2 в конце = 3',
    ).toEqual([0, 1, 0]);
    expect(
      evidenceRunExitCodes([evLine(1, 0), evLine(2, 1), TRUNC].join('\n'), 2),
      '2 в начале + 0 в конце = 2',
    ).toEqual([0, 1]);
    expect(
      evidenceRunExitCodes([TRUNC, evLine(1, 1), evLine(2, 0)].join('\n'), 2),
      '0 в начале + 2 в конце = 2',
    ).toEqual([1, 0]);

    expect(
      evidenceRunExitCodes([evLine(1, 0), evLine(2, 1), TRUNC, evLine(3, 0)].join('\n'), 2),
      '2 в начале + 1 в конце > 2',
    ).toBeNull();
    expect(
      evidenceRunExitCodes([evLine(1, 0), TRUNC, evLine(2, 1), evLine(3, 0)].join('\n'), 2),
      '1 в начале + 2 в конце > 2',
    ).toBeNull();
    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), evLine(2, 1), evLine(3, 2), TRUNC].join('\n'),
        2,
      ),
      '3 в начале + 0 в конце > 2',
    ).toBeNull();
    expect(
      evidenceRunExitCodes(
        [TRUNC, evLine(1, 0), evLine(2, 1), evLine(3, 2)].join('\n'),
        2,
      ),
      '0 в начале + 3 в конце > 2',
    ).toBeNull();
    expect(
      evidenceRunExitCodes([evLine(1, 0), TRUNC, evLine(2, 0)].join('\n'), 1),
      '1 в начале + 1 в конце > 1',
    ).toBeNull();
  });

  it('3.3. Учитывается только первый маркер обрезки; второй и последующие — обычные строки', () => {
    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), TRUNC, evLine(3, 1), TRUNC_2, evLine(4, 2)].join('\n'),
        4,
      ),
      'строка между 1-м и 2-м маркером относится к концу, а не к началу',
    ).toEqual([0, null, 1, 2]);

    expect(
      evidenceRunExitCodes([TRUNC, evLine(3, 7), TRUNC_2].join('\n'), 3),
      'единственная строка между двумя маркерами выравнивается к концу',
    ).toEqual([null, null, 7]);

    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), TRUNC, evLine(3, 1), TRUNC_2, evLine(4, 2), TRUNC_3, evLine(5, 3)].join(
          '\n',
        ),
        5,
      ),
      'три маркера: работает только первый',
    ).toEqual([0, null, 1, 2, 3]);

    expect(
      evidenceRunExitCodes(
        [evLine(1, 0), TRUNC, evLine(2, 1), TRUNC_2, evLine(3, 2)].join('\n'),
        2,
      ),
      'с двумя маркерами, но всего строк > runs → null',
    ).toBeNull();
  });
});

describe('шаг 9.57: вид строки запуска и маркера обрезки (§4.4)', () => {
  it('4.1. Некорректные строки запуска (отступ, без →, exit=1x, RUN- без цифр и т. п.) не учитываются', () => {
    const invalidRunLines: readonly { label: string; line: string }[] = [
      { label: 'пробел в начале', line: ' [evidence] RUN-1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'табуляция в начале', line: '\t[evidence] RUN-1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'текст перед [evidence]', line: 'ok [evidence] RUN-1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'без стрелки →', line: '[evidence] RUN-1 exit=0 artifacts/test-evidence/RUN_LOG.md' },
      { label: 'ASCII-стрелка ->', line: '[evidence] RUN-1 exit=0 -> artifacts/test-evidence/RUN_LOG.md' },
      { label: 'нет пробела перед →', line: '[evidence] RUN-1 exit=0→ artifacts/test-evidence/RUN_LOG.md' },
      { label: 'два пробела перед →', line: '[evidence] RUN-1 exit=0  → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'нет пробела после → (конец строки)', line: '[evidence] RUN-1 exit=0 →' },
      { label: 'нет пробела после → (слитно с путём)', line: '[evidence] RUN-1 exit=0 →artifacts/test-evidence/RUN_LOG.md' },
      { label: 'exit=1x', line: '[evidence] RUN-1 exit=1x → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'пустой exit=', line: '[evidence] RUN-1 exit= → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'exit=- без цифр', line: '[evidence] RUN-1 exit=- → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'дробный exit=1.5', line: '[evidence] RUN-1 exit=1.5 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'exit=NULL в верхнем регистре', line: '[evidence] RUN-1 exit=NULL → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'RUN- без цифр', line: '[evidence] RUN- exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'RUN-abc', line: '[evidence] RUN-abc exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'RUN1 без дефиса', line: '[evidence] RUN1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'два пробела после [evidence]', line: '[evidence]  RUN-1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
      { label: 'неверный регистр [Evidence]', line: '[Evidence] RUN-1 exit=0 → artifacts/test-evidence/RUN_LOG.md' },
    ];

    for (const tc of invalidRunLines) {
      expect(evidenceRunExitCodes(tc.line, 0), `${tc.label} (runs=0)`).toEqual([]);
      expect(evidenceRunExitCodes(tc.line, 1), `${tc.label} (runs=1)`).toBeNull();
      expect(
        evidenceRunExitCodes(`${tc.line}\n${evLine(9, 0)}`, 1),
        `${tc.label} рядом с валидной строкой (runs=1)`,
      ).toEqual([0]);
    }
  });

  it('4.2. Маркер не целиком в строке и другие маркеры не учитываются; маркер с \\r в конце (\\r\\n) — маркер', () => {
    const invalidMarkers: readonly { label: string; line: string }[] = [
      { label: 'пробел перед маркером', line: ` ${TRUNC}` },
      { label: 'пробел после маркера', line: `${TRUNC} ` },
      { label: 'текст до маркера', line: `prefix ${TRUNC}` },
      { label: 'текст после маркера', line: `${TRUNC} suffix` },
      { label: 'другой маркер <truncated 5 lines>', line: '<truncated 5 lines>' },
      { label: 'без of <цифры>', line: '<truncated 10 bytes from the middle of the output>' },
      { label: 'нет первых цифр', line: '<truncated  of 20 bytes from the middle of the output>' },
      { label: 'нет вторых цифр', line: '<truncated 10 of  bytes from the middle of the output>' },
      { label: 'буквы вместо цифр', line: '<truncated ten of 20 bytes from the middle of the output>' },
      { label: 'end вместо middle', line: '<truncated 10 of 20 bytes from the end of the output>' },
    ];

    for (const tc of invalidMarkers) {
      expect(
        evidenceRunExitCodes(`${evLine(1, 0)}\n${tc.line}`, 2),
        `${tc.label} не даёт распознать обрезку`,
      ).toBeNull();
    }

    const crlfBoth =
      `${evLine(1, 0)}\r\n` +
      `<truncated 100 of 200 bytes from the middle of the output>\r\n` +
      `${evLine(3, 1)}\r\n`;
    expect(evidenceRunExitCodes(crlfBoth, 3), 'маркер с \\r\\n между строками').toEqual([
      0,
      null,
      1,
    ]);

    const crlfTail = `<truncated 1 of 2 bytes from the middle of the output>\r\n${evLine(2, 0)}`;
    expect(evidenceRunExitCodes(crlfTail, 2), 'маркер с \\r\\n в начале').toEqual([null, 0]);

    const trailingCr = `${evLine(1, 0)}\n<truncated 10 of 20 bytes from the middle of the output>\r`;
    expect(evidenceRunExitCodes(trailingCr, 2), 'маркер с хвостовым \\r в конце вывода').toEqual([
      0,
      null,
    ]);
  });
});

describe('шаг 9.57: checkEvidenceGate — код своего запуска (§4.5)', () => {
  it('5.1. Составная команда: упавший запуск при общем коде 0 → missing; успешный при общем коде 1 (или null) → done', () => {
    const failedRunExit0 = mkCmd(`${ev('npm test')}; ${ev('npm run build')}`, {
      stepIdx: 10,
      exitCode: 0,
      output: `${evLine(1, 1)}\n${evLine(2, 0)}`,
    });
    expect(runGate('gate_tests', [failedRunExit0]), 'упавший запуск при exitCode=0').toEqual(
      MISSING,
    );
    expect(runGate('gate_build', [failedRunExit0]), 'успешный соседний запуск').toEqual(
      doneEvidence(10),
    );

    const passedRunExit1 = mkCmd(`${ev('npm run typecheck')}; ${ev('npm test')}`, {
      stepIdx: 12,
      exitCode: 1,
      output: `${evLine(3, 0)}\n${evLine(4, 1)}`,
    });
    expect(
      runGate('gate_typecheck', [passedRunExit1]),
      'успешный запуск при exitCode=1',
    ).toEqual(doneEvidence(12));
    expect(runGate('gate_tests', [passedRunExit1]), 'упавший второй запуск').toEqual(MISSING);

    const passedRunExitNull = mkCmd(`${ev('npm run typecheck')}; ${ev('npm test')}`, {
      stepIdx: 14,
      exitCode: null,
      output: `${evLine(5, 0)}\n${evLine(6, 1)}`,
    });
    expect(
      runGate('gate_typecheck', [passedRunExitNull]),
      'успешный запуск при exitCode=null',
    ).toEqual(doneEvidence(14));
    expect(runGate('gate_tests', [passedRunExitNull]), 'упавший при exitCode=null').toEqual(
      MISSING,
    );

    const twoSameGateRuns = mkCmd(`${ev('npm test')}; ${ev('npm test')}`, {
      stepIdx: 16,
      exitCode: 1,
      output: `${evLine(7, 1)}\n${evLine(8, 0)}`,
    });
    expect(
      runGate('gate_tests', [twoSameGateRuns]),
      'два запуска одного гейта: второй с exit=0 засчитывает команду',
    ).toEqual(doneEvidence(16));
  });

  it('5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине', () => {
    const single = ev('npm run typecheck');

    expect(
      runGate('gate_typecheck', [
        mkCmd(`${single}; echo ok`, { stepIdx: 10, exitCode: 0, output: evLine(1, 2) }),
      ]),
      'один запуск со строкой exit=2 и общим кодом 0 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(`${single}; echo ok`, { stepIdx: 10, exitCode: 0, output: evLine(1, -1) }),
      ]),
      'один запуск со строкой exit=-1 и общим кодом 0 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(`${single}; exit 1`, { stepIdx: 11, exitCode: 1, output: evLine(2, 0) }),
      ]),
      'один запуск со строкой exit=0 и общим кодом 1 → done',
    ).toEqual(doneEvidence(11));

    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 12, exitCode: null, output: evLine(3, 0) }),
      ]),
      'один запуск со строкой exit=0 и общим кодом null → done',
    ).toEqual(doneEvidence(12));

    expect(
      runGate('gate_typecheck', [mkCmd(single, { stepIdx: 13, exitCode: 0, output: '' })]),
      'один запуск без строки, без обрезки, exitCode=0 → done',
    ).toEqual(doneEvidence(13));
    expect(
      runGate('gate_typecheck', [mkCmd(single, { stepIdx: 13, exitCode: 1, output: '' })]),
      'один запуск без строки, без обрезки, exitCode=1 → missing',
    ).toEqual(MISSING);
    expect(
      runGate('gate_typecheck', [mkCmd(single, { stepIdx: 13, exitCode: null, output: '' })]),
      'один запуск без строки, без обрезки, exitCode=null → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 14, exitCode: 0, output: `head\n${TRUNC}\ntail` }),
      ]),
      'один запуск без строки при обрезке посередине, exitCode=0 → done',
    ).toEqual(doneEvidence(14));
    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 14, exitCode: 1, output: `head\n${TRUNC}\ntail` }),
      ]),
      'один запуск без строки при обрезке посередине, exitCode=1 → missing',
    ).toEqual(MISSING);
    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 14, exitCode: null, output: `head\n${TRUNC}\ntail` }),
      ]),
      'один запуск без строки при обрезке посередине, exitCode=null → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 15, exitCode: 0, output: evLine(4, 'null') }),
      ]),
      'один запуск со строкой exit=null, exitCode=0 → done',
    ).toEqual(doneEvidence(15));
    expect(
      runGate('gate_typecheck', [
        mkCmd(single, { stepIdx: 15, exitCode: 1, output: evLine(4, 'null') }),
      ]),
      'один запуск со строкой exit=null, exitCode=1 → missing',
    ).toEqual(MISSING);
  });

  it('5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда', () => {
    const truncatedThree = mkCmd(
      `${ev('npm run typecheck')}; ${ev('npm run build')}; ${ev('npm test')}`,
      {
        stepIdx: 10,
        exitCode: 0,
        output: `${evLine(1, 0)}\n${TRUNC}\n${evLine(3, 0)}`,
      },
    );

    expect(runGate('gate_typecheck', [truncatedThree]), '1-й запуск виден → done').toEqual(
      doneEvidence(10),
    );
    expect(runGate('gate_tests', [truncatedThree]), '3-й запуск виден → done').toEqual(
      doneEvidence(10),
    );
    expect(runGate('gate_build', [truncatedThree]), '2-й скрыт обрезкой → missing').toEqual(
      MISSING,
    );

    const nextBuild = mkCmd(ev('npm run build'), {
      stepIdx: 20,
      exitCode: 0,
      output: evLine(4, 0),
    });
    expect(
      runGate('gate_build', [truncatedThree, nextBuild]),
      'после скрытого обрезкой засчитывается следующая подходящая команда',
    ).toEqual(doneEvidence(20));

    const multiExitNull = mkCmd(`${ev('npm run typecheck')}; ${ev('npm run build')}`, {
      stepIdx: 11,
      exitCode: 0,
      output: `${evLine(5, 0)}\n${evLine(6, 'null')}`,
    });
    expect(runGate('gate_typecheck', [multiExitNull]), 'первый exit=0 в паре → done').toEqual(
      doneEvidence(11),
    );
    expect(
      runGate('gate_build', [multiExitNull]),
      'второй exit=null в команде из 2 запусков при exitCode=0 → missing',
    ).toEqual(MISSING);

    const multiBothHidden = mkCmd(`${ev('npm run typecheck')}; ${ev('npm run build')}`, {
      stepIdx: 12,
      exitCode: 0,
      output: `head\n${TRUNC}\ntail`,
    });
    expect(runGate('gate_typecheck', [multiBothHidden]), 'оба скрыты → typecheck missing').toEqual(
      MISSING,
    );
    expect(runGate('gate_build', [multiBothHidden]), 'оба скрыты → build missing').toEqual(
      MISSING,
    );
  });

  it('5.4. Засчитывается первая по порядку шагов подходящая команда', () => {
    const step10 = mkCmd(`${ev('npm test')}; ${ev('npm run build')}`, {
      stepIdx: 10,
      exitCode: 0,
      output: `${evLine(1, 1)}\n${evLine(2, 0)}`,
      callIdx: 1,
    });
    const step20 = mkCmd(`${ev('npm test')}; ${ev('npm run build')}`, {
      stepIdx: 20,
      exitCode: 1,
      output: `${evLine(3, 0)}\n${evLine(4, 1)}`,
      callIdx: 2,
    });
    const step30 = mkCmd(`${ev('npm test')}; ${ev('npm run build')}`, {
      stepIdx: 30,
      exitCode: 0,
      output: `${evLine(5, 0)}\n${evLine(6, 0)}`,
      callIdx: 3,
    });

    const unsorted = [step30, step10, step20];
    expect(runGate('gate_tests', unsorted), 'gate_tests засчитан по шагу 20, не 10 и не 30').toEqual(
      doneEvidence(20),
    );
    expect(runGate('gate_build', unsorted), 'gate_build засчитан по шагу 10, не 30').toEqual(
      doneEvidence(10),
    );
  });
});

describe('шаг 9.57: checkEvidenceGate — несопоставимые строки по общему коду (§4.6)', () => {
  it('6.1. Без маркера строк меньше или больше запусков → общий код (0 → done, ≠0 → missing), вопреки видимым строкам', () => {
    const twoRuns = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    const oneRun = ev('npm run typecheck');

    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, { stepIdx: 10, exitCode: 0, output: evLine(1, 1) }),
      ]),
      '2 запуска, 1 строка (exit=1), общий код 0 → done',
    ).toEqual(doneEvidence(10));
    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, { stepIdx: 10, exitCode: 1, output: evLine(1, 0) }),
      ]),
      '2 запуска, 1 строка (exit=0), общий код 1 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [mkCmd(twoRuns, { stepIdx: 11, exitCode: 0, output: '' })]),
      '2 запуска, 0 строк, общий код 0 → done',
    ).toEqual(doneEvidence(11));
    expect(
      runGate('gate_typecheck', [mkCmd(twoRuns, { stepIdx: 11, exitCode: 1, output: '' })]),
      '2 запуска, 0 строк, общий код 1 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(oneRun, { stepIdx: 12, exitCode: 0, output: `${evLine(1, 1)}\n${evLine(2, 1)}` }),
      ]),
      '1 запуск, 2 строки (exit=1), общий код 0 → done',
    ).toEqual(doneEvidence(12));
    expect(
      runGate('gate_typecheck', [
        mkCmd(oneRun, { stepIdx: 12, exitCode: 1, output: `${evLine(1, 0)}\n${evLine(2, 0)}` }),
      ]),
      '1 запуск, 2 строки (exit=0), общий код 1 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, {
          stepIdx: 13,
          exitCode: 0,
          output: `${evLine(1, 1)}\n${evLine(2, 1)}\n${evLine(3, 1)}`,
        }),
      ]),
      '2 запуска, 3 строки (exit=1), общий код 0 → done',
    ).toEqual(doneEvidence(13));
    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, {
          stepIdx: 13,
          exitCode: 1,
          output: `${evLine(1, 0)}\n${evLine(2, 0)}\n${evLine(3, 0)}`,
        }),
      ]),
      '2 запуска, 3 строки (exit=0), общий код 1 → missing',
    ).toEqual(MISSING);
  });

  it('6.2. С маркером строк больше запусков → общий код (0 → done, ≠0 → missing), вопреки видимым строкам', () => {
    const twoRuns = `${ev('npm run typecheck')}; ${ev('npm run build')}`;

    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, {
          stepIdx: 10,
          exitCode: 0,
          output: [evLine(1, 1), evLine(2, 1), TRUNC, evLine(3, 1)].join('\n'),
        }),
      ]),
      'с маркером 3 строки (exit=1) на 2 запуска, общий код 0 → done',
    ).toEqual(doneEvidence(10));

    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, {
          stepIdx: 10,
          exitCode: 1,
          output: [evLine(1, 0), evLine(2, 0), TRUNC, evLine(3, 0)].join('\n'),
        }),
      ]),
      'с маркером 3 строки (exit=0) на 2 запуска, общий код 1 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_typecheck', [
        mkCmd(twoRuns, {
          stepIdx: 10,
          exitCode: null,
          output: [evLine(1, 0), TRUNC, evLine(2, 0), evLine(3, 0)].join('\n'),
        }),
      ]),
      'с маркером 3 строки (exit=0) на 2 запуска, общий код null → missing',
    ).toEqual(MISSING);
  });
});

describe('шаг 9.57: checkEvidenceGate — capture_evidence по общему коду (§4.7)', () => {
  it('7.1. capture_evidence засчитывается при общем коде 0 с прежним пояснением и не засчитывается при коде 1', () => {
    expect(
      runGate('gate_tests', [mkCmd(CAP, { stepIdx: 15, exitCode: 0, output: unitCaptureLine(0) })]),
      'UNIT capture_evidence при exitCode=0 → done',
    ).toEqual(doneCapture(15));
    expect(
      runGate('gate_tests', [mkCmd(CAP, { stepIdx: 15, exitCode: 1, output: unitCaptureLine(0) })]),
      'UNIT capture_evidence при exitCode=1 → missing',
    ).toEqual(MISSING);

    expect(
      runGate('gate_cargo_test', [
        mkCmd(CAP, { stepIdx: 16, exitCode: 0, output: rustCaptureLine(0) }),
      ]),
      'RUST capture_evidence при exitCode=0 → done',
    ).toEqual(doneCapture(16));
    expect(
      runGate('gate_cargo_test', [
        mkCmd(CAP, { stepIdx: 16, exitCode: 1, output: rustCaptureLine(0) }),
      ]),
      'RUST capture_evidence при exitCode=1 → missing',
    ).toEqual(MISSING);
  });

  it('7.2. Сочетание evidence и capture_evidence в одной команде: evidence по своему коду, capture_evidence по общему коду 0', () => {
    const failedEvPlusCapOk = mkCmd(`${ev('npm test')}; ${CAP}`, {
      stepIdx: 18,
      exitCode: 0,
      output: `${evLine(1, 1)}\n${unitCaptureLine(0)}`,
    });
    expect(
      runGate('gate_tests', [failedEvPlusCapOk]),
      'упавший evidence (exit=1) + успешный capture_evidence при exitCode=0 → done через capture_evidence',
    ).toEqual(doneCapture(18));

    const okEvPlusCapExit1 = mkCmd(`${ev('npm run typecheck')}; ${CAP}`, {
      stepIdx: 19,
      exitCode: 1,
      output: `${evLine(2, 0)}\n${unitCaptureLine(0)}`,
    });
    expect(
      runGate('gate_typecheck', [okEvPlusCapExit1]),
      'успешный evidence (exit=0) при exitCode=1 → done через evidence',
    ).toEqual(doneEvidence(19));
    expect(
      runGate('gate_tests', [okEvPlusCapExit1]),
      'capture_evidence в той же команде с exitCode=1 → missing',
    ).toEqual(MISSING);
  });
});

describe('шаг 9.57: все шесть гейтов (§4.8)', () => {
  it('8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца', () => {
    const cases: readonly { gate: GateId; inner: string; other: string }[] = [
      { gate: 'gate_typecheck', inner: 'npm run typecheck', other: 'npm run build' },
      { gate: 'gate_build', inner: 'npm run build', other: 'npm run typecheck' },
      { gate: 'gate_tests', inner: 'npm test', other: 'npm run build' },
      {
        gate: 'gate_cargo_fmt',
        inner: 'cargo fmt --manifest-path src-tauri/Cargo.toml --check',
        other: 'cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings',
      },
      {
        gate: 'gate_cargo_clippy',
        inner: 'cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings',
        other: 'cargo fmt --manifest-path src-tauri/Cargo.toml --check',
      },
      {
        gate: 'gate_cargo_test',
        inner: 'cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast',
        other: 'cargo fmt --manifest-path src-tauri/Cargo.toml --check',
      },
    ];

    for (const tc of cases) {
      expect(
        runGate(tc.gate, [
          mkCmd(`${ev(tc.inner)}; ${ev(tc.other)}`, {
            stepIdx: 10,
            exitCode: 0,
            output: `${evLine(1, 1)}\n${evLine(2, 0)}`,
          }),
        ]),
        `${tc.gate}: упавший запуск при exitCode=0 → missing`,
      ).toEqual(MISSING);

      expect(
        runGate(tc.gate, [
          mkCmd(`${ev(tc.inner)}; ${ev(tc.other)}`, {
            stepIdx: 11,
            exitCode: 1,
            output: `${evLine(3, 0)}\n${evLine(4, 1)}`,
          }),
        ]),
        `${tc.gate}: успешный запуск при exitCode=1 → done`,
      ).toEqual(doneEvidence(11));

      expect(
        runGate(tc.gate, [
          mkCmd(`${ev(tc.other)}; ${ev(tc.inner)}; ${ev(tc.other)}`, {
            stepIdx: 12,
            exitCode: 0,
            output: `${evLine(5, 0)}\n${TRUNC}\n${evLine(7, 0)}`,
          }),
        ]),
        `${tc.gate}: запуск скрыт обрезкой в середине при exitCode=0 → missing`,
      ).toEqual(MISSING);

      expect(
        runGate(tc.gate, [
          mkCmd(`${ev(tc.other)}; ${ev(tc.inner)}`, {
            stepIdx: 13,
            exitCode: 1,
            output: `${TRUNC}\n${evLine(9, 0)}`,
          }),
        ]),
        `${tc.gate}: строка после обрезки сопоставляется с последним запуском при exitCode=1 → done`,
      ).toEqual(doneEvidence(13));
    }
  });
});

describe('шаг 9.57: документация docs/VERIFIER_GUIDE.md (§4.9)', () => {
  it('9.1. docs/VERIFIER_GUIDE.md содержит вставку §2 дословно в пункте «- Процесс:»', () => {
    const expectedInsert =
      'Запуск через evidence засчитывается по своему коду — из своей строки ' +
      '`[evidence] RUN-<N> exit=<код> → …` (N-я такая строка вывода — N-й запуск evidence в команде), ' +
      'а не по общему коду команды: в команде из нескольких запусков упавший запуск не засчитывается, ' +
      'даже если команда завершилась с кодом 0, а успешный засчитывается, даже если команда завершилась с ошибкой. ' +
      'Если вывод обрезан посередине (`<truncated … bytes from the middle of the output>`), ' +
      'строки до обрезки относятся к первым запускам, после — к последним; ' +
      'запуск, строки которого не видно, в команде из нескольких запусков не засчитывается, ' +
      'а единственный запуск — по общему коду команды. ' +
      'Если строки с запусками сопоставить нельзя (без обрезки их не столько же, сколько запусков, ' +
      'или их больше, чем запусков), запуски засчитываются по общему коду команды, как раньше.';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const processLine = lines.find((line) => line.startsWith('- Процесс:'));

    expect(processLine).toBeDefined();
    expect(processLine!).toContain(expectedInsert);
  });
});
