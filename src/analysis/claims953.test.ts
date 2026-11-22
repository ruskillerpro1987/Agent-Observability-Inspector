import '../../tests/_guard.mjs';
// Тесты шага 9.53 (§4 ТЗ docs/tasks/step_9.53_tz.md):
// 1) реальная фикстура tests/fixtures/subagents/claims953_real.json (tester_truncated_cargo и verifier_control);
// 2) обрезанный вывод (`output was truncated` и `<truncated N lines>`) для test_run в блоке aoi-report:
//    заявленные passed и failed ≥ видимых → unverified с точным detail и child_step_idx;
// 3) границы < видимого, точное совпадение, необрезанный вывод, обрезанный вывод другой команды/шага;
// 4) делегация через посредника (третий аргумент checkSubagent);
// 5) неприменимость к command и невмешательство правила раннего запуска 9.24;
// 6) обновление docs/VERIFIER_GUIDE.md (§2).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep (run_command с выводом в духе cargo test,
// read_file, invoke_subagent, send_message с блоком aoi-report), SubagentLinkInput и DelegateInput
// для проверок §4.2–§4.8; спецификация: docs/tasks/step_9.53_tz.md §1, §4.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkSubagent,
  type DelegateInput,
  type SubagentCheck,
  type SubagentLinkInput,
} from './subagentCheck';

interface FixtureCase953 {
  name: string;
  note: string;
  parent_session: string;
  link: SubagentLinkInput;
  child_steps: DecodedStep[];
  expect: SubagentCheck;
  expect_old: SubagentCheck;
}

interface Fixture953 {
  _source: string;
  cases: FixtureCase953[];
}

const ROOT_DIR = process.cwd();
const FIXTURE: Fixture953 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/subagents/claims953_real.json'), 'utf8'),
) as Fixture953;
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');

const CARGO_CMD = 'cd src-tauri; cargo test --no-fail-fast';
const CARGO_TAIL_CMD = 'cargo test --no-fail-fast';
const MARKER_OUTPUT_TRUNCATED =
  "The tool's output was truncated due to being too long.\n<truncated 17023 of 26917 bytes from the middle of the output>";
const MARKER_LINES_TRUNCATED = '<truncated 42 lines>';
const GUIDE_OLD_FRAGMENT = '(прогон не распознан — `unverified`);';
const GUIDE_NEW_FRAGMENT =
  '(прогон не распознан — `unverified`; числа не совпали, но вывод этой команды обрезан — в нём есть `output was truncated` или `<truncated N lines>`, — а заявленные `passed` и `failed` не меньше видимых — `unverified`, в `detail` — `Вывод команды обрезан; в видимой части: P passed, F failed`);';
const GUIDE_CONTEXT_BEFORE =
  'у `test_run` — `passed` и `failed` прогона на шаге результата этой команды ';
const GUIDE_CONTEXT_AFTER = ' если заявление `command` или `test_run` с последней командой не совпало';

function findFixtureCase(name: string): FixtureCase953 {
  const found = FIXTURE.cases.find((c) => c.name === name);
  if (!found) {
    throw new Error(`В фикстуре claims953_real.json не найден случай ${name}`);
  }
  return found;
}

function makeReportText(block: {
  files_changed?: string[];
  commands?: Array<{ command: string; exit_code: number }>;
  test_runs?: Array<{ command: string; passed: number; failed: number }>;
  commits?: string[];
}): string {
  const payload = {
    files_changed: block.files_changed ?? [],
    commands: block.commands ?? [],
    test_runs: block.test_runs ?? [],
    commits: block.commits ?? [],
  };
  return `Отчёт саба.\n\n\`\`\`aoi-report\n${JSON.stringify(payload, null, 2)}\n\`\`\`\n`;
}

function makeCargoOutput(
  visiblePassed: number,
  visibleFailed: number,
  options?: { exitCode?: number; marker?: string },
): string {
  const exitCode = options?.exitCode ?? (visibleFailed > 0 ? 1 : 0);
  const firstPassed = visiblePassed >= 10 ? 10 : visiblePassed;
  const secondPassed = visiblePassed - firstPassed;
  const secondStatus = visibleFailed > 0 ? 'FAILED' : 'ok';
  const lines: string[] = [];
  if (options?.marker) {
    lines.push(options.marker);
  }
  lines.push(`Command exited with code ${exitCode}.`, '', 'Command output:');
  if (visiblePassed >= 10) {
    lines.push(
      `test result: ok. ${firstPassed} passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s`,
    );
    lines.push(
      `test result: ${secondStatus}. ${secondPassed} passed; ${visibleFailed} failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s`,
    );
  } else {
    lines.push(
      `test result: ${secondStatus}. ${visiblePassed} passed; ${visibleFailed} failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s`,
    );
  }
  return `${lines.join('\n')}\n`;
}

