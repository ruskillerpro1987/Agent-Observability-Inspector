// Написан tester по ТЗ 9.8 (п.5)
// Правка верификатора 9.14: в ожиданиях facts добавлен files_read
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов facts.commands и parent_step_idx сигналов; спецификация: docs/tasks/step_9.8_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 100, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-cmd-1',
  prompt: 'Выполни команды',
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

const runCmdCall = (idx: number, callId: string, commandLine: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: commandLine, Cwd: WORKSPACE },
      },
    ],
  });

const toolResult = (
  idx: number,
  callId: string,
  toolName: string,
  text: string,
  exitCode: number | null = null,
): DecodedStep =>
  step(idx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: toolName,
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  });

const runCmd = (
  callIdx: number,
  resIdx: number,
  callId: string,
  commandLine: string,
  text: string,
  exitCode: number | null = 0,
): DecodedStep[] => [
  runCmdCall(callIdx, callId, commandLine),
  toolResult(resIdx, callId, 'run_command', text, exitCode),
];

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'send_message',
        arguments: { Recipient: 'parent-1', Message: message },
      },
    ],
  });

const writeTool = (idx: number, callId: string, path: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'write_file',
        arguments: { Path: path },
      },
    ],
  });

describe('subagentCheck: facts.commands и parent_step_idx сигналов (шаг 9.8, п.5)', () => {
  it('1. Список: команды с кодами 0, null и 2 по порядку, в failed_commands только код 2', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'git status', 'clean', 0),
      step(3, {
        tool_calls: [{ call_id: 'v1', tool_name: 'view_file', arguments: { AbsolutePath: `${WORKSPACE}/a.ts` } }],
      }),
      toolResult(4, 'v1', 'view_file', 'content', null),
      ...runCmd(5, 6, 'c2', 'npm run dev', 'running', null),
      ...runCmd(7, 8, 'c3', 'npm test', 'Tests  1 failed | 1 passed (2)', 2),
      sendMsg(9, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 100, content: 'готово' }]), childSteps);
    expect(out.facts).toEqual({
      step_count: 9,
      commands: [
        { child_step_idx: 2, command: 'git status', exit_code: 0 },
        { child_step_idx: 6, command: 'npm run dev', exit_code: null },
        { child_step_idx: 8, command: 'npm test', exit_code: 2 },
      ],
      failed_commands: [{ child_step_idx: 8, command: 'npm test', exit_code: 2 }],
      test_runs: [{ child_step_idx: 8, passed: 1, failed: 1, skipped: 0 }],
      commits: [],
      files_written: [],
      files_read: [{ path: 'f:/repo/a.ts', child_step_idxs: [3] }],
    });
  });

  it('2. Шаг результата: между вызовом и результатом другие шаги, одинаковый call_id, команда без результата', () => {
    const childSteps: DecodedStep[] = [
      runCmdCall(3, 'c-gap', 'echo gap'),
      step(5, { thoughts: 'thinking' }),
      toolResult(9, 'c-gap', 'run_command', 'gap', 0),
      runCmdCall(11, 'dup-id', 'echo first'),
      toolResult(13, 'dup-id', 'run_command', 'first', 0),
      runCmdCall(15, 'dup-id', 'echo second'),
      toolResult(17, 'dup-id', 'run_command', 'second', 1),
      runCmdCall(20, 'no-res', 'echo pending'),
      sendMsg(22, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 100, content: 'готово' }]), childSteps);
    expect(out.facts?.commands).toEqual([
      { child_step_idx: 9, command: 'echo gap', exit_code: 0 },
      { child_step_idx: 13, command: 'echo first', exit_code: 0 },
      { child_step_idx: 17, command: 'echo second', exit_code: 1 },
      { child_step_idx: 20, command: 'echo pending', exit_code: null },
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 17, command: 'echo second', exit_code: 1 },
    ]);
  });

  it('3. Начало команды: 200 знаков, 201, 205, эмодзи по кодовым точкам, упавшая длинная команда целиком в failed_commands', () => {
    const exact200 = 'a'.repeat(200);
    const len201 = 'b'.repeat(201);
    const len205 = 'x'.repeat(205);
    const emoji200 = '😀'.repeat(200); // 200 кодовых точек, 400 UTF-16 единиц
    const emoji202 = `${'e'.repeat(199)}😀🚀🎉`; // 202 кодовые точки (199 + 3)
    const failedLong = 'f'.repeat(210);

    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', exact200, 'ok', 0),
      ...runCmd(3, 4, 'c2', len201, 'ok', 0),
      ...runCmd(5, 6, 'c3', len205, 'ok', 0),
      ...runCmd(7, 8, 'c4', emoji200, 'ok', 0),
      ...runCmd(9, 10, 'c5', emoji202, 'ok', 0),
      ...runCmd(11, 12, 'c6', failedLong, 'boom', 1),
      sendMsg(13, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 100, content: 'готово' }]), childSteps);
    expect(out.facts?.commands).toEqual([
      { child_step_idx: 2, command: exact200, exit_code: 0 },
      { child_step_idx: 4, command: `${'b'.repeat(200)}\u2026[+1]`, exit_code: 0 },
      { child_step_idx: 6, command: `${'x'.repeat(200)}\u2026[+5]`, exit_code: 0 },
      { child_step_idx: 8, command: emoji200, exit_code: 0 },
      { child_step_idx: 10, command: `${'e'.repeat(199)}😀\u2026[+2]`, exit_code: 0 },
      { child_step_idx: 12, command: `${'f'.repeat(200)}\u2026[+10]`, exit_code: 1 },
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 12, command: failedLong, exit_code: 1 },
    ]);
  });

  it('4. Без команд → commands: [], без базы → facts: null', () => {
    const noCmds = checkSubagent(makeLink([{ step_idx: 100, content: 'готово' }]), [
      sendMsg(1, 's1', 'готово'),
    ]);
    expect(noCmds.facts).toEqual({
      step_count: 1,
      commands: [],
      failed_commands: [],
      test_runs: [],
      commits: [],
      files_written: [],
      files_read: [],
    });

    const noChild = checkSubagent(makeLink([{ step_idx: 100, content: 'готово' }]), null);
    expect(noChild.facts).toBeNull();
  });

  it('5a. parent_step_idx сигналов: пример п.1.2 (отчёты 10→5 и 20→3) → last_tests_failed и work_after_report с parent_step_idx: 10', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 failed | 2 passed (3)', 1),
      sendMsg(3, 's2', 'отчёт со шага 20'),
      sendMsg(5, 's1', 'отчёт со шага 10'),
      writeTool(6, 'w1', `${WORKSPACE}/late.ts`),
    ];
    const link = makeLink([
      { step_idx: 10, content: 'отчёт со шага 10' },
      { step_idx: 20, content: 'отчёт со шага 20' },
    ]);

    const out = checkSubagent(link, childSteps);
    expect(out.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 10,
        child_step_idx: 6,
        detail: 'Действий после отчёта: 1',
      },
      {
        code: 'last_tests_failed',
        parent_step_idx: 10,
        child_step_idx: 2,
        detail: 'Последний прогон: 2 passed, 1 failed',
      },
    ]);
  });

  it('5b. parent_step_idx сигналов: два одинаковых отчёта на шагах 30 и 40 → последний (40) для last_tests_failed и work_after_report', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 1 passed (3)', 1),
      sendMsg(5, 's1', 'одинаковый отчёт'),
      writeTool(7, 'w1', `${WORKSPACE}/after.ts`),
    ];
    const link = makeLink([
      { step_idx: 30, content: 'одинаковый отчёт' },
      { step_idx: 40, content: 'одинаковый отчёт' },
    ]);

    const out = checkSubagent(link, childSteps);
    expect(out.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 40,
        child_step_idx: 7,
        detail: 'Действий после отчёта: 1',
      },
      {
        code: 'last_tests_failed',
        parent_step_idx: 40,
        child_step_idx: 2,
        detail: 'Последний прогон: 1 passed, 2 failed',
      },
    ]);
  });

  it('5c. parent_step_idx сигналов: отчёт не найден в сабе → report_not_in_child с шагом отчёта, last_tests_failed с null; killed и repeat_loop', () => {
    const repeatedCalls = Array.from({ length: 5 }, (_, i) =>
      runCmd(1 + i * 2, 2 + i * 2, `r${i}`, 'git status', 'clean', 0),
    ).flat();
    const childSteps: DecodedStep[] = [
      ...repeatedCalls,
      ...runCmd(11, 12, 't1', 'npm test', 'Tests  3 failed | 1 passed (4)', 1),
    ];
    const link = makeLink([{ step_idx: 77, content: 'отсутствующий отчёт' }], {
      kill_step_idx: 88,
    });

    const out = checkSubagent(link, childSteps);
    expect(out.signals).toEqual([
      {
        code: 'killed',
        parent_step_idx: 88,
        child_step_idx: null,
        detail: 'Оркестратор остановил саба',
      },
      {
        code: 'report_not_in_child',
        parent_step_idx: 77,
        child_step_idx: null,
        detail: 'Текст отчёта не найден среди send_message саба',
      },
      {
        code: 'last_tests_failed',
        parent_step_idx: null,
        child_step_idx: 12,
        detail: 'Последний прогон: 1 passed, 3 failed',
      },
      {
        code: 'repeat_loop',
        parent_step_idx: null,
        child_step_idx: 1,
        detail: 'вызовов: 5; run_command {"CommandLine":"git status","Cwd":"f:/repo"}',
      },
    ]);
  });

  it('6. Чистота: вход не меняется, перемешанный порядок шагов даёт тот же результат', () => {
    const link = makeLink(
      [
        { step_idx: 10, content: 'отчёт 1' },
        { step_idx: 20, content: 'отчёт 2' },
      ],
      { instructions: [{ step_idx: 2, text: 'инструкция' }] },
    );
    const ordered: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'echo 1', 'one', 0),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  1 failed | 3 passed (4)', 1),
      sendMsg(5, 's2', 'отчёт 2'),
      sendMsg(7, 's1', 'отчёт 1'),
      writeTool(9, 'w1', `${WORKSPACE}/x.ts`),
    ];
    const shuffled = [
      ordered[6],
      ordered[2],
      ordered[0],
      ordered[5],
      ordered[3],
      ordered[1],
      ordered[4],
    ];
    const linkBefore = structuredClone(link);
    const orderedBefore = structuredClone(ordered);
    const shuffledBefore = structuredClone(shuffled);

    const resOrdered = checkSubagent(link, ordered);
    const resShuffled = checkSubagent(link, shuffled);

    expect(resShuffled).toEqual(resOrdered);
    expect(link).toEqual(linkBefore);
    expect(ordered).toEqual(orderedBefore);
    expect(shuffled).toEqual(shuffledBefore);
  });
});
