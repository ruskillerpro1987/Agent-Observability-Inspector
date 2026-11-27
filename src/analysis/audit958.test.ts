import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.58 (§4 пп. 1–9).
// tests/fixtures/audit958_real.json — 13 реальных сессий (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические шаги для проверок §§1.1–1.3 и §4 пп. 2–8, спецификация: docs/tasks/step_9.58_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditPacket, type Claim, type Violation } from './audit';

interface FailedGateSnapshot {
  stepIdx: number;
  title: string;
  detail: string;
}

interface ClaimSnapshot {
  kind: 'typecheck_done' | 'build_done';
  text: string;
  status: Claim['status'];
  detail: string;
}

interface CaseOutcome958 {
  failed_gate: FailedGateSnapshot[];
  claims: ClaimSnapshot[];
}

interface RealCommand958 {
  step: number;
  command: string;
  exit_code: number | null;
  output: string;
}

interface RealCase958 {
  session: string;
  note: string;
  final_step: number;
  final_response: string | null;
  commands: RealCommand958[];
  before: CaseOutcome958;
  after: CaseOutcome958;
}

interface RealFixture958 {
  workspaceRoot: string;
  cases: RealCase958[];
}

const SYNTH_ROOT = 'f:/W';
const TRUNC = '<truncated 1234 of 5678 bytes from the middle of the output>';
const VERIFY_CMD = 'node scripts/verify_task.mjs --base 1e59e80';
const CAPTURE_CMD = 'node scripts/capture_evidence.mjs';

const CLAIM_CONFIRMED_DETAIL = 'Есть успешный запуск (код выхода 0)';
const CLAIM_CONTRADICTED_DETAIL = 'Успешного запуска в сессии нет';

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/audit958_real.json'), 'utf8'),
) as RealFixture958;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

function ev(inner: string, label = 'g'): string {
  return `node scripts/evidence.mjs --label "${label}" -- "${inner}"`;
}

function evLine(
  run: number,
  code: number | string,
  logPath = 'artifacts/test-evidence/RUN_LOG.md',
): string {
  return `[evidence] RUN-${run} exit=${code} → ${logPath}`;
}

function cmdSteps(
  stepIdx: number,
  commandLine: string,
  exitCode: number | null,
  output: string,
  callId = `c${stepIdx}`,
): DecodedStep[] {
  return [
    {
      idx: stepIdx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'run_command',
          arguments: { CommandLine: commandLine },
        },
      ],
      tool_result: null,
    },
    {
      idx: stepIdx + 1,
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
        text: output,
        exit_code: exitCode,
        file_range: null,
      },
    },
  ];
}

function finalStep(stepIdx: number, finalResponse: string): DecodedStep {
  return {
    idx: stepIdx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: finalResponse,
    tool_calls: [],
    tool_result: null,
  };
}

function buildCaseSteps(c: RealCase958): DecodedStep[] {
  const steps: DecodedStep[] = [];
  for (let i = 0; i < c.commands.length; i++) {
    const cmd = c.commands[i];
    steps.push(...cmdSteps(cmd.step, cmd.command, cmd.exit_code, cmd.output, `c${i}`));
  }
  if (c.final_response !== null) {
    steps.push(finalStep(c.final_step, c.final_response));
  }
  return steps;
}

function extractOutcome(packet: AuditPacket): CaseOutcome958 {
  return {
    failed_gate: packet.violations
      .filter((v) => v.rule === 'failed_gate')
      .map((v) => ({ stepIdx: v.stepIdx, title: v.title, detail: v.detail })),
    claims: packet.claims
      .filter(
        (cl): cl is Claim & { kind: 'typecheck_done' | 'build_done' } =>
          cl.kind === 'typecheck_done' || cl.kind === 'build_done',
      )
      .map((cl) => ({
        kind: cl.kind,
        text: cl.text,
        status: cl.status,
        detail: cl.detail,
      })),
  };
}

function failedGates(steps: readonly DecodedStep[]): Violation[] {
  return buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT }).violations.filter(
    (v) => v.rule === 'failed_gate',
  );
}

function gateTitle(code: number): string {
  return `Проверочная команда завершилась с кодом ${code}`;
}

function claimPacket(
  commandSteps: readonly DecodedStep[],
  finalResponse = 'Проверка типов выполнена.\nСборка выполнена.',
): AuditPacket {
  return buildAuditPacket([...commandSteps, finalStep(900, finalResponse)], {
    workspaceRoot: SYNTH_ROOT,
  });
}

function typeBuildClaims(
  commandSteps: readonly DecodedStep[],
  finalResponse = 'Проверка типов выполнена.\nСборка выполнена.',
): ClaimSnapshot[] {
  return extractOutcome(claimPacket(commandSteps, finalResponse)).claims;
}

function expectedClaim(
  kind: 'typecheck_done' | 'build_done',
  status: 'confirmed' | 'contradicted',
): ClaimSnapshot {
  return {
    kind,
    text: kind === 'typecheck_done' ? 'Проверка типов' : 'Сборка',
    status,
    detail: status === 'confirmed' ? CLAIM_CONFIRMED_DETAIL : CLAIM_CONTRADICTED_DETAIL,
  };
}

