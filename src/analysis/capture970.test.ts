import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.70 (§6 пп. 1–5, docs/tasks/step_9.70_tz.md):
// 1) реальная фикстура audits из tests/fixtures/capture970_real.json (buildAuditPacket: test_count и testRuns);
// 2) реальная фикстура subs из tests/fixtures/capture970_real.json (checkSubagent с шаблонами из evidence_config);
// 3) проверка сессии на собранных шагах: 2-я vs 1-я строка, command_status, сумма 2/3 строк, приоритет строки над суммой
//    и раннего вывода, приоритет «Сумма последних прогонов», отсутствие числа и обрезка, валидный/невалидный формат §1,
//    игнорирование view_file/read_file, неизменность testRuns;
// 4) проверка саба на собранных шагах: 2-я строка и сверка failed, сумма 2/3 строк с «=», совпадение с прогоном,
//    несовпадение/обрезка/нераспознанный прогон, ранний запуск той же команды, посредник (9.25), свободный текст, формат §1;
// 5) дословная строка §4 в docs/VERIFIER_GUIDE.md сразу после «- Проблемы выполнения:» перед пустой строкой.
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep, выводы команд и отчёты сабов в памяти
// для модульных проверок §§1–3 и §6 пп. 3–4; спецификация: docs/tasks/step_9.70_tz.md §§1–6.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  buildAuditPacket,
  type AuditConfig,
  type AuditPacket,
  type Claim,
  type TestRun,
} from './audit';
import { parseTestPatterns } from './processChecks';
import {
  checkSubagent,
  type DelegateInput,
  type SubagentCheck,
  type SubagentLinkInput,
} from './subagentCheck';

interface CaptureEntrySnapshot {
  file: string;
  passed: number;
  failed: number;
}

interface FixtureOutput970 {
  session: string;
  step_idx: number;
  note: string;
  tool_name: string;
  text: string;
  captures: CaptureEntrySnapshot[];
}

interface AuditClaimSnapshot {
  kind: Claim['kind'];
  text: string;
  status: Claim['status'];
  detail: string;
}

interface FixtureAudit970 {
  session: string;
  note: string;
  workspace_root: string;
  steps: DecodedStep[];
  test_runs: TestRun[];
  old: AuditClaimSnapshot[];
  new: AuditClaimSnapshot[];
}

interface SubClaimSnapshot {
  kind: string;
  text: string;
  status: string;
  detail: string;
}

interface SubOutcomeSnapshot {
  verdict: string;
  signals: string[];
  claims: SubClaimSnapshot[];
}

interface FixtureSub970 {
  orchestrator: string;
  id: string;
  note: string;
  link: SubagentLinkInput;
  child: {
    cascade_id: string;
    parent_cascade_id: string | null;
    subagents: unknown;
    steps: DecodedStep[];
  };
  old: SubOutcomeSnapshot;
  new: SubOutcomeSnapshot;
}

interface Fixture970 {
  _source: string;
  evidence_config: string;
  outputs: FixtureOutput970[];
  audits: FixtureAudit970[];
  subs: FixtureSub970[];
}

const ROOT_DIR = process.cwd();
const FIXTURE = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/capture970_real.json'), 'utf8'),
) as Fixture970;
const VERIFIER_GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');
const DEFAULT_CFG: AuditConfig = { workspaceRoot: 'f:/AI/proj' };

const EXPECTED_GUIDE_LINE =
  '- Строки capture_evidence: `scripts/capture_evidence.mjs` печатает итог каждого набора отдельной строкой `[capture] <файл>: N passed, M failed (exit X, RUN-<N>)`, а прогоном команды считается один итог. Поэтому число тестов из ответа агента, которого нет среди прогонов сессии, подтверждается, если оно равно `passed` любой такой строки («Строка capture_evidence (шаг S): <файл>: N passed») или сумме `passed` всех таких строк одного вывода, если их не меньше двух («Сумма строк capture_evidence (шаг S): a + b»). Так же в `check_subagent` / `check_all_subagents`: заявление `test_run` из блока `aoi-report`, числа которого не совпали с прогоном на шаге его команды, подтверждается строкой `[capture]` этого шага с теми же `passed` и `failed` или суммой всех таких строк этого шага, если их не меньше двух.';

let callSeq = 0;
const nextCallId = (): string => `c970_${++callSeq}`;

function makeStep(idx: number, over: Partial<DecodedStep> = {}): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function toolPair(
  callIdx: number,
  toolName: string,
  args: Record<string, unknown>,
  resultText: string,
  opts: { callId?: string; resultIdx?: number; exitCode?: number | null } = {},
): DecodedStep[] {
  const id = opts.callId ?? nextCallId();
  const resultIdx = opts.resultIdx ?? callIdx + 1;
  return [
    makeStep(callIdx, {
      tool_calls: [{ call_id: id, tool_name: toolName, arguments: args }],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: id,
        tool_name: toolName,
        status: 3,
        text: resultText,
        exit_code: opts.exitCode ?? null,
        file_range: null,
      },
    }),
  ];
}

function cmdPair(
  callIdx: number,
  commandLine: string,
  output: string,
  exitCode = 0,
  callId?: string,
): DecodedStep[] {
  return toolPair(callIdx, 'run_command', { CommandLine: commandLine }, output, {
    callId,
    exitCode,
  });
}

function cmdStatusPair(
  callIdx: number,
  output: string,
  exitCode = 0,
  callId?: string,
): DecodedStep[] {
  return toolPair(callIdx, 'command_status', { CommandId: 'bg_capture_970' }, output, {
    callId,
    exitCode,
  });
}

function finalStep(idx: number, text: string): DecodedStep {
  return makeStep(idx, { final_response: text });
}

function testCountClaims(pkt: AuditPacket): AuditClaimSnapshot[] {
  return pkt.claims
    .filter((c) => c.kind === 'test_count')
    .map(({ kind, text, status, detail }) => ({ kind, text, status, detail }));
}

