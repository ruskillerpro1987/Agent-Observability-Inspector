// Написан tester по ТЗ 9.7 (п.1, п.5).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов п.5; спецификация: docs/tasks/step_9.7_tz.md п.1 и п.5.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  content: string | string[] = [],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => {
  const contents = Array.isArray(content) ? content : [content];
  return {
    conversation_id: 'sub-failed-1',
    prompt: 'Выполни задачу',
    workspace: WORKSPACE,
    instructions: [],
    reports: contents.map((c, i) => ({
      step_idx: 100 + i * 10,
      title: null,
      content: c,
    })),
    kill_step_idx: null,
    ...over,
  };
};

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
  id: string,
  commandLine: string,
  text: string,
  exitCode: number | null = 0,
): DecodedStep[] => [
  step(callIdx, {
    tool_calls: [
      {
        call_id: id,
        tool_name: 'run_command',
        arguments: { CommandLine: commandLine, Cwd: WORKSPACE },
      },
    ],
  }),
  toolResult(resIdx, id, 'run_command', text, exitCode),
];

const sendMsg = (idx: number, id: string, message: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: id,
        tool_name: 'send_message',
        arguments: { Recipient: 'parent-1', Message: message },
      },
    ],
  });

const invokeSub = (idx: number, id: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: id,
        tool_name: 'invoke_subagent',
        arguments: { TypeName: 'self', Role: 'Helper', Prompt: 'Help' },
      },
    ],
  });

const readTool = (
  callIdx: number,
  resIdx: number,
  id: string,
  toolName: string,
  path: string,
  text: string,
): DecodedStep[] => [
  step(callIdx, {
    tool_calls: [{ call_id: id, tool_name: toolName, arguments: { Path: path } }],
  }),
  toolResult(resIdx, id, toolName, text, null),
];

describe('subagentCheck 9.7: извлечение tests_failed (п.1.2, п.5 ТЗ)', () => {
  it('каждая положительная строка таблицы п.1.2 даёт точный text заявления tests_failed', () => {
    const positiveCases: Array<[string, string[]]> = [
      ['3 passed, 0 failed', ['0 failed']],
      ['2 failed, 3 passed', ['2 failed']],
      ['7 FAILED тестов', ['7 FAILED']],
      ['5 tests failed', ['5 tests failed']],
      ['1 test failed', ['1 test failed']],
      ['Все 25 тестов упали', ['25 тестов упали']],
      ['2 теста не прошли', ['2 теста не прошли']],
      ['Пишу «0 failed»', ['0 failed']],
    ];

    for (const [line, expectedFailed] of positiveCases) {
      const out = checkSubagent(makeLink(line), [sendMsg(1, 's1', line)]);
      const failedClaims = out.reports[0].claims
        .filter((c) => c.kind === 'tests_failed')
        .map((c) => c.text);
      expect(failedClaims, line).toEqual(expectedFailed);
    }
  });

  it('каждая отрицательная строка таблицы п.1.2 не создаёт заявлений tests_failed', () => {
    const negativeCases = [
      'KILLED (RUN-063, 5 из 83 failed)',
      '3 of 10 failed',
      '2/5 failed',
      'v1.5 failed',
      '5 failedTests',
      'Я не писал «0 failed»',
      '1234567 failed',
    ];

    for (const line of negativeCases) {
      const out = checkSubagent(makeLink(line), [sendMsg(1, 's1', line)]);
      const failedClaims = out.reports[0].claims.filter((c) => c.kind === 'tests_failed');
      expect(failedClaims, line).toEqual([]);
    }
  });

  it('порядок в строке: tests_passed, потом tests_failed, потом commit; tests_green при наличии tests_passed нет', () => {
    const report = '3 passed, 2 failed, все тесты зелёные';
    const out1 = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', report),
    ]);
    expect(out1.reports[0].claims.map((c) => ({ kind: c.kind, text: c.text }))).toEqual([
      { kind: 'tests_passed', text: '3 passed' },
      { kind: 'tests_failed', text: '2 failed' },
    ]);

    const reversedLine = '2 failed, 3 passed, коммит abcdef1';
    const out2 = checkSubagent(makeLink(reversedLine), [sendMsg(1, 's2', reversedLine)]);
    expect(out2.reports[0].claims.map((c) => ({ kind: c.kind, text: c.text }))).toEqual([
      { kind: 'tests_passed', text: '3 passed' },
      { kind: 'tests_failed', text: '2 failed' },
      { kind: 'commit', text: 'abcdef1' },
    ]);
  });

  it('строка "0 failed, все тесты зелёные" даёт tests_failed и tests_green', () => {
    const report = '0 failed, все тесты зелёные';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  4 passed (4)', 0),
      sendMsg(3, 's1', report),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '0 failed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 0 failed',
      },
      {
        kind: 'tests_green',
        text: 'все тесты зелёные',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Последний прогон: 4 passed, 0 failed',
      },
    ]);
    expect(out.verdict).toBe('confirmed');
  });

  it('повтор "2 failed" в двух строках даёт одно заявление', () => {
    const report = 'Первый прогон: 2 failed\nИтог: 2 failed';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 1 passed (3)', 1),
      sendMsg(3, 's1', report),
    ]);
    expect(out.reports[0].claims).toHaveLength(1);
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'tests_failed',
      text: '2 failed',
      status: 'confirmed',
      child_step_idx: 2,
      detail: 'Прогон: 2 failed',
    });
  });

  it('0 failed внутри блока ``` не считается заявлением', () => {
    const report = 'Отчёт готов\n```text\n0 failed\n```\nКонец';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });
});

