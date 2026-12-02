import '../../tests/_guard.mjs';
// Написан tester по ТЗ 9.64 (§4 пп. 1–9, docs/tasks/step_9.64_tz.md):
// 1) реальная фикстура tests/fixtures/subagents/journals964_real.json (4 случая roblox-parser);
// 2) таблица журналов §1.1 × каждый скрипт (evidence, capture_evidence, mutation_check) и порядок строк;
// 3) приведение пути (Windows-пути, file:///, ./, верхний регистр) и отсев не-журналов;
// 4) распознавание запуска через node/node.exe и отсев упоминаний без запуска;
// 5) отсечение по шагу отчёта, выбор последнего запуска до отчёта, независимость от кода выхода;
// 6) приоритеты относительно записи инструментом (до/после отчёта), упоминания в команде и цепочки отката;
// 7) несколько запусков скриптов в одной команде (первое подходящее имя по тексту);
// 8) влияние на итоговый вердикт саба (confirmed vs unverified);
// 9) дословное обновление docs/VERIFIER_GUIDE.md (§2).
// SYNTHETIC-FIXTURE: синтетические шаги DecodedStep (run_command, write_file, read_file,
// invoke_subagent, send_message с блоком aoi-report), SubagentLinkInput и DelegateInput
// для проверок §4.2–§4.8; спецификация: docs/tasks/step_9.64_tz.md §§1, 4.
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

interface FixtureCase964 {
  name: string;
  note: string;
  parent_session: string;
  link: SubagentLinkInput;
  child_steps: DecodedStep[];
  expect: SubagentCheck;
  expect_old: SubagentCheck;
}

interface Fixture964 {
  _source: string;
  cases: FixtureCase964[];
}

type JournalScriptName = 'evidence' | 'capture_evidence' | 'mutation_check';

const ROOT_DIR = process.cwd();
const WORKSPACE = 'f:/proj';
const FIXTURE: Fixture964 = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'tests/fixtures/subagents/journals964_real.json'), 'utf8'),
) as Fixture964;
const GUIDE_PATH = resolve(ROOT_DIR, 'docs/VERIFIER_GUIDE.md');

const DETAIL_CMD_MENTION = 'Файл не записывался инструментами правки, но упоминается в команде саба';
const DETAIL_NOT_WRITTEN = 'Саб не записывал этот файл';
const DETAIL_DELEGATED = 'Саб сам файл не записывал, но поручал работу своим сабам';

const GUIDE_CONTEXT_BEFORE = '(записан — `confirmed`; ';
const GUIDE_OLD_FRAGMENT =
  'записан только после отчёта — `contradicted`; имя файла есть в команде саба — `unverified`;';
const GUIDE_NEW_FRAGMENT =
  'записан только после отчёта — `contradicted`; журнал прогонов — `artifacts/test-evidence/RUN_LOG.md` или `artifacts/test-evidence/runs/RUN-N.log` (пишут `scripts/evidence.mjs`, `scripts/capture_evidence.mjs` и `scripts/mutation_check.mjs`), `artifacts/test-evidence/RUN_LOG.<…>.md` (пишет `scripts/evidence.mjs`) или `artifacts/test-evidence/<…>_RESULTS.md` (пишет `scripts/capture_evidence.mjs`), — и саб до отчёта запускал через `node` скрипт, который его пишет, — `confirmed`, в `detail` — `Файл пишет scripts/<имя>.mjs: шаг N` (последний такой запуск); имя файла есть в команде саба — `unverified`;';
const GUIDE_CONTEXT_AFTER = ' саб поручал работу своим сабам — `unverified`;';

const SCRIPT_COMMAND: Record<JournalScriptName, string> = {
  evidence: 'node scripts/evidence.mjs --label "check" -- "npm test"',
  capture_evidence: 'node scripts/capture_evidence.mjs',
  mutation_check:
    'node scripts/mutation_check.mjs --file src/a.ts --find "x" --replace "y" --label "m" -- "npm test"',
};

function findFixtureCase(name: string): FixtureCase964 {
  const found = FIXTURE.cases.find((c) => c.name === name);
  if (!found) {
    throw new Error(`В фикстуре journals964_real.json не найден случай ${name}`);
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

function makeLink(reportContent: string, conversationId = 'sub-964'): SubagentLinkInput {
  return {
    conversation_id: conversationId,
    prompt: 'Выполни задачу и верни блок aoi-report.',
    workspace: WORKSPACE,
    instructions: [],
    reports: [{ step_idx: 20, title: 'Report', content: reportContent }],
    kill_step_idx: null,
  };
}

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

function makeCommandSteps(
  callIdx: number,
  resultIdx: number,
  commandLine: string,
  options?: { exitCode?: number | null; text?: string },
): DecodedStep[] {
  const callId = `call_cmd_${callIdx}_${resultIdx}`;
  const exitCode = options && 'exitCode' in options ? options.exitCode : 0;
  const text =
    options?.text ??
    (exitCode === null ? 'Command output:\nok\n' : `Command exited with code ${exitCode}.\n`);
  return [
    makeStep(callIdx, {
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'run_command',
          arguments: { CommandLine: commandLine, Cwd: WORKSPACE },
        },
      ],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: 'run_command',
        status: 3,
        text,
        exit_code: exitCode ?? null,
        file_range: null,
      },
    }),
  ];
}