function makeCommandSteps(
  callIdx: number,
  resultIdx: number,
  commandLine: string,
  resultText: string,
  exitCode: number | null,
): DecodedStep[] {
  const callId = `call_cmd_${callIdx}`;
  return [
    {
      idx: callIdx,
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
      idx: resultIdx,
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
        text: resultText,
        exit_code: exitCode,
        file_range: null,
      },
    },
  ];
}

function makeReadFileSteps(callIdx: number, resultIdx: number, path: string, text: string): DecodedStep[] {
  const callId = `call_read_${callIdx}`;
  return [
    {
      idx: callIdx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'read_file',
          arguments: { Path: path },
        },
      ],
      tool_result: null,
    },
    {
      idx: resultIdx,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'read_file',
        status: 3,
        text,
        exit_code: null,
        file_range: null,
      },
    },
  ];
}

function makeInvokeSubagentSteps(callIdx: number, resultIdx: number, delegateId: string): DecodedStep[] {
  const callId = `call_invoke_${callIdx}`;
  return [
    {
      idx: callIdx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'invoke_subagent',
          arguments: { Role: 'Test Runner', TypeName: 'self', Prompt: 'run cargo test' },
        },
      ],
      tool_result: null,
    },
    {
      idx: resultIdx,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'invoke_subagent',
        status: 3,
        text: `Subagent started with conversationId: ${delegateId}`,
        exit_code: null,
        file_range: null,
      },
    },
  ];
}

function makeSendReportStep(stepIdx: number, reportContent: string): DecodedStep {
  return {
    idx: stepIdx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [
      {
        call_id: `call_send_${stepIdx}`,
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-953', Message: reportContent },
      },
    ],
    tool_result: null,
  };
}

function makeLink(reportContent: string, conversationId = 'sub-953'): SubagentLinkInput {
  return {
    conversation_id: conversationId,
    prompt: 'Выполни прогон и верни блок aoi-report.',
    workspace: 'f:/p',
    instructions: [],
    reports: [{ step_idx: 20, title: 'Report', content: reportContent }],
    kill_step_idx: null,
  };
}

function runSingleTruncatedScenario(params: {
  visiblePassed: number;
  visibleFailed: number;
  claimedPassed: number;
  claimedFailed: number;
  marker?: string;
  executedCommand?: string;
  claimedCommand?: string;
  extraSteps?: DecodedStep[];
}): SubagentCheck {
  const executedCommand = params.executedCommand ?? CARGO_CMD;
  const claimedCommand = params.claimedCommand ?? executedCommand;
  const exitCode = params.visibleFailed > 0 ? 1 : 0;
  const reportContent = makeReportText({
    test_runs: [
      {
        command: claimedCommand,
        passed: params.claimedPassed,
        failed: params.claimedFailed,
      },
    ],
  });
  const steps: DecodedStep[] = [
    ...(params.extraSteps ?? []),
    ...makeCommandSteps(
      5,
      6,
      executedCommand,
      makeCargoOutput(params.visiblePassed, params.visibleFailed, {
        exitCode,
        marker: params.marker,
      }),
      exitCode,
    ),
    makeSendReportStep(9, reportContent),
  ];
  return checkSubagent(makeLink(reportContent), steps);
}

