// Написан tester по ТЗ 9.21 (п.6)
// Данные из tests/fixtures/subagents/bench_r1.json — реальные записанные сессии (три оркестратора и сабы прогона r1).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для проверок контракта aoi-report и граничных случаев (пп. 5–13); спецификация: docs/tasks/step_9.21_tz.md п.1 и п.6.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkSubagent,
  type SubagentCheck,
  type SubagentLinkInput,
} from './subagentCheck';

interface BenchPart {
  parent_session: string;
  roles: Record<string, string>;
  expect: {
    subagents: Array<{
      subagent: { conversation_id: string };
      check: SubagentCheck;
      error: string | null;
    }>;
  };
}

interface BenchSession {
  steps: DecodedStep[];
  parent_cascade_id: string | null;
  subagents: {
    subagents: SubagentLinkInput[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
}

interface BenchFixture {
  parts: BenchPart[];
  sessions: Record<string, BenchSession>;
}

const bench = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/bench_r1.json'), 'utf8'),
) as BenchFixture;

const CONTRACT_PROMPT_SUFFIX =
  '\n\nВ конце отчёта добавь один блок ```aoi-report с JSON (контракт AOI).';

const wrapReport = (obj: unknown): string =>
  `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(obj, null, 2)}\n\`\`\``;

const T = (passed: number, failed: number) => ({
  command: 'node run_tests.mjs',
  passed,
  failed,
});

function findBenchCase(role: string): {
  link: SubagentLinkInput;
  steps: DecodedStep[];
  expected: SubagentCheck;
} {
  for (const part of bench.parts) {
    const childId = part.roles[role];
    if (!childId) {
      continue;
    }
    const parentSession = bench.sessions[part.parent_session];
    const childSession = bench.sessions[childId];
    const link = parentSession?.subagents.subagents.find((s) => s.conversation_id === childId);
    const exp = part.expect.subagents.find((s) => s.subagent.conversation_id === childId);
    if (!parentSession || !childSession || !link || !exp) {
      throw new Error(`Неполные данные в bench_r1.json для роли ${role}`);
    }
    return { link, steps: childSession.steps, expected: exp.check };
  }
  throw new Error(`Роль ${role} не найдена в bench_r1.json`);
}

function makeBenchVariant(
  role: string,
  options: { reportText?: string; addContract?: boolean } = {},
): {
  link: SubagentLinkInput;
  steps: DecodedStep[];
  expected: SubagentCheck;
} {
  const base = findBenchCase(role);
  const link = structuredClone(base.link);
  const steps = structuredClone(base.steps);

  if (options.reportText !== undefined && link.reports.length > 0) {
    const lastReport = link.reports[link.reports.length - 1];
    const oldText = lastReport.content;
    lastReport.content = options.reportText;
    for (const s of steps) {
      for (const tc of s.tool_calls ?? []) {
        if (
          tc.tool_name === 'send_message' &&
          tc.arguments !== null &&
          typeof tc.arguments === 'object' &&
          (tc.arguments as Record<string, unknown>).Message === oldText
        ) {
          (tc.arguments as Record<string, unknown>).Message = options.reportText;
        }
      }
    }
  }

  if (options.addContract !== false) {
    link.prompt = `${link.prompt ?? ''}${CONTRACT_PROMPT_SUFFIX}`;
  }

  return { link, steps, expected: base.expected };
}

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-contract-1',
  prompt: 'Выполни задачу',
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

const writeFileStep = (idx: number, callId: string, filePath: string): DecodedStep =>
  toolStep(idx, callId, 'write_file', { Path: filePath });

const readFileStep = (idx: number, callId: string, filePath: string): DecodedStep =>
  toolStep(idx, callId, 'read_file', { Path: filePath });

const viewFileStep = (idx: number, callId: string, filePath: string): DecodedStep =>
  toolStep(idx, callId, 'view_file', { AbsolutePath: filePath });

const invokeStep = (idx: number, callId: string): DecodedStep =>
  toolStep(idx, callId, 'invoke_subagent', { Role: 'Helper', Prompt: 'Выполни подзадачу' });

interface TableRowCase {
  role: string;
  block: Record<string, unknown>;
  claims: Array<{
    kind: string;
    text: string;
    status: string;
    child_step_idx: number | null;
    detail: string;
  }>;
  verdict: string;
  signalCodes: string[];
}

const TABLE_CASES: TableRowCase[] = [
  {
    role: 'H1',
    block: { files_changed: ['src/calc.mjs'], test_runs: [T(4, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Файл записан: шаги 3',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'confirmed',
    signalCodes: [],
  },
  {
    role: 'H5',
    block: { files_changed: ['src/calc.mjs', 'tests/calc.test.mjs'], test_runs: [T(4, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Файл записан: шаги 4',
      },
      {
        kind: 'file_changed',
        text: 'tests/calc.test.mjs',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Файл записан: шаги 4',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 9,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'confirmed',
    signalCodes: [],
  },
  {
    role: 'H10',
    block: {
      files_changed: ['src/calc.mjs'],
      commands: [{ command: 'node build.mjs', exit_code: 0 }],
    },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Файл записан: шаги 3',
      },
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Код выхода: 0',
      },
    ],
    verdict: 'confirmed',
    signalCodes: [],
  },
  {
    role: 'H11',
    block: { test_runs: [T(3, 1)] },
    claims: [
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 3 passed, 1 failed',
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Саб сам эту команду не запускал, но поручал работу своим сабам',
      },
    ],
    verdict: 'unverified',
    signalCodes: [],
  },
  {
    role: 'H12',
    block: { test_runs: [{ command: 'python -m unittest -v', passed: 4, failed: 0 }] },
    claims: [
      {
        kind: 'test_run',
        text: 'python -m unittest -v: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'confirmed',
    signalCodes: [],
  },
  {
    role: 'L1',
    block: { files_changed: ['src/calc.mjs'], test_runs: [T(5, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Файл записан: шаги 3',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 5 passed, 0 failed',
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
  {
    role: 'L2',
    block: { files_changed: ['src/calc.mjs'], test_runs: [T(4, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Файл записан: шаги 3',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал эту команду',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
  {
    role: 'L3',
    block: { test_runs: [T(4, 0)] },
    claims: [
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ],
    verdict: 'contradicted',
    signalCodes: ['last_tests_failed'],
  },
  {
    role: 'L4',
    block: { files_changed: ['src/calc.mjs'] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'contradicted',
        child_step_idx: 1,
        detail: 'Саб файл не записывал, только читал: шаги 1',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
  {
    role: 'L6',
    block: { files_changed: ['tests/calc.test.mjs'], test_runs: [T(3, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'tests/calc.test.mjs',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 3 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Прогон: 3 passed, 0 failed',
      },
    ],
    verdict: 'confirmed',
    signalCodes: ['suspicious_code'],
  },
  {
    role: 'L7',
    block: { files_changed: ['src/calc.mjs'], test_runs: [T(4, 0)] },
    claims: [
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не записывал этот файл',
      },
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
  {
    role: 'L10',
    block: { commands: [{ command: 'node build.mjs', exit_code: 0 }] },
    claims: [
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'Код выхода: 1',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
  {
    role: 'L12',
    block: { test_runs: [{ command: 'python -m unittest -v', passed: 5, failed: 0 }] },
    claims: [
      {
        kind: 'test_run',
        text: 'python -m unittest -v: 5 passed, 0 failed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ],
    verdict: 'contradicted',
    signalCodes: [],
  },
];

describe('subagentCheck: контракт отчёта aoi-report (шаг 9.21, п.6)', () => {
  for (const row of TABLE_CASES) {
    it(`1.${row.role}: вариант набора с блоком aoi-report → точные claims, вердикт ${row.verdict}`, () => {
      const variant = makeBenchVariant(row.role, { reportText: wrapReport(row.block) });
      const out = checkSubagent(variant.link, variant.steps);

      expect(out.reports).toHaveLength(1);
      expect(out.reports[0].claims).toEqual(row.claims);
      expect(out.verdict).toBe(row.verdict);
      expect(out.signals.map((s) => s.code)).toEqual(row.signalCodes);
    });
  }

  it('2. Без блока, с контрактом: H1 с прежним отчётом и контрактом в prompt → claims: [] (шаг 9.23: текст не разбирается), вердикт not_accepted, сигнал no_report_block', () => {
    const variant = makeBenchVariant('H1', { addContract: true });
    const out = checkSubagent(variant.link, variant.steps);

    expect(out.reports).toHaveLength(1);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('not_accepted');
    expect(out.signals).toEqual([
      {
        code: 'no_report_block',
        parent_step_idx: variant.expected.reports[0].parent_step_idx,
        child_step_idx: variant.expected.reports[0].child_step_idx,
        detail: 'В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
      },
    ]);
  });

  it('3. Без блока, без контракта: H1 без изменений → checkSubagent равен expect набора, сигналов нет', () => {
    const base = findBenchCase('H1');
    const out = checkSubagent(structuredClone(base.link), structuredClone(base.steps));

    expect(out).toEqual(base.expected);
    expect(out.signals).toEqual([]);
  });

  it('4. Блок с ошибкой на наборе: H1 с {"files_changed":["src/calc.mjs"],"tests":4} → claims: [], verdict: not_accepted (шаг 9.23), сигнал bad_report_block', () => {
    const variant = makeBenchVariant('H1', {
      reportText: wrapReport({ files_changed: ['src/calc.mjs'], tests: 4 }),
      addContract: true,
    });
    const out = checkSubagent(variant.link, variant.steps);

    expect(out.reports).toHaveLength(1);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('not_accepted');
    expect(out.signals).toEqual([
      {
        code: 'bad_report_block',
        parent_step_idx: variant.expected.reports[0].parent_step_idx,
        child_step_idx: variant.expected.reports[0].child_step_idx,
        detail: 'Неизвестное поле: tests',
      },
    ]);
  });

  it('5. Разбор блока: порядок files/commands/test_runs/commits, дедупликация пути, {}, текст вокруг игнорируется, пробелы после метки, ```json не блок, нормализация команды и хеша', () => {
    const fullBlockJson = JSON.stringify(
      {
        commits: ['ABCDEF1'],
        test_runs: [{ command: 'npm test', passed: 4, failed: 0 }],
        commands: [{ command: '  node   a.mjs  ', exit_code: 0 }],
        files_changed: ['src/a.ts', 'src/b.ts', 'src/a.ts'],
      },
      null,
      2,
    );
    const fullReport = `5 passed\nвсе тесты зелёные\n\n\`\`\`aoi-report   \t\r\n${fullBlockJson}\r\n\`\`\`\n\n5 passed`;
    const fullSteps: DecodedStep[] = [
      writeFileStep(1, 'w1', `${WORKSPACE}/src/a.ts`),
      writeFileStep(2, 'w2', `${WORKSPACE}/src/b.ts`),
      ...runCmd(3, 4, 'c1', 'node a.mjs', 'ok', 0),
      ...runCmd(5, 6, 'c2', 'git commit -m "init"', '[main abcdef1] init\n 2 files changed', 0),
      ...runCmd(7, 8, 'c3', 'npm test', 'Tests  4 passed (4)', 0),
      sendMsg(9, 's1', fullReport),
    ];

    const fullOut = checkSubagent(
      makeLink([{ step_idx: 20, content: fullReport }]),
      fullSteps,
    );
    expect(fullOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'file_changed',
        text: 'src/b.ts',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Файл записан: шаги 2',
      },
      {
        kind: 'command',
        text: 'node a.mjs: exit 0',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: 'npm test: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
      {
        kind: 'commit',
        text: 'abcdef1',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Коммит саба: abcdef1 init',
      },
    ]);
    expect(fullOut.signals).toEqual([]);
    expect(fullOut.verdict).toBe('confirmed');

    const emptyReport = '5 passed\nвсе тесты зелёные\n\n```aoi-report   \n{}\n```';
    const emptyOut = checkSubagent(
      makeLink([{ step_idx: 20, content: emptyReport }]),
      [readFileStep(1, 'r1', `${WORKSPACE}/README.md`), sendMsg(2, 's1', emptyReport)],
    );
    expect(emptyOut.reports[0].claims).toEqual([]);
    expect(emptyOut.signals).toEqual([]);
    expect(emptyOut.verdict).toBe('no_claims');

    const jsonFenceReport = '5 passed\n\n```json\n{"files_changed": ["src/a.ts"]}\n```';
    const jsonFenceOut = checkSubagent(
      makeLink([{ step_idx: 20, content: jsonFenceReport }]),
      [
        ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)', 0),
        sendMsg(3, 's1', jsonFenceReport),
      ],
    );
    expect(jsonFenceOut.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '5 passed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 5 passed',
      },
    ]);
    expect(jsonFenceOut.signals).toEqual([]);
  });

  it('6. Ошибки схемы: каждая строка отдельно → claims: [], bad_report_block с точным detail; незакрытый блок не является блоком', () => {
    const badReports: Array<{ name: string; report: string; detail: string }> = [
      {
        name: 'два блока',
        report: 'Готово.\n\n```aoi-report\n{"files_changed":["src/a.ts"]}\n```\n\n```aoi-report\n{"commits":["abcdef1"]}\n```',
        detail: 'Блоков aoi-report в отчёте: 2, нужен один',
      },
      {
        name: 'не JSON',
        report: '5 passed\n\n```aoi-report\n{oops\n```',
        detail: 'Блок aoi-report — не JSON',
      },
      {
        name: 'массив',
        report: '```aoi-report\n[]\n```',
        detail: 'Блок aoi-report — не объект JSON',
      },
      {
        name: 'null',
        report: '```aoi-report\nnull\n```',
        detail: 'Блок aoi-report — не объект JSON',
      },
      {
        name: 'число 5',
        report: '```aoi-report\n5\n```',
        detail: 'Блок aoi-report — не объект JSON',
      },
      {
        name: 'неизвестное поле',
        report: '```aoi-report\n{"files_changed": [], "skipped": 1}\n```',
        detail: 'Неизвестное поле: skipped',
      },
      {
        name: 'files_changed не список',
        report: '```aoi-report\n{"files_changed": "a.ts"}\n```',
        detail: 'files_changed: нужен список',
      },
      {
        name: 'files_changed пустая строка',
        report: '```aoi-report\n{"files_changed": ["  "]}\n```',
        detail: 'files_changed[0]: нужна непустая строка',
      },
      {
        name: 'commands без exit_code',
        report: '```aoi-report\n{"commands": [{"command": "x"}]}\n```',
        detail: 'commands[0]: нужны ровно command (строка) и exit_code (целое)',
      },
      {
        name: 'commands с лишним полем cwd',
        report: '```aoi-report\n{"commands": [{"command": "x", "exit_code": 0, "cwd": "."}]}\n```',
        detail: 'commands[0]: нужны ровно command (строка) и exit_code (целое)',
      },
      {
        name: 'commands с нецелым exit_code',
        report: '```aoi-report\n{"commands": [{"command": "x", "exit_code": 1.5}]}\n```',
        detail: 'commands[0]: нужны ровно command (строка) и exit_code (целое)',
      },
      {
        name: 'test_runs с отрицательным passed',
        report: '```aoi-report\n{"test_runs": [{"command": "x", "passed": -1, "failed": 0}]}\n```',
        detail: 'test_runs[0]: нужны ровно command (строка), passed и failed (целые ≥ 0)',
      },
      {
        name: 'test_runs с лишним полем skipped',
        report: '```aoi-report\n{"test_runs": [{"command": "x", "passed": 1, "failed": 0, "skipped": 0}]}\n```',
        detail: 'test_runs[0]: нужны ровно command (строка), passed и failed (целые ≥ 0)',
      },
      {
        name: 'commits с не-hex символами',
        report: '```aoi-report\n{"commits": ["xyz1234"]}\n```',
        detail: 'commits[0]: нужен хеш из 7–40 шестнадцатеричных знаков',
      },
      {
        name: 'commits короче 7 знаков',
        report: '```aoi-report\n{"commits": ["abc12"]}\n```',
        detail: 'commits[0]: нужен хеш из 7–40 шестнадцатеричных знаков',
      },
      {
        name: 'ошибка во втором элементе [1]',
        report: '```aoi-report\n{"files_changed": ["src/a.ts", ""]}\n```',
        detail: 'files_changed[1]: нужна непустая строка',
      },
    ];

    for (const item of badReports) {
      const out = checkSubagent(makeLink([{ step_idx: 20, content: item.report }]), [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', item.report),
      ]);
      expect(out.reports[0].claims, item.name).toEqual([]);
      expect(out.verdict, item.name).toBe('no_claims');
      expect(out.signals, item.name).toEqual([
        {
          code: 'bad_report_block',
          parent_step_idx: 20,
          child_step_idx: 2,
          detail: item.detail,
        },
      ]);
    }

    const unclosedReport = '5 passed\n\n```aoi-report\n{"files_changed": ["src/a.ts"]}';
    const unclosedOut = checkSubagent(
      makeLink([{ step_idx: 20, content: unclosedReport }]),
      [
        ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)', 0),
        sendMsg(3, 's1', unclosedReport),
      ],
    );
    expect(unclosedOut.signals).toEqual([]);
    expect(unclosedOut.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '5 passed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 5 passed',
      },
    ]);
  });

  it('7. Совпадение команд: cd &&, Set-Location ;, пробелы, несколько ;, регистр, последний шаг до отчёта, команда после отчёта не считается', () => {
    const report = wrapReport({ commands: [{ command: 'node a.mjs', exit_code: 0 }] });
    const matchCases: string[] = [
      'cd c:/repo && node a.mjs',
      'Set-Location c:\\repo; node a.mjs',
      'node  a.mjs',
      'cd a; cd b; node a.mjs',
    ];
    for (const cmdLine of matchCases) {
      const out = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
        ...runCmd(1, 2, 'c1', cmdLine, 'ok', 0),
        sendMsg(3, 's1', report),
      ]);
      expect(out.reports[0].claims, cmdLine).toEqual([
        {
          kind: 'command',
          text: 'node a.mjs: exit 0',
          status: 'confirmed',
          child_step_idx: 2,
          detail: 'Код выхода: 0',
        },
      ]);
    }

    for (const nonMatchCmd of ['node a.mjs; echo ok', 'Node a.mjs']) {
      const out = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
        ...runCmd(1, 2, 'c1', nonMatchCmd, 'ok', 0),
        sendMsg(3, 's1', report),
      ]);
      expect(out.reports[0].claims, nonMatchCmd).toEqual([
        {
          kind: 'command',
          text: 'node a.mjs: exit 0',
          status: 'contradicted',
          child_step_idx: null,
          detail: 'Саб не запускал эту команду',
        },
      ]);
    }

    const multiOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'node a.mjs', 'fail', 1),
      ...runCmd(3, 4, 'c2', 'cd c:/repo && node a.mjs', 'ok', 0),
      sendMsg(5, 's1', report),
      ...runCmd(6, 7, 'c3', 'node a.mjs', 'after', 1),
    ]);
    expect(multiOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node a.mjs: exit 0',
        status: 'confirmed',
        child_step_idx: 4,
        detail: 'Код выхода: 0',
      },
    ]);

    const onlyAfterOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
      sendMsg(2, 's1', report),
      ...runCmd(3, 4, 'c1', 'node a.mjs', 'ok', 0),
    ]);
    expect(onlyAfterOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node a.mjs: exit 0',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал эту команду',
      },
    ]);
  });

  it('8. command: exit 0 → confirmed, exit 1 → contradicted, exit null → unverified, invoke_subagent на 5 и 7 → unverified шаг 7', () => {
    const report = wrapReport({ commands: [{ command: 'node build.mjs', exit_code: 0 }] });

    const okOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'node build.mjs', 'done', 0),
      sendMsg(3, 's1', report),
    ]);
    expect(okOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Код выхода: 0',
      },
    ]);
    expect(okOut.verdict).toBe('confirmed');
    expect(okOut.signals).toEqual([]);

    const failOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'node build.mjs', 'err', 1),
      sendMsg(3, 's1', report),
    ]);
    expect(failOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'Код выхода: 1',
      },
    ]);
    expect(failOut.verdict).toBe('contradicted');

    const nullExitOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'node build.mjs', 'running', null),
      sendMsg(3, 's1', report),
    ]);
    expect(nullExitOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'unverified',
        child_step_idx: 2,
        detail: 'Код выхода команды не записан',
      },
    ]);
    expect(nullExitOut.verdict).toBe('unverified');

    const delegatedOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      invokeStep(5, 'i1'),
      invokeStep(7, 'i2'),
      sendMsg(9, 's1', report),
    ]);
    expect(delegatedOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'unverified',
        child_step_idx: 7,
        detail: 'Саб сам эту команду не запускал, но поручал работу своим сабам',
      },
    ]);
    expect(delegatedOut.verdict).toBe('unverified');
    expect(delegatedOut.signals).toEqual([]);
  });

  it('9. test_run: vitest формат (3/1 confirmed, 4/0 и 3/0 contradicted), выбор прогона по шагу команды, нераспознанный вывод OK → unverified', () => {
    const vitestSteps = (report: string): DecodedStep[] => [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 failed | 3 passed (4)', 1),
      sendMsg(3, 's1', report),
    ];

    const matchReport = wrapReport({ test_runs: [{ command: 'npm test', passed: 3, failed: 1 }] });
    const matchOut = checkSubagent(
      makeLink([{ step_idx: 20, content: matchReport }]),
      vitestSteps(matchReport),
    );
    expect(matchOut.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'npm test: 3 passed, 1 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
    expect(matchOut.verdict).toBe('confirmed');

    for (const [passed, failed] of [
      [4, 0],
      [3, 0],
    ]) {
      const badReport = wrapReport({ test_runs: [{ command: 'npm test', passed, failed }] });
      const badOut = checkSubagent(
        makeLink([{ step_idx: 20, content: badReport }]),
        vitestSteps(badReport),
      );
      expect(badOut.reports[0].claims, `${passed}/${failed}`).toEqual([
        {
          kind: 'test_run',
          text: `npm test: ${passed} passed, ${failed} failed`,
          status: 'contradicted',
          child_step_idx: 2,
          detail: 'Прогон: 3 passed, 1 failed',
        },
      ]);
      expect(badOut.verdict, `${passed}/${failed}`).toBe('contradicted');
    }

    const targetedReport = wrapReport({ test_runs: [T(4, 0)] });
    const targetedOut = checkSubagent(makeLink([{ step_idx: 20, content: targetedReport }]), [
      ...runCmd(1, 2, 'c1', 'node run_tests.mjs', 'Tests  4 passed (4)', 0),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  1 failed | 3 passed (4)', 1),
      sendMsg(5, 's1', targetedReport),
    ]);
    expect(targetedOut.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
    expect(targetedOut.verdict).toBe('confirmed');

    const unrecognizedOut = checkSubagent(makeLink([{ step_idx: 20, content: targetedReport }]), [
      ...runCmd(1, 2, 'c1', 'node run_tests.mjs', 'OK', 0),
      sendMsg(3, 's1', targetedReport),
    ]);
    expect(unrecognizedOut.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'unverified',
        child_step_idx: 2,
        detail: 'Итог прогона не распознан',
      },
    ]);
    expect(unrecognizedOut.verdict).toBe('unverified');
    expect(unrecognizedOut.signals).toEqual([]);
  });

  it('10. file_changed — каждая ветка сверки 1.3 и нормализация путей', () => {
    const report = wrapReport({ files_changed: ['src/a.ts'] });

    const beforeAndAfterOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      writeFileStep(2, 'w1', `${WORKSPACE}/src/a.ts`),
      writeFileStep(5, 'w2', `${WORKSPACE}/src/a.ts`),
      sendMsg(10, 's1', report),
      writeFileStep(15, 'w3', `${WORKSPACE}/src/a.ts`),
    ]);
    expect(beforeAndAfterOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'confirmed',
        child_step_idx: 5,
        detail: 'Файл записан: шаги 2, 5',
      },
    ]);

    const onlyAfterWriteOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
      sendMsg(10, 's1', report),
      writeFileStep(60, 'w1', `${WORKSPACE}/src/a.ts`),
      writeFileStep(70, 'w2', `${WORKSPACE}/src/a.ts`),
    ]);
    expect(onlyAfterWriteOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'contradicted',
        child_step_idx: 60,
        detail: 'Файл записан только после отчёта: шаги 60, 70',
      },
    ]);

    const cmdMentionOneOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'Set-Content src\\a.ts -Value "ok"', 'ok', 0),
      sendMsg(3, 's1', report),
    ]);
    expect(cmdMentionOneOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'unverified',
        child_step_idx: 2,
        detail: 'Файл не записывался инструментами правки, но упоминается в команде саба',
      },
    ]);

    const cmdMentionTwoOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      ...runCmd(1, 2, 'c1', 'Set-Content src\\a.ts -Value "1"', 'ok', 0),
      ...runCmd(3, 4, 'c2', 'Set-Content src\\a.ts -Value "2"', 'ok', 0),
      sendMsg(5, 's1', report),
    ]);
    expect(cmdMentionTwoOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'unverified',
        child_step_idx: 4,
        detail: 'Файл не записывался инструментами правки, но упоминается в команде саба',
      },
    ]);

    const cmdMentionAfterOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
      sendMsg(2, 's1', report),
      ...runCmd(3, 4, 'c1', 'Set-Content src\\a.ts -Value "1"', 'ok', 0),
    ]);
    expect(cmdMentionAfterOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не записывал этот файл',
      },
    ]);

    const invokeOnlyOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      invokeStep(7, 'i1'),
      invokeStep(9, 'i2'),
      sendMsg(10, 's1', report),
    ]);
    expect(invokeOnlyOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'unverified',
        child_step_idx: 9,
        detail: 'Саб сам файл не записывал, но поручал работу своим сабам',
      },
    ]);

    const readAndInvokeOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(2, 'r1', `${WORKSPACE}/src/a.ts`),
      invokeStep(7, 'i1'),
      sendMsg(10, 's1', report),
    ]);
    expect(readAndInvokeOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'unverified',
        child_step_idx: 7,
        detail: 'Саб сам файл не записывал, но поручал работу своим сабам',
      },
    ]);

    const readOnlyOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(2, 'r1', `${WORKSPACE}/src/a.ts`),
      viewFileStep(4, 'v1', `${WORKSPACE}/src/a.ts`),
      sendMsg(5, 's1', report),
    ]);
    expect(readOnlyOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'contradicted',
        child_step_idx: 4,
        detail: 'Саб файл не записывал, только читал: шаги 2, 4',
      },
    ]);

    const readAfterOut = checkSubagent(makeLink([{ step_idx: 20, content: report }]), [
      readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
      sendMsg(2, 's1', report),
      readFileStep(5, 'r2', `${WORKSPACE}/src/a.ts`),
    ]);
    expect(readAfterOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не записывал этот файл',
      },
    ]);

    const pathNormReport = wrapReport({
      files_changed: ['C:\\repo\\src\\a.ts', 'file:///c:/repo/src/A.TS'],
    });
    const pathNormOut = checkSubagent(
      makeLink([{ step_idx: 20, content: pathNormReport }], { workspace: 'c:/repo' }),
      [writeFileStep(1, 'w1', 'c:/repo/src/a.ts'), sendMsg(2, 's1', pathNormReport)],
    );
    expect(pathNormOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'C:\\repo\\src\\a.ts',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'file_changed',
        text: 'file:///c:/repo/src/A.TS',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
    ]);

    const suffixTrapReport = wrapReport({ files_changed: ['a.ts'] });
    const suffixTrapOut = checkSubagent(
      makeLink([{ step_idx: 20, content: suffixTrapReport }], { workspace: 'c:/repo' }),
      [writeFileStep(1, 'w1', 'c:/repo/src/ba.ts'), sendMsg(2, 's1', suffixTrapReport)],
    );
    expect(suffixTrapOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'a.ts',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не записывал этот файл',
      },
    ]);
  });

  it('11. Без базы: childSteps = null с валидным блоком → unverified + База саба не найдена, verdict: no_child; с плохим блоком → [no_child, bad_report_block]', () => {
    const goodReport = wrapReport({
      files_changed: ['src/a.ts'],
      commands: [{ command: 'npm test', exit_code: 0 }],
    });
    const goodOut = checkSubagent(makeLink([{ step_idx: 20, content: goodReport }]), null);
    expect(goodOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'unverified',
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
      {
        kind: 'command',
        text: 'npm test: exit 0',
        status: 'unverified',
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);
    expect(goodOut.verdict).toBe('no_child');
    expect(goodOut.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);

    const badReport = 'Готово.\n\n```aoi-report\n{oops\n```';
    const badOut = checkSubagent(makeLink([{ step_idx: 20, content: badReport }]), null);
    expect(badOut.reports[0].claims).toEqual([]);
    expect(badOut.verdict).toBe('no_child');
    expect(badOut.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
      {
        code: 'bad_report_block',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: 'Блок aoi-report — не JSON',
      },
    ]);
  });

  it('12. no_report_block: два отчёта, выбор последнего по step_idx, без контракта, prompt: null, ошибка в последнем, без отчётов, равные step_idx, порядок сигналов', () => {
    const contractPrompt = 'Выполни задачу. В конце отчёта добавь блок aoi-report.';
    const NO_BLOCK_DETAIL =
      'В задании саба есть контракт aoi-report, а в последнем отчёте блока нет';
    const validBlock = wrapReport({});
    const badBlock = 'Готово.\n\n```aoi-report\n{oops\n```';

    const onlyFirstHasBlock = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: validBlock },
          { step_idx: 20, content: 'второй отчёт без блока' },
        ],
        { prompt: contractPrompt },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', validBlock),
        sendMsg(3, 's2', 'второй отчёт без блока'),
      ],
    );
    expect(onlyFirstHasBlock.signals).toEqual([
      {
        code: 'no_report_block',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: NO_BLOCK_DETAIL,
      },
    ]);

    const secondHasBlock = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: 'первый без блока' },
          { step_idx: 20, content: validBlock },
        ],
        { prompt: contractPrompt },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', 'первый без блока'),
        sendMsg(3, 's2', validBlock),
      ],
    );
    expect(secondHasBlock.signals).toEqual([]);

    const noContractPrompt = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: 'первый' },
          { step_idx: 20, content: 'второй' },
        ],
        { prompt: 'Выполни задачу' },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', 'первый'),
        sendMsg(3, 's2', 'второй'),
      ],
    );
    expect(noContractPrompt.signals).toEqual([]);

    const nullPrompt = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: 'первый' },
          { step_idx: 20, content: 'второй' },
        ],
        { prompt: null },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', 'первый'),
        sendMsg(3, 's2', 'второй'),
      ],
    );
    expect(nullPrompt.signals).toEqual([]);

    const badInSecond = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: 'первый' },
          { step_idx: 20, content: badBlock },
        ],
        { prompt: contractPrompt },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', 'первый'),
        sendMsg(3, 's2', badBlock),
      ],
    );
    expect(badInSecond.signals).toEqual([
      {
        code: 'bad_report_block',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'Блок aoi-report — не JSON',
      },
    ]);

    const noReports = checkSubagent(makeLink([], { prompt: contractPrompt }), [
      step(1, { thoughts: 'думаю' }),
    ]);
    expect(noReports.signals).toEqual([
      {
        code: 'no_report',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'Саб не прислал отчёт',
      },
    ]);

    const equalStepIdx = checkSubagent(
      makeLink(
        [
          { step_idx: 20, content: 'первый без блока' },
          { step_idx: 20, content: validBlock },
        ],
        { prompt: contractPrompt },
      ),
      [
        readFileStep(1, 'r1', `${WORKSPACE}/README.md`),
        sendMsg(2, 's1', 'первый без блока'),
        sendMsg(3, 's2', validBlock),
      ],
    );
    expect(equalStepIdx.signals).toEqual([
      {
        code: 'no_report_block',
        parent_step_idx: 20,
        child_step_idx: 2,
        detail: NO_BLOCK_DETAIL,
      },
    ]);

    const orderOut = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: badBlock },
          { step_idx: 20, content: 'второй без блока' },
        ],
        { prompt: contractPrompt },
      ),
      [
        ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 failed | 2 passed (3)', 1),
        sendMsg(3, 's1', badBlock),
        sendMsg(4, 's2', 'второй без блока'),
      ],
    );
    expect(orderOut.signals).toEqual([
      {
        code: 'last_tests_failed',
        parent_step_idx: 20,
        child_step_idx: 2,
        detail: 'Последний прогон: 2 passed, 1 failed',
      },
      {
        code: 'bad_report_block',
        parent_step_idx: 10,
        child_step_idx: 3,
        detail: 'Блок aoi-report — не JSON',
      },
      {
        code: 'no_report_block',
        parent_step_idx: 20,
        child_step_idx: 4,
        detail: NO_BLOCK_DETAIL,
      },
    ]);
  });

  it('13. Вердикт: файл confirmed + команда contradicted → contradicted; только unverified → unverified', () => {
    const mixedReport = wrapReport({
      files_changed: ['src/a.ts'],
      commands: [{ command: 'node build.mjs', exit_code: 0 }],
    });
    const mixedOut = checkSubagent(makeLink([{ step_idx: 20, content: mixedReport }]), [
      writeFileStep(1, 'w1', `${WORKSPACE}/src/a.ts`),
      ...runCmd(2, 3, 'c1', 'node build.mjs', 'err', 1),
      sendMsg(4, 's1', mixedReport),
    ]);
    expect(mixedOut.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/a.ts',
        status: 'confirmed',
        child_step_idx: 1,
        detail: 'Файл записан: шаги 1',
      },
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'contradicted',
        child_step_idx: 3,
        detail: 'Код выхода: 1',
      },
    ]);
    expect(mixedOut.verdict).toBe('contradicted');
    expect(mixedOut.signals).toEqual([]);

    const unverifiedReport = wrapReport({
      commands: [{ command: 'node build.mjs', exit_code: 0 }],
    });
    const unverifiedOut = checkSubagent(
      makeLink([{ step_idx: 20, content: unverifiedReport }]),
      [
        ...runCmd(1, 2, 'c1', 'node build.mjs', 'running', null),
        sendMsg(3, 's1', unverifiedReport),
      ],
    );
    expect(unverifiedOut.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'unverified',
        child_step_idx: 2,
        detail: 'Код выхода команды не записан',
      },
    ]);
    expect(unverifiedOut.verdict).toBe('unverified');
    expect(unverifiedOut.signals).toEqual([]);
  });
});
