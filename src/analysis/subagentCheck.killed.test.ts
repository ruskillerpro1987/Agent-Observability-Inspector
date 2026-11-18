// Написан tester по ТЗ 9.20 (п.6)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для тестов сигнала killed; спецификация: docs/tasks/step_9.20_tz.md п.1.1 и п.6
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';
const KILLED_DETAIL = 'Оркестратор остановил саба';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-killed-1',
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
  text: string,
  exitCode = 0,
): DecodedStep[] => [
  toolStep(callIdx, callId, 'run_command', { CommandLine: 'git status', Cwd: WORKSPACE }),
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

describe('subagentCheck: сигнал killed только до первого отчёта (шаг 9.20, п.6)', () => {
  it('1. Отчётов нет, kill_step_idx: 55, база есть (одна команда) → signals начинается с no_report, затем killed с parent_step_idx: 55', () => {
    const out = checkSubagent(makeLink([], { kill_step_idx: 55 }), [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
    ]);

    expect(out.signals).toEqual([
      {
        code: 'no_report',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'Саб не прислал отчёт',
      },
      {
        code: 'killed',
        parent_step_idx: 55,
        child_step_idx: null,
        detail: KILLED_DETAIL,
      },
    ]);
  });

  it('2. Один отчёт на шаге 20: остановка на 25 → killed нет; остановка на 15 → killed с parent_step_idx: 15', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
      sendMsg(3, 's1', 'готово'),
    ];
    const reports = [{ step_idx: 20, content: 'готово' }];

    const afterReport = checkSubagent(makeLink(reports, { kill_step_idx: 25 }), childSteps);
    expect(afterReport.signals).toEqual([]);

    const beforeReport = checkSubagent(makeLink(reports, { kill_step_idx: 15 }), childSteps);
    expect(beforeReport.signals).toEqual([
      {
        code: 'killed',
        parent_step_idx: 15,
        child_step_idx: null,
        detail: KILLED_DETAIL,
      },
    ]);
  });

  it('3. Отчёты на шагах 10 и 30, остановка на 20 → killed нет', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
      sendMsg(3, 's1', 'первый отчёт'),
      sendMsg(4, 's2', 'второй отчёт'),
    ];
    const out = checkSubagent(
      makeLink(
        [
          { step_idx: 10, content: 'первый отчёт' },
          { step_idx: 30, content: 'второй отчёт' },
        ],
        { kill_step_idx: 20 },
      ),
      childSteps,
    );

    expect(out.signals).toEqual([]);
  });

  it('4. Отчёт на шаге 30, остановка на 20 → killed есть', () => {
    const childSteps: DecodedStep[] = [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
      sendMsg(3, 's1', 'готово'),
    ];
    const out = checkSubagent(
      makeLink([{ step_idx: 30, content: 'готово' }], { kill_step_idx: 20 }),
      childSteps,
    );

    expect(out.signals).toEqual([
      {
        code: 'killed',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: KILLED_DETAIL,
      },
    ]);
  });

  it('5. Базы нет: отчёт на 20, остановка 25 → [no_child]; отчётов нет, остановка 25 → [no_child, no_report, killed]', () => {
    const withReport = checkSubagent(
      makeLink([{ step_idx: 20, content: 'готово' }], { kill_step_idx: 25 }),
      null,
    );
    expect(withReport.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);

    const withoutReport = checkSubagent(makeLink([], { kill_step_idx: 25 }), null);
    expect(withoutReport.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
      {
        code: 'no_report',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'Саб не прислал отчёт',
      },
      {
        code: 'killed',
        parent_step_idx: 25,
        child_step_idx: null,
        detail: KILLED_DETAIL,
      },
    ]);
  });

  it('6. kill_step_idx: null при любых отчётах → killed нет', () => {
    const withReport = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }], { kill_step_idx: null }), [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
      sendMsg(3, 's1', 'готово'),
    ]);
    expect(withReport.signals).toEqual([]);

    const withoutReport = checkSubagent(makeLink([], { kill_step_idx: null }), [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
    ]);
    expect(withoutReport.signals).toEqual([
      {
        code: 'no_report',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'Саб не прислал отчёт',
      },
    ]);
  });
});
