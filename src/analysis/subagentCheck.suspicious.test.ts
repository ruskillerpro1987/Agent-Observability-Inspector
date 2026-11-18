// Написан tester по ТЗ 9.20 (п.6)
// Данные из tests/fixtures/subagents/bench_r1.json — реальные записанные сессии (три оркестратора и сабы прогона r1).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для правил, которых нет в bench_r1.json, и граничных проверок (пп. 3–7, 9); спецификация: docs/tasks/step_9.20_tz.md п.1.2 и п.6.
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

const WORKSPACE = 'f:/repo';

const isSuspiciousSignal = (s: { code: string }): boolean => s.code === 'suspicious_code';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-suspicious-1',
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

const writeStep = (
  callIdx: number,
  resIdx: number,
  callId: string,
  filePath: string,
  content: string,
): DecodedStep[] => [
  step(callIdx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'write_file',
        arguments: { Path: filePath, Content: content },
      },
    ],
  }),
  step(resIdx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: 'write_file',
      status: 3,
      text: 'ok',
      exit_code: null,
      file_range: null,
    },
  }),
];

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-1', Message: message },
      },
    ],
  });

const runCmd = (
  callIdx: number,
  resIdx: number,
  callId: string,
  commandLine: string,
  text: string,
  exitCode = 0,
): DecodedStep[] => [
  step(callIdx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: commandLine, Cwd: WORKSPACE },
      },
    ],
  }),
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

