import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.60 (§4 пп. 1–8).
// tests/fixtures/runs960_real.json — 10 срезов реальных сессий (ТЗ §3).
// SYNTHETIC-FIXTURE: синтетические выводы команд и шаги DecodedStep для проверок §§1.1–1.3 и §4 пп. 2–7; спецификация: docs/tasks/step_9.60_tz.md §§1, 4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  buildAuditPacket,
  parseTestSummary,
  type AuditConfig,
  type AuditPacket,
  type Claim,
} from './audit';

interface TestRunSnapshot {
  stepIdx: number;
  passed: number;
  failed: number;
  skipped: number;
}

interface TestCountClaimSnapshot {
  text: string;
  status: Claim['status'];
  detail: string;
}

interface CaseOutcome960 {
  testRuns: TestRunSnapshot[];
  test_count: TestCountClaimSnapshot[];
}

interface RealCase960 {
  session: string;
  note: string;
  config: AuditConfig;
  steps: DecodedStep[];
  before: CaseOutcome960;
  after: CaseOutcome960;
}

interface RealFixture960 {
  _source: string;
  cases: RealCase960[];
}

const REAL_FIXTURE = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/runs960_real.json'), 'utf8'),
) as RealFixture960;

const VERIFIER_GUIDE = readFileSync(
  resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'),
  'utf8',
);

const DEFAULT_CFG: AuditConfig = { workspaceRoot: 'f:/AI/proj' };

const VERIFY_TASK_REPORT = [
  '✔ Роли [BASE..HEAD]: ROLES OK',
  '✔ Красный гейт [SCRIPTS]: RUN-003 на 9165a10: exit 1, 11 passed, 6 failed',
  '✔ Зелёный гейт [SCRIPTS]: RUN-012 на a1b2c3d: exit 0, 17 passed, 0 failed',
  '✔ Capture [SCRIPTS]: 17 passed, 0 failed (artifacts/test-evidence/SCRIPTS_RESULTS.md)',
  '✘ Красный гейт [UNIT]: RUN-004 на a1b2c3d: exit 1, 3 passed, 1 failed',
  'TASK DONE',
].join('\n');

let callSeq = 0;
const nextCallId = (): string => `c960_${++callSeq}`;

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

function aoiPair(
  callIdx: number,
  resultText: string,
  serverName = 'aoi',
  toolName = 'audit_session',
): DecodedStep[] {
  return toolPair(
    callIdx,
    'call_mcp_tool',
    { ServerName: serverName, ToolName: toolName, Arguments: {} },
    resultText,
  );
}

function readFilePair(callIdx: number, filePath: string, resultText: string): DecodedStep[] {
  return toolPair(callIdx, 'read_file', { Path: filePath }, resultText);
}

function finalStep(idx: number, text: string): DecodedStep {
  return makeStep(idx, { final_response: text });
}

function extractOutcome(pkt: AuditPacket): CaseOutcome960 {
  return {
    testRuns: pkt.testRuns.map(({ stepIdx, passed, failed, skipped }) => ({
      stepIdx,
      passed,
      failed,
      skipped,
    })),
    test_count: pkt.claims
      .filter((cl) => cl.kind === 'test_count')
      .map(({ text, status, detail }) => ({ text, status, detail })),
  };
}

function aoiDetail(stepIdx: number): string {
  return `Есть в ответе AOI (шаг ${stepIdx}): заявление о проверяемой сессии`;
}