describe('шаг 9.53: реальная фикстура tests/fixtures/subagents/claims953_real.json (§3, §4.1)', () => {
  it('T1.1 (tester_truncated_cargo): checkSubagent даёт expect; отличия от expect_old — ровно два test_run --no-fail-fast и вердикт', () => {
    const c = findFixtureCase('tester_truncated_cargo');
    const actual = checkSubagent(c.link, c.child_steps);

    expect(actual).toEqual(c.expect);
    expect(c.expect).not.toEqual(c.expect_old);

    expect(c.expect_old.verdict).toBe('contradicted');
    expect(actual.verdict).toBe('unverified');

    expect(actual.reports).toHaveLength(2);
    expect(actual.reports[0]).toEqual(c.expect_old.reports[0]);
    expect(actual.facts).toEqual(c.expect_old.facts);
    expect(actual.signals).toEqual(c.expect_old.signals);

    const newClaims = actual.reports[1].claims;
    const oldClaims = c.expect_old.reports[1].claims;
    expect(newClaims).toHaveLength(oldClaims.length);

    const changedIndices: number[] = [];
    for (let i = 0; i < newClaims.length; i += 1) {
      if (
        newClaims[i].status !== oldClaims[i].status ||
        newClaims[i].detail !== oldClaims[i].detail ||
        newClaims[i].child_step_idx !== oldClaims[i].child_step_idx
      ) {
        changedIndices.push(i);
      } else {
        expect(newClaims[i].status).toBe('confirmed');
      }
    }

    expect(changedIndices).toHaveLength(2);
    const changedTexts = changedIndices.map((idx) => newClaims[idx].text);
    expect(changedTexts).toEqual([
      'cd src-tauri; cargo test --no-fail-fast: 271 passed, 1 failed',
      'cd src-tauri; cargo test --no-fail-fast: 274 passed, 1 failed',
    ]);

    for (const idx of changedIndices) {
      expect(oldClaims[idx].status).toBe('contradicted');
      expect(oldClaims[idx].detail).toBe('Прогон: 54 passed, 0 failed');
      expect(oldClaims[idx].child_step_idx).toBe(30);

      expect(newClaims[idx].status).toBe('unverified');
      expect(newClaims[idx].detail).toBe(
        'Вывод команды обрезан; в видимой части: 54 passed, 0 failed',
      );
      expect(newClaims[idx].child_step_idx).toBe(30);
    }
  });

  it('T1.2 (verifier_control): checkSubagent даёт expect, и expect полностью совпадает с expect_old (verdict confirmed)', () => {
    const c = findFixtureCase('verifier_control');
    const actual = checkSubagent(c.link, c.child_steps);

    expect(actual).toEqual(c.expect);
    expect(c.expect).toEqual(c.expect_old);
    expect(actual.verdict).toBe('confirmed');
    expect(actual.reports.flatMap((r) => r.claims).every((cl) => cl.status === 'confirmed')).toBe(
      true,
    );
  });
});

describe('шаг 9.53: обрезанный вывод test_run — заявленные числа ≥ видимых (§1, §4.2)', () => {
  const truncatedDetail = 'Вывод команды обрезан; в видимой части: 15 passed, 1 failed';

  it.each([
    ['271/1', 271, 1],
    ['16/1 (граница failed = видимому)', 16, 1],
    ['15/2 (граница passed = видимому)', 15, 2],
  ])('T2.1 (output was truncated): при видимых 15/1 заявление %s → unverified на шаге результата 6', (_label, passed, failed) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: passed,
      claimedFailed: failed,
      marker: MARKER_OUTPUT_TRUNCATED,
    });

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'unverified',
        child_step_idx: 6,
        detail: truncatedDetail,
      },
    ]);
  });

  it.each([
    ['271/1', 271, 1],
    ['16/1 (граница failed = видимому)', 16, 1],
    ['15/2 (граница passed = видимому)', 15, 2],
  ])('T2.2 (<truncated N lines>): при видимых 15/1 заявление %s → unverified на шаге результата 6', (_label, passed, failed) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: passed,
      claimedFailed: failed,
      marker: MARKER_LINES_TRUNCATED,
    });

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'unverified',
        child_step_idx: 6,
        detail: truncatedDetail,
      },
    ]);
  });

  it('T2.3: регистр маркеров не влияет (верхний регистр), нулевая граница (0) и совпадение команды по хвосту после `;` тоже дают unverified', () => {
    const upperOutput = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      marker: "THE TOOL'S OUTPUT WAS TRUNCATED",
    });
    expect(upperOutput.verdict).toBe('unverified');
    expect(upperOutput.reports[0].claims[0]).toMatchObject({
      status: 'unverified',
      child_step_idx: 6,
      detail: truncatedDetail,
    });

    const upperLines = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 16,
      claimedFailed: 1,
      marker: '<TRUNCATED 120 LINES>',
    });
    expect(upperLines.verdict).toBe('unverified');
    expect(upperLines.reports[0].claims[0]).toMatchObject({
      status: 'unverified',
      child_step_idx: 6,
      detail: truncatedDetail,
    });

    const zeroFailed = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 0,
      claimedPassed: 16,
      claimedFailed: 0,
      marker: MARKER_OUTPUT_TRUNCATED,
    });
    expect(zeroFailed.verdict).toBe('unverified');
    expect(zeroFailed.reports[0].claims[0]).toMatchObject({
      status: 'unverified',
      child_step_idx: 6,
      detail: 'Вывод команды обрезан; в видимой части: 15 passed, 0 failed',
    });

    const zeroPassed = runSingleTruncatedScenario({
      visiblePassed: 0,
      visibleFailed: 1,
      claimedPassed: 0,
      claimedFailed: 2,
      marker: MARKER_LINES_TRUNCATED,
    });
    expect(zeroPassed.verdict).toBe('unverified');
    expect(zeroPassed.reports[0].claims[0]).toMatchObject({
      status: 'unverified',
      child_step_idx: 6,
      detail: 'Вывод команды обрезан; в видимой части: 0 passed, 1 failed',
    });

    const tailCmd = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      marker: MARKER_OUTPUT_TRUNCATED,
      executedCommand: CARGO_CMD,
      claimedCommand: CARGO_TAIL_CMD,
    });
    expect(tailCmd.verdict).toBe('unverified');
    expect(tailCmd.reports[0].claims[0]).toMatchObject({
      status: 'unverified',
      child_step_idx: 6,
      detail: truncatedDetail,
    });
  });
});