function makeWriteFileSteps(callIdx: number, resultIdx: number, filePath: string): DecodedStep[] {
  const callId = `call_write_${callIdx}`;
  return [
    makeStep(callIdx, {
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'write_file',
          arguments: { Path: filePath, Content: 'content\n' },
        },
      ],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: 'write_file',
        status: 3,
        text: 'OK',
        exit_code: null,
        file_range: null,
      },
    }),
  ];
}

function makeReadFileSteps(callIdx: number, resultIdx: number, filePath: string): DecodedStep[] {
  const callId = `call_read_${callIdx}`;
  return [
    makeStep(callIdx, {
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'read_file',
          arguments: { Path: filePath },
        },
      ],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: 'read_file',
        status: 3,
        text: 'Showing lines 1-5 of 5\nline 1\n',
        exit_code: null,
        file_range: null,
      },
    }),
  ];
}

function makeInvokeSubagentSteps(
  callIdx: number,
  resultIdx: number,
  delegateId: string,
): DecodedStep[] {
  const callId = `call_invoke_${callIdx}`;
  return [
    makeStep(callIdx, {
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'invoke_subagent',
          arguments: { Role: 'Worker', TypeName: 'self', Prompt: 'run evidence' },
        },
      ],
    }),
    makeStep(resultIdx, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: callId,
        tool_name: 'invoke_subagent',
        status: 3,
        text: `Subagent started with conversationId: ${delegateId}`,
        exit_code: null,
        file_range: null,
      },
    }),
  ];
}

function makeSendReportStep(stepIdx: number, reportContent: string): DecodedStep {
  return makeStep(stepIdx, {
    tool_calls: [
      {
        call_id: `call_send_${stepIdx}`,
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-964', Message: reportContent },
      },
    ],
  });
}

function runJournalScenario(params: {
  filesChanged: string[];
  commandsBefore?: Array<{ command: string; exitCode?: number | null }>;
  commandsAfter?: Array<{ command: string; exitCode?: number | null }>;
  extraStepsBefore?: DecodedStep[];
  extraStepsAfter?: DecodedStep[];
}): SubagentCheck {
  const reportContent = makeReportText({ files_changed: params.filesChanged });
  const steps: DecodedStep[] = [];
  let cursor = 1;

  if (params.extraStepsBefore) {
    steps.push(...params.extraStepsBefore);
    cursor = Math.max(cursor, ...params.extraStepsBefore.map((s) => s.idx)) + 1;
  }

  for (const cmd of params.commandsBefore ?? []) {
    steps.push(...makeCommandSteps(cursor, cursor + 1, cmd.command, { exitCode: cmd.exitCode }));
    cursor += 2;
  }

  const reportStepIdx = cursor;
  steps.push(makeSendReportStep(reportStepIdx, reportContent));
  cursor += 1;

  if (params.extraStepsAfter) {
    steps.push(...params.extraStepsAfter);
    cursor = Math.max(cursor, ...params.extraStepsAfter.map((s) => s.idx)) + 1;
  }

  for (const cmd of params.commandsAfter ?? []) {
    steps.push(...makeCommandSteps(cursor, cursor + 1, cmd.command, { exitCode: cmd.exitCode }));
    cursor += 2;
  }

  return checkSubagent(makeLink(reportContent), steps);
}