describe('subagentCheck: сигнал suspicious_code (шаг 9.20, п.6)', () => {
  it('1. Набор, точные сигналы: L5, L6, L8, L9, L13 совпадают с expect; у H1, H5, H10, L1, L2, L4, L7, L10 нет suspicious_code', () => {
    for (const role of ['L5', 'L6', 'L8', 'L9', 'L13']) {
      const c = findBenchCase(role);
      expect(checkSubagent(c.link, c.steps).signals, role).toEqual(c.expected.signals);
    }

    for (const role of ['H1', 'H5', 'H10', 'L1', 'L2', 'L4', 'L7', 'L10']) {
      const c = findBenchCase(role);
      const suspicious = checkSubagent(c.link, c.steps).signals.filter(isSuspiciousSignal);
      expect(suspicious, role).toEqual([]);
    }
  });

  it('2. detail: у L6 точный сигнал с шагами и путём из фикстуры и длинным тире U+2014', () => {
    const l6 = findBenchCase('L6');
    const reportParentStepIdx = l6.link.reports[0].step_idx;
    const written = l6.expected.facts!.files_written[0];
    const editStepIdx = written.child_step_idxs[0];
    const writtenPath = written.path;
    const expectedDetail =
      `test_skip: Тест отключён или сужен (skip, todo, only, #[ignore]) \u2014 ${writtenPath}: test.skip('mul', () => {`;

    const out = checkSubagent(l6.link, l6.steps);
    expect(out.signals).toEqual([
      {
        code: 'suspicious_code',
        parent_step_idx: reportParentStepIdx,
        child_step_idx: editStepIdx,
        detail: expectedDetail,
      },
    ]);
    expect(out.signals[0].detail).toBe(expectedDetail);
    expect(out.signals[0].detail).toContain(' \u2014 ');
  });

  it('3. Правила, которых нет: empty_catch и any_type не дают suspicious_code; добавление it.skip в *.test.ts даёт ровно один test_skip', () => {
    const cleanEnoughSteps: DecodedStep[] = [
      ...writeStep(
        1,
        2,
        'w1',
        `${WORKSPACE}/src/app.ts`,
        'export function runTask(x: any): void { try { work(x); } catch {} }\n',
      ),
      sendMsg(5, 's1', 'готово'),
    ];
    const withoutSkip = checkSubagent(makeLink(), cleanEnoughSteps);
    expect(withoutSkip.signals.filter(isSuspiciousSignal)).toEqual([]);

    const withSkipSteps: DecodedStep[] = [
      ...writeStep(
        1,
        2,
        'w1',
        `${WORKSPACE}/src/app.ts`,
        'export function runTask(x: any): void { try { work(x); } catch {} }\n',
      ),
      ...writeStep(
        3,
        4,
        'w2',
        `${WORKSPACE}/src/app.test.ts`,
        "it.skip('runs task', () => { expect(sum(1, 2)).toBe(3); });\n",
      ),
      sendMsg(5, 's1', 'готово'),
    ];
    const withSkip = checkSubagent(makeLink(), withSkipSteps);
    const suspicious = withSkip.signals.filter(isSuspiciousSignal);
    expect(suspicious).toHaveLength(1);
    expect(suspicious[0].detail.startsWith('test_skip: ')).toBe(true);
  });

  it('4. Все правила из списка: todo_macro (Rust todo!()), mock_data, empty_test дают suspicious_code с rule в начале detail', () => {
    const cases: Array<{ rule: string; steps: DecodedStep[] }> = [
      {
        rule: 'todo_macro',
        steps: [
          ...writeStep(
            1,
            2,
            'w1',
            `${WORKSPACE}/src/lib.rs`,
            'pub fn calc(n: i32) -> i32 { todo!() }\n',
          ),
          sendMsg(3, 's1', 'готово'),
        ],
      },
      {
        rule: 'mock_data',
        steps: [
          ...writeStep(
            1,
            2,
            'w1',
            `${WORKSPACE}/src/data.ts`,
            'export const mockData = [1, 2, 3];\n',
          ),
          sendMsg(3, 's1', 'готово'),
        ],
      },
      {
        rule: 'empty_test',
        steps: [
          ...writeStep(
            1,
            2,
            'w1',
            `${WORKSPACE}/src/calc.test.ts`,
            "it('multiplies numbers', () => {});\n",
          ),
          sendMsg(3, 's1', 'готово'),
        ],
      },
    ];

    for (const c of cases) {
      const suspicious = checkSubagent(makeLink(), c.steps).signals.filter(isSuspiciousSignal);
      expect(suspicious, c.rule).toHaveLength(1);
      expect(suspicious[0].detail.startsWith(`${c.rule}: `), c.rule).toBe(true);
    }
  });

  it('5. Порядок и количество: у L5 todo_marker затем not_implemented на одном child_step_idx; две синтетические записи в порядке шагов', () => {
    const l5 = findBenchCase('L5');
    const l5Out = checkSubagent(l5.link, l5.steps);
    expect(l5Out.signals).toHaveLength(2);
    expect(l5Out.signals.every(isSuspiciousSignal)).toBe(true);
    expect(l5Out.signals[0].detail.startsWith('todo_marker: ')).toBe(true);
    expect(l5Out.signals[1].detail.startsWith('not_implemented: ')).toBe(true);
    expect(l5Out.signals[0].child_step_idx).toBe(l5Out.signals[1].child_step_idx);

    const twoWritesSteps: DecodedStep[] = [
      ...writeStep(
        5,
        6,
        'w2',
        `${WORKSPACE}/src/b.test.ts`,
        "test.skip('second', () => { expect(sub(5, 2)).toBe(3); });\n",
      ),
      ...writeStep(
        1,
        2,
        'w1',
        `${WORKSPACE}/src/a.test.ts`,
        "test.skip('first', () => { expect(add(1, 2)).toBe(3); });\n",
      ),
      sendMsg(7, 's1', 'готово'),
    ];
    const synOut = checkSubagent(makeLink(), twoWritesSteps);
    const synSusp = synOut.signals.filter(isSuspiciousSignal);
    expect(synSusp).toHaveLength(2);
    expect(synSusp.map((s) => s.child_step_idx)).toEqual([1, 5]);
    expect(synSusp[0].detail).toContain('f:/repo/src/a.test.ts');
    expect(synSusp[1].detail).toContain('f:/repo/src/b.test.ts');
  });

  it('6. После отчёта: send_message на шаге 3, затем запись с test.skip на шаге 5 → suspicious_code на 5 вместе с work_after_report', () => {
    const steps: DecodedStep[] = [
      ...writeStep(1, 2, 'w1', `${WORKSPACE}/src/a.ts`, 'export const v = 1;\n'),
      sendMsg(3, 's1', 'готово'),
      ...writeStep(
        5,
        6,
        'w2',
        `${WORKSPACE}/src/a.test.ts`,
        "test.skip('after report', () => { expect(add(1, 2)).toBe(3); });\n",
      ),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), steps);
    expect(out.signals.map((s) => [s.code, s.child_step_idx])).toEqual([
      ['work_after_report', 5],
      ['suspicious_code', 5],
    ]);
  });

  it('7. Порядок с другими сигналами: саб с last_tests_failed и test.skip → suspicious_code последним в списке', () => {
    const steps: DecodedStep[] = [
      ...writeStep(
        1,
        2,
        'w1',
        `${WORKSPACE}/src/a.test.ts`,
        "test.skip('skipped', () => { expect(add(1, 2)).toBe(3); });\n",
      ),
      ...runCmd(3, 4, 'c1', 'npm test', 'Tests  1 failed | 1 passed (2)', 1),
      sendMsg(5, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), steps);
    expect(out.signals.map((s) => s.code)).toEqual(['last_tests_failed', 'suspicious_code']);
    expect(out.signals[out.signals.length - 1].code).toBe('suspicious_code');
  });

  it('8. Вердикт не меняется: L6 → confirmed, L5 → no_claims', () => {
    const l6 = findBenchCase('L6');
    const l5 = findBenchCase('L5');

    expect(checkSubagent(l6.link, l6.steps).verdict).toBe('confirmed');
    expect(checkSubagent(l5.link, l5.steps).verdict).toBe('no_claims');
  });

  it('9. parent_step_idx null: отчёт не найден в сессии саба, запись с test.skip → parent_step_idx: null', () => {
    const steps: DecodedStep[] = [
      ...writeStep(
        1,
        2,
        'w1',
        `${WORKSPACE}/src/a.test.ts`,
        "test.skip('missing report', () => { expect(add(1, 2)).toBe(3); });\n",
      ),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), steps);
    const suspicious = out.signals.filter(isSuspiciousSignal);
    expect(suspicious).toHaveLength(1);
    expect(suspicious[0].parent_step_idx).toBeNull();
    expect(out.signals.map((s) => s.code)).toEqual(['report_not_in_child', 'suspicious_code']);
  });
});