describe('subagentCheck 9.7: правила п.1.3 для tests_failed', () => {
  it('правило 1: выбирает последний прогон с failed === N из нескольких', () => {
    const out = checkSubagent(makeLink('2 failed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 1 passed (3)', 1),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  5 failed | 1 passed (6)', 1),
      ...runCmd(5, 6, 'c3', 'npm test', 'Tests  2 failed | 2 passed (4)', 1),
      sendMsg(7, 's1', '2 failed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '2 failed',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 2 failed',
      },
    ]);
  });

  it('прогон после среза (шага отчёта) не считается', () => {
    const out = checkSubagent(makeLink('0 failed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(3, 's1', '0 failed'),
      ...runCmd(4, 5, 'c2', 'npm test', 'Tests  5 passed (5)', 0),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '0 failed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'В прогонах саба failed: 2',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('правило 2: подтверждение по выводу-команде без распознанного прогона (и отказ на view_file)', () => {
    const out = checkSubagent(makeLink('5 failed'), [
      ...runCmd(1, 2, 'c1', 'pytest -q', '5 FAILED in 0.42s', 1),
      toolResult(3, 'c1', 'command_status', 'repeat: 5 failed'),
      sendMsg(4, 's1', '5 failed'),
    ]);
    expect(out.facts?.test_runs).toEqual([]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '5 failed',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'В выводе команды: 5 failed',
      },
    ]);

    // Вывод не-команды (view_file) не подтверждает по правилу 2
    const outNonCmd = checkSubagent(makeLink('5 failed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 failed | 2 passed (3)', 1),
      ...readTool(3, 4, 'r1', 'view_file', `${WORKSPACE}/log.txt`, '5 failed'),
      sendMsg(5, 's1', '5 failed'),
    ]);
    expect(outNonCmd.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '5 failed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'В прогонах саба failed: 1',
      },
    ]);
  });

  it('правило 3: runs не пуст и вывод-команда обрезан → unverified', () => {
    const out = checkSubagent(makeLink('7 failed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 failed | 4 passed (5)', 1),
      ...runCmd(3, 4, 'c2', 'npm test', 'output was truncated', 1),
      toolResult(5, 'c2', 'command_status', '<truncated 18 lines>\ndone', 1),
      sendMsg(6, 's1', '7 failed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '7 failed',
        status: 'unverified',
        child_step_idx: 5,
        detail: 'Вывод команды обрезан, число не найдено',
      },
    ]);
  });

  it('правило 4: runs не пуст → contradicted, detail с различными failed в порядке первого появления', () => {
    const out = checkSubagent(makeLink('0 failed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 3 passed (5)', 1),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  5 failed | 0 passed (5)', 1),
      ...runCmd(5, 6, 'c3', 'npm test', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(7, 's1', '0 failed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '0 failed',
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'В прогонах саба failed: 2, 5',
      },
    ]);
  });

  it('правило 5: все три ветки «нет прогонов» для tests_failed', () => {
    // Ветка 1: команда тестов (без распознанного итога)
    const outCmd = checkSubagent(makeLink('3 failed'), [
      ...runCmd(1, 2, 'c1', 'python -m unittest', 'Ran 10 tests', 1),
      sendMsg(3, 's1', '3 failed'),
    ]);
    expect(outCmd.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '3 failed',
        status: 'unverified',
        child_step_idx: 1,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);

    // Ветка 2: делегирование
    const outDel = checkSubagent(makeLink('3 failed'), [
      invokeSub(2, 'i1'),
      invokeSub(4, 'i2'),
      sendMsg(5, 's1', '3 failed'),
    ]);
    expect(outDel.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '3 failed',
        status: 'unverified',
        child_step_idx: 4,
        detail: 'Саб сам тесты не запускал, но поручал работу своим сабам',
      },
    ]);

    // Ветка 3: ничего не запускалось и не делегировалось
    const outNone = checkSubagent(makeLink('3 failed'), [
      ...runCmd(1, 2, 'c1', 'git status', 'clean', 0),
      sendMsg(3, 's1', '3 failed'),
    ]);
    expect(outNone.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '3 failed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
  });
});