describe('шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1)', () => {
  for (const c of REAL_FIXTURE.cases) {
    const isChanged = JSON.stringify(c.after) !== JSON.stringify(c.before);

    it(`1.1.${c.session}: testRuns и test_count совпадают с after${isChanged ? ' (и отличаются от before)' : ' (контроль, after = before)'}`, () => {
      const pkt = buildAuditPacket(c.steps, c.config);
      const actual = extractOutcome(pkt);
      expect(actual, `${c.session}: ${c.note}`).toEqual(c.after);
      if (isChanged) {
        expect(c.after, `${c.session}: в фикстуре after ≠ before`).not.toEqual(c.before);
        expect(actual, `${c.session}: результат должен отличаться от before`).not.toEqual(
          c.before,
        );
      } else {
        expect(c.after, `${c.session}: контрольный случай after = before`).toEqual(c.before);
        expect(actual, `${c.session}: контрольный случай actual = before`).toEqual(c.before);
        expect(actual.testRuns.length, `${c.session}: контрольные прогоны не пусты`).toBeGreaterThan(
          0,
        );
      }
    });
  }

  it('1.2. Фикстура содержит 10 реальных случаев: 8 изменённых и 2 контрольных', () => {
    expect(REAL_FIXTURE.cases).toHaveLength(10);

    const changed: string[] = [];
    const controls: string[] = [];
    for (const c of REAL_FIXTURE.cases) {
      if (JSON.stringify(c.after) !== JSON.stringify(c.before)) {
        changed.push(c.session);
      } else {
        controls.push(c.session);
      }
    }

    expect(changed).toEqual([
      'a3b4053d',
      'e8bd3fe7',
      '75f19cba',
      'a7246ccf',
      '27801a75',
      'ef448394',
      '21b4b582',
      '07945a80',
    ]);
    expect(controls).toEqual(['a2c6d462', '1dc55b43']);
  });
});

describe('шаг 9.60: parseTestSummary — node:test (spec) (§4.2)', () => {
  it('2.1. Полный итог spec и skipped = skipped + todo (в т. ч. только todo, ANSI, нули)', () => {
    const fullSpec = [
      '✔ alpha (1.2ms)',
      '✖ beta (0.4ms)',
      'ℹ tests 25',
      'ℹ suites 4',
      'ℹ pass 17',
      'ℹ fail 2',
      'ℹ cancelled 1',
      'ℹ skipped 3',
      'ℹ todo 2',
      'ℹ duration_ms 123.45',
    ].join('\n');
    expect(parseTestSummary(fullSpec), 'полный spec-итог').toEqual({
      passed: 17,
      failed: 2,
      skipped: 5,
    });

    const todoOnlyWithZeroSkipped = [
      'ℹ tests 12',
      'ℹ pass 8',
      'ℹ fail 0',
      'ℹ skipped 0',
      'ℹ todo 4',
    ].join('\n');
    expect(parseTestSummary(todoOnlyWithZeroSkipped), 'todo включается в skipped при skipped 0').toEqual({
      passed: 8,
      failed: 0,
      skipped: 4,
    });

    const todoWithoutSkippedLine = ['ℹ pass 6', 'ℹ fail 1', 'ℹ todo 3'].join('\n');
    expect(parseTestSummary(todoWithoutSkippedLine), 'todo без строки skipped').toEqual({
      passed: 6,
      failed: 1,
      skipped: 3,
    });

    const ansiSpec = [
      '\u001b[34mℹ pass 12\u001b[39m',
      '\u001b[34mℹ fail 1\u001b[39m',
      '\u001b[34mℹ todo 2\u001b[39m',
    ].join('\n');
    expect(parseTestSummary(ansiSpec), 'spec с ANSI-последовательностями').toEqual({
      passed: 12,
      failed: 1,
      skipped: 2,
    });

    expect(parseTestSummary('ℹ pass 0\nℹ fail 0'), 'нули pass 0 / fail 0').toEqual({
      passed: 0,
      failed: 0,
      skipped: 0,
    });
  });

  it('2.2. Только pass или только fail → недостающее равно 0', () => {
    expect(parseTestSummary('ℹ pass 14'), 'только pass').toEqual({
      passed: 14,
      failed: 0,
      skipped: 0,
    });
    expect(parseTestSummary('ℹ fail 3'), 'только fail').toEqual({
      passed: 0,
      failed: 3,
      skipped: 0,
    });
    expect(parseTestSummary('ℹ pass 5\nℹ skipped 2'), 'только pass + skipped').toEqual({
      passed: 5,
      failed: 0,
      skipped: 2,
    });
    expect(parseTestSummary('ℹ fail 2\nℹ todo 1'), 'только fail + todo').toEqual({
      passed: 0,
      failed: 2,
      skipped: 1,
    });
  });

  it('2.3. Ни pass, ни fail (только ℹ tests 3 и т. п.) → не node:test, результат как без этих строк', () => {
    expect(parseTestSummary('ℹ tests 3'), 'только ℹ tests 3 → null').toBeNull();
    expect(
      parseTestSummary(
        ['ℹ tests 3', 'ℹ suites 1', 'ℹ cancelled 0', 'ℹ skipped 2', 'ℹ todo 1', 'ℹ duration_ms 10.5'].join(
          '\n',
        ),
      ),
      'только метаданные и skipped/todo без pass/fail → null',
    ).toBeNull();

    expect(
      parseTestSummary('ℹ tests 3\n2 passed, 1 failed'),
      'без pass/fail проваливается в общий шаблон',
    ).toEqual({
      passed: 2,
      failed: 1,
      skipped: 0,
    });

    expect(
      parseTestSummary('ℹ tests 3\n=== 6 passed in 0.42s ==='),
      'без pass/fail проваливается в pytest',
    ).toEqual({
      passed: 6,
      failed: 0,
      skipped: 0,
    });
  });
});