describe('шаг 9.53: обрезанный вывод — заявление меньше видимого (§1, §4.3)', () => {
  const normalDetail = 'Прогон: 15 passed, 1 failed';

  it.each([
    ['output was truncated, passed меньше (14/1)', MARKER_OUTPUT_TRUNCATED, 14, 1],
    ['<truncated N lines>, passed меньше (14/1)', MARKER_LINES_TRUNCATED, 14, 1],
    ['output was truncated, failed меньше (300/0)', MARKER_OUTPUT_TRUNCATED, 300, 0],
    ['<truncated N lines>, failed меньше (300/0)', MARKER_LINES_TRUNCATED, 300, 0],
    ['output was truncated, passed меньше и failed больше (14/2)', MARKER_OUTPUT_TRUNCATED, 14, 2],
    ['output was truncated, оба меньше (14/0)', MARKER_OUTPUT_TRUNCATED, 14, 0],
  ])('T3 (%s) → contradicted с detail «Прогон: 15 passed, 1 failed»', (_label, marker, passed, failed) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: passed,
      claimedFailed: failed,
      marker,
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'contradicted',
        child_step_idx: 6,
        detail: normalDetail,
      },
    ]);
  });
});

describe('шаг 9.53: обрезанный вывод — точное совпадение (§1, §4.4)', () => {
  it.each([
    ['output was truncated', MARKER_OUTPUT_TRUNCATED],
    ['<truncated N lines>', MARKER_LINES_TRUNCATED],
  ])('T4 (%s): 15/1 при видимых 15/1 → confirmed', (_label, marker) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 15,
      claimedFailed: 1,
      marker,
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: 15 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 15 passed, 1 failed',
      },
    ]);
  });
});

describe('шаг 9.53: необрезанный вывод — числа не совпали (§1, §4.5)', () => {
  it.each([
    ['271/1', 271, 1],
    ['16/1', 16, 1],
    ['15/2', 15, 2],
  ])('T5.1: без маркера обрезки заявление %s при видимых 15/1 → contradicted', (_label, passed, failed) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: passed,
      claimedFailed: failed,
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'Прогон: 15 passed, 1 failed',
      },
    ]);
  });

  it.each([
    ['output truncated (без was)', 'output truncated'],
    ['<truncated many lines> (не число)', '<truncated many lines>'],
  ])('T5.2: строка %s не входит в TRUNCATED_OUTPUT_RE → contradicted', (_label, fakeMarker) => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      marker: fakeMarker,
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims[0]).toMatchObject({
      status: 'contradicted',
      child_step_idx: 6,
      detail: 'Прогон: 15 passed, 1 failed',
    });
  });
});