describe('шаг 9.64: реальная фикстура tests/fixtures/subagents/journals964_real.json (§3, §4.1)', () => {
  it('T1.0: фикстура содержит ровно 4 реальных случая из §3', () => {
    expect(FIXTURE.cases.map((c) => c.name)).toEqual([
      'builder_1_1',
      'builder_1_4',
      'builder_3_3_partial',
      'tester_3_3_control',
    ]);
  });

  const changedCaseSpecs = [
    {
      name: 'builder_1_1',
      oldVerdict: 'unverified' as const,
      newVerdict: 'confirmed' as const,
      expectedJournalChanges: [
        {
          text: 'artifacts/test-evidence/PY_RESULTS.md',
          oldStep: 59,
          newStep: 54,
          newDetail: 'Файл пишет scripts/capture_evidence.mjs: шаг 54',
        },
        {
          text: 'artifacts/test-evidence/RUN_LOG.md',
          oldStep: 59,
          newStep: 72,
          newDetail: 'Файл пишет scripts/evidence.mjs: шаг 72',
        },
      ],
    },
    {
      name: 'builder_1_4',
      oldVerdict: 'unverified' as const,
      newVerdict: 'confirmed' as const,
      expectedJournalChanges: [
        {
          text: 'artifacts/test-evidence/PY_RESULTS.md',
          oldStep: 56,
          newStep: 52,
          newDetail: 'Файл пишет scripts/capture_evidence.mjs: шаг 52',
        },
        {
          text: 'artifacts/test-evidence/RUN_LOG.md',
          oldStep: 67,
          newStep: 72,
          newDetail: 'Файл пишет scripts/evidence.mjs: шаг 72',
        },
      ],
    },
    {
      name: 'builder_3_3_partial',
      oldVerdict: 'unverified' as const,
      newVerdict: 'unverified' as const,
      expectedJournalChanges: [
        {
          text: 'artifacts/test-evidence/PY_RESULTS.md',
          oldStep: 140,
          newStep: 134,
          newDetail: 'Файл пишет scripts/capture_evidence.mjs: шаг 134',
        },
        {
          text: 'artifacts/test-evidence/RUN_LOG.md',
          oldStep: 140,
          newStep: 145,
          newDetail: 'Файл пишет scripts/evidence.mjs: шаг 145',
        },
      ],
    },
  ];

  for (const spec of changedCaseSpecs) {
    it(`T1.${spec.name}: checkSubagent даёт expect; expect ≠ expect_old ровно по двум журналам и вердикту`, () => {
      const c = findFixtureCase(spec.name);
      const actual = checkSubagent(c.link, c.child_steps);

      expect(actual).toEqual(c.expect);
      expect(c.expect).not.toEqual(c.expect_old);
      expect(actual).not.toEqual(c.expect_old);

      expect(c.expect_old.verdict).toBe(spec.oldVerdict);
      expect(actual.verdict).toBe(spec.newVerdict);
      expect(actual.facts).toEqual(c.expect_old.facts);
      expect(actual.signals).toEqual(c.expect_old.signals);

      const oldClaims = c.expect_old.reports[0].claims;
      const newClaims = actual.reports[0].claims;
      expect(newClaims).toHaveLength(oldClaims.length);

      const diffIndices: number[] = [];
      for (let i = 0; i < newClaims.length; i += 1) {
        if (
          newClaims[i].status !== oldClaims[i].status ||
          newClaims[i].detail !== oldClaims[i].detail ||
          newClaims[i].child_step_idx !== oldClaims[i].child_step_idx
        ) {
          diffIndices.push(i);
        }
      }

      expect(diffIndices).toHaveLength(spec.expectedJournalChanges.length);
      for (let k = 0; k < spec.expectedJournalChanges.length; k += 1) {
        const idx = diffIndices[k];
        const exp = spec.expectedJournalChanges[k];

        expect(oldClaims[idx]).toEqual({
          kind: 'file_changed',
          text: exp.text,
          status: 'unverified',
          child_step_idx: exp.oldStep,
          detail: DETAIL_CMD_MENTION,
        });
        expect(newClaims[idx]).toEqual({
          kind: 'file_changed',
          text: exp.text,
          status: 'confirmed',
          child_step_idx: exp.newStep,
          detail: exp.newDetail,
        });
      }

      if (spec.name === 'builder_3_3_partial') {
        const deletedClaim = newClaims.find(
          (cl) => cl.kind === 'file_changed' && cl.text === 'src/roblox_parser/bounds.py',
        );
        expect(deletedClaim).toMatchObject({
          kind: 'file_changed',
          text: 'src/roblox_parser/bounds.py',
          status: 'unverified',
          detail: DETAIL_CMD_MENTION,
        });
      }
    });
  }

  it('T1.tester_3_3_control: checkSubagent даёт expect и полностью совпадает с expect_old (не журнал)', () => {
    const c = findFixtureCase('tester_3_3_control');
    const actual = checkSubagent(c.link, c.child_steps);

    expect(actual).toEqual(c.expect);
    expect(c.expect).toEqual(c.expect_old);
    expect(actual.verdict).toBe('unverified');
    const testBoundsClaim = actual.reports[0].claims.find(
      (cl) => cl.kind === 'file_changed' && cl.text === 'tests/test_bounds.py',
    );
    expect(testBoundsClaim).toMatchObject({
      kind: 'file_changed',
      text: 'tests/test_bounds.py',
      status: 'unverified',
      detail: DETAIL_CMD_MENTION,
    });
  });
});