describe('шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3)', () => {
  it('3.1. Формат TAP (# pass, # fail, # skipped, # todo) и отсутствие pass/fail', () => {
    const fullTap = [
      'TAP version 13',
      'ok 1 - sample',
      '# tests 11',
      '# suites 2',
      '# pass 7',
      '# fail 1',
      '# cancelled 0',
      '# skipped 1',
      '# todo 2',
      '# duration_ms 55.1',
    ].join('\n');
    expect(parseTestSummary(fullTap), 'полный TAP-итог').toEqual({
      passed: 7,
      failed: 1,
      skipped: 3,
    });
    expect(parseTestSummary('# pass 9'), 'только # pass').toEqual({
      passed: 9,
      failed: 0,
      skipped: 0,
    });
    expect(parseTestSummary('# fail 4'), 'только # fail').toEqual({
      passed: 0,
      failed: 4,
      skipped: 0,
    });
    expect(parseTestSummary('# tests 5\n# skipped 2\n# todo 1'), 'TAP без pass/fail → null').toBeNull();
  });

  it('3.2. Переносы CRLF (\\r\\n) и пробелы/табуляция после числа', () => {
    expect(
      parseTestSummary('ℹ pass 11   \t\r\nℹ fail 2 \r\nℹ skipped 1\t\r\nℹ todo 3  \r\n'),
      'spec с CRLF и пробелами/табуляцией после числа',
    ).toEqual({
      passed: 11,
      failed: 2,
      skipped: 4,
    });

    expect(
      parseTestSummary('# pass 6 \t\r\n# fail 0  \r\n'),
      'TAP с CRLF и пробелами/табуляцией после числа',
    ).toEqual({
      passed: 6,
      failed: 0,
      skipped: 0,
    });
  });

  it('3.3. Несколько итогов в одном выводе → берётся последняя строка каждого слова', () => {
    const twoFull = [
      'ℹ pass 4',
      'ℹ fail 2',
      'ℹ skipped 3',
      'ℹ todo 2',
      '--- second run ---',
      'ℹ pass 17',
      'ℹ fail 0',
      'ℹ skipped 1',
      'ℹ todo 0',
    ].join('\n');
    expect(parseTestSummary(twoFull), 'два полных итога spec → последний').toEqual({
      passed: 17,
      failed: 0,
      skipped: 1,
    });

    const partialSecond = [
      'ℹ pass 4',
      'ℹ fail 2',
      'ℹ skipped 1',
      'ℹ todo 2',
      'ℹ pass 17',
      'ℹ fail 0',
    ].join('\n');
    expect(
      parseTestSummary(partialSecond),
      'последняя строка берётся независимо по каждому слову',
    ).toEqual({
      passed: 17,
      failed: 0,
      skipped: 3,
    });

    const twoTap = ['# pass 3', '# fail 5', '# pass 12', '# fail 1'].join('\n');
    expect(parseTestSummary(twoTap), 'два итога TAP → последний').toEqual({
      passed: 12,
      failed: 1,
      skipped: 0,
    });
  });

  it('3.4. Строка с отступом (пробелы или табуляция) не считается итогом', () => {
    expect(parseTestSummary('  ℹ pass 9\n  ℹ fail 0'), 'пробелы перед ℹ → null').toBeNull();
    expect(parseTestSummary('\tℹ pass 9\n\tℹ fail 1'), 'табуляция перед ℹ → null').toBeNull();
    expect(parseTestSummary(' # pass 9\n # fail 0'), 'пробел перед # → null').toBeNull();

    const realThenIndented = [
      'ℹ pass 11',
      'ℹ fail 6',
      '  ℹ pass 99',
      '  ℹ fail 0',
      '  ℹ skipped 5',
      '  ℹ todo 4',
    ].join('\n');
    expect(
      parseTestSummary(realThenIndented),
      'вложенные строки с отступом не перебивают настоящий итог',
    ).toEqual({
      passed: 11,
      failed: 6,
      skipped: 0,
    });

    expect(
      parseTestSummary('  ℹ pass 9\n3 passed, 1 failed'),
      'отступ не даёт node:test, срабатывает общий шаблон',
    ).toEqual({
      passed: 3,
      failed: 1,
      skipped: 0,
    });
  });

  it('3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом', () => {
    expect(
      parseTestSummary('ℹ pass 5 tests\nℹ fail 0 tests'),
      'лишний текст после числа в spec → null',
    ).toBeNull();
    expect(
      parseTestSummary('# pass 5 ok\n# fail 1 err'),
      'лишний текст после числа в TAP → null',
    ).toBeNull();

    const validThenGarbage = [
      'ℹ pass 10',
      'ℹ fail 1',
      'ℹ pass 99 tests',
      'ℹ skipped 5 items',
      'ℹ todo 4 items',
    ].join('\n');
    expect(
      parseTestSummary(validThenGarbage),
      'строки с лишним текстом после числа не перебивают настоящий итог',
    ).toEqual({
      passed: 10,
      failed: 1,
      skipped: 0,
    });
  });
});