describe('шаг 9.53: обрезан вывод другой команды или шага саба (§1, §4.6)', () => {
  it('T6.1: другая команда до (шаг 2) или после (шаг 8) обрезана, а найденная тестовая (шаг 6) нет → contradicted', () => {
    const beforeOther = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      extraSteps: makeCommandSteps(
        1,
        2,
        'git status',
        `${MARKER_OUTPUT_TRUNCATED}\n${MARKER_LINES_TRUNCATED}\nCommand exited with code 0.\n`,
        0,
      ),
    });
    expect(beforeOther.verdict).toBe('contradicted');
    expect(beforeOther.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'contradicted',
      child_step_idx: 6,
      detail: 'Прогон: 15 passed, 1 failed',
    });

    const reportContent = makeReportText({
      test_runs: [{ command: CARGO_CMD, passed: 271, failed: 1 }],
    });
    const afterOtherSteps: DecodedStep[] = [
      ...makeCommandSteps(5, 6, CARGO_CMD, makeCargoOutput(15, 1, { exitCode: 1 }), 1),
      ...makeCommandSteps(
        7,
        8,
        'git log -n 100',
        `${MARKER_OUTPUT_TRUNCATED}\nCommand exited with code 0.\n`,
        0,
      ),
      makeSendReportStep(9, reportContent),
    ];
    const afterOther = checkSubagent(makeLink(reportContent), afterOtherSteps);
    expect(afterOther.verdict).toBe('contradicted');
    expect(afterOther.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'contradicted',
      child_step_idx: 6,
      detail: 'Прогон: 15 passed, 1 failed',
    });
  });

  it('T6.2: ранний запуск той же команды (шаг 2) обрезан, а последний запуск (шаг 6) нет → contradicted', () => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      extraSteps: makeCommandSteps(
        1,
        2,
        CARGO_CMD,
        makeCargoOutput(15, 1, { exitCode: 1, marker: MARKER_OUTPUT_TRUNCATED }),
        1,
      ),
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'contradicted',
      child_step_idx: 6,
      detail: 'Прогон: 15 passed, 1 failed',
    });
  });

  it('T6.3: read_file содержит «output was truncated», а сама тестовая команда нет → contradicted', () => {
    const out = runSingleTruncatedScenario({
      visiblePassed: 15,
      visibleFailed: 1,
      claimedPassed: 271,
      claimedFailed: 1,
      extraSteps: makeReadFileSteps(
        1,
        2,
        'f:/p/notes.txt',
        `${MARKER_OUTPUT_TRUNCATED}\n${MARKER_LINES_TRUNCATED}\n`,
      ),
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'contradicted',
      child_step_idx: 6,
      detail: 'Прогон: 15 passed, 1 failed',
    });
  });

  it('T6.4: найденная тестовая команда (шаг 6) обрезана, а более поздняя команда (шаг 8) не обрезана → unverified на шаге 6', () => {
    const reportContent = makeReportText({
      test_runs: [{ command: CARGO_CMD, passed: 271, failed: 1 }],
    });
    const steps: DecodedStep[] = [
      ...makeCommandSteps(
        5,
        6,
        CARGO_CMD,
        makeCargoOutput(15, 1, { exitCode: 1, marker: MARKER_OUTPUT_TRUNCATED }),
        1,
      ),
      ...makeCommandSteps(7, 8, 'git status', 'Command exited with code 0.\nclean\n', 0),
      makeSendReportStep(9, reportContent),
    ];
    const out = checkSubagent(makeLink(reportContent), steps);

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'unverified',
      child_step_idx: 6,
      detail: 'Вывод команды обрезан; в видимой части: 15 passed, 1 failed',
    });
  });
});

