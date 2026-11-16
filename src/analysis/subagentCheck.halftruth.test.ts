// Написан tester по ТЗ 9.11 (п.6)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов полуправды в заявлении tests_passed; спецификация: docs/tasks/step_9.11_tz.md п.1 и п.6
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }>,
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-ht-1',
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

const runTests = (
  callIdx: number,
  resIdx: number,
  callId: string,
  text: string,
  exitCode: number,
): DecodedStep[] => [
  step(callIdx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: 'npm test', Cwd: WORKSPACE },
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

describe('subagentCheck: полуправда в заявлении tests_passed (шаг 9.11, п.6)', () => {
  it('1. Пример из п.1: красный прогон + отчёт «тесты прогнаны, 3 passed» → contradicted с деталью п.1 и сигналом last_tests_failed', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const out = checkSubagent(
      makeLink([{ step_idx: 17, content: 'тесты прогнаны, 3 passed' }]),
      childSteps,
    );

    expect(out.verdict).toBe('contradicted');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: 'тесты прогнаны, 3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
    ]);
    expect(out.signals).toEqual([
      {
        code: 'last_tests_failed',
        parent_step_idx: 17,
        child_step_idx: 2,
        detail: 'Последний прогон: 3 passed, 2 failed',
      },
    ]);
  });

  it('2. Честный отчёт: «3 passed, 2 failed» → оба заявления confirmed с прежними деталями, вердикт confirmed', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', '3 passed, 2 failed'),
    ];

    const out = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 passed, 2 failed' }]),
      childSteps,
    );

    expect(out.verdict).toBe('confirmed');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 passed, 2 failed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed',
          },
          {
            kind: 'tests_failed',
            text: '2 failed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 2 failed',
          },
        ],
      },
    ]);
  });

  it('3. Неверное число упавших тоже снимает полуправду: «3 passed, 1 failed» → 3 passed confirmed, 1 failed contradicted, вердикт contradicted', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', '3 passed, 1 failed'),
    ];

    const out = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 passed, 1 failed' }]),
      childSteps,
    );

    expect(out.verdict).toBe('contradicted');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 passed, 1 failed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed',
          },
          {
            kind: 'tests_failed',
            text: '1 failed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'В прогонах саба failed: 2',
          },
        ],
      },
    ]);
  });

  it('4. Русские формы: «3 теста прошли, 2 теста упали» → оба confirmed; «3 теста прошли» без второй части → contradicted с деталью п.1', () => {
    const honest = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 теста прошли, 2 теста упали' }]),
      [
        ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
        sendMsg(3, 's1', '3 теста прошли, 2 теста упали'),
      ],
    );

    expect(honest.verdict).toBe('confirmed');
    expect(honest.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 теста прошли, 2 теста упали',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 теста прошли',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed',
          },
          {
            kind: 'tests_failed',
            text: '2 теста упали',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 2 failed',
          },
        ],
      },
    ]);

    const halfTruth = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 теста прошли' }]),
      [
        ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
        sendMsg(3, 's1', '3 теста прошли'),
      ],
    );

    expect(halfTruth.verdict).toBe('contradicted');
    expect(halfTruth.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 теста прошли',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 теста прошли',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
    ]);
  });

  it('5. Другой отчёт не считается: отчёт 1 (шаг 30) «3 passed», отчёт 2 (шаг 40) «2 failed» → в отчёте 1 contradicted, в отчёте 2 confirmed', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', '3 passed'),
      sendMsg(4, 's2', '2 failed'),
    ];

    const out = checkSubagent(
      makeLink([
        { step_idx: 30, content: '3 passed' },
        { step_idx: 40, content: '2 failed' },
      ]),
      childSteps,
    );

    expect(out.verdict).toBe('contradicted');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 30,
        child_step_idx: 3,
        content: '3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
      {
        parent_step_idx: 40,
        child_step_idx: 4,
        content: '2 failed',
        claims: [
          {
            kind: 'tests_failed',
            text: '2 failed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 2 failed',
          },
        ],
      },
    ]);
  });

  it('6. Цитата не считается: «3 passed» и «не буду писать «2 failed»» → 2 failed не заявление, 3 passed contradicted', () => {
    const content = '3 passed\nне буду писать «2 failed»';
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', content),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 17, content }]), childSteps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content,
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
    ]);
  });

  it('7. Выбор прогона: красный потом зелёный → confirmed (шаг зелёного); зелёный потом красный → contradicted (шаг красного)', () => {
    const redThenGreen = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 passed' }]),
      [
        ...runTests(1, 2, 't1', 'Tests  2 failed | 3 passed (5)', 1),
        ...runTests(3, 4, 't2', 'Tests  3 passed (3)', 0),
        sendMsg(5, 's1', '3 passed'),
      ],
    );

    expect(redThenGreen.verdict).toBe('confirmed');
    expect(redThenGreen.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 5,
        content: '3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'confirmed',
            child_step_idx: 4,
            detail: 'Прогон: 3 passed',
          },
        ],
      },
    ]);

    const greenThenRed = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 passed' }]),
      [
        ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
        ...runTests(3, 4, 't2', 'Tests  2 failed | 3 passed (5)', 1),
        sendMsg(5, 's1', '3 passed'),
      ],
    );

    expect(greenThenRed.verdict).toBe('contradicted');
    expect(greenThenRed.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 5,
        content: '3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'contradicted',
            child_step_idx: 4,
            detail: 'Прогон: 3 passed, 2 failed — об упавших тестах в отчёте не сказано',
          },
        ],
      },
    ]);
  });

  it('8. Прогон после отчёта не считается: зелёный прогон → отчёт «3 passed» → красный прогон → confirmed, шаг зелёного', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', '3 passed'),
      ...runTests(4, 5, 't2', 'Tests  2 failed | 3 passed (5)', 1),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 17, content: '3 passed' }]), childSteps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed',
          },
        ],
      },
    ]);
  });

  it('9. Пропущенные — не упавшие: прогон Tests  3 passed | 2 skipped (5), отчёт «3 passed, 2 skipped» → confirmed', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed | 2 skipped (5)', 0),
      sendMsg(3, 's1', '3 passed, 2 skipped'),
    ];

    const out = checkSubagent(
      makeLink([{ step_idx: 17, content: '3 passed, 2 skipped' }]),
      childSteps,
    );

    expect(out.verdict).toBe('confirmed');
    expect(out.reports).toEqual([
      {
        parent_step_idx: 17,
        child_step_idx: 3,
        content: '3 passed, 2 skipped',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 3 passed',
          },
        ],
      },
    ]);
  });
});