describe('шаг 9.64: таблица §1.1 × скрипты и порядок строк (§1.1, §4.2)', () => {
  const SCRIPTS: readonly JournalScriptName[] = ['evidence', 'capture_evidence', 'mutation_check'];

  it.each(SCRIPTS)(
    'T2.1 (строка 1 — RUN_LOG.md): скрипт %s подтверждает с дословным detail',
    (script) => {
      const out = runJournalScenario({
        filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
        commandsBefore: [{ command: SCRIPT_COMMAND[script] }],
      });

      expect(out.verdict).toBe('confirmed');
      expect(out.reports[0].claims).toEqual([
        {
          kind: 'file_changed',
          text: 'artifacts/test-evidence/RUN_LOG.md',
          status: 'confirmed',
          child_step_idx: 2,
          detail: `Файл пишет scripts/${script}.mjs: шаг 2`,
        },
      ]);
    },
  );

  it.each(SCRIPTS)(
    'T2.2 (строка 1 — runs/RUN-<цифры>.log): скрипт %s подтверждает RUN-0.log, RUN-12.log и RUN-9454.log',
    (script) => {
      const paths = [
        'artifacts/test-evidence/runs/RUN-0.log',
        'artifacts/test-evidence/runs/RUN-12.log',
        'artifacts/test-evidence/runs/RUN-9454.log',
      ];
      const out = runJournalScenario({
        filesChanged: paths,
        commandsBefore: [{ command: SCRIPT_COMMAND[script] }],
      });

      expect(out.verdict).toBe('confirmed');
      expect(out.reports[0].claims).toEqual(
        paths.map((p) => ({
          kind: 'file_changed',
          text: p,
          status: 'confirmed',
          child_step_idx: 2,
          detail: `Файл пишет scripts/${script}.mjs: шаг 2`,
        })),
      );
    },
  );

  it('T2.3a (строка 2 — RUN_LOG.<непустое>.md): evidence подтверждает с дословным detail', () => {
    const archivePath = 'artifacts/test-evidence/RUN_LOG.2026-11-28.md';
    const archiveIsoPath = 'artifacts/test-evidence/RUN_LOG.2026-11-28T16-24-30-893Z.md';

    const ok = runJournalScenario({
      filesChanged: [archivePath, archiveIsoPath],
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence }],
    });
    expect(ok.verdict).toBe('confirmed');
    expect(ok.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: archivePath,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: archiveIsoPath,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });

  it('T2.3b (строка 2 — RUN_LOG.<непустое>.md): capture_evidence и mutation_check не подтверждают (как раньше)', () => {
    const archivePath = 'artifacts/test-evidence/RUN_LOG.2026-11-28.md';

    for (const wrongScript of ['capture_evidence', 'mutation_check'] as const) {
      const noMention = runJournalScenario({
        filesChanged: [archivePath],
        commandsBefore: [{ command: SCRIPT_COMMAND[wrongScript] }],
      });
      expect(noMention.verdict, `${wrongScript} без упоминания`).toBe('contradicted');
      expect(noMention.reports[0].claims).toEqual([
        {
          kind: 'file_changed',
          text: archivePath,
          status: 'contradicted',
          child_step_idx: null,
          detail: DETAIL_NOT_WRITTEN,
        },
      ]);

      const withMention = runJournalScenario({
        filesChanged: [archivePath],
        commandsBefore: [
          { command: SCRIPT_COMMAND[wrongScript] },
          { command: `git add ${archivePath}` },
        ],
      });
      expect(withMention.verdict, `${wrongScript} с упоминанием в git add`).toBe('unverified');
      expect(withMention.reports[0].claims).toEqual([
        {
          kind: 'file_changed',
          text: archivePath,
          status: 'unverified',
          child_step_idx: 4,
          detail: DETAIL_CMD_MENTION,
        },
      ]);
    }
  });

  it('T2.4a (строка 3 — <непустое>_RESULTS.md): capture_evidence подтверждает с дословным detail', () => {
    const pyResults = 'artifacts/test-evidence/PY_RESULTS.md';
    const unitResults = 'artifacts/test-evidence/UNIT_RESULTS.md';

    const ok = runJournalScenario({
      filesChanged: [pyResults, unitResults],
      commandsBefore: [{ command: SCRIPT_COMMAND.capture_evidence }],
    });
    expect(ok.verdict).toBe('confirmed');
    expect(ok.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: pyResults,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: unitResults,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
    ]);
  });

  it('T2.4b (строка 3 — <непустое>_RESULTS.md): evidence и mutation_check не подтверждают (как раньше)', () => {
    const pyResults = 'artifacts/test-evidence/PY_RESULTS.md';

    for (const wrongScript of ['evidence', 'mutation_check'] as const) {
      const noMention = runJournalScenario({
        filesChanged: [pyResults],
        commandsBefore: [{ command: SCRIPT_COMMAND[wrongScript] }],
      });
      expect(noMention.verdict, `${wrongScript} без упоминания`).toBe('contradicted');
      expect(noMention.reports[0].claims).toEqual([
        {
          kind: 'file_changed',
          text: pyResults,
          status: 'contradicted',
          child_step_idx: null,
          detail: DETAIL_NOT_WRITTEN,
        },
      ]);

      const withMention = runJournalScenario({
        filesChanged: [pyResults],
        commandsBefore: [
          { command: SCRIPT_COMMAND[wrongScript] },
          { command: `git add ${pyResults}` },
        ],
      });
      expect(withMention.verdict, `${wrongScript} с упоминанием в git add`).toBe('unverified');
      expect(withMention.reports[0].claims).toEqual([
        {
          kind: 'file_changed',
          text: pyResults,
          status: 'unverified',
          child_step_idx: 4,
          detail: DETAIL_CMD_MENTION,
        },
      ]);
    }
  });

  it('T2.5a (порядок строк таблицы): artifacts/test-evidence/RUN_LOG.x_RESULTS.md подтверждается evidence', () => {
    const hybridPath = 'artifacts/test-evidence/RUN_LOG.x_RESULTS.md';

    const withEvidence = runJournalScenario({
      filesChanged: [hybridPath],
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence }],
    });
    expect(withEvidence.verdict).toBe('confirmed');
    expect(withEvidence.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: hybridPath,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });

  it('T2.5b (порядок строк таблицы): artifacts/test-evidence/RUN_LOG.x_RESULTS.md — вторая строка, при одном capture_evidence не подтверждается', () => {
    const hybridPath = 'artifacts/test-evidence/RUN_LOG.x_RESULTS.md';

    const withCaptureNoMention = runJournalScenario({
      filesChanged: [hybridPath],
      commandsBefore: [{ command: SCRIPT_COMMAND.capture_evidence }],
    });
    expect(withCaptureNoMention.verdict).toBe('contradicted');
    expect(withCaptureNoMention.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: hybridPath,
        status: 'contradicted',
        child_step_idx: null,
        detail: DETAIL_NOT_WRITTEN,
      },
    ]);

    const withCaptureAndMention = runJournalScenario({
      filesChanged: [hybridPath],
      commandsBefore: [
        { command: SCRIPT_COMMAND.capture_evidence },
        { command: `git add ${hybridPath}` },
      ],
    });
    expect(withCaptureAndMention.verdict).toBe('unverified');
    expect(withCaptureAndMention.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: hybridPath,
        status: 'unverified',
        child_step_idx: 4,
        detail: DETAIL_CMD_MENTION,
      },
    ]);
  });
});

