// Написан tester по ТЗ 9.14 (п.5)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для тестов child_step_idx у сигнала no_actions; спецификация: docs/tasks/step_9.14_tz.md п.1.2 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';
const NO_ACTIONS_DETAIL =
  'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов';
const REPORT_NOT_IN_CHILD_DETAIL = 'Текст отчёта не найден среди send_message саба';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-noactions-child-1',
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

describe('subagentCheck: child_step_idx у сигнала no_actions (шаг 9.14, п.5)', () => {
  it('11. Шаг отчёта: шаг 1 с мыслями без вызовов, шаг 4 send_message «готово», отчёт на шаге 20 → child_step_idx: 4', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      step(1, { thoughts: 'обдумываю ответ без инструментов' }),
      sendMsg(4, 's1', 'готово'),
    ]);

    expect(out.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 4,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });

  it('12. Два найденных отчёта: «первый» на 2→12 и «второй» на 5→30 в обоих порядках отчётов → parent_step_idx: 30, child_step_idx: 5', () => {
    const childSteps: DecodedStep[] = [
      sendMsg(2, 's1', 'первый'),
      sendMsg(5, 's2', 'второй'),
    ];
    const r12 = { step_idx: 12, content: 'первый' };
    const r30 = { step_idx: 30, content: 'второй' };
    const expectedSignals = [
      {
        code: 'no_actions',
        parent_step_idx: 30,
        child_step_idx: 5,
        detail: NO_ACTIONS_DETAIL,
      },
    ];

    expect(checkSubagent(makeLink([r12, r30]), childSteps).signals).toEqual(expectedSignals);
    expect(checkSubagent(makeLink([r30, r12]), childSteps).signals).toEqual(expectedSignals);
  });

  it('13. Последний отчёт не найден: в сабе только «первый» на 2, в связке 12 «первый» и 30 «второй» → report_not_in_child (30) и no_actions (30, 2)', () => {
    const out = checkSubagent(
      makeLink([
        { step_idx: 12, content: 'первый' },
        { step_idx: 30, content: 'второй, которого нет в сессии' },
      ]),
      [sendMsg(2, 's1', 'первый')],
    );

    expect(out.signals).toEqual([
      {
        code: 'report_not_in_child',
        parent_step_idx: 30,
        child_step_idx: null,
        detail: REPORT_NOT_IN_CHILD_DETAIL,
      },
      {
        code: 'no_actions',
        parent_step_idx: 30,
        child_step_idx: 2,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });

  it('14. Ни один отчёт не найден: в сабе «другой текст» на 3, отчёт 20 «готово» → report_not_in_child (20) и no_actions (20, null)', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      sendMsg(3, 's1', 'другой текст'),
    ]);

    expect(out.signals).toEqual([
      {
        code: 'report_not_in_child',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: REPORT_NOT_IN_CHILD_DETAIL,
      },
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });
});