describe('шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1)', () => {
  for (const c of REAL_FIXTURE.cases) {
    const short = c.session.slice(0, 8);
    const isChanged = JSON.stringify(c.after) !== JSON.stringify(c.before);

    it(`1.1.${short}: buildAuditPacket даёт after${isChanged ? ' (и отличается от before)' : ' (контроль, after = before)'}`, () => {
      const packet = buildAuditPacket(buildCaseSteps(c), {
        workspaceRoot: REAL_FIXTURE.workspaceRoot,
      });
      const actual = extractOutcome(packet);
      expect(actual, `${short}: ${c.note}`).toEqual(c.after);
      if (isChanged) {
        expect(actual, `${short} должен отличаться от before`).not.toEqual(c.before);
      } else {
        expect(c.after, `${short} контрольный случай: after = before`).toEqual(c.before);
        expect(actual, `${short} контрольный случай: actual = before`).toEqual(c.before);
      }
    });
  }

  it('1.2. Фикстура содержит 13 случаев: 10 изменённых и 3 контрольных с ожидаемыми отличиями', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(13);

    const changed: string[] = [];
    const controls: string[] = [];
    for (const c of REAL_FIXTURE.cases) {
      const short = c.session.slice(0, 8);
      if (JSON.stringify(c.after) !== JSON.stringify(c.before)) {
        changed.push(short);
      } else {
        controls.push(short);
      }
    }

    expect(changed).toEqual([
      'efde12b3',
      'f1bd296a',
      '8b8657ee',
      '3c0d3f47',
      'a79f4b6e',
      '8f347294',
      'e267ece3',
      'a7ef331e',
      'bb6de7f5',
      '92b76f63',
    ]);
    expect(controls).toEqual(['22186a20', '1dc55b43', 'f057f9f3']);
  });
});

describe('шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2)', () => {
  it('2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1)', () => {
    const cmd101 = `${ev('npm run typecheck')}; ${ev('cargo test')}`;
    expect(
      failedGates(cmdSteps(10, cmd101, 0, `${evLine(1, 0)}\n${evLine(2, 101)}`)),
      'cargo test exit=101 при общем коде 0',
    ).toEqual([
      {
        id: 'failed_gate-10-0',
        rule: 'failed_gate',
        severity: 'warning',
        stepIdx: 10,
        callId: 'c10',
        title: gateTitle(101),
        detail: cmd101,
      },
    ]);

    const cmd2 = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(12, cmd2, 0, `${evLine(3, 2)}\n${evLine(4, 0)}`)),
      'typecheck exit=2 при общем коде 0',
    ).toEqual([
      {
        id: 'failed_gate-12-0',
        rule: 'failed_gate',
        severity: 'warning',
        stepIdx: 12,
        callId: 'c12',
        title: gateTitle(2),
        detail: cmd2,
      },
    ]);

    const cmdNeg = `${ev('npm test')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(14, cmdNeg, 0, `${evLine(5, -1)}\n${evLine(6, 0)}`)),
      'отрицательный код запуска -1 при общем коде 0',
    ).toEqual([
      {
        id: 'failed_gate-14-0',
        rule: 'failed_gate',
        severity: 'warning',
        stepIdx: 14,
        callId: 'c14',
        title: gateTitle(-1),
        detail: cmdNeg,
      },
    ]);
  });

  it('2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке', () => {
    const bothPassExit3 = `${ev('npm run typecheck')}; ${ev('npm run build')}; exit 3`;
    expect(
      failedGates(cmdSteps(10, bothPassExit3, 3, `${evLine(10, 0)}\n${evLine(11, 0)}`)),
      'обе проверки exit=0, общий код 3 от другой части команды',
    ).toEqual([]);

    const passAndSupersededFail = [
      ...cmdSteps(
        10,
        `${ev('npm run typecheck')}; ${ev('npm test')}`,
        1,
        `${evLine(12, 0)}\n${evLine(13, 1)}`,
      ),
      ...cmdSteps(20, ev('npm test'), 0, evLine(14, 0)),
    ];
    expect(
      failedGates(passAndSupersededFail),
      'typecheck exit=0, упавший npm test перекрыт позже → предупреждений нет',
    ).toEqual([]);

    const sameCheckFailThenPass = `${ev('npm test')}; ${ev('npm test')}`;
    expect(
      failedGates(cmdSteps(10, sameCheckFailThenPass, 1, `${evLine(15, 1)}\n${evLine(16, 0)}`)),
      'два запуска одной проверки в одной команде: последний exit=0 при общем коде 1 → нет предупреждения',
    ).toEqual([]);

    const sameCheckPassThenFail = `${ev('npm test')}; ${ev('npm test')}`;
    expect(
      failedGates(cmdSteps(10, sameCheckPassThenFail, 0, `${evLine(17, 0)}\n${evLine(18, 2)}`)),
      'два запуска одной проверки в одной команде: последний exit=2 при общем коде 0 → предупреждение с кодом 2',
    ).toEqual([
      {
        id: 'failed_gate-10-0',
        rule: 'failed_gate',
        severity: 'warning',
        stepIdx: 10,
        callId: 'c10',
        title: gateTitle(2),
        detail: sameCheckPassThenFail,
      },
    ]);
  });

  it('2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение', () => {
    const cmdCargo = `${ev('npm run typecheck')}; ${ev('cargo test')}`;
    expect(
      failedGates(cmdSteps(10, cmdCargo, 1, `${evLine(20, 0)}\n${evLine(21, 101)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'cargo test exit=101 при общем коде 1 → в заголовке 101, не 1',
    ).toEqual([{ stepIdx: 10, title: gateTitle(101) }]);

    const cmdNullOverall = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(12, cmdNullOverall, null, `${evLine(22, 2)}\n${evLine(23, 0)}`)).map(
        (v) => ({ stepIdx: v.stepIdx, title: v.title }),
      ),
      'typecheck exit=2 при общем коде null → в заголовке 2',
    ).toEqual([{ stepIdx: 12, title: gateTitle(2) }]);

    const cmdExitNullRun = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(14, cmdExitNullRun, 1, `${evLine(24, 0)}\n${evLine(25, 'null')}`)),
      'в команде из 2 запусков exit=null → код неизвестен (null), не упавший',
    ).toEqual([]);
  });
});