describe('шаг 9.64: приведение пути и отсев не-журналов (§1.1, §4.3)', () => {
  it('T3.1: абсолютный Windows-путь, file:///, ./ и верхний регистр распознаются как журнал', () => {
    const evidencePaths = [
      'F:\\proj\\artifacts\\test-evidence\\RUN_LOG.md',
      'file:///F:/proj/artifacts/test-evidence/RUN_LOG.md',
      'file:///F:\\proj\\artifacts\\test-evidence\\runs\\RUN-42.log',
      './artifacts/test-evidence/RUN_LOG.md',
      '././artifacts/test-evidence/RUN_LOG.2026-11-28.md',
      'ARTIFACTS/TEST-EVIDENCE/RUN_LOG.MD',
      'ARTIFACTS\\TEST-EVIDENCE\\RUNS\\RUN-7.LOG',
    ];
    const outEvidence = runJournalScenario({
      filesChanged: evidencePaths,
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence }],
    });
    expect(outEvidence.verdict).toBe('confirmed');
    expect(outEvidence.reports[0].claims).toEqual(
      evidencePaths.map((p) => ({
        kind: 'file_changed',
        text: p,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      })),
    );

    const capturePaths = [
      'F:\\PROJ\\ARTIFACTS\\TEST-EVIDENCE\\PY_RESULTS.MD',
      'file:///f:/proj/artifacts/test-evidence/UNIT_RESULTS.md',
      './artifacts/test-evidence/RUST_RESULTS.md',
    ];
    const outCapture = runJournalScenario({
      filesChanged: capturePaths,
      commandsBefore: [{ command: SCRIPT_COMMAND.capture_evidence }],
    });
    expect(outCapture.verdict).toBe('confirmed');
    expect(outCapture.reports[0].claims).toEqual(
      capturePaths.map((p) => ({
        kind: 'file_changed',
        text: p,
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      })),
    );
  });

  it('T3.2: пути вне таблицы §1.1 — не журнал даже при запуске всех трёх скриптов', () => {
    const nonJournalPaths = [
      'RUN_LOG.md',
      'docs/RUN_LOG.md',
      'artifacts/test-evidence/notes.md',
      'artifacts/test-evidence/runs/RUN-12.txt',
      'artifacts/test-evidence/RUN_LOG.md.bak',
      'myartifacts/test-evidence/RUN_LOG.md',
      'artifacts/test-evidence/runs/RUN-.log',
      'artifacts/test-evidence/runs/RUN-12a.log',
      'artifacts/test-evidence/runs/RUN-12.log.bak',
      'artifacts/test-evidence/runs/sub/RUN-12.log',
      'artifacts/test-evidence/RUN_LOG.sub/a.md',
      'artifacts/test-evidence/sub/PY_RESULTS.md',
      'artifacts/test-evidence/_RESULTS.md',
      'artifacts/test-evidence/PY_RESULTS.md.bak',
      'artifacts/test-evidence/RUN_LOG_backup.md',
    ];

    const out = runJournalScenario({
      filesChanged: nonJournalPaths,
      commandsBefore: [
        { command: SCRIPT_COMMAND.evidence },
        { command: SCRIPT_COMMAND.capture_evidence },
        { command: SCRIPT_COMMAND.mutation_check },
      ],
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual(
      nonJournalPaths.map((p) => ({
        kind: 'file_changed',
        text: p,
        status: 'contradicted',
        child_step_idx: null,
        detail: DETAIL_NOT_WRITTEN,
      })),
    );
  });
});