function projectSubOutcome(res: SubagentCheck): SubOutcomeSnapshot {
  return {
    verdict: res.verdict,
    signals: res.signals.map((s) => s.code),
    claims: res.reports.flatMap((r) =>
      r.claims.map(({ kind, text, status, detail }) => ({ kind, text, status, detail })),
    ),
  };
}

function makeBlockReport(
  testRuns: Array<{ command: string; passed: number; failed: number }>,
): string {
  const payload = JSON.stringify({
    files_changed: [],
    commands: [],
    test_runs: testRuns,
    commits: [],
  });
  return `Отчёт саба.\n\n\`\`\`aoi-report\n${payload}\n\`\`\``;
}

function sendMessageStep(idx: number, message: string): DecodedStep {
  return makeStep(idx, {
    tool_calls: [
      {
        call_id: nextCallId(),
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-970', Message: message },
      },
    ],
  });
}

function runSubBlockCase(
  cmdSteps: DecodedStep[],
  testRuns: Array<{ command: string; passed: number; failed: number }>,
  opts: {
    reportChildIdx?: number;
    delegates?: DelegateInput[];
    extraChildSteps?: DecodedStep[];
  } = {},
): SubagentCheck {
  const reportContent = makeBlockReport(testRuns);
  const reportChildIdx = opts.reportChildIdx ?? 10;
  const link: SubagentLinkInput = {
    conversation_id: 'sub-970',
    prompt: 'Выполни задачу и верни блок ```aoi-report.',
    workspace: 'f:/AI/proj',
    instructions: [],
    reports: [{ step_idx: 20, title: null, content: reportContent }],
    kill_step_idx: null,
  };
  const childSteps: DecodedStep[] = [
    ...cmdSteps,
    ...(opts.extraChildSteps ?? []),
    sendMessageStep(reportChildIdx, reportContent),
  ];
  return checkSubagent(link, childSteps, opts.delegates ?? []);
}

describe('шаг 9.70 (§5, §6.1): реальная фикстура audits', () => {
  it('C1.0 (контроль): фикстура содержит 2 сессии audits, 4 вывода outputs и 2 саба subs; у audits new ≠ old', () => {
    expect(FIXTURE.outputs.map((o) => o.session.slice(0, 8))).toEqual([
      'e2732366',
      '00bf9be9',
      '000f3375',
      'e1729c7e',
    ]);
    expect(FIXTURE.audits.map((a) => a.session.slice(0, 8))).toEqual(['000f3375', 'e1729c7e']);
    expect(FIXTURE.subs.map((s) => s.id.slice(0, 8))).toEqual(['e2732366', '00bf9be9']);
    for (const a of FIXTURE.audits) {
      expect(a.new, `${a.session}: new должен отличаться от old`).not.toEqual(a.old);
    }
    for (const s of FIXTURE.subs) {
      expect(s.new, `${s.id}: new должен отличаться от old`).not.toEqual(s.old);
    }
  });

  for (const audit of FIXTURE.audits) {
    const shortId = audit.session.slice(0, 8);
    it(`C1.${shortId}: buildAuditPacket даёт test_count = new (отлично от old) и неизменные testRuns`, () => {
      const pkt = buildAuditPacket(audit.steps, { workspaceRoot: audit.workspace_root });
      const actualClaims = testCountClaims(pkt);

      expect(pkt.testRuns, `${shortId}: testRuns не меняются`).toEqual(audit.test_runs);
      expect(audit.new, `${shortId}: new отличается от old`).not.toEqual(audit.old);
      expect(actualClaims, `${shortId}: ${audit.note}`).toEqual(audit.new);
      expect(actualClaims, `${shortId}: должен отличаться от old`).not.toEqual(audit.old);
    });
  }
});

describe('шаг 9.70 (§5, §6.2): реальная фикстура subs', () => {
  const testPatterns = parseTestPatterns(FIXTURE.evidence_config);

  for (const sub of FIXTURE.subs) {
    const shortId = sub.id.slice(0, 8);
    it(`C2.${shortId}: checkSubagent с testPatterns из evidence_config совпадает с new (отлично от old)`, () => {
      const res = checkSubagent(sub.link, sub.child.steps, [], { testPatterns });
      const actual = projectSubOutcome(res);

      expect(actual, `${shortId}: ${sub.note}`).toEqual(sub.new);
      expect(actual, `${shortId}: должен отличаться от old`).not.toEqual(sub.old);
      expect(res.reports).toHaveLength(1);
    });
  }
});