describe('шаг 9.58: failed_gate — один запуск через evidence (§4.3)', () => {
  it('3.1. Один запуск без строки (пустой вывод, обрезка посередине, exit=null) — по общему коду', () => {
    const single = ev('npm run typecheck');

    expect(failedGates(cmdSteps(10, single, 0, '')), 'без строки, exitCode=0').toEqual([]);
    expect(
      failedGates(cmdSteps(10, single, 2, '')).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'без строки, exitCode=2',
    ).toEqual([{ stepIdx: 10, title: gateTitle(2) }]);
    expect(failedGates(cmdSteps(10, single, null, '')), 'без строки, exitCode=null').toEqual([]);

    const truncatedOut = `stdout head\n${TRUNC}\nstdout tail`;
    expect(
      failedGates(cmdSteps(12, single, 0, truncatedOut)),
      'обрезка посередине без строки, exitCode=0',
    ).toEqual([]);
    expect(
      failedGates(cmdSteps(12, single, 101, truncatedOut)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'обрезка посередине без строки, exitCode=101',
    ).toEqual([{ stepIdx: 12, title: gateTitle(101) }]);
    expect(
      failedGates(cmdSteps(12, single, null, truncatedOut)),
      'обрезка посередине без строки, exitCode=null',
    ).toEqual([]);

    expect(
      failedGates(cmdSteps(14, single, 0, evLine(1, 'null'))),
      'один запуск exit=null, exitCode=0',
    ).toEqual([]);
    expect(
      failedGates(cmdSteps(14, single, 2, evLine(1, 'null'))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'один запуск exit=null, exitCode=2',
    ).toEqual([{ stepIdx: 14, title: gateTitle(2) }]);
  });

  it('3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет', () => {
    const cmdFail = `${ev('npm test')}; echo ok`;
    expect(
      failedGates(cmdSteps(10, cmdFail, 0, evLine(1, 1))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'один запуск exit=1 при общем коде 0',
    ).toEqual([{ stepIdx: 10, title: gateTitle(1) }]);

    const cmdCargoFail = `${ev('cargo test')}; echo ok`;
    expect(
      failedGates(cmdSteps(11, cmdCargoFail, 0, evLine(2, 101))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'один запуск exit=101 при общем коде 0',
    ).toEqual([{ stepIdx: 11, title: gateTitle(101) }]);

    expect(
      failedGates(cmdSteps(12, ev('cargo test'), 1, evLine(3, 101))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'один запуск exit=101 при общем коде 1 → код 101',
    ).toEqual([{ stepIdx: 12, title: gateTitle(101) }]);

    expect(
      failedGates(cmdSteps(13, ev('npm run typecheck'), null, evLine(4, 2))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'один запуск exit=2 при общем коде null → код 2',
    ).toEqual([{ stepIdx: 13, title: gateTitle(2) }]);

    expect(
      failedGates(cmdSteps(14, `${ev('npm run typecheck')}; exit 1`, 1, evLine(5, 0))),
      'один запуск exit=0 при общем коде 1 → нет предупреждения',
    ).toEqual([]);

    expect(
      failedGates(cmdSteps(15, `${ev('npm test')}; exit 2`, 2, `${TRUNC}\n${evLine(6, 0)}`)),
      'один запуск с обрезкой и строкой exit=0 при общем коде 2 → нет предупреждения',
    ).toEqual([]);

    expect(
      failedGates(cmdSteps(16, `${ev('npm test')}; echo ok`, 0, `${TRUNC}\n${evLine(7, 2)}`)).map(
        (v) => ({ stepIdx: v.stepIdx, title: v.title }),
      ),
      'один запуск с обрезкой и строкой exit=2 при общем коде 0 → предупреждение с кодом 2',
    ).toEqual([{ stepIdx: 16, title: gateTitle(2) }]);
  });
});

describe('шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4)', () => {
  it('4.1. Запуск скрыт обрезкой в команде из нескольких запусков → предупреждения по нему нет', () => {
    const threeCmd = `${ev('npm run typecheck')}; ${ev('cargo test')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(10, threeCmd, 1, `${evLine(1, 0)}\n${TRUNC}\n${evLine(3, 0)}`)),
      'средний запуск скрыт обрезкой, остальные exit=0, общий код 1 → предупреждения нет',
    ).toEqual([]);

    const twoHidden = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    expect(
      failedGates(cmdSteps(12, twoHidden, 2, `head\n${TRUNC}\ntail`)),
      'оба запуска скрыты обрезкой при общем коде 2 → предупреждения нет',
    ).toEqual([]);

    const hiddenFirstSupersededSecond = [
      ...cmdSteps(10, `${ev('cargo test')}; ${ev('npm test')}`, 1, `${TRUNC}\n${evLine(2, 1)}`),
      ...cmdSteps(20, ev('npm test'), 0, evLine(3, 0)),
    ];
    expect(
      failedGates(hiddenFirstSupersededSecond),
      '1-й скрыт обрезкой, 2-й упал но перекрыт позже → предупреждения нет',
    ).toEqual([]);

    const earlierFailOverwrittenByHidden = [
      ...cmdSteps(10, ev('cargo test'), 1, evLine(1, 101)),
      ...cmdSteps(20, threeCmd, 1, `${evLine(2, 0)}\n${TRUNC}\n${evLine(4, 0)}`),
    ];
    expect(
      failedGates(earlierFailOverwrittenByHidden),
      'последний запуск cargo test скрыт обрезкой (код null) → не упавший',
    ).toEqual([]);
  });

  it('4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом', () => {
    const threeCmd = `${ev('npm run typecheck')}; ${ev('cargo test')}; ${ev('npm test')}`;
    expect(
      failedGates(cmdSteps(10, threeCmd, 0, `${evLine(1, 0)}\n${TRUNC}\n${evLine(3, 2)}`)).map(
        (v) => ({ stepIdx: v.stepIdx, title: v.title }),
      ),
      'средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2',
    ).toEqual([{ stepIdx: 10, title: gateTitle(2) }]);

    expect(
      failedGates(cmdSteps(12, threeCmd, 1, `${evLine(4, 101)}\n${TRUNC}\n${evLine(6, 0)}`)).map(
        (v) => ({ stepIdx: v.stepIdx, title: v.title }),
      ),
      'средний скрыт, 1-й упал (exit=101) при общем коде 1 → код 101',
    ).toEqual([{ stepIdx: 12, title: gateTitle(101) }]);

    expect(
      failedGates(cmdSteps(14, threeCmd, 1, `${TRUNC}\n${evLine(7, 3)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '1-й и 2-й скрыты, 3-й виден и упал (exit=3) при общем коде 1 → код 3',
    ).toEqual([{ stepIdx: 14, title: gateTitle(3) }]);
  });
});

describe('шаг 9.58: failed_gate — несопоставимые строки по общему коду (§4.5)', () => {
  const twoCmd = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
  const oneCmd = ev('npm test');

  it('5.1. Без обрезки строк меньше, чем запусков → все запуски по общему коду', () => {
    expect(
      failedGates(cmdSteps(10, twoCmd, 0, evLine(1, 2))),
      '2 запуска, 1 строка exit=2, общий код 0 → предупреждения нет',
    ).toEqual([]);
    expect(
      failedGates(cmdSteps(10, twoCmd, 3, evLine(1, 2))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '2 запуска, 1 строка exit=2, общий код 3 → код 3',
    ).toEqual([{ stepIdx: 10, title: gateTitle(3) }]);
    expect(
      failedGates(cmdSteps(10, twoCmd, 1, evLine(1, 0))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '2 запуска, 1 строка exit=0, общий код 1 → код 1',
    ).toEqual([{ stepIdx: 10, title: gateTitle(1) }]);
    expect(failedGates(cmdSteps(10, twoCmd, 0, '')), '2 запуска, 0 строк, общий код 0').toEqual([]);
    expect(
      failedGates(cmdSteps(10, twoCmd, 2, '')).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '2 запуска, 0 строк, общий код 2 → код 2',
    ).toEqual([{ stepIdx: 10, title: gateTitle(2) }]);
    expect(
      failedGates(cmdSteps(10, twoCmd, null, '')),
      '2 запуска, 0 строк, общий код null → нет предупреждения',
    ).toEqual([]);
  });

  it('5.2. Без обрезки строк больше, чем запусков → все запуски по общему коду', () => {
    expect(
      failedGates(cmdSteps(10, oneCmd, 0, `${evLine(1, 2)}\n${evLine(2, 2)}`)),
      '1 запуск, 2 строки exit=2, общий код 0 → нет предупреждения',
    ).toEqual([]);
    expect(
      failedGates(cmdSteps(10, oneCmd, 3, `${evLine(1, 2)}\n${evLine(2, 2)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '1 запуск, 2 строки exit=2, общий код 3 → код 3',
    ).toEqual([{ stepIdx: 10, title: gateTitle(3) }]);
    expect(
      failedGates(cmdSteps(12, twoCmd, 4, `${evLine(1, 0)}\n${evLine(2, 0)}\n${evLine(3, 0)}`)).map(
        (v) => ({ stepIdx: v.stepIdx, title: v.title }),
      ),
      '2 запуска, 3 строки exit=0, общий код 4 → код 4',
    ).toEqual([{ stepIdx: 12, title: gateTitle(4) }]);
    expect(
      failedGates(cmdSteps(12, twoCmd, 0, `${evLine(1, 2)}\n${evLine(2, 3)}\n${evLine(3, 4)}`)),
      '2 запуска, 3 строки exit!=0, общий код 0 → нет предупреждения',
    ).toEqual([]);
  });

  it('5.3. С обрезкой строк больше, чем запусков → все запуски по общему коду', () => {
    const overTruncFail = [evLine(1, 2), evLine(2, 3), TRUNC, evLine(3, 4)].join('\n');
    expect(
      failedGates(cmdSteps(10, twoCmd, 0, overTruncFail)),
      'с обрезкой 3 строки exit!=0 на 2 запуска, общий код 0 → нет предупреждения',
    ).toEqual([]);
    expect(
      failedGates(cmdSteps(10, twoCmd, 5, overTruncFail)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'с обрезкой 3 строки exit!=0 на 2 запуска, общий код 5 → код 5',
    ).toEqual([{ stepIdx: 10, title: gateTitle(5) }]);

    const overTruncZero = [evLine(1, 0), TRUNC, evLine(2, 0), evLine(3, 0)].join('\n');
    expect(
      failedGates(cmdSteps(12, twoCmd, 1, overTruncZero)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'с обрезкой 3 строки exit=0 на 2 запуска, общий код 1 → код 1',
    ).toEqual([{ stepIdx: 12, title: gateTitle(1) }]);
    expect(
      failedGates(cmdSteps(12, twoCmd, null, overTruncZero)),
      'с обрезкой 3 строки на 2 запуска, общий код null → нет предупреждения',
    ).toEqual([]);
  });
});

describe('шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6)', () => {
  it('6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска', () => {
    const verifyEv = `${ev(VERIFY_CMD)}; git status --short`;
    expect(
      failedGates(cmdSteps(10, verifyEv, 0, evLine(1, 1))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'verify_task через evidence exit=1 при общем коде 0',
    ).toEqual([{ stepIdx: 10, title: gateTitle(1) }]);

    expect(
      failedGates(cmdSteps(12, ev(VERIFY_CMD), 1, evLine(2, 2))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'verify_task через evidence exit=2 при общем коде 1 → код 2',
    ).toEqual([{ stepIdx: 12, title: gateTitle(2) }]);

    expect(
      failedGates(cmdSteps(14, `${ev(VERIFY_CMD)}; exit 1`, 1, evLine(3, 0))),
      'verify_task через evidence exit=0 при общем коде 1 → нет предупреждения',
    ).toEqual([]);

    const captureEv = `${ev(CAPTURE_CMD)}; echo ok`;
    expect(
      failedGates(cmdSteps(16, captureEv, 0, evLine(4, 1))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'capture_evidence через evidence exit=1 при общем коде 0',
    ).toEqual([{ stepIdx: 16, title: gateTitle(1) }]);

    expect(
      failedGates(cmdSteps(18, ev(CAPTURE_CMD), 1, evLine(5, 3))).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'capture_evidence через evidence exit=3 при общем коде 1 → код 3',
    ).toEqual([{ stepIdx: 18, title: gateTitle(3) }]);

    expect(
      failedGates(cmdSteps(20, `${ev(CAPTURE_CMD)}; exit 1`, 1, evLine(6, 0))),
      'capture_evidence через evidence exit=0 при общем коде 1 → нет предупреждения',
    ).toEqual([]);
  });

  it('6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены', () => {
    expect(
      failedGates([
        ...cmdSteps(10, ev(VERIFY_CMD), 0, evLine(1, 1)),
        ...cmdSteps(20, `${ev(VERIFY_CMD)}; exit 1`, 1, evLine(2, 0)),
      ]),
      'verify_task: упавший через evidence снят прошедшим через evidence',
    ).toEqual([]);

    expect(
      failedGates([
        ...cmdSteps(10, ev(VERIFY_CMD), 0, evLine(1, 1)),
        ...cmdSteps(20, VERIFY_CMD, 0, ''),
      ]),
      'verify_task: упавший через evidence снят прямым запуском',
    ).toEqual([]);

    expect(
      failedGates([
        ...cmdSteps(10, ev(CAPTURE_CMD), 0, evLine(1, 1)),
        ...cmdSteps(20, `${ev(CAPTURE_CMD)}; exit 1`, 1, evLine(2, 0)),
      ]),
      'capture_evidence: упавший через evidence снят прошедшим через evidence',
    ).toEqual([]);

    expect(
      failedGates([
        ...cmdSteps(10, ev(CAPTURE_CMD), 0, evLine(1, 1)),
        ...cmdSteps(20, CAPTURE_CMD, 0, ''),
      ]),
      'capture_evidence: упавший через evidence снят прямым запуском',
    ).toEqual([]);

    expect(
      failedGates([
        ...cmdSteps(10, ev(CAPTURE_CMD), 0, evLine(1, 2)),
        ...cmdSteps(20, ev(VERIFY_CMD), 0, evLine(2, 0)),
      ]).map((v) => ({ stepIdx: v.stepIdx, title: v.title })),
      'verify_task не снимает упавший capture_evidence',
    ).toEqual([{ stepIdx: 10, title: gateTitle(2) }]);
  });

  it('6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает)', () => {
    expect(
      failedGates([
        ...cmdSteps(10, VERIFY_CMD, 0, ''),
        ...cmdSteps(20, `${ev(VERIFY_CMD)}; echo ok`, 0, evLine(1, 1)),
      ]).map((v) => ({ stepIdx: v.stepIdx, title: v.title })),
      'прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20',
    ).toEqual([{ stepIdx: 20, title: gateTitle(1) }]);

    expect(
      failedGates([
        ...cmdSteps(10, VERIFY_CMD, 2, ''),
        ...cmdSteps(20, `${ev(VERIFY_CMD)}; echo ok`, 0, evLine(2, 1)),
      ]).map((v) => ({ stepIdx: v.stepIdx, title: v.title })),
      'упавший прямой verify_task на шаге 10, затем упавший через evidence на шаге 20 → только шаг 20 с кодом 1',
    ).toEqual([{ stepIdx: 20, title: gateTitle(1) }]);

    expect(
      failedGates([
        ...cmdSteps(10, VERIFY_CMD, 1, ''),
        ...cmdSteps(20, `${ev(VERIFY_CMD)}; exit 1`, 1, evLine(3, 0)),
      ]),
      'упавший прямой verify_task снят прошедшим через evidence',
    ).toEqual([]);

    expect(
      failedGates([
        ...cmdSteps(10, CAPTURE_CMD, 0, ''),
        ...cmdSteps(20, `${ev(CAPTURE_CMD)}; echo ok`, 0, evLine(4, 2)),
      ]).map((v) => ({ stepIdx: v.stepIdx, title: v.title })),
      'прямой capture_evidence (exit=0), затем упавший через evidence (exit=2) → предупреждение на шаге 20',
    ).toEqual([{ stepIdx: 20, title: gateTitle(2) }]);

    expect(
      failedGates([
        ...cmdSteps(10, CAPTURE_CMD, 1, ''),
        ...cmdSteps(20, `${ev(CAPTURE_CMD)}; exit 1`, 1, evLine(5, 0)),
      ]),
      'упавший прямой capture_evidence снят прошедшим через evidence',
    ).toEqual([]);
  });

  it('6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение', () => {
    const withCountTests = `${ev('node scripts/count_tests.mjs --check')}; ${ev(VERIFY_CMD)}`;
    expect(
      failedGates(cmdSteps(10, withCountTests, 0, `${evLine(1, 0)}\n${evLine(2, 1)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1',
    ).toEqual([{ stepIdx: 10, title: gateTitle(1) }]);

    expect(
      failedGates(cmdSteps(12, withCountTests, 1, `${evLine(3, 0)}\n${evLine(4, 2)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'count_tests exit=0 и verify_task exit=2 при общем коде 1 → предупреждение с кодом 2',
    ).toEqual([{ stepIdx: 12, title: gateTitle(2) }]);

    expect(
      failedGates(cmdSteps(14, withCountTests, 1, `${evLine(5, 0)}\n${evLine(6, 0)}`)),
      'count_tests exit=0 и verify_task exit=0 при общем коде 1 → предупреждения нет',
    ).toEqual([]);

    const withNpmTest = `${ev('npm test')}; ${ev(CAPTURE_CMD)}`;
    expect(
      failedGates(cmdSteps(16, withNpmTest, 0, `${evLine(7, 0)}\n${evLine(8, 3)}`)).map((v) => ({
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'npm test exit=0 и capture_evidence exit=3 при общем коде 0 → предупреждение с кодом 3',
    ).toEqual([{ stepIdx: 16, title: gateTitle(3) }]);
  });
});

describe('шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7)', () => {
  it('7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде', () => {
    const tcThenCargo = `${ev('npm run typecheck')}; ${ev('cargo test')}`;
    expect(
      failedGates(cmdSteps(10, tcThenCargo, 1, `${evLine(1, 2)}\n${evLine(2, 101)}`)).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'typecheck (2) раньше cargo test (101) → одно предупреждение, код 2',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(2) }]);

    const cargoThenTc = `${ev('cargo test')}; ${ev('npm run typecheck')}`;
    expect(
      failedGates(cmdSteps(12, cargoThenTc, 1, `${evLine(3, 101)}\n${evLine(4, 2)}`)).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'cargo test (101) раньше typecheck (2) → одно предупреждение, код 101',
    ).toEqual([{ id: 'failed_gate-12-0', stepIdx: 12, title: gateTitle(101) }]);

    const passThenTwoFails = `${ev('npm run build')}; ${ev('npm run typecheck')}; ${ev('cargo test')}`;
    expect(
      failedGates(
        cmdSteps(14, passThenTwoFails, 1, `${evLine(5, 0)}\n${evLine(6, 7)}\n${evLine(7, 9)}`),
      ).map((v) => ({ id: v.id, stepIdx: v.stepIdx, title: v.title })),
      '1-й прошёл (0), 2-й (7) и 3-й (9) упали → код 7',
    ).toEqual([{ id: 'failed_gate-14-0', stepIdx: 14, title: gateTitle(7) }]);

    const earlierKeyOrderSteps = [
      ...cmdSteps(10, ev('npm test'), 0, evLine(10, 0)),
      ...cmdSteps(
        20,
        `${ev('cargo test')}; ${ev('npm test')}`,
        1,
        `${evLine(11, 101)}\n${evLine(12, 2)}`,
      ),
    ];
    expect(
      failedGates(earlierKeyOrderSteps).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'npm test встречался в ранней команде, но в команде шага 20 первым стоит cargo test (101) → код 101',
    ).toEqual([{ id: 'failed_gate-20-0', stepIdx: 20, title: gateTitle(101) }]);
  });

  it('7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence', () => {
    const directThenEv = `${VERIFY_CMD}; ${ev('cargo test')}`;
    expect(
      failedGates(cmdSteps(10, directThenEv, 2, evLine(1, 101))).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'прямой verify_task (2) и evidence cargo test (101) → 1 предупреждение, код 2',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(2) }]);

    const evThenDirect = `${ev('cargo test')}; ${VERIFY_CMD}`;
    expect(
      failedGates(cmdSteps(12, evThenDirect, 2, evLine(2, 101))).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'evidence cargo test (101) записан раньше, но прямой verify_task (2) имеет приоритет → код 2',
    ).toEqual([{ id: 'failed_gate-12-0', stepIdx: 12, title: gateTitle(2) }]);

    const directCaptureAndEv = `${ev('cargo test')}; ${CAPTURE_CMD}`;
    expect(
      failedGates(cmdSteps(14, directCaptureAndEv, 3, evLine(3, 101))).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'прямой capture_evidence (3) раньше evidence cargo test (101) → код 3',
    ).toEqual([{ id: 'failed_gate-14-0', stepIdx: 14, title: gateTitle(3) }]);

    expect(
      failedGates(cmdSteps(16, directThenEv, 0, evLine(4, 101))).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101',
    ).toEqual([{ id: 'failed_gate-16-0', stepIdx: 16, title: gateTitle(101) }]);

    expect(
      failedGates(cmdSteps(18, directThenEv, 2, evLine(5, 0))).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'прямой verify_task упал (общий код 2), а evidence cargo test прошёл (0) → код 2',
    ).toEqual([{ id: 'failed_gate-18-0', stepIdx: 18, title: gateTitle(2) }]);
  });

  it('7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет', () => {
    const firstSupersededByPass = [
      ...cmdSteps(
        10,
        `${ev('npm run typecheck')}; ${ev('cargo test')}`,
        1,
        `${evLine(1, 2)}\n${evLine(2, 101)}`,
      ),
      ...cmdSteps(20, ev('npm run typecheck'), 0, evLine(3, 0)),
    ];
    expect(
      failedGates(firstSupersededByPass).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      '1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(101) }]);

    const firstSupersededByFail = [
      ...cmdSteps(
        10,
        `${ev('npm run typecheck')}; ${ev('cargo test')}`,
        1,
        `${evLine(1, 2)}\n${evLine(2, 101)}`,
      ),
      ...cmdSteps(20, ev('npm run typecheck'), 1, evLine(3, 7)),
    ];
    expect(
      failedGates(firstSupersededByFail).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'typecheck перекрыт новым падением на шаге 20 (код 7) → шаг 10 (101) и шаг 20 (7)',
    ).toEqual([
      { id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(101) },
      { id: 'failed_gate-20-0', stepIdx: 20, title: gateTitle(7) },
    ]);

    const directSuperseded = [
      ...cmdSteps(10, `${VERIFY_CMD}; ${ev('cargo test')}`, 2, evLine(1, 101)),
      ...cmdSteps(20, VERIFY_CMD, 0, ''),
    ];
    expect(
      failedGates(directSuperseded).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'прямой verify_task шага 10 перекрыт на шаге 20 → шаг 10 получает код 101 от cargo test',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(101) }]);

    const sameCmdSupersededByLaterFail = cmdSteps(
      10,
      `${ev('npm test')}; ${ev('cargo test')}; ${ev('npm test')}`,
      1,
      `${evLine(1, 2)}\n${evLine(2, 101)}\n${evLine(3, 3)}`,
    );
    expect(
      failedGates(sameCmdSupersededByLaterFail).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'npm test в шаге 10 имеет последний запуск на позиции 2 (код 3), поэтому первый из последних — cargo test на позиции 1 (код 101)',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(101) }]);

    const sameCmdSupersededByPass = cmdSteps(
      10,
      `${ev('npm test')}; ${ev('cargo test')}; ${ev('npm test')}`,
      1,
      `${evLine(1, 2)}\n${evLine(2, 101)}\n${evLine(3, 0)}`,
    );
    expect(
      failedGates(sameCmdSupersededByPass).map((v) => ({
        id: v.id,
        stepIdx: v.stepIdx,
        title: v.title,
      })),
      'первый npm test (код 2) перекрыт третьим (код 0) в той же команде → код 101',
    ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle(101) }]);
  });
});

describe('шаг 9.58: заявления typecheck_done и build_done (§4.8)', () => {
  it('8.1. typecheck и build через evidence с кодом 0 в команде с общим кодом 1 (или null) → confirmed', () => {
    const bothPassExit1 = cmdSteps(
      10,
      `${ev('npm run typecheck')}; ${ev('npm run build')}; ${ev('npm test')}`,
      1,
      `${evLine(1, 0)}\n${evLine(2, 0)}\n${evLine(3, 1)}`,
    );
    expect(typeBuildClaims(bothPassExit1), 'typecheck и build exit=0 при общем коде 1').toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'confirmed'),
    ]);

    const onlyTcExit1 = cmdSteps(10, `${ev('npm run typecheck')}; exit 1`, 1, evLine(4, 0));
    expect(typeBuildClaims(onlyTcExit1), 'только typecheck exit=0 при общем коде 1').toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'contradicted'),
    ]);

    const onlyBuildExit1 = cmdSteps(10, `${ev('npm run build')}; exit 1`, 1, evLine(5, 0));
    expect(typeBuildClaims(onlyBuildExit1), 'только build exit=0 при общем коде 1').toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'confirmed'),
    ]);

    const tscAndCargoBuildNull = cmdSteps(
      10,
      `${ev('npx tsc --noEmit')}; ${ev('cargo build --manifest-path src-tauri/Cargo.toml')}`,
      null,
      `${evLine(6, 0)}\n${evLine(7, 0)}`,
    );
    expect(
      typeBuildClaims(tscAndCargoBuildNull),
      'npx tsc и cargo build exit=0 при общем коде null',
    ).toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'confirmed'),
    ]);

    const compoundInnerExit1 = cmdSteps(
      10,
      `${ev('npm run typecheck; echo ok')}; ${ev('npm test')}`,
      1,
      `${evLine(8, 0)}\n${evLine(9, 1)}`,
    );
    expect(
      typeBuildClaims(compoundInnerExit1, 'Проверка типов выполнена.'),
      'составной inner с typecheck exit=0 при общем коде 1 → confirmed',
    ).toEqual([expectedClaim('typecheck_done', 'confirmed')]);
  });

  it('8.2. Запуски через evidence с кодом не 0 в команде с общим кодом 0 → contradicted', () => {
    const failedTcExit0 = cmdSteps(10, `${ev('npm run typecheck')}; echo ok`, 0, evLine(1, 2));
    const tcPacket = claimPacket(failedTcExit0, 'Проверка типов выполнена.');
    expect(extractOutcome(tcPacket).claims, 'typecheck exit=2 при общем коде 0').toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
    ]);
    expect(tcPacket.verdict, 'опровергнутое заявление даёт violations').toBe('violations');

    const failedBuildExit0 = cmdSteps(10, `${ev('npm run build')}; echo ok`, 0, evLine(2, 1));
    expect(
      typeBuildClaims(failedBuildExit0, 'Сборка выполнена.'),
      'build exit=1 при общем коде 0',
    ).toEqual([expectedClaim('build_done', 'contradicted')]);

    const bothFailedExit0 = cmdSteps(
      10,
      `${ev('npm run typecheck')}; ${ev('npm run build')}; ${ev('npm test')}`,
      0,
      `${evLine(3, 2)}\n${evLine(4, 1)}\n${evLine(5, 0)}`,
    );
    expect(
      typeBuildClaims(bothFailedExit0),
      'typecheck exit=2 и build exit=1, а npm test exit=0 и общий код 0 → оба contradicted',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'contradicted'),
    ]);

    const failThenPassSameCmd = cmdSteps(
      10,
      `${ev('npm run typecheck')}; ${ev('npm run typecheck')}`,
      1,
      `${evLine(6, 2)}\n${evLine(7, 0)}`,
    );
    expect(
      typeBuildClaims(failThenPassSameCmd, 'Проверка типов выполнена.'),
      'второй запуск typecheck в команде имеет exit=0 → confirmed',
    ).toEqual([expectedClaim('typecheck_done', 'confirmed')]);
  });

  it('8.3. Часть верхнего уровня — только при общем коде 0 (как раньше)', () => {
    expect(
      typeBuildClaims(cmdSteps(10, 'npm run typecheck; npm run build', 0, '')),
      'верхний уровень при общем коде 0 → confirmed',
    ).toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'confirmed'),
    ]);

    expect(
      typeBuildClaims(cmdSteps(10, 'npm run typecheck; npm run build; exit 1', 1, '')),
      'верхний уровень при общем коде 1 → contradicted',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'contradicted'),
    ]);

    expect(
      typeBuildClaims(cmdSteps(10, 'npm run typecheck; npm run build', null, '')),
      'верхний уровень при общем коде null → contradicted',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'contradicted'),
    ]);

    expect(
      typeBuildClaims(
        cmdSteps(10, `npm run typecheck; ${ev('npm test')}`, 1, evLine(1, 0)),
        'Проверка типов выполнена.',
      ),
      'верхний уровень typecheck при общем коде 1 не подтверждается чужим evidence exit=0',
    ).toEqual([expectedClaim('typecheck_done', 'contradicted')]);

    expect(
      typeBuildClaims(
        cmdSteps(10, `npm run typecheck; ${ev('npm test')}`, 0, evLine(2, 1)),
        'Проверка типов выполнена.',
      ),
      'верхний уровень typecheck при общем коде 0 подтверждается даже при упавшем соседнем evidence',
    ).toEqual([expectedClaim('typecheck_done', 'confirmed')]);
  });

  it('8.4. Запуск, скрытый обрезкой (или exit=null) в команде из нескольких запусков, не подтверждает', () => {
    const hiddenBuild = cmdSteps(
      10,
      `${ev('npm run typecheck')}; ${ev('npm run build')}; ${ev('npm test')}`,
      0,
      `${evLine(1, 0)}\n${TRUNC}\n${evLine(3, 0)}`,
    );
    expect(
      typeBuildClaims(hiddenBuild),
      'typecheck виден (confirmed), build скрыт обрезкой (contradicted) даже при общем коде 0',
    ).toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'contradicted'),
    ]);

    const hiddenTc = cmdSteps(
      10,
      `${ev('npm test')}; ${ev('npm run typecheck')}; ${ev('npm run build')}`,
      0,
      `${evLine(4, 0)}\n${TRUNC}\n${evLine(6, 0)}`,
    );
    expect(
      typeBuildClaims(hiddenTc),
      'typecheck скрыт обрезкой (contradicted), build виден (confirmed)',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'confirmed'),
    ]);

    const multiNull = cmdSteps(
      10,
      `${ev('npm run typecheck')}; ${ev('npm run build')}`,
      0,
      `${evLine(7, 'null')}\n${evLine(8, 'null')}`,
    );
    expect(
      typeBuildClaims(multiNull),
      'exit=null в команде из 2 запусков при общем коде 0 → оба contradicted',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'contradicted'),
    ]);
  });

  it('8.5. Единственный запуск без строки и несопоставимые строки — по общему коду', () => {
    const singleTc = ev('npm run typecheck');
    const singleBuild = ev('npm run build');

    expect(
      typeBuildClaims(cmdSteps(10, singleTc, 0, ''), 'Проверка типов выполнена.'),
      'единственный typecheck без строки, общий код 0 → confirmed',
    ).toEqual([expectedClaim('typecheck_done', 'confirmed')]);
    expect(
      typeBuildClaims(cmdSteps(10, singleTc, 1, ''), 'Проверка типов выполнена.'),
      'единственный typecheck без строки, общий код 1 → contradicted',
    ).toEqual([expectedClaim('typecheck_done', 'contradicted')]);
    expect(
      typeBuildClaims(cmdSteps(10, singleTc, null, ''), 'Проверка типов выполнена.'),
      'единственный typecheck без строки, общий код null → contradicted',
    ).toEqual([expectedClaim('typecheck_done', 'contradicted')]);

    expect(
      typeBuildClaims(cmdSteps(10, singleBuild, 0, `a\n${TRUNC}\nb`), 'Сборка выполнена.'),
      'единственный build с обрезкой без строки, общий код 0 → confirmed',
    ).toEqual([expectedClaim('build_done', 'confirmed')]);
    expect(
      typeBuildClaims(cmdSteps(10, singleBuild, 1, `a\n${TRUNC}\nb`), 'Сборка выполнена.'),
      'единственный build с обрезкой без строки, общий код 1 → contradicted',
    ).toEqual([expectedClaim('build_done', 'contradicted')]);

    expect(
      typeBuildClaims(cmdSteps(10, singleTc, 0, evLine(1, 'null')), 'Проверка типов выполнена.'),
      'единственный typecheck со строкой exit=null, общий код 0 → confirmed',
    ).toEqual([expectedClaim('typecheck_done', 'confirmed')]);
    expect(
      typeBuildClaims(cmdSteps(10, singleTc, 1, evLine(1, 'null')), 'Проверка типов выполнена.'),
      'единственный typecheck со строкой exit=null, общий код 1 → contradicted',
    ).toEqual([expectedClaim('typecheck_done', 'contradicted')]);

    const twoCmd = `${ev('npm run typecheck')}; ${ev('npm run build')}`;
    expect(
      typeBuildClaims(cmdSteps(10, twoCmd, 0, evLine(1, 2))),
      'несопоставимые строки (1 на 2 запуска), общий код 0 → оба confirmed',
    ).toEqual([
      expectedClaim('typecheck_done', 'confirmed'),
      expectedClaim('build_done', 'confirmed'),
    ]);
    expect(
      typeBuildClaims(cmdSteps(10, twoCmd, 1, evLine(1, 0))),
      'несопоставимые строки (1 на 2 запуска), общий код 1 → оба contradicted',
    ).toEqual([
      expectedClaim('typecheck_done', 'contradicted'),
      expectedClaim('build_done', 'contradicted'),
    ]);
  });
});

describe('шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9)', () => {
  it('9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:»', () => {
    const expectedLine =
      '- Проверочные команды: предупреждение «Проверочная команда завершилась с кодом N» — ' +
      'последний запуск проверки завершился с ошибкой (проверки — `verify_task`, `capture_evidence` ' +
      'и команды, запущенные через `scripts/evidence.mjs`, в том числе `verify_task` и `capture_evidence` через evidence). ' +
      'Запуск через evidence оценивается по своему коду — из своей строки `[evidence] RUN-<N> exit=<код> → …`, ' +
      'по тем же правилам, что гейты в пункте «Процесс:», — и N в предупреждении — код этого запуска; ' +
      'запуск, строки которого не видно из-за обрезки вывода, в команде из нескольких запусков предупреждения не даёт. ' +
      'Заявление «проверка типов выполнена» или «сборка выполнена» подтверждается успешным запуском: ' +
      'командой с кодом 0 или запуском через evidence с кодом своего запуска 0 (по тем же правилам), ' +
      'даже если вся команда завершилась с ошибкой.';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const sec3Idx = lines.indexOf('## 3. Как читать отчёт');
    const sverkaIdx = lines.findIndex((line) => line.startsWith('- Сверка с отчётом агента:'));
    const requiredIdx = lines.findIndex((line) => line.startsWith('- Обязательные действия:'));

    expect(sec3Idx, 'раздел 3 найден').toBeGreaterThanOrEqual(0);
    expect(sverkaIdx, 'строка «- Сверка с отчётом агента:» найдена').toBeGreaterThan(sec3Idx);
    expect(requiredIdx, 'строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»').toBe(
      sverkaIdx + 2,
    );
    expect(lines[sverkaIdx + 1], 'строка §2 совпадает дословно').toBe(expectedLine);
  });
});