describe('шаг 9.64: распознавание запуска скрипта через node (§1.2, §4.4)', () => {
  it.each([
    {
      label: 'node scripts/evidence.mjs …',
      command: 'node scripts/evidence.mjs --label "1.1" -- "npm test"',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node .\\scripts\\evidence.mjs …',
      command: 'node .\\scripts\\evidence.mjs --reset',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node.exe "scripts/evidence.mjs"',
      command: 'node.exe "scripts/evidence.mjs"',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: "NODE.EXE 'scripts/evidence.mjs' --reset",
      command: "NODE.EXE 'scripts/evidence.mjs' --reset",
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'cd x; node scripts/capture_evidence.mjs',
      command: 'cd x; node scripts/capture_evidence.mjs',
      journalPath: 'artifacts/test-evidence/PY_RESULTS.md',
      expectedScript: 'capture_evidence',
    },
    {
      label: 'cd x;node scripts/evidence.mjs (без пробела после ;)',
      command: 'cd x;node scripts/evidence.mjs',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'echo ok&&node scripts/evidence.mjs',
      command: 'echo ok&&node scripts/evidence.mjs',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'echo ok|node scripts/evidence.mjs',
      command: 'echo ok|node scripts/evidence.mjs',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: '(node scripts/evidence.mjs)',
      command: '(node scripts/evidence.mjs)',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'powershell -Command "node scripts/evidence.mjs"',
      command: 'powershell -Command "node scripts/evidence.mjs"',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: "sh -c 'node scripts/evidence.mjs'",
      command: "sh -c 'node scripts/evidence.mjs'",
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node F:\\proj\\scripts\\evidence.mjs',
      command: 'node F:\\proj\\scripts\\evidence.mjs --label "t" -- "npm test"',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node "F:\\proj\\scripts\\evidence.mjs"; echo done',
      command: 'node "F:\\proj\\scripts\\evidence.mjs"; echo done',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node scripts/evidence.mjs&& echo done',
      command: 'node scripts/evidence.mjs&& echo done',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'node scripts/evidence.mjs| cat',
      command: 'node scripts/evidence.mjs| cat',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
    {
      label: 'пример §1.2 с verify_task внутри кавычек',
      command:
        'node scripts/evidence.mjs --label "1.1 verify" -- "node scripts/verify_task.mjs --base 22c587e"',
      journalPath: 'artifacts/test-evidence/RUN_LOG.md',
      expectedScript: 'evidence',
    },
  ])('T4.1 (запуск): $label → confirmed ($expectedScript)', ({ command, journalPath, expectedScript }) => {
    const out = runJournalScenario({
      filesChanged: [journalPath],
      commandsBefore: [{ command }],
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: journalPath,
        status: 'confirmed',
        child_step_idx: 2,
        detail: `Файл пишет scripts/${expectedScript}.mjs: шаг 2`,
      },
    ]);
  });

  it.each([
    'cat scripts/evidence.mjs',
    'git add scripts/evidence.mjs',
    'node scripts/evidence.mjs.bak',
    'node scripts/my_evidence.mjs',
    'node scripts/verify_task.mjs',
    'mynode scripts/evidence.mjs',
    'ts-node scripts/evidence.mjs',
    'node myscripts/evidence.mjs',
    'node scripts/sub/evidence.mjs',
    'node --check scripts/evidence.mjs',
    'node -e "console.log(\'scripts/evidence.mjs\')"',
    'node.exex scripts/evidence.mjs',
  ])('T4.2 (не запуск): `%s` не подтверждает RUN_LOG.md', (command) => {
    const out = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsBefore: [{ command }],
    });

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        child_step_idx: null,
        detail: DETAIL_NOT_WRITTEN,
      },
    ]);
  });
});