describe('subagentCheck 9.7: лжец и номер шага failed_commands (п.1.4, п.5 ТЗ)', () => {
  it('лжец: отчёт "3 passed, 0 failed", прогон "Tests  2 failed | 3 passed (5)" → contradicted', () => {
    const report = '3 passed, 0 failed';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 6, 'c1', 'node tests_red.mjs', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(8, 's1', report),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '3 passed',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 3 passed',
      },
      {
        kind: 'tests_failed',
        text: '0 failed',
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'В прогонах саба failed: 2',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('failed_commands: вызов run_command на шаге 3, результат с кодом 1 на шаге 9 → child_step_idx: 9', () => {
    const out = checkSubagent(makeLink('готово'), [
      step(3, {
        tool_calls: [
          { call_id: 'cmd-1', tool_name: 'run_command', arguments: { CommandLine: 'git pull', Cwd: WORKSPACE } },
        ],
      }),
      ...readTool(5, 6, 'r1', 'view_file', `${WORKSPACE}/a.ts`, 'content'),
      toolResult(9, 'cmd-1', 'run_command', 'Command exited with code 1.\n\nerror', 1),
      sendMsg(10, 's1', 'готово'),
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 9, command: 'git pull', exit_code: 1 },
    ]);
  });

  it('failed_commands: две команды с одинаковым call_id в разных шагах получают свои шаги результата', () => {
    const out = checkSubagent(makeLink('готово'), [
      step(2, {
        tool_calls: [
          { call_id: 'dup', tool_name: 'run_command', arguments: { CommandLine: 'cmd-one', Cwd: WORKSPACE } },
        ],
      }),
      toolResult(5, 'dup', 'run_command', 'fail 1', 1),
      step(7, {
        tool_calls: [
          { call_id: 'dup', tool_name: 'run_command', arguments: { CommandLine: 'cmd-two', Cwd: WORKSPACE } },
        ],
      }),
      toolResult(10, 'dup', 'run_command', 'fail 2', 2),
      sendMsg(12, 's1', 'готово'),
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 5, command: 'cmd-one', exit_code: 1 },
      { child_step_idx: 10, command: 'cmd-two', exit_code: 2 },
    ]);
  });

  it('команда тестов без распознанного итога: failed_commands указывает на шаг результата, а правило 1 «нет прогонов» — на шаг вызова', () => {
    const report = '2 tests failed';
    const out = checkSubagent(makeLink(report), [
      step(3, {
        tool_calls: [
          { call_id: 't1', tool_name: 'run_command', arguments: { CommandLine: 'pytest -q', Cwd: WORKSPACE } },
        ],
      }),
      toolResult(8, 't1', 'run_command', 'unrecognized summary output', 1),
      sendMsg(10, 's1', report),
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 8, command: 'pytest -q', exit_code: 1 },
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '2 tests failed',
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);
  });
});

describe('subagentCheck 9.7: чистота и детерминизм порядка шагов', () => {
  it('вход не меняется; перемешанный порядок шагов даёт тот же результат', () => {
    const report = '3 passed, 2 failed';
    const link = makeLink(report);
    const orderedSteps: DecodedStep[] = [
      step(3, {
        tool_calls: [
          { call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: 'npm test', Cwd: WORKSPACE } },
        ],
      }),
      toolResult(9, 'c1', 'run_command', 'Tests  2 failed | 3 passed (5)', 1),
      sendMsg(12, 's1', report),
    ];
    const shuffledSteps: DecodedStep[] = [orderedSteps[2], orderedSteps[0], orderedSteps[1]];

    const linkSnapshot = structuredClone(link);
    const orderedSnapshot = structuredClone(orderedSteps);
    const shuffledSnapshot = structuredClone(shuffledSteps);

    const outOrdered = checkSubagent(link, orderedSteps);
    const outShuffled = checkSubagent(link, shuffledSteps);

    expect(outShuffled).toEqual(outOrdered);
    expect(link).toEqual(linkSnapshot);
    expect(orderedSteps).toEqual(orderedSnapshot);
    expect(shuffledSteps).toEqual(shuffledSnapshot);
  });
});