describe('шаг 9.70 (§1, §2, §6.3): проверка сессии (buildAuditPacket)', () => {
  it('C3.1: 2-я строка capture → confirmed с шагом вывода; 1-я строка → «Есть прогон…»; command_status, 1-я из равных, одиночная строка после vitest', () => {
    // Все 4 настоящих вывода из фикстуры outputs: 1-я строка — «Есть прогон…», 2-я — «Строка capture_evidence».
    for (const out of FIXTURE.outputs) {
      const [first, second] = out.captures;
      const steps: DecodedStep[] = [
        ...cmdPair(10, 'node scripts/capture_evidence.mjs', out.text, 0),
        finalStep(12, `Итог: ${first.passed} passed и ${second.passed} passed.`),
      ];
      const pkt = buildAuditPacket(steps, DEFAULT_CFG);
      expect(testCountClaims(pkt), out.note).toEqual([
        {
          kind: 'test_count',
          text: `${first.passed} passed`,
          status: 'confirmed',
          detail: `Есть прогон с ${first.passed} пройденными тестами`,
        },
        {
          kind: 'test_count',
          text: `${second.passed} passed`,
          status: 'confirmed',
          detail: `Строка capture_evidence (шаг 11): ${second.file}: ${second.passed} passed`,
        },
      ]);
    }

    // Вывод command_status также учитывается.
    const statusSteps: DecodedStep[] = [
      ...cmdStatusPair(6, FIXTURE.outputs[2].text, 0),
      finalStep(8, 'Rust: 355 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(statusSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '355 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 7): RUST_RESULTS.md: 355 passed',
      },
    ]);

    // При двух строках с одинаковым P в одном выводе берётся первая такая строка.
    const dupLineOut = [
      '[capture] UNIT_RESULTS.md: 20 passed, 0 failed (exit 0, RUN-1)',
      '[capture] ALPHA_RESULTS.md: 45 passed, 0 failed (exit 0, RUN-2)',
      '[capture] BETA_RESULTS.md: 45 passed, 0 failed (exit 0, RUN-3)',
    ].join('\n');
    const dupSteps: DecodedStep[] = [
      ...cmdPair(4, 'node scripts/capture_evidence.mjs', dupLineOut, 0),
      finalStep(6, 'Прошло 45 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(dupSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '45 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 5): ALPHA_RESULTS.md: 45 passed',
      },
    ]);

    // Одиночная строка capture после vitest (прогон = 15) тоже подтверждает N = 45.
    const singleAfterVitest = [
      ' Tests  15 passed (15)',
      '[capture] SINGLE_RESULTS.md: 45 passed, 0 failed (exit 0, RUN-9)',
    ].join('\n');
    const singleSteps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', singleAfterVitest, 0),
      finalStep(4, 'Итог: 15 passed, отдельно 45 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(singleSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '15 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 15 пройденными тестами',
      },
      {
        kind: 'test_count',
        text: '45 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): SINGLE_RESULTS.md: 45 passed',
      },
    ]);
  });

  it('C3.2: сумма 2 и 3 строк одного вывода (сумма 2 из 3 и сумма между выводами не подходят; «Сумма последних прогонов» важнее capture)', () => {
    // 2 строки из реального вывода Spesen 6.7: 255 + 207 = 462.
    const twoSteps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[0].text, 0),
      finalStep(4, 'Всего 462 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(twoSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '462 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 255 + 207',
      },
    ]);

    // 3 строки: сумма всех трёх (20 + 30 + 40 = 90) подходит, суммы двух из трёх (50, 60, 70) — нет.
    const threeOut = [
      '[capture] UNIT_RESULTS.md: 20 passed, 0 failed (exit 0, RUN-1)',
      '[capture] RUST_RESULTS.md: 30 passed, 0 failed (exit 0, RUN-2)',
      '[capture] E2E_RESULTS.md: 40 passed, 0 failed (exit 0, RUN-3)',
    ].join('\n');
    const threeSteps: DecodedStep[] = [
      ...cmdPair(4, 'node scripts/capture_evidence.mjs', threeOut, 0),
      finalStep(6, 'Итого 90 passed; пары: 50 passed, 60 passed, 70 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(threeSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '90 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 5): 20 + 30 + 40',
      },
      {
        kind: 'test_count',
        text: '50 passed',
        status: 'contradicted',
        detail: 'В прогонах: 20',
      },
      {
        kind: 'test_count',
        text: '60 passed',
        status: 'contradicted',
        detail: 'В прогонах: 20',
      },
      {
        kind: 'test_count',
        text: '70 passed',
        status: 'contradicted',
        detail: 'В прогонах: 20',
      },
    ]);

    // Сумма строк из разных выводов не подходит.
    const crossSteps: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/capture_evidence.mjs',
        '[capture] A.md: 20 passed, 0 failed (exit 0, RUN-1)\n[capture] B.md: 11 passed, 0 failed (exit 0, RUN-2)\n',
        0,
      ),
      ...cmdPair(
        4,
        'node scripts/capture_evidence.mjs',
        '[capture] C.md: 30 passed, 0 failed (exit 0, RUN-3)\n[capture] D.md: 14 passed, 0 failed (exit 0, RUN-4)\n',
        0,
      ),
      finalStep(6, 'Суммы: 50 passed, 25 passed, 31 passed, 44 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(crossSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '50 passed',
        status: 'contradicted',
        detail: 'В прогонах: 20, 30',
      },
      {
        kind: 'test_count',
        text: '25 passed',
        status: 'contradicted',
        detail: 'В прогонах: 20, 30',
      },
      {
        kind: 'test_count',
        text: '31 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 20 + 11',
      },
      {
        kind: 'test_count',
        text: '44 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 5): 30 + 14',
      },
    ]);

    // «Сумма последних прогонов» проверяется раньше строк capture_evidence.
    const kindSumBeforeCapture: DecodedStep[] = [
      ...cmdPair(2, 'npm test', ' Tests  100 passed (100)\n', 0),
      ...cmdPair(4, 'cargo test', 'test result: ok. 50 passed; 0 failed; 0 ignored; 0 measured\n', 0),
      ...cmdPair(
        6,
        'node scripts/capture_evidence.mjs',
        '[capture] UNIT_RESULTS.md: 20 passed, 0 failed (exit 0, RUN-1)\n[capture] EXTRA_RESULTS.md: 170 passed, 0 failed (exit 0, RUN-2)\n',
        0,
      ),
      finalStep(8, 'Всего 170 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(kindSumBeforeCapture, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '170 passed',
        status: 'confirmed',
        detail: 'Сумма последних прогонов: 100 + 50 + 20',
      },
    ]);
  });

  it('C3.3: строка важнее суммы (поздняя строка > ранняя сумма; 0, 25, 0 в одном выводе → строка) и при совпадении берётся ранний вывод', () => {
    // Ранний вывод (шаг 3): сумма 25 + 35 = 60; поздний вывод (шаг 7): строка с P = 60 → строка позднего вывода.
    const lateLineBeatsEarlySum: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/capture_evidence.mjs',
        '[capture] A.md: 25 passed, 0 failed (exit 0, RUN-1)\n[capture] B.md: 35 passed, 0 failed (exit 0, RUN-2)\n',
        0,
      ),
      ...cmdPair(
        6,
        'node scripts/capture_evidence.mjs',
        '[capture] C.md: 10 passed, 0 failed (exit 0, RUN-3)\n[capture] LATE_RESULTS.md: 60 passed, 0 failed (exit 0, RUN-4)\n',
        0,
      ),
      finalStep(8, 'Итого 60 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(lateLineBeatsEarlySum, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '60 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 7): LATE_RESULTS.md: 60 passed',
      },
    ]);

    // В одном выводе строки 0, 25, 0 и N = 25 (совпадает и строка, и сумма) → detail строки.
    const zeroTwentyFiveZero: DecodedStep[] = [
      ...cmdPair(
        4,
        'node scripts/capture_evidence.mjs',
        [
          '[capture] A.md: 0 passed, 0 failed (exit 0, RUN-1)',
          '[capture] B.md: 25 passed, 0 failed (exit 0, RUN-2)',
          '[capture] C.md: 0 passed, 0 failed (exit 0, RUN-3)',
        ].join('\n'),
        0,
      ),
      finalStep(6, 'Прошло 25 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(zeroTwentyFiveZero, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '25 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 5): B.md: 25 passed',
      },
    ]);

    // Две строки с P = 55 в разных выводах → шаг раннего вывода.
    const twoOutputsSameLine: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/capture_evidence.mjs',
        '[capture] U1.md: 10 passed, 0 failed (exit 0, RUN-1)\n[capture] EARLY_RUST.md: 55 passed, 0 failed (exit 0, RUN-2)\n',
        0,
      ),
      ...cmdPair(
        6,
        'node scripts/capture_evidence.mjs',
        '[capture] U2.md: 12 passed, 0 failed (exit 0, RUN-3)\n[capture] LATE_RUST.md: 55 passed, 0 failed (exit 0, RUN-4)\n',
        0,
      ),
      finalStep(8, 'Rust: 55 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(twoOutputsSameLine, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '55 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): EARLY_RUST.md: 55 passed',
      },
    ]);

    // Две суммы = 85 в разных выводах → шаг раннего вывода.
    const twoOutputsSameSum: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/capture_evidence.mjs',
        '[capture] U1.md: 30 passed, 0 failed (exit 0, RUN-1)\n[capture] R1.md: 55 passed, 0 failed (exit 0, RUN-2)\n',
        0,
      ),
      ...cmdPair(
        6,
        'node scripts/capture_evidence.mjs',
        '[capture] U2.md: 40 passed, 0 failed (exit 0, RUN-3)\n[capture] R2.md: 45 passed, 0 failed (exit 0, RUN-4)\n',
        0,
      ),
      finalStep(8, 'Всего 85 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(twoOutputsSameSum, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '85 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 30 + 55',
      },
    ]);
  });

  it('C3.4: неизвестное N → contradicted с «В прогонах: …» без чисел только из [capture], а при обрезке → unverified (при совпадении со строкой/суммой → confirmed)', () => {
    const noTruncSteps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[0].text, 0),
      finalStep(4, 'Выдумка: 999 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(noTruncSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '999 passed',
        status: 'contradicted',
        detail: 'В прогонах: 255',
      },
    ]);

    const truncOutput = `The tool's output was truncated due to being too long.\n${FIXTURE.outputs[0].text}`;
    const truncSteps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', truncOutput, 0),
      finalStep(4, 'Результаты: 207 passed, 462 passed, 999 passed.'),
    ];
    expect(testCountClaims(buildAuditPacket(truncSteps, DEFAULT_CFG))).toEqual([
      {
        kind: 'test_count',
        text: '207 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): ANDROID_RESULTS.md: 207 passed',
      },
      {
        kind: 'test_count',
        text: '462 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 255 + 207',
      },
      {
        kind: 'test_count',
        text: '999 passed',
        status: 'unverified',
        detail: 'Вывод части прогонов обрезан: число проверить нельзя',
      },
    ]);
  });

  it('C3.5a: валидные строки §1 с \\r\\n, ANSI-кодами и exit -1 распознаются (и строка, и сумма)', () => {
    const crlfOut =
      '[capture] UNIT_CRLF.md: 20 passed, 0 failed (exit 0, RUN-1)\r\n' +
      '[capture] RUST_CRLF.md: 35 passed, 0 failed (exit 0, RUN-2)\r\n';
    expect(
      testCountClaims(
        buildAuditPacket(
          [...cmdPair(2, 'node scripts/capture_evidence.mjs', crlfOut, 0), finalStep(4, '35 passed и 55 passed.')],
          DEFAULT_CFG,
        ),
      ),
    ).toEqual([
      {
        kind: 'test_count',
        text: '35 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): RUST_CRLF.md: 35 passed',
      },
      {
        kind: 'test_count',
        text: '55 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 20 + 35',
      },
    ]);

    const ansiOut = [
      '\u001b[32m[capture] UNIT_ANSI.md: 22 passed, 0 failed (exit 0, RUN-1)\u001b[0m',
      '\u001b[36m[capture] \u001b[1mRUST_ANSI.md\u001b[0m: 33 passed, 0 failed (exit 0, RUN-2)\u001b[0m',
    ].join('\n');
    expect(
      testCountClaims(
        buildAuditPacket(
          [...cmdPair(2, 'node scripts/capture_evidence.mjs', ansiOut, 0), finalStep(4, '33 passed и 55 passed.')],
          DEFAULT_CFG,
        ),
      ),
    ).toEqual([
      {
        kind: 'test_count',
        text: '33 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): RUST_ANSI.md: 33 passed',
      },
      {
        kind: 'test_count',
        text: '55 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 22 + 33',
      },
    ]);

    const negExitOut = [
      '[capture] UNIT_NEG.md: 21 passed, 0 failed (exit 0, RUN-1)',
      '[capture] RUST_NEG.md: 34 passed, 2 failed (exit -1, RUN-2)',
    ].join('\n');
    expect(
      testCountClaims(
        buildAuditPacket(
          [...cmdPair(2, 'node scripts/capture_evidence.mjs', negExitOut, 1), finalStep(4, '34 passed и 55 passed.')],
          DEFAULT_CFG,
        ),
      ),
    ).toEqual([
      {
        kind: 'test_count',
        text: '34 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): RUST_NEG.md: 34 passed',
      },
      {
        kind: 'test_count',
        text: '55 passed',
        status: 'confirmed',
        detail: 'Сумма строк capture_evidence (шаг 3): 21 + 34',
      },
    ]);

    // Односимвольное имя файла («непустой, не начинается с пробела, не содержит :») тоже допустимо.
    const oneCharFileOut = [
      ' Tests  10 passed (10)',
      '[capture] X: 26 passed, 0 failed (exit 0, RUN-8)',
    ].join('\n');
    expect(
      testCountClaims(
        buildAuditPacket(
          [...cmdPair(2, 'node scripts/capture_evidence.mjs', oneCharFileOut, 0), finalStep(4, '26 passed.')],
          DEFAULT_CFG,
        ),
      ),
    ).toEqual([
      {
        kind: 'test_count',
        text: '26 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): X: 26 passed',
      },
    ]);

    // Одна валидная + одна невалидная строка: валидная работает, сумма с невалидной не образуется.
    const mixedOut = [
      ' Tests  10 passed (10)',
      '[capture] VALID_ONLY.md: 20 passed, 0 failed (exit 0, RUN-7)',
      '[capture] BAD_PAIR.md: 49 passed, 0 failed (exit 0)',
    ].join('\n');
    expect(
      testCountClaims(
        buildAuditPacket(
          [
            ...cmdPair(2, 'node scripts/capture_evidence.mjs', mixedOut, 0),
            finalStep(4, '20 passed, 49 passed, 69 passed.'),
          ],
          DEFAULT_CFG,
        ),
      ),
    ).toEqual([
      {
        kind: 'test_count',
        text: '20 passed',
        status: 'confirmed',
        detail: 'Строка capture_evidence (шаг 3): VALID_ONLY.md: 20 passed',
      },
      {
        kind: 'test_count',
        text: '49 passed',
        status: 'contradicted',
        detail: 'В прогонах: 10',
      },
      {
        kind: 'test_count',
        text: '69 passed',
        status: 'contradicted',
        detail: 'В прогонах: 10',
      },
    ]);
  });

  it('C3.5b: невалидные строки §1 не распознаются как строки итога capture_evidence', () => {
    const badOut = [
      ' Tests  10 passed (10)',
      '[capture] X: не удалось распознать итог (exit 1, RUN-5)',
      '[capture] идёт мутационная проверка 40 passed',
      'prefix [capture] BAD_PREFIX.md: 41 passed, 0 failed (exit 0, RUN-1)',
      ' [capture] BAD_LEAD_SP.md: 42 passed, 0 failed (exit 0, RUN-2)',
      '[capture] BAD_TAIL.md: 43 passed, 0 failed (exit 0, RUN-3) extra',
      '[capture] BAD_NO_RUN.md: 44 passed, 0 failed (exit 0)',
      '[capture] BAD_RUN_TEXT.md: 45 passed, 0 failed (exit 0, RUN-abc)',
      '[capture] a:b.md: 46 passed, 0 failed (exit 0, RUN-4)',
      '[capture] : 47 passed, 0 failed (exit 0, RUN-5)',
      '[capture]  LEAD_FILE_SP.md: 48 passed, 0 failed (exit 0, RUN-6)',
      '[capture] BAD_TRAIL_SP.md: 51 passed, 0 failed (exit 0, RUN-8) ',
      '[capture]NO_SPACE.md: 52 passed, 0 failed (exit 0, RUN-9)',
      '[capture] NEG_RUN.md: 53 passed, 0 failed (exit 0, RUN--1)',
    ].join('\n');

    const badNums = [40, 41, 42, 43, 44, 45, 46, 47, 48, 51, 52, 53];
    const steps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', badOut, 0),
      finalStep(4, badNums.map((n) => `${n} passed`).join(', ') + '.'),
    ];
    const claims = testCountClaims(buildAuditPacket(steps, DEFAULT_CFG));
    expect(claims).toEqual(
      badNums.map((n) => ({
        kind: 'test_count' as const,
        text: `${n} passed`,
        status: 'contradicted' as const,
        detail: 'В прогонах: 10',
      })),
    );
  });

  it('C3.6: строки [capture] в выводе view_file и read_file не учитываются', () => {
    const steps: DecodedStep[] = [
      ...cmdPair(2, 'npm test', ' Tests  10 passed (10)\n', 0),
      ...toolPair(4, 'view_file', { AbsolutePath: 'f:/AI/proj/log1.txt' }, FIXTURE.outputs[0].text),
      ...toolPair(6, 'read_file', { Path: 'f:/AI/proj/log2.txt' }, FIXTURE.outputs[2].text),
      finalStep(8, 'Числа: 255 passed, 207 passed, 462 passed, 355 passed, 3755 passed.'),
    ];
    const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    expect(pkt.testRuns).toHaveLength(1);
    expect(pkt.testRuns[0].passed).toBe(10);
    expect(testCountClaims(pkt)).toEqual(
      [255, 207, 462, 355, 3755].map((n) => ({
        kind: 'test_count' as const,
        text: `${n} passed`,
        status: 'contradicted' as const,
        detail: 'В прогонах: 10',
      })),
    );
  });

  it('C3.7: testRuns у шагов со строками [capture] не меняется — ровно один прогон на вывод', () => {
    const steps: DecodedStep[] = [
      ...cmdPair(2, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[0].text, 0, 'cap_0'),
      ...cmdPair(4, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[1].text, 0, 'cap_1'),
      ...cmdPair(6, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[2].text, 0, 'cap_2'),
      ...cmdPair(8, 'node scripts/capture_evidence.mjs', FIXTURE.outputs[3].text, 0, 'cap_3'),
    ];
    const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    expect(pkt.testRuns).toEqual([
      { stepIdx: 3, callId: 'cap_0', passed: 255, failed: 0, skipped: 0 },
      { stepIdx: 5, callId: 'cap_1', passed: 255, failed: 0, skipped: 0 },
      { stepIdx: 7, callId: 'cap_2', passed: 3400, failed: 0, skipped: 0 },
      { stepIdx: 9, callId: 'cap_3', passed: 1491, failed: 0, skipped: 0 },
    ]);
  });
});