describe('шаг 9.60: parseTestSummary — приоритет node:test (§4.4)', () => {
  it('4.1. Вывод с итогом vitest и строками ℹ → выбирается vitest (в любом порядке)', () => {
    expect(
      parseTestSummary(' Tests  24 passed | 1 skipped (25)\nℹ pass 9\nℹ fail 2'),
      'vitest раньше ℹ',
    ).toEqual({
      passed: 24,
      failed: 0,
      skipped: 1,
    });
    expect(
      parseTestSummary('ℹ pass 9\nℹ fail 2\n Tests  2 failed | 24 passed (26)'),
      'ℹ раньше vitest',
    ).toEqual({
      passed: 24,
      failed: 2,
      skipped: 0,
    });
  });

  it('4.2. Вывод с итогом cargo и строками ℹ → выбирается cargo (в любом порядке)', () => {
    expect(
      parseTestSummary('test result: ok. 15 passed; 0 failed; 2 ignored; 0 measured\nℹ pass 9\nℹ fail 2'),
      'cargo раньше ℹ',
    ).toEqual({
      passed: 15,
      failed: 0,
      skipped: 2,
    });
    expect(
      parseTestSummary('ℹ pass 9\nℹ fail 2\ntest result: FAILED. 12 passed; 3 failed; 1 ignored; 0 measured'),
      'ℹ раньше cargo',
    ).toEqual({
      passed: 12,
      failed: 3,
      skipped: 1,
    });
  });

  it('4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0)', () => {
    expect(
      parseTestSummary('AssertionError: 5 passed, 1 failed\nℹ pass 9\nℹ fail 0'),
      'общий шаблон раньше ℹ → побеждает node:test',
    ).toEqual({
      passed: 9,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('ℹ pass 9\nℹ fail 0\n5 passed, 1 failed'),
      'ℹ раньше общего шаблона → побеждает node:test',
    ).toEqual({
      passed: 9,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('5 passed, 1 failed\n# pass 9\n# fail 0'),
      'общий шаблон и TAP → побеждает node:test',
    ).toEqual({
      passed: 9,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('[capture] SCRIPTS: 5 passed, 1 failed (exit 1, RUN-10)\nℹ pass 9\nℹ fail 0'),
      'capture и node:test вместе → побеждает node:test',
    ).toEqual({
      passed: 9,
      failed: 0,
      skipped: 0,
    });
  });
});

describe('шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5)', () => {
  it('5.1. Вывод verify_task (✔ Красный/Зелёный гейт, ✔ Capture, ✘ …, TASK DONE) → null', () => {
    expect(parseTestSummary(VERIFY_TASK_REPORT), 'полный отчёт verify_task').toBeNull();
    expect(
      parseTestSummary('✔ Красный гейт [SCRIPTS]: RUN-003 на 9165a10: exit 1, 11 passed, 6 failed'),
      'одна строка ✔',
    ).toBeNull();
    expect(
      parseTestSummary('✘ Зелёный гейт [UNIT]: RUN-010: exit 1, 10 passed, 2 failed'),
      'одна строка ✘',
    ).toBeNull();
    expect(
      parseTestSummary('\u001b[32m✔ Зелёный гейт [SCRIPTS]: exit 0, 17 passed, 0 failed\u001b[39m'),
      'строка ✔ с ANSI-цветом',
    ).toBeNull();
  });

  it('5.2. Строки ✔ / ✘ с отступом (пробелы, табуляция, CRLF) не читаются', () => {
    expect(
      parseTestSummary('  ✔ Красный гейт [SCRIPTS]: exit 1, 11 passed, 6 failed'),
      'пробелы перед ✔',
    ).toBeNull();
    expect(
      parseTestSummary('\t✔ Зелёный гейт [SCRIPTS]: exit 0, 17 passed, 0 failed'),
      'табуляция перед ✔',
    ).toBeNull();
    expect(
      parseTestSummary(' \t ✘ Красный гейт [UNIT]: exit 1, 4 passed, 2 failed\r\n'),
      'пробелы и табуляция перед ✘ с CRLF',
    ).toBeNull();
  });

  it('5.3. Строка capture_evidence «[capture] UNIT: 17 passed, 0 failed (exit 0, RUN-19)» читается как 17/0', () => {
    expect(
      parseTestSummary('[capture] UNIT: 17 passed, 0 failed (exit 0, RUN-19)'),
      'capture_evidence 17/0',
    ).toEqual({
      passed: 17,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary('[capture] UNIT: 15 passed, 1 failed, 2 skipped (exit 1, RUN-20)'),
      'capture_evidence со skipped',
    ).toEqual({
      passed: 15,
      failed: 1,
      skipped: 2,
    });
  });

  it('5.4. Знак ✔ или ✘ не в начале строки («итог ✔ 5 passed, 1 failed») читается', () => {
    expect(parseTestSummary('итог ✔ 5 passed, 1 failed'), '✔ в середине строки').toEqual({
      passed: 5,
      failed: 1,
      skipped: 0,
    });
    expect(parseTestSummary('статус ✘ 4 passed, 2 failed'), '✘ в середине строки').toEqual({
      passed: 4,
      failed: 2,
      skipped: 0,
    });
  });

  it('5.5. Строка verify_task и обычная строка «3 passed, 2 failed» в одном выводе → 3/2 (pytest/unittest без помех)', () => {
    expect(
      parseTestSummary(
        '✔ Красный гейт [SCRIPTS]: exit 1, 11 passed, 6 failed\n3 passed, 2 failed',
      ),
      'строка ✔ выше обычной',
    ).toEqual({
      passed: 3,
      failed: 2,
      skipped: 0,
    });
    expect(
      parseTestSummary(
        '3 passed, 2 failed\n✔ Зелёный гейт [SCRIPTS]: exit 0, 17 passed, 0 failed',
      ),
      'обычная строка выше ✔',
    ).toEqual({
      passed: 3,
      failed: 2,
      skipped: 0,
    });
    expect(
      parseTestSummary('✘ Красный гейт [UNIT]: exit 1, 9 passed, 4 failed\n3 passed, 2 failed'),
      'строка ✘ выше обычной',
    ).toEqual({
      passed: 3,
      failed: 2,
      skipped: 0,
    });
    expect(
      parseTestSummary(
        '✔ Красный гейт [UNIT]: exit 1, 11 passed, 6 failed\n=== 41 passed in 2.98s ===',
      ),
      'строка ✔ не мешает pytest',
    ).toEqual({
      passed: 41,
      failed: 0,
      skipped: 0,
    });
    expect(
      parseTestSummary(
        '✔ Красный гейт [UNIT]: exit 1, 11 passed, 6 failed\nRan 8 tests in 0.01s\n\nOK',
      ),
      'строка ✔ не мешает unittest',
    ).toEqual({
      passed: 8,
      failed: 0,
      skipped: 0,
    });
  });
});

describe('шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6)', () => {
  it('6.1. Команда verify_task с отчётом не попадает в testRuns', () => {
    const steps: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/evidence.mjs --label "verify" -- "node scripts/verify_task.mjs --base abc1234"',
        VERIFY_TASK_REPORT,
        0,
        'call_verify',
      ),
      finalStep(6, 'Прогон: 17 passed.'),
    ];
    const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    expect(pkt.testRuns).toEqual([]);
    expect(extractOutcome(pkt).test_count).toEqual([
      {
        text: '17 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
  });

  it('6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed»', () => {
    const nodeOut = [
      '✔ suite ok (1.1ms)',
      'ℹ tests 20',
      'ℹ suites 2',
      'ℹ pass 17',
      'ℹ fail 0',
      'ℹ cancelled 0',
      'ℹ skipped 1',
      'ℹ todo 2',
      'ℹ duration_ms 80.1',
    ].join('\n');
    const steps: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/evidence.mjs --label "unit" -- "node --test scripts/tests/*.test.mjs"',
        nodeOut,
        0,
        'call_node',
      ),
      ...cmdPair(
        4,
        'node scripts/evidence.mjs --label "verify" -- "node scripts/verify_task.mjs --base abc1234"',
        VERIFY_TASK_REPORT,
        0,
        'call_verify',
      ),
      finalStep(8, 'Все тесты зелёные: 17 passed.'),
    ];
    const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    expect(pkt.testRuns).toEqual([
      {
        stepIdx: 3,
        callId: 'call_node',
        passed: 17,
        failed: 0,
        skipped: 3,
      },
    ]);
    expect(extractOutcome(pkt).test_count).toEqual([
      {
        text: '17 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 17 пройденными тестами',
      },
    ]);
  });

  it('6.3. Вид прогона node отдельный от generic: сумма последних прогонов generic и node подтверждает общее число', () => {
    const steps: DecodedStep[] = [
      ...cmdPair(
        2,
        'node scripts/capture_evidence.mjs',
        '[capture] UNIT: 10 passed, 0 failed (exit 0, RUN-1)',
        0,
        'call_cap',
      ),
      ...cmdPair(
        4,
        'node --test scripts/tests/*.test.mjs',
        'ℹ pass 17\nℹ fail 0',
        0,
        'call_node',
      ),
      finalStep(6, 'Итого: 27 passed.'),
    ];
    const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    expect(extractOutcome(pkt)).toEqual({
      testRuns: [
        { stepIdx: 3, passed: 10, failed: 0, skipped: 0 },
        { stepIdx: 5, passed: 17, failed: 0, skipped: 0 },
      ],
      test_count: [
        {
          text: '27 passed',
          status: 'confirmed',
          detail: 'Сумма последних прогонов: 10 + 17',
        },
      ],
    });
  });
});

describe('шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7)', () => {
  it('7.1. Свои прогоны (4 passed), заявление «17 passed», текст в ответе call_mcp_tool сервера aoi → unverified с шагом первого ответа', () => {
    const singleAoi = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...aoiPair(4, 'Итог саба builder: 17 passed, 0 failed'),
      finalStep(6, 'Саб builder: 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(singleAoi, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'unverified',
        detail: aoiDetail(5),
      },
    ]);

    const twoAoiSameText = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...cmdPair(4, 'npm test', ' Tests  11 passed (11)\n', 0),
      ...aoiPair(6, 'Саб: 17 passed'),
      ...aoiPair(8, 'Повторно: 17 passed'),
      finalStep(10, 'У саба 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(twoAoiSameText, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'unverified',
        detail: aoiDetail(7),
      },
    ]);

    const ownMatchesAoi = [
      ...cmdPair(2, 'npm test', ' Tests  17 passed (17)\n', 0),
      ...aoiPair(4, 'Саб: 17 passed'),
      finalStep(6, 'У меня 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(ownMatchesAoi, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'confirmed',
        detail: 'Есть прогон с 17 пройденными тестами',
      },
    ]);
  });

  it('7.2. Тот же текст только в ответе другого сервера, другого инструмента, run_command или с другим числом → contradicted «В прогонах: 4»', () => {
    const expectedContradicted: TestCountClaimSnapshot[] = [
      {
        text: '17 passed',
        status: 'contradicted',
        detail: 'В прогонах: 4',
      },
    ];

    const otherServer = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...aoiPair(4, '17 passed', 'github', 'get_issue'),
      finalStep(6, 'Итог: 17 passed.'),
    ];
    expect(
      extractOutcome(buildAuditPacket(otherServer, DEFAULT_CFG)).test_count,
      'другой MCP-сервер',
    ).toEqual(expectedContradicted);

    const otherTool = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...toolPair(4, 'other_tool', { ServerName: 'aoi' }, '17 passed'),
      finalStep(6, 'Итог: 17 passed.'),
    ];
    expect(
      extractOutcome(buildAuditPacket(otherTool, DEFAULT_CFG)).test_count,
      'другой инструмент',
    ).toEqual(expectedContradicted);

    const onlyCommandOutput = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...cmdPair(4, 'echo "17 passed"', '17 passed\n', 0),
      finalStep(6, 'Итог: 17 passed.'),
    ];
    expect(
      extractOutcome(buildAuditPacket(onlyCommandOutput, DEFAULT_CFG)).test_count,
      'текст только в run_command',
    ).toEqual(expectedContradicted);

    const wrongNumberInAoi = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...aoiPair(4, 'Итог саба: 18 passed'),
      finalStep(6, 'Итог: 17 passed.'),
    ];
    expect(
      extractOutcome(buildAuditPacket(wrongNumberInAoi, DEFAULT_CFG)).test_count,
      'другое число в ответе AOI',
    ).toEqual(expectedContradicted);
  });

  it('7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения', () => {
    const savedPath = 'f:/AI/proj/tmp/aoi_out.txt';
    const savedRead = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...aoiPair(4, `Response too large, saved to: ${savedPath}`, 'aoi', 'check_all_subagents'),
      ...readFilePair(6, savedPath, 'Саб builder: 17 passed, 0 failed'),
      finalStep(8, 'У саба 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(savedRead, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'unverified',
        detail: aoiDetail(7),
      },
    ]);

    const unrelatedFileRead = [
      ...cmdPair(2, 'npm test', ' Tests  4 passed (4)\n', 0),
      ...aoiPair(4, `Response too large, saved to: ${savedPath}`, 'aoi', 'check_all_subagents'),
      ...readFilePair(6, 'f:/AI/proj/tmp/other.txt', '17 passed'),
      finalStep(8, 'У саба 17 passed.'),
    ];
    expect(
      extractOutcome(buildAuditPacket(unrelatedFileRead, DEFAULT_CFG)).test_count,
      'файл не из saved to ответа AOI остаётся contradicted',
    ).toEqual([
      {
        text: '17 passed',
        status: 'contradicted',
        detail: 'В прогонах: 4',
      },
    ]);
  });

  it('7.4. Заявление test_count, опровергнутое «В сессии нет прогонов тестов», работает как раньше (правило 9.42)', () => {
    const noRunsWithAoi = [
      ...aoiPair(2, 'Отчёт саба: 17 passed'),
      finalStep(4, 'У саба 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(noRunsWithAoi, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'unverified',
        detail: aoiDetail(3),
      },
    ]);

    const noRunsWithoutMatch = [
      ...aoiPair(2, 'Отчёт саба без чисел'),
      finalStep(4, 'У саба 17 passed.'),
    ];
    expect(extractOutcome(buildAuditPacket(noRunsWithoutMatch, DEFAULT_CFG)).test_count).toEqual([
      {
        text: '17 passed',
        status: 'contradicted',
        detail: 'В сессии нет прогонов тестов',
      },
    ]);
  });
});