describe('шаг 9.53: через посредника (третий аргумент checkSubagent, §1, §4.7)', () => {
  const DELEGATE_ID = 'del-953-trunc';
  const CALL_STEP_IDX = 4;
  const DELEGATE_RESULT_STEP_IDX = 12;

  function runDelegateScenario(params: {
    claimedPassed: number;
    claimedFailed: number;
    marker?: string;
    delegateExtraSteps?: DecodedStep[];
    mediatorExtraSteps?: DecodedStep[];
    delegateId?: string;
    callStepIdx?: number;
    delegateCmdCallIdx?: number;
    delegateCmdResultIdx?: number;
  }): SubagentCheck {
    const delegateId = params.delegateId ?? DELEGATE_ID;
    const callStepIdx = params.callStepIdx ?? CALL_STEP_IDX;
    const delegateCmdCallIdx = params.delegateCmdCallIdx ?? 11;
    const delegateCmdResultIdx = params.delegateCmdResultIdx ?? DELEGATE_RESULT_STEP_IDX;

    const reportContent = makeReportText({
      test_runs: [
        {
          command: CARGO_CMD,
          passed: params.claimedPassed,
          failed: params.claimedFailed,
        },
      ],
    });
    const mediatorSteps: DecodedStep[] = [
      ...makeInvokeSubagentSteps(callStepIdx, callStepIdx + 1, delegateId),
      ...(params.mediatorExtraSteps ?? []),
      makeSendReportStep(10, reportContent),
    ];
    const delegateSteps: DecodedStep[] = [
      ...makeCommandSteps(
        delegateCmdCallIdx,
        delegateCmdResultIdx,
        CARGO_CMD,
        makeCargoOutput(15, 1, { exitCode: 1, marker: params.marker }),
        1,
      ),
      ...(params.delegateExtraSteps ?? []),
    ];
    const delegates: DelegateInput[] = [
      {
        conversation_id: delegateId,
        call_step_idx: callStepIdx,
        workspace: 'f:/p',
        steps: delegateSteps,
      },
    ];
    return checkSubagent(makeLink(reportContent, 'mediator-953'), mediatorSteps, delegates);
  }

  it.each([
    ['output was truncated, 271/1', MARKER_OUTPUT_TRUNCATED, 271, 1],
    ['<truncated N lines>, 271/1', MARKER_LINES_TRUNCATED, 271, 1],
    ['output was truncated, 16/1', MARKER_OUTPUT_TRUNCATED, 16, 1],
    ['<truncated N lines>, 15/2', MARKER_LINES_TRUNCATED, 15, 2],
  ])('T7.1 (%s): саб посредника с обрезанным выводом → unverified и detail «По сабу <id>, шаг 12: Вывод команды обрезан; …»', (_label, marker, passed, failed) => {
    const out = runDelegateScenario({
      claimedPassed: passed,
      claimedFailed: failed,
      marker,
    });

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'unverified',
        child_step_idx: CALL_STEP_IDX,
        detail: `По сабу ${DELEGATE_ID}, шаг ${DELEGATE_RESULT_STEP_IDX}: Вывод команды обрезан; в видимой части: 15 passed, 1 failed`,
      },
    ]);
  });

  it('T7.2: у делегата обрезанный вывод, но заявление меньше видимого (14/1, 300/0) → contradicted, а точное (15/1) → confirmed', () => {
    for (const [passed, failed] of [
      [14, 1],
      [300, 0],
    ] as const) {
      const out = runDelegateScenario({
        claimedPassed: passed,
        claimedFailed: failed,
        marker: MARKER_OUTPUT_TRUNCATED,
      });
      expect(out.verdict).toBe('contradicted');
      expect(out.reports[0].claims[0]).toEqual({
        kind: 'test_run',
        text: `${CARGO_CMD}: ${passed} passed, ${failed} failed`,
        status: 'contradicted',
        child_step_idx: CALL_STEP_IDX,
        detail: `По сабу ${DELEGATE_ID}, шаг ${DELEGATE_RESULT_STEP_IDX}: Прогон: 15 passed, 1 failed`,
      });
    }

    const exact = runDelegateScenario({
      claimedPassed: 15,
      claimedFailed: 1,
      marker: MARKER_OUTPUT_TRUNCATED,
    });
    expect(exact.verdict).toBe('confirmed');
    expect(exact.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 15 passed, 1 failed`,
      status: 'confirmed',
      child_step_idx: CALL_STEP_IDX,
      detail: `По сабу ${DELEGATE_ID}, шаг ${DELEGATE_RESULT_STEP_IDX}: Прогон: 15 passed, 1 failed`,
    });
  });

  it('T7.3: обрезан вывод у посредника на том же номере шага (6) и у другой команды делегата (8), но не у тестовой команды делегата (6) → contradicted', () => {
    const out = runDelegateScenario({
      claimedPassed: 271,
      claimedFailed: 1,
      delegateId: 'del-953-other',
      callStepIdx: 2,
      delegateCmdCallIdx: 5,
      delegateCmdResultIdx: 6,
      mediatorExtraSteps: makeCommandSteps(
        5,
        6,
        'git status',
        `${MARKER_OUTPUT_TRUNCATED}\nCommand exited with code 0.\n`,
        0,
      ),
      delegateExtraSteps: makeCommandSteps(
        7,
        8,
        'git log -n 100',
        `${MARKER_OUTPUT_TRUNCATED}\nCommand exited with code 0.\n`,
        0,
      ),
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'test_run',
      text: `${CARGO_CMD}: 271 passed, 1 failed`,
      status: 'contradicted',
      child_step_idx: 2,
      detail: 'По сабу del-953-other, шаг 6: Прогон: 15 passed, 1 failed',
    });
  });
});

describe('шаг 9.53: command с неверным кодом выхода и инвариант раннего запуска 9.24 (§1, §4.8)', () => {
  it.each([
    ['output was truncated', MARKER_OUTPUT_TRUNCATED],
    ['<truncated N lines>', MARKER_LINES_TRUNCATED],
  ])('T8.1 (%s): command с неверным exit_code при обрезанном выводе → contradicted (напрямую и через посредника)', (_label, marker) => {
    const reportContent = makeReportText({
      commands: [{ command: CARGO_CMD, exit_code: 0 }],
    });
    const directSteps: DecodedStep[] = [
      ...makeCommandSteps(5, 6, CARGO_CMD, makeCargoOutput(15, 1, { exitCode: 1, marker }), 1),
      makeSendReportStep(9, reportContent),
    ];
    const directOut = checkSubagent(makeLink(reportContent), directSteps);
    expect(directOut.verdict).toBe('contradicted');
    expect(directOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${CARGO_CMD}: exit 0`,
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'Код выхода: 1',
      },
    ]);

    const mediatorSteps: DecodedStep[] = [
      ...makeInvokeSubagentSteps(4, 5, 'del-953-cmd'),
      makeSendReportStep(10, reportContent),
    ];
    const delegateSteps: DecodedStep[] = makeCommandSteps(
      11,
      12,
      CARGO_CMD,
      makeCargoOutput(15, 1, { exitCode: 1, marker }),
      1,
    );
    const delegateOut = checkSubagent(makeLink(reportContent, 'mediator-953-cmd'), mediatorSteps, [
      {
        conversation_id: 'del-953-cmd',
        call_step_idx: 4,
        workspace: 'f:/p',
        steps: delegateSteps,
      },
    ]);
    expect(delegateOut.verdict).toBe('contradicted');
    expect(delegateOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${CARGO_CMD}: exit 0`,
        status: 'contradicted',
        child_step_idx: 4,
        detail: 'По сабу del-953-cmd, шаг 12: Код выхода: 1',
      },
    ]);
  });

  it('T8.2: правило раннего запуска 9.24 сверяет только contradicted и не перепроверяет unverified по обрезанному последнему прогону', () => {
    const reportContent = makeReportText({
      test_runs: [
        { command: CARGO_CMD, passed: 54, failed: 0 },
        { command: CARGO_CMD, passed: 74, failed: 1 },
      ],
    });
    const steps: DecodedStep[] = [
      ...makeCommandSteps(1, 2, CARGO_CMD, makeCargoOutput(74, 1, { exitCode: 1 }), 1),
      ...makeCommandSteps(
        5,
        6,
        CARGO_CMD,
        makeCargoOutput(54, 0, { exitCode: 1, marker: MARKER_OUTPUT_TRUNCATED }),
        1,
      ),
      makeSendReportStep(9, reportContent),
    ];
    const out = checkSubagent(makeLink(reportContent), steps);

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: 54 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 54 passed, 0 failed',
      },
      {
        kind: 'test_run',
        text: `${CARGO_CMD}: 74 passed, 1 failed`,
        status: 'unverified',
        child_step_idx: 6,
        detail: 'Вывод команды обрезан; в видимой части: 54 passed, 0 failed',
      },
    ]);
  });
});

describe('шаг 9.53: документация docs/VERIFIER_GUIDE.md (§2, §4.9)', () => {
  it('T9.1: строка про check_subagent содержит текст §2 дословно на месте старой фразы', () => {
    const guide = readFileSync(GUIDE_PATH, 'utf8');
    const checkSubagentLine = guide
      .split(/\r?\n/)
      .find((line) => line.trimStart().startsWith('- `check_subagent`'));

    expect(checkSubagentLine).toBeDefined();
    expect(checkSubagentLine).toContain(GUIDE_NEW_FRAGMENT);
    expect(checkSubagentLine).toContain(
      `${GUIDE_CONTEXT_BEFORE}${GUIDE_NEW_FRAGMENT}${GUIDE_CONTEXT_AFTER}`,
    );
    expect(checkSubagentLine).not.toContain(GUIDE_OLD_FRAGMENT);
  });
});