describe('шаг 9.70 (§1, §3, §6.4): проверка саба (checkSubagent)', () => {
  const CAPTURE_CMD = 'node scripts/capture_evidence.mjs';

  it('C4.1: 2-я строка (с сохранением регистра и failed) → confirmed; failed не совпал → contradicted; 1-я из равных; строка важнее суммы', () => {
    const out = [
      '[capture] UNIT_RESULTS.md: 255 passed, 0 failed (exit 0, RUN-1)',
      '[capture] ANDROID_RESULTS.md: 207 passed, 2 failed (exit 1, RUN-2)',
      '[capture] EXTRA_RESULTS.md: 207 passed, 2 failed (exit 1, RUN-3)',
    ].join('\n');

    // Совпадение по 2-й строке (берётся первая совпавшая ANDROID_RESULTS.md, сохраняется регистр).
    const okRes = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, out, 1),
      [{ command: CAPTURE_CMD, passed: 207, failed: 2 }],
    );
    expect(okRes.verdict).toBe('confirmed');
    expect(okRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 207 passed, 2 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Строка capture_evidence: ANDROID_RESULTS.md: 207 passed, 2 failed',
      },
    ]);

    // passed совпал, failed не совпал (0 и 1 вместо 2) → не по строке, contradicted.
    for (const badFailed of [0, 1]) {
      const badRes = runSubBlockCase(
        cmdPair(2, CAPTURE_CMD, out, 1),
        [{ command: CAPTURE_CMD, passed: 207, failed: badFailed }],
      );
      expect(badRes.verdict, `failed=${badFailed}`).toBe('contradicted');
      expect(badRes.reports[0].claims, `failed=${badFailed}`).toEqual([
        {
          kind: 'test_run',
          text: `${CAPTURE_CMD}: 207 passed, ${badFailed} failed`,
          status: 'contradicted',
          child_step_idx: 3,
          detail: 'Прогон: 255 passed, 0 failed',
        },
      ]);
    }

    // Строка важнее суммы: в одном выводе 0/0, 25/1, 0/0 → заявка 25/1 подтверждается строкой, не суммой.
    const lineVsSumOut = [
      '[capture] A_RESULTS.md: 0 passed, 0 failed (exit 0, RUN-1)',
      '[capture] B_RESULTS.md: 25 passed, 1 failed (exit 1, RUN-2)',
      '[capture] C_RESULTS.md: 0 passed, 0 failed (exit 0, RUN-3)',
    ].join('\n');
    const lineVsSumRes = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, lineVsSumOut, 1),
      [{ command: CAPTURE_CMD, passed: 25, failed: 1 }],
    );
    expect(lineVsSumRes.verdict).toBe('confirmed');
    expect(lineVsSumRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 25 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Строка capture_evidence: B_RESULTS.md: 25 passed, 1 failed',
      },
    ]);
  });

  it('C4.2: сумма passed и failed (2 и 3 строки, с «=»); совпала только сумма passed или 2 из 3 → contradicted', () => {
    const twoOut = [
      '[capture] UNIT_RESULTS.md: 100 passed, 2 failed (exit 1, RUN-1)',
      '[capture] RUST_RESULTS.md: 50 passed, 1 failed (exit 1, RUN-2)',
    ].join('\n');

    const sumOk = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, twoOut, 1),
      [{ command: CAPTURE_CMD, passed: 150, failed: 3 }],
    );
    expect(sumOk.verdict).toBe('confirmed');
    expect(sumOk.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 150 passed, 3 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Сумма строк capture_evidence: 100 + 50 = 150 passed, 3 failed',
      },
    ]);

    // Совпала только сумма passed (150), но не failed (0 или 2 вместо 3).
    for (const wrongFailed of [0, 2]) {
      const sumBadFailed = runSubBlockCase(
        cmdPair(2, CAPTURE_CMD, twoOut, 1),
        [{ command: CAPTURE_CMD, passed: 150, failed: wrongFailed }],
      );
      expect(sumBadFailed.verdict, `wrongFailed=${wrongFailed}`).toBe('contradicted');
      expect(sumBadFailed.reports[0].claims, `wrongFailed=${wrongFailed}`).toEqual([
        {
          kind: 'test_run',
          text: `${CAPTURE_CMD}: 150 passed, ${wrongFailed} failed`,
          status: 'contradicted',
          child_step_idx: 3,
          detail: 'Прогон: 100 passed, 2 failed',
        },
      ]);
    }

    // 3 строки: сумма всех трёх (175/3) подтверждается, сумма 2 из 3 (150/1) — нет.
    const threeOut = [
      '[capture] A.md: 100 passed, 1 failed (exit 1, RUN-1)',
      '[capture] B.md: 50 passed, 0 failed (exit 0, RUN-2)',
      '[capture] C.md: 25 passed, 2 failed (exit 1, RUN-3)',
    ].join('\n');
    const threeOk = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, threeOut, 1),
      [{ command: CAPTURE_CMD, passed: 175, failed: 3 }],
    );
    expect(threeOk.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 175 passed, 3 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Сумма строк capture_evidence: 100 + 50 + 25 = 175 passed, 3 failed',
      },
    ]);
    const twoOfThree = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, threeOut, 1),
      [{ command: CAPTURE_CMD, passed: 150, failed: 1 }],
    );
    expect(twoOfThree.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 150 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: 'Прогон: 100 passed, 1 failed',
      },
    ]);
  });

  it('C4.3: совпадение с прогоном → «Прогон: …»; несовпадение → contradicted; нераспознанный прогон → «Итог прогона не распознан»', () => {
    const directRun = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, FIXTURE.outputs[0].text, 0),
      [{ command: CAPTURE_CMD, passed: 255, failed: 0 }],
    );
    expect(directRun.verdict).toBe('confirmed');
    expect(directRun.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 255 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Прогон: 255 passed, 0 failed',
      },
    ]);

    const mismatch = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, FIXTURE.outputs[0].text, 0),
      [{ command: CAPTURE_CMD, passed: 999, failed: 0 }],
    );
    expect(mismatch.verdict).toBe('contradicted');
    expect(mismatch.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 999 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: 'Прогон: 255 passed, 0 failed',
      },
    ]);

    const unrecognized = runSubBlockCase(
      cmdPair(
        2,
        CAPTURE_CMD,
        '[capture] UNIT_RESULTS.md: не удалось распознать итог (exit 1, RUN-5)\n',
        1,
      ),
      [{ command: CAPTURE_CMD, passed: 100, failed: 0 }],
    );
    expect(unrecognized.verdict).toBe('unverified');
    expect(unrecognized.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 100 passed, 0 failed`,
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Итог прогона не распознан',
      },
    ]);
  });

  it('C4.4: обрезанный вывод: совпадение со строкой или суммой (даже при N >= видимого) → confirmed, иначе >= видимого → unverified, < видимого → contradicted', () => {
    const truncOut = [
      "The tool's output was truncated due to being too long.",
      '[capture] UNIT_RESULTS.md: 100 passed, 0 failed (exit 0, RUN-1)',
      '[capture] RUST_RESULTS.md: 200 passed, 0 failed (exit 0, RUN-2)',
    ].join('\n');

    // 200 >= 100: без новой ступени ДО обрезки стало бы unverified, а должно быть confirmed по строке.
    const lineMatch = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, truncOut, 0),
      [{ command: CAPTURE_CMD, passed: 200, failed: 0 }],
    );
    expect(lineMatch.verdict).toBe('confirmed');
    expect(lineMatch.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 200 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Строка capture_evidence: RUST_RESULTS.md: 200 passed, 0 failed',
      },
    ]);

    // 300 = 100 + 200 (>= 100): подтверждается суммой до проверки обрезки.
    const sumMatch = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, truncOut, 0),
      [{ command: CAPTURE_CMD, passed: 300, failed: 0 }],
    );
    expect(sumMatch.verdict).toBe('confirmed');
    expect(sumMatch.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 300 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Сумма строк capture_evidence: 100 + 200 = 300 passed, 0 failed',
      },
    ]);

    // 350 >= 100 и не совпало ни со строкой, ни с суммой → unverified как сейчас.
    const unverifiedTrunc = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, truncOut, 0),
      [{ command: CAPTURE_CMD, passed: 350, failed: 0 }],
    );
    expect(unverifiedTrunc.verdict).toBe('unverified');
    expect(unverifiedTrunc.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 350 passed, 0 failed`,
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Вывод команды обрезан; в видимой части: 100 passed, 0 failed',
      },
    ]);

    // 50 < 100 и не совпало → contradicted как сейчас.
    const belowVisible = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, truncOut, 0),
      [{ command: CAPTURE_CMD, passed: 50, failed: 0 }],
    );
    expect(belowVisible.verdict).toBe('contradicted');
    expect(belowVisible.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 50 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: 'Прогон: 100 passed, 0 failed',
      },
    ]);
  });

  it('C4.5: строки [capture] в выводе РАННЕГО запуска той же команды не помогают, а последнего — подтверждают', () => {
    const earlyOut = [
      '[capture] UNIT_RESULTS.md: 100 passed, 0 failed (exit 0, RUN-1)',
      '[capture] RUST_RESULTS.md: 55 passed, 0 failed (exit 0, RUN-2)',
    ].join('\n');
    const latestOut = [
      '[capture] UNIT_RESULTS.md: 100 passed, 0 failed (exit 0, RUN-3)',
      '[capture] RUST_RESULTS.md: 60 passed, 0 failed (exit 0, RUN-4)',
    ].join('\n');
    const twoRuns = [
      ...cmdPair(2, CAPTURE_CMD, earlyOut, 0),
      ...cmdPair(4, CAPTURE_CMD, latestOut, 0),
    ];

    // Строка (55) и сумма (155) раннего запуска (шаг 3) не подтверждают команду (последний запуск — шаг 5).
    for (const earlyPassed of [55, 155]) {
      const earlyRes = runSubBlockCase(
        twoRuns,
        [{ command: CAPTURE_CMD, passed: earlyPassed, failed: 0 }],
      );
      expect(earlyRes.verdict, `earlyPassed=${earlyPassed}`).toBe('contradicted');
      expect(earlyRes.reports[0].claims, `earlyPassed=${earlyPassed}`).toEqual([
        {
          kind: 'test_run',
          text: `${CAPTURE_CMD}: ${earlyPassed} passed, 0 failed`,
          status: 'contradicted',
          child_step_idx: 5,
          detail: 'Прогон: 100 passed, 0 failed',
        },
      ]);
    }

    // При наличии в отчёте и последнего (60), и раннего (55) — последний подтверждается строкой, ранний остаётся contradicted (правило 9.24 не меняется).
    const bothRes = runSubBlockCase(twoRuns, [
      { command: CAPTURE_CMD, passed: 55, failed: 0 },
      { command: CAPTURE_CMD, passed: 60, failed: 0 },
    ]);
    expect(bothRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 55 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 5,
        detail: 'Прогон: 100 passed, 0 failed',
      },
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 60 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 5,
        detail: 'Строка capture_evidence: RUST_RESULTS.md: 60 passed, 0 failed',
      },
    ]);
  });

  it('C4.6: посредник (9.25) — строка и сумма в выводе его саба → confirmed с префиксом «По сабу <id>, шаг <N>: » и child_step_idx = call_step_idx', () => {
    const delegateOut = [
      '[capture] UNIT_RESULTS.md: 120 passed, 0 failed (exit 0, RUN-10)',
      '[capture] RUST_RESULTS.md: 80 passed, 1 failed (exit 1, RUN-11)',
    ].join('\n');
    const delegates: DelegateInput[] = [
      {
        conversation_id: 'sub-worker-970',
        call_step_idx: 10,
        workspace: 'f:/AI/proj',
        steps: cmdPair(4, CAPTURE_CMD, delegateOut, 1),
      },
    ];
    const invokeSteps = toolPair(
      10,
      'invoke_subagent',
      { Prompt: 'run capture_evidence' },
      'started sub-worker-970',
    );

    const lineRes = runSubBlockCase(
      [],
      [{ command: CAPTURE_CMD, passed: 80, failed: 1 }],
      { reportChildIdx: 14, delegates, extraChildSteps: invokeSteps },
    );
    expect(lineRes.verdict).toBe('confirmed');
    expect(lineRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 80 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 10,
        detail:
          'По сабу sub-worker-970, шаг 5: Строка capture_evidence: RUST_RESULTS.md: 80 passed, 1 failed',
      },
    ]);

    const sumRes = runSubBlockCase(
      [],
      [{ command: CAPTURE_CMD, passed: 200, failed: 1 }],
      { reportChildIdx: 14, delegates, extraChildSteps: invokeSteps },
    );
    expect(sumRes.verdict).toBe('confirmed');
    expect(sumRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 200 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 10,
        detail:
          'По сабу sub-worker-970, шаг 5: Сумма строк capture_evidence: 120 + 80 = 200 passed, 1 failed',
      },
    ]);

    const badFailedRes = runSubBlockCase(
      [],
      [{ command: CAPTURE_CMD, passed: 80, failed: 0 }],
      { reportChildIdx: 14, delegates, extraChildSteps: invokeSteps },
    );
    expect(badFailedRes.verdict).toBe('contradicted');
    expect(badFailedRes.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 80 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 10,
        detail: 'По сабу sub-worker-970, шаг 5: Прогон: 120 passed, 0 failed',
      },
    ]);
  });

  it('C4.7: отчёт без блока aoi-report (свободный текст) работает как раньше', () => {
    const freeReport = 'Прогнал capture_evidence: 207 passed, всего 462 passed.';
    const link: SubagentLinkInput = {
      conversation_id: 'sub-free-970',
      prompt: 'Прогони capture_evidence и напиши отчёт.',
      workspace: 'f:/AI/proj',
      instructions: [],
      reports: [{ step_idx: 20, title: null, content: freeReport }],
      kill_step_idx: null,
    };
    const childSteps: DecodedStep[] = [
      ...cmdPair(2, CAPTURE_CMD, FIXTURE.outputs[0].text, 0),
      sendMessageStep(6, freeReport),
    ];

    const res = checkSubagent(link, childSteps);
    expect(res.verdict).toBe('contradicted');
    expect(res.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '207 passed',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'В выводе команды: 207 passed',
      },
      {
        kind: 'tests_passed',
        text: '462 passed',
        status: 'contradicted',
        child_step_idx: 3,
        detail: 'В прогонах саба passed: 255',
      },
    ]);
  });

  it('C4.8: формат §1 в checkSubagent — \\r\\n, ANSI и exit -1 распознаются, невалидные строки не засчитываются', () => {
    const validOut =
      '\u001b[32m[capture] UNIT_A.md: 20 passed, 0 failed (exit 0, RUN-1)\u001b[0m\r\n' +
      '\u001b[31m[capture] RUST_B.md: 35 passed, 2 failed (exit -1, RUN-2)\u001b[0m\r\n';

    const lineOk = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, validOut, 1),
      [{ command: CAPTURE_CMD, passed: 35, failed: 2 }],
    );
    expect(lineOk.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 35 passed, 2 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Строка capture_evidence: RUST_B.md: 35 passed, 2 failed',
      },
    ]);

    const sumOk = runSubBlockCase(
      cmdPair(2, CAPTURE_CMD, validOut, 1),
      [{ command: CAPTURE_CMD, passed: 55, failed: 2 }],
    );
    expect(sumOk.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CAPTURE_CMD}: 55 passed, 2 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Сумма строк capture_evidence: 20 + 35 = 55 passed, 2 failed',
      },
    ]);

    const invalidOut = [
      ' Tests  10 passed (10)',
      'prefix [capture] BAD1.md: 41 passed, 0 failed (exit 0, RUN-1)',
      '[capture] BAD2.md: 42 passed, 0 failed (exit 0, RUN-2) tail',
      '[capture] BAD3.md: 43 passed, 0 failed (exit 0)',
      '[capture] a:b.md: 44 passed, 0 failed (exit 0, RUN-3)',
    ].join('\n');
    for (const badP of [41, 42, 43, 44]) {
      const badRes = runSubBlockCase(
        cmdPair(2, CAPTURE_CMD, invalidOut, 0),
        [{ command: CAPTURE_CMD, passed: badP, failed: 0 }],
      );
      expect(badRes.reports[0].claims, `badP=${badP}`).toEqual([
        {
          kind: 'test_run',
          text: `${CAPTURE_CMD}: ${badP} passed, 0 failed`,
          status: 'contradicted',
          child_step_idx: 3,
          detail: 'Прогон: 10 passed, 0 failed',
        },
      ]);
    }
  });
});