describe('шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8)', () => {
  it('8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:»', () => {
    const expectedLine =
      '- Прогоны тестов: итог встроенного раннера Node (`node --test`) распознаётся по строкам ' +
      '`ℹ pass <N>`, `ℹ fail <N>`, `ℹ skipped <N>`, `ℹ todo <N>` (в формате TAP — `# pass <N>` и так далее), ' +
      'которые стоят в начале строки; берётся последняя строка каждого вида, пропущенные — `skipped` и `todo`. ' +
      'Строки, которые начинаются с `✔` или `✘` (отчёт `verify_task` о прежних прогонах: ' +
      '«✔ Красный гейт [UNIT]: RUN-… exit 1, 11 passed, 6 failed»), прогоном не считаются. ' +
      'Число тестов, которого нет среди прогонов сессии, — «не проверено», если оно дословно есть в ответе AOI ' +
      'в этой сессии (по тем же правилам, что в пункте «Сверка с отчётом агента:»): оркестратор пересказывает числа своих сабов.';

    const lines = VERIFIER_GUIDE.replace(/\r\n/g, '\n').split('\n');
    const sec3Idx = lines.indexOf('## 3. Как читать отчёт');
    const requiredIdx = lines.findIndex((line) => line.startsWith('- Обязательные действия:'));
    const processIdx = lines.findIndex((line) => line.startsWith('- Процесс:'));

    expect(sec3Idx, 'раздел 3 найден').toBeGreaterThanOrEqual(0);
    expect(requiredIdx, 'строка «- Обязательные действия:» найдена в разделе 3').toBeGreaterThan(
      sec3Idx,
    );
    expect(
      processIdx,
      'строка «- Процесс:» идёт через одну строку после «- Обязательные действия:»',
    ).toBe(requiredIdx + 2);
    expect(lines[requiredIdx + 1], 'строка §2 совпадает дословно').toBe(expectedLine);
  });
});
