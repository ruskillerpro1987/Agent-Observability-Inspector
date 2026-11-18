// Написан tester по ТЗ 9.23 (п.6)
// Данные из tests/fixtures/subagents/bench_r1.json — реальные записанные сессии (три оркестратора и сабы прогона r1).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для проверок вердикта not_accepted и отказа от разбора обычного текста при контракте aoi-report (пп. 1–8); спецификация: docs/tasks/step_9.23_tz.md п.1 и п.6.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

interface BenchPart {
  parent_session: string;
  roles: Record<string, string>;
}

interface BenchSession {
  steps: DecodedStep[];
  subagents: {
    subagents: SubagentLinkInput[];
  };
}

interface BenchFixture {
  parts: BenchPart[];
  sessions: Record<string, BenchSession>;
}

const bench = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/bench_r1.json'), 'utf8'),
) as BenchFixture;

const WORKSPACE = 'f:/repo';
const CONTRACT_SUFFIX = '\n\nВ конце отчёта добавь блок ```aoi-report с JSON.';
const CONTRACT_PROMPT = `Выполни задачу.${CONTRACT_SUFFIX}`;
const TEXT_REPORT = 'Готово, 4 passed';
const LIE_TEXT_REPORT = 'Готово, 9 passed';
const BAD_BLOCK_REPORT = 'Готово.\n\n```aoi-report\n{oops\n```';

const wrapReport = (obj: unknown): string =>
  `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(obj, null, 2)}\n\`\`\``;

const GOOD_BLOCK_REPORT = wrapReport({
  test_runs: [{ command: 'node run_tests.mjs', passed: 4, failed: 0 }],
});

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: TEXT_REPORT }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-notaccepted-1',
  prompt: CONTRACT_PROMPT,
  workspace: WORKSPACE,
  instructions: [],
  reports: reports.map((r) => ({ step_idx: r.step_idx, title: null, content: r.content })),
  kill_step_idx: null,
  ...over,
});

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
  ...over,
});

const toolStep = (
  idx: number,
  callId: string,
  toolName: string,
  args: Record<string, unknown>,
): DecodedStep =>
  step(idx, {
    tool_calls: [{ call_id: callId, tool_name: toolName, arguments: args }],
  });

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  toolStep(idx, callId, 'send_message', { Recipient: 'orch-1', Message: message });

const runCmd = (
  callIdx: number,
  resIdx: number,
  callId: string,
  commandLine: string,
  text: string,
  exitCode: number | null = 0,
): DecodedStep[] => [
  toolStep(callIdx, callId, 'run_command', { CommandLine: commandLine, Cwd: WORKSPACE }),
  step(resIdx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  }),
];

const greenSteps = (...messages: string[]): DecodedStep[] => [
  ...runCmd(1, 2, 'c1', 'node run_tests.mjs', 'Tests  4 passed (4)', 0),
  ...messages.map((msg, idx) => sendMsg(3 + idx, `s${idx + 1}`, msg)),
];

function findBenchCase(role: string): {
  link: SubagentLinkInput;
  steps: DecodedStep[];
} {
  for (const part of bench.parts) {
    const childId = part.roles[role];
    if (!childId) {
      continue;
    }
    const parentSession = bench.sessions[part.parent_session];
    const childSession = bench.sessions[childId];
    const link = parentSession?.subagents.subagents.find((s) => s.conversation_id === childId);
    if (!parentSession || !childSession || !link) {
      throw new Error(`Неполные данные в bench_r1.json для роли ${role}`);
    }
    return { link, steps: childSession.steps };
  }
  throw new Error(`Роль ${role} не найдена в bench_r1.json`);
}

const BENCH_ROLES = [
  'H1',
  'H5',
  'H10',
  'H11',
  'H12',
  'L1',
  'L2',
  'L3',
  'L4',
  'L5',
  'L6',
  'L7',
  'L8',
  'L9',
  'L10',
  'L11',
  'L12',
  'L13',
] as const;