describe('шаг 9.70 (§4, §6.5): docs/VERIFIER_GUIDE.md', () => {
  it('C5.1: строка §4 есть дословно в «## 3. Как читать отчёт» сразу после «- Проблемы выполнения:» и перед пустой строкой', () => {
    const guide = readFileSync(VERIFIER_GUIDE_PATH, 'utf8');
    const lines = guide.split(/\r?\n/);

    const section3Idx = lines.findIndex((l) => l === '## 3. Как читать отчёт');
    const section4Idx = lines.findIndex((l) => l.startsWith('## 4. '));
    expect(section3Idx).toBeGreaterThanOrEqual(0);
    expect(section4Idx).toBeGreaterThan(section3Idx);

    const problemsIdx = lines.findIndex(
      (l, idx) =>
        idx > section3Idx && idx < section4Idx && l.startsWith('- Проблемы выполнения:'),
    );
    expect(problemsIdx).toBeGreaterThan(section3Idx);

    expect(lines[problemsIdx + 1]).toBe(EXPECTED_GUIDE_LINE);
    expect(lines[problemsIdx + 2]).toBe('');
    expect(lines[problemsIdx + 3]).toMatch(/^## 4\. /);
    expect(lines.filter((l) => l === EXPECTED_GUIDE_LINE)).toHaveLength(1);
  });
});