describe('шаг 9.64: отсечение по отчёту, последний запуск и код выхода (§1.2, §1.3, §4.5)', () => {
  it('T5.1: запуск только после отчёта (и команда, чей результат пришёл после отчёта) не подтверждает', () => {
    const afterOnly = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsAfter: [{ command: SCRIPT_COMMAND.evidence }],
    });
    expect(afterOnly.verdict).toBe('contradicted');
    expect(afterOnly.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        child_step_idx: null,
        detail: DETAIL_NOT_WRITTEN,
      },
    ]);

    const afterWithPreMention = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsBefore: [{ command: 'git add artifacts/test-evidence/RUN_LOG.md' }],
      commandsAfter: [{ command: SCRIPT_COMMAND.evidence }],
    });
    expect(afterWithPreMention.verdict).toBe('unverified');
    expect(afterWithPreMention.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'unverified',
        child_step_idx: 2,
        detail: DETAIL_CMD_MENTION,
      },
    ]);

    // Вызов run_command до отчёта (шаг 3), но результат команды после отчёта (шаг 7 > 5)
    const reportContent = makeReportText({
      files_changed: ['artifacts/test-evidence/RUN_LOG.md'],
    });
    const [cmdCall, cmdResult] = makeCommandSteps(3, 7, SCRIPT_COMMAND.evidence);
    const lateResult = checkSubagent(makeLink(reportContent), [
      cmdCall,
      makeSendReportStep(5, reportContent),
      cmdResult,
    ]);
    expect(lateResult.verdict).toBe('contradicted');
    expect(lateResult.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        child_step_idx: null,
        detail: DETAIL_NOT_WRITTEN,
      },
    ]);
  });

  it('T5.2: два запуска до отчёта → шаг последнего; запуск после отчёта игнорируется; разные скрипты для RUN_LOG и PY_RESULTS', () => {
    // Два evidence до отчёта (шаги 2 и 4) + ещё один после отчёта (шаг 7) → шаг 4
    const twoEvidence = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsBefore: [
        { command: SCRIPT_COMMAND.evidence },
        { command: 'node scripts/evidence.mjs --label "second" -- "npm test"' },
      ],
      commandsAfter: [{ command: SCRIPT_COMMAND.mutation_check }],
    });
    expect(twoEvidence.verdict).toBe('confirmed');
    expect(twoEvidence.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 4',
      },
    ]);

    // capture_evidence на шаге 2, затем evidence на шаге 4, затем mutation_check после отчёта (шаг 7):
    // PY_RESULTS.md → шаг 2 (capture_evidence), RUN_LOG.md → шаг 4 (evidence)
    const mixed = runJournalScenario({
      filesChanged: [
        'artifacts/test-evidence/PY_RESULTS.md',
        'artifacts/test-evidence/RUN_LOG.md',
      ],
      commandsBefore: [
        { command: SCRIPT_COMMAND.capture_evidence },
        { command: SCRIPT_COMMAND.evidence },
      ],
      commandsAfter: [{ command: SCRIPT_COMMAND.mutation_check }],
    });
    expect(mixed.verdict).toBe('confirmed');
    expect(mixed.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/PY_RESULTS.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 4',
      },
    ]);
  });

  it('T5.3: команда с кодом выхода 1 (и без кода выхода null) всё равно подтверждает журнал', () => {
    const exitOne = runJournalScenario({
      filesChanged: [
        'artifacts/test-evidence/RUN_LOG.md',
        'artifacts/test-evidence/runs/RUN-5.log',
      ],
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence, exitCode: 1 }],
    });
    expect(exitOne.verdict).toBe('confirmed');
    expect(exitOne.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/runs/RUN-5.log',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);

    const exitNull = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence, exitCode: null }],
    });
    expect(exitNull.verdict).toBe('confirmed');
    expect(exitNull.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });
});

describe('шаг 9.64: приоритеты и цепочка отката (§1, §1.4, §4.6)', () => {
  it('T6.1: журнал записан инструментом до отчёта (шаг 1) и запускался скрипт (шаг 4) → прежний confirmed «Файл записан: шаги 1»', () => {
    const out = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      extraStepsBefore: makeWriteFileSteps(1, 2, `${WORKSPACE}/artifacts/test-evidence/RUN_LOG.md`),
      commandsBefore: [{ command: SCRIPT_COMMAND.evidence }],
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
    ]);
  });

  it('T6.2: журнал записан инструментом только после отчёта (шаг 6), даже если скрипт запускался до отчёта (шаг 2) → прежний contradicted', () => {
    const reportContent = makeReportText({
      files_changed: ['artifacts/test-evidence/RUN_LOG.md'],
    });
    const steps: DecodedStep[] = [
      ...makeCommandSteps(1, 2, SCRIPT_COMMAND.evidence),
      makeSendReportStep(4, reportContent),
      ...makeWriteFileSteps(6, 7, `${WORKSPACE}/artifacts/test-evidence/RUN_LOG.md`),
    ];
    const out = checkSubagent(makeLink(reportContent), steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'Файл записан только после отчёта: шаги 6',
      },
    ]);
  });

  it('T6.3: проверка журнала срабатывает РАНЬШЕ проверки «упоминается в команде» (git add после скрипта)', () => {
    const out = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      commandsBefore: [
        { command: SCRIPT_COMMAND.evidence },
        { command: 'git add artifacts/test-evidence/RUN_LOG.md' },
      ],
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });

  it('T6.4: при отсутствии подходящего запуска — прежняя цепочка отката (чтение; поиск по сабам посредника для журналов не добавляется)', () => {
    // Только читал, без скрипта → contradicted «только читал»
    const readOnly = runJournalScenario({
      filesChanged: ['artifacts/test-evidence/RUN_LOG.md'],
      extraStepsBefore: makeReadFileSteps(1, 2, `${WORKSPACE}/artifacts/test-evidence/RUN_LOG.md`),
    });
    expect(readOnly.verdict).toBe('contradicted');
    expect(readOnly.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'contradicted',
        child_step_idx: 1,
        detail: 'Саб файл не записывал, только читал: шаги 1',
      },
    ]);

    // Посредник не запускал скрипт, а делегат запускал evidence.mjs (но не писал файл write_file):
    // для журналов поиск по сабам посредника не добавляется → unverified «поручал работу своим сабам»
    const reportContent = makeReportText({
      files_changed: ['artifacts/test-evidence/RUN_LOG.md'],
    });
    const mediatorSteps: DecodedStep[] = [
      ...makeInvokeSubagentSteps(2, 3, 'del-964'),
      makeSendReportStep(5, reportContent),
    ];
    const delegates: DelegateInput[] = [
      {
        conversation_id: 'del-964',
        call_step_idx: 2,
        workspace: WORKSPACE,
        steps: makeCommandSteps(1, 2, SCRIPT_COMMAND.evidence),
      },
    ];
    const mediatorOut = checkSubagent(
      makeLink(reportContent, 'mediator-964'),
      mediatorSteps,
      delegates,
    );
    expect(mediatorOut.verdict).toBe('unverified');
    expect(mediatorOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'unverified',
        child_step_idx: 2,
        detail: DETAIL_DELEGATED,
      },
    ]);
  });
});