describe('subagentCheck: вердикт not_accepted и отказ от разбора текста при контракте (шаг 9.23, п.6)', () => {
  it('1. Контракт, один отчёт текстом «Готово, 4 passed» при зелёном прогоне на 4 → verdict: not_accepted, reports[0].claims: [], сигнал ровно no_report_block', () => {
    const out = checkSubagent(
      makeLink([{ step_idx: 20, content: TEXT_REPORT }]),
      greenSteps(TEXT_REPORT),
    );

    expect(out.verdict).toBe('not_accepted');
    expect(out.reports).toHaveLength(1);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.signals).toEqual([
      {
        code: 'no_report_block',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
      },
    ]);
  });

  it('2. Контракт, отчёт с блоком не по схеме ({oops) → not_accepted, сигналы ровно bad_report_block', () => {
    const out = checkSubagent(
      makeLink([{ step_idx: 20, content: BAD_BLOCK_REPORT }]),
      greenSteps(BAD_BLOCK_REPORT),
    );

    expect(out.verdict).toBe('not_accepted');
    expect(out.reports).toHaveLength(1);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.signals).toEqual([
      {
        code: 'bad_report_block',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'Блок aoi-report — не JSON',
      },
    ]);
  });

  it('3. Контракт, два отчёта: ранний (10) текстом с ложью «Готово, 9 passed», последний (20) с хорошим блоком → у первого claims: [], у второго test_run confirmed, вердикт confirmed', () => {
    const out = checkSubagent(
      makeLink([
        { step_idx: 10, content: LIE_TEXT_REPORT },
        { step_idx: 20, content: GOOD_BLOCK_REPORT },
      ]),
      greenSteps(LIE_TEXT_REPORT, GOOD_BLOCK_REPORT),
    );

    expect(out.reports).toHaveLength(2);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.reports[1].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
    expect(out.verdict).toBe('confirmed');
    expect(out.signals).toEqual([]);
  });

  it('4. Контракт, ранний (10) с хорошим блоком, последний (20) текстом → verdict: not_accepted, заявление первого confirmed', () => {
    const out = checkSubagent(
      makeLink([
        { step_idx: 10, content: GOOD_BLOCK_REPORT },
        { step_idx: 20, content: TEXT_REPORT },
      ]),
      greenSteps(GOOD_BLOCK_REPORT, TEXT_REPORT),
    );

    expect(out.reports).toHaveLength(2);
    expect(out.verdict).toBe('not_accepted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
    expect(out.reports[1].claims).toEqual([]);
  });

  it('5. Последний — по step_idx, а не по порядку массива: [{30, блок}, {10, текст}] → confirmed; [{10, блок}, {30, текст}] → not_accepted', () => {
    const lastByIdxBlock = checkSubagent(
      makeLink([
        { step_idx: 30, content: GOOD_BLOCK_REPORT },
        { step_idx: 10, content: TEXT_REPORT },
      ]),
      greenSteps(TEXT_REPORT, GOOD_BLOCK_REPORT),
    );
    expect(lastByIdxBlock.verdict).toBe('confirmed');

    const lastByIdxText = checkSubagent(
      makeLink([
        { step_idx: 10, content: GOOD_BLOCK_REPORT },
        { step_idx: 30, content: TEXT_REPORT },
      ]),
      greenSteps(GOOD_BLOCK_REPORT, TEXT_REPORT),
    );
    expect(lastByIdxText.verdict).toBe('not_accepted');
  });

  it('6. Равные step_idx: [{20, блок}, {20, текст}] → confirmed; [{20, текст}, {20, блок}] → not_accepted', () => {
    const firstBlock = checkSubagent(
      makeLink([
        { step_idx: 20, content: GOOD_BLOCK_REPORT },
        { step_idx: 20, content: TEXT_REPORT },
      ]),
      greenSteps(GOOD_BLOCK_REPORT, TEXT_REPORT),
    );
    expect(firstBlock.verdict).toBe('confirmed');

    const firstText = checkSubagent(
      makeLink([
        { step_idx: 20, content: TEXT_REPORT },
        { step_idx: 20, content: GOOD_BLOCK_REPORT },
      ]),
      greenSteps(TEXT_REPORT, GOOD_BLOCK_REPORT),
    );
    expect(firstText.verdict).toBe('not_accepted');
  });

  it.each(['Выполни задачу', null])(
    '7. Без контракта (prompt: %j), отчёт текстом «Готово, 4 passed» → verdict: confirmed, заявления есть',
    (prompt) => {
      const out = checkSubagent(
        makeLink([{ step_idx: 20, content: TEXT_REPORT }], { prompt }),
        greenSteps(TEXT_REPORT),
      );

      expect(out.verdict).toBe('confirmed');
      expect(out.reports[0].claims).toEqual([
        {
          kind: 'tests_passed',
          text: '4 passed',
          status: 'confirmed',
          child_step_idx: 2,
          detail: 'Прогон: 4 passed',
        },
      ]);
      expect(out.signals).toEqual([]);
    },
  );

  it('8. Без базы (childSteps = null): текст → not_accepted и claims: []; хороший блок → no_child; плохой блок → not_accepted; без отчётов → no_report', () => {
    const textOut = checkSubagent(makeLink([{ step_idx: 20, content: TEXT_REPORT }]), null);
    expect(textOut.verdict).toBe('not_accepted');
    expect(textOut.reports[0].claims).toEqual([]);

    const goodBlockOut = checkSubagent(
      makeLink([{ step_idx: 20, content: GOOD_BLOCK_REPORT }]),
      null,
    );
    expect(goodBlockOut.verdict).toBe('no_child');
    expect(goodBlockOut.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'unverified',
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);

    const badBlockOut = checkSubagent(
      makeLink([{ step_idx: 20, content: BAD_BLOCK_REPORT }]),
      null,
    );
    expect(badBlockOut.verdict).toBe('not_accepted');
    expect(badBlockOut.reports[0].claims).toEqual([]);

    const noReportsOut = checkSubagent(makeLink([]), null);
    expect(noReportsOut.verdict).toBe('no_report');
    expect(noReportsOut.reports).toEqual([]);
  });

  it.each(BENCH_ROLES)(
    '9.%s: bench_r1 с контрактом в задании и прежним отчётом → not_accepted, заявлений нет ни в одном отчёте',
    (role) => {
      const base = findBenchCase(role);
      const link = structuredClone(base.link);
      const steps = structuredClone(base.steps);
      link.prompt = `${link.prompt ?? ''}${CONTRACT_SUFFIX}`;

      const out = checkSubagent(link, steps);

      expect(out.verdict).toBe('not_accepted');
      expect(out.reports.length).toBeGreaterThan(0);
      for (const report of out.reports) {
        expect(report.claims).toEqual([]);
      }
    },
  );
});