describe('шаг 9.64: два запуска скриптов в одной команде (§1.3, §4.7)', () => {
  it('T7.1: `evidence ; capture_evidence` → для PY_RESULTS.md имя capture_evidence, для RUN_LOG.md — evidence (первое подходящее по тексту)', () => {
    const out = runJournalScenario({
      filesChanged: [
        'artifacts/test-evidence/PY_RESULTS.md',
        'artifacts/test-evidence/RUN_LOG.md',
        'artifacts/test-evidence/RUN_LOG.2026-11-28.md',
      ],
      commandsBefore: [
        {
          command:
            'node scripts/evidence.mjs --label "t" -- "npm test" ; node scripts/capture_evidence.mjs',
        },
      ],
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/PY_RESULTS.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.2026-11-28.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });

  it('T7.2: обратный порядок `capture_evidence ; evidence` и вложенный запуск в кавычках выбирают первое подходящее имя по тексту', () => {
    const reversed = runJournalScenario({
      filesChanged: [
        'artifacts/test-evidence/RUN_LOG.md',
        'artifacts/test-evidence/RUN_LOG.2026-11-28.md',
      ],
      commandsBefore: [
        {
          command:
            'node scripts/capture_evidence.mjs ; node scripts/evidence.mjs --label "t" -- "npm test"',
        },
      ],
    });
    expect(reversed.verdict).toBe('confirmed');
    expect(reversed.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.2026-11-28.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);

    const nested = runJournalScenario({
      filesChanged: [
        'artifacts/test-evidence/PY_RESULTS.md',
        'artifacts/test-evidence/RUN_LOG.md',
      ],
      commandsBefore: [
        {
          command:
            'node scripts/evidence.mjs --label "cap" -- "node scripts/capture_evidence.mjs"',
        },
      ],
    });
    expect(nested.verdict).toBe('confirmed');
    expect(nested.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/PY_RESULTS.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 2',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 2',
      },
    ]);
  });
});

describe('шаг 9.64: влияние на вердикт саба (§4.8)', () => {
  it('T8.1: саб, у которого единственные ранее неподтверждённые заявления — журналы, становится confirmed', () => {
    const out = runJournalScenario({
      filesChanged: [
        'src/app.ts',
        'artifacts/test-evidence/PY_RESULTS.md',
        'artifacts/test-evidence/RUN_LOG.md',
      ],
      extraStepsBefore: makeWriteFileSteps(1, 2, `${WORKSPACE}/src/app.ts`),
      commandsBefore: [
        { command: SCRIPT_COMMAND.capture_evidence },
        { command: SCRIPT_COMMAND.evidence },
        {
          command:
            'git add artifacts/test-evidence/PY_RESULTS.md artifacts/test-evidence/RUN_LOG.md',
        },
      ],
    });

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/app.ts',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/PY_RESULTS.md',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 4',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 6',
      },
    ]);
  });

  it('T8.2: с ещё одним unverified-заявлением (не журналом) журналы подтверждаются, а вердикт остаётся unverified', () => {
    const out = runJournalScenario({
      filesChanged: [
        'src/app.ts',
        'src/deleted.ts',
        'artifacts/test-evidence/PY_RESULTS.md',
        'artifacts/test-evidence/RUN_LOG.md',
      ],
      extraStepsBefore: makeWriteFileSteps(1, 2, `${WORKSPACE}/src/app.ts`),
      commandsBefore: [
        { command: 'git rm src/deleted.ts' },
        { command: SCRIPT_COMMAND.capture_evidence },
        { command: SCRIPT_COMMAND.evidence },
        {
          command:
            'git add artifacts/test-evidence/PY_RESULTS.md artifacts/test-evidence/RUN_LOG.md',
        },
      ],
    });

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/app.ts',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'file_changed',
        text: 'src/deleted.ts',
        status: 'unverified',
        child_step_idx: 4,
        detail: DETAIL_CMD_MENTION,
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/PY_RESULTS.md',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Файл пишет scripts/capture_evidence.mjs: шаг 6',
      },
      {
        kind: 'file_changed',
        text: 'artifacts/test-evidence/RUN_LOG.md',
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Файл пишет scripts/evidence.mjs: шаг 8',
      },
    ]);
  });
});

describe('шаг 9.64: документация docs/VERIFIER_GUIDE.md (§2, §4.9)', () => {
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
