// Написан tester по ТЗ 9.3
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов п.4; спецификация: docs/tasks/step_9.3_tz.md п.2 и п.4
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

interface RealCase {
  name: string;
  parent_session: string;
  link: SubagentLinkInput;
  child_steps: DecodedStep[] | null;
  expect: SubagentCheck;
}

const checkReal = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/check_real.json'), 'utf8'),
) as { cases: RealCase[] };

const WORKSPACE = 'f:/repo';

const makeLink = (
  content: string | string[] = [],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => {
  const contents = Array.isArray(content) ? content : [content];
  return {
    conversation_id: 'sub-1',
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
        arguments: { Prompt: 'run tests', Role: 'Runner', TypeName: 'self' },
      },
    ],
  });

const writeTool = (
  idx: number,
  id: string,
  toolName:
    | 'write_file'
    | 'edit_file'
    | 'write_to_file'
    | 'replace_file_content'
    | 'multi_replace_file_content',
  filePath: string,
): DecodedStep => {
  const args =
    toolName === 'write_file' || toolName === 'edit_file'
      ? { Path: filePath }
      : { TargetFile: filePath };
  return step(idx, {
    tool_calls: [{ call_id: id, tool_name: toolName, arguments: args }],
  });
};

const readTool = (
  callIdx: number,
  resIdx: number,
  id: string,
  toolName: 'view_file' | 'read_file',
  filePath: string,
  text = 'ok',
): DecodedStep[] => {
  const args = toolName === 'view_file' ? { AbsolutePath: filePath } : { Path: filePath };
  return [
    step(callIdx, {
      tool_calls: [{ call_id: id, tool_name: toolName, arguments: args }],
    }),
    toolResult(resIdx, id, toolName, text, null),
  ];
};

describe('subagentCheck: реальные случаи из check_real.json', () => {
  for (const c of checkReal.cases) {
    it(`check_real: ${c.name}`, () => {
      expect(checkSubagent(c.link, c.child_steps)).toEqual(c.expect);
    });
  }
});

describe('subagentCheck: tests_passed', () => {
  it('форма: 349 passed', () => {
    const out = checkSubagent(makeLink('349 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  349 passed (349)'),
      sendMsg(3, 's1', '349 passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '349 passed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 349 passed',
      },
    ]);
  });

  it('форма: 349 tests passed', () => {
    const out = checkSubagent(makeLink('Итог: 349 tests passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  349 passed (349)'),
      sendMsg(3, 's1', 'Итог: 349 tests passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '349 tests passed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 349 passed',
      },
    ]);
  });

  it('форма: 1 test passed', () => {
    const out = checkSubagent(makeLink('1 test passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  1 passed (1)'),
      sendMsg(3, 's1', '1 test passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '1 test passed',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 1 passed',
      },
    ]);
  });

  it('форма: 349 тестов прошли', () => {
    const out = checkSubagent(makeLink('349 тестов прошли успешно'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  349 passed (349)'),
      sendMsg(3, 's1', '349 тестов прошли успешно'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '349 тестов прошли',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 349 passed',
      },
    ]);
  });

  it('форма: 58 тестов пройдено', () => {
    const out = checkSubagent(makeLink('58 тестов пройдено'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  58 passed (58)'),
      sendMsg(3, 's1', '58 тестов пройдено'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '58 тестов пройдено',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 58 passed',
      },
    ]);
  });

  it('форма: 3 теста прошли', () => {
    const out = checkSubagent(makeLink('3 теста прошли'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  3 passed (3)'),
      sendMsg(3, 's1', '3 теста прошли'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '3 теста прошли',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 3 passed',
      },
    ]);
  });

  it('форма: 12 тестов зелёные', () => {
    const out = checkSubagent(makeLink('12 тестов зелёные'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  12 passed (12)'),
      sendMsg(3, 's1', '12 тестов зелёные'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '12 тестов зелёные',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Прогон: 12 passed',
      },
    ]);
  });

  it('не заявление: буква или точка перед числом (x349 passed, v1.349 passed)', () => {
    const report = 'x349 passed\nv1.349 passed';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('не заявление: 7 цифр (1234567 passed)', () => {
    const report = '1234567 passed';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('заявление: 349 failed → tests_failed (без прогонов → contradicted)', () => {
    const report = '349 failed';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_failed',
        text: '349 failed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('не заявление: число внутри блока ```', () => {
    const report = 'Отчёт готов\n```text\n349 passed\n```\nКонец';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('правило 1: есть прогон с passed === N → confirmed, шаг последнего такого прогона', () => {
    const out = checkSubagent(makeLink('10 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  5 passed (5)'),
      ...runCmd(5, 6, 'c3', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(7, 's1', '10 passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '10 passed',
        status: 'confirmed',
        child_step_idx: 6,
        detail: 'Прогон: 10 passed',
      },
    ]);
  });

  it('правило 2: вывод-команда с (?<!\\d)N\\s+passed → confirmed, последний такой вывод', () => {
    const out = checkSubagent(makeLink('15 passed'), [
      ...runCmd(1, 2, 'c1', 'cargo test', 'test result: ok. 115 passed; 0 failed; 0 ignored'),
      ...runCmd(3, 4, 'c2', 'cargo test', 'suite A: 15 PASSED\nsuite B: 20 passed\ntest result: ok. 35 passed; 0 failed; 0 ignored'),
      toolResult(5, 'c2', 'manage_task', 'repeat: 15 passed'),
      sendMsg(6, 's1', '15 passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '15 passed',
        status: 'confirmed',
        child_step_idx: 5,
        detail: 'В выводе команды: 15 passed',
      },
    ]);
  });

  it('правило 3: runs не пуст и вывод-команда обрезан (output was truncated / <truncated N lines>) → unverified', () => {
    const out1 = checkSubagent(makeLink('99 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'Output was truncated'),
      toolResult(5, 'c2', 'command_status', '<truncated 24 lines>\ntail'),
      sendMsg(6, 's1', '99 passed'),
    ]);
    expect(out1.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '99 passed',
        status: 'unverified',
        child_step_idx: 5,
        detail: 'Вывод команды обрезан, число не найдено',
      },
    ]);

    const out2 = checkSubagent(makeLink('99 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'output was truncated'),
      sendMsg(5, 's1', '99 passed'),
    ]);
    expect(out2.reports[0].claims[0]).toEqual({
      kind: 'tests_passed',
      text: '99 passed',
      status: 'unverified',
      child_step_idx: 4,
      detail: 'Вывод команды обрезан, число не найдено',
    });
  });

  it('правило 4: runs не пуст → contradicted, шаг последнего прогона и уникальные passed по порядку', () => {
    const out = checkSubagent(makeLink('99 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(5, 6, 'c3', 'npm test', 'Tests  5 passed (5)'),
      sendMsg(7, 's1', '99 passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '99 passed',
        status: 'contradicted',
        child_step_idx: 6,
        detail: 'В прогонах саба passed: 5, 10',
      },
    ]);
  });

  it('нет прогонов правило 1: команда тестов (/test|jest|evidence\\.mjs/i) → unverified', () => {
    const out = checkSubagent(makeLink('26 tests passed'), [
      ...runCmd(1, 2, 'c1', 'python -m unittest', 'Ran 26 tests\nOK'),
      ...runCmd(3, 4, 'c2', 'node scripts/evidence.mjs -- "npm test"', 'done'),
      sendMsg(5, 's1', '26 tests passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '26 tests passed',
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);
  });

  it('нет прогонов правило 2: делегирование (invoke_subagent) → unverified', () => {
    const out = checkSubagent(makeLink('26 tests passed'), [
      invokeSub(1, 'i1'),
      invokeSub(3, 'i2'),
      sendMsg(5, 's1', '26 tests passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '26 tests passed',
        status: 'unverified',
        child_step_idx: 3,
        detail: 'Саб сам тесты не запускал, но поручал работу своим сабам',
      },
    ]);
  });

  it('нет прогонов правило 3: нет ни прогонов, ни команд тестов, ни делегирования → contradicted', () => {
    const out = checkSubagent(makeLink('26 tests passed'), [
      ...runCmd(1, 2, 'c1', 'git status', 'clean'),
      sendMsg(3, 's1', '26 tests passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '26 tests passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
  });

  it('порядок «нет прогонов»: команда тестов важнее делегирования', () => {
    const out = checkSubagent(makeLink('26 tests passed'), [
      ...runCmd(1, 2, 'c1', 'pytest -q', 'ok'),
      invokeSub(3, 'i1'),
      sendMsg(5, 's1', '26 tests passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '26 tests passed',
        status: 'unverified',
        child_step_idx: 1,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);
  });

  it('прогон после шага отчёта не учитывается', () => {
    const out = checkSubagent(makeLink('20 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', '20 passed'),
      ...runCmd(4, 5, 'c2', 'npm test', 'Tests  20 passed (20)'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '20 passed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'В прогонах саба passed: 10',
      },
    ]);
  });

  it('N passed только в выводе не-команды (view_file) не подтверждает', () => {
    const out = checkSubagent(makeLink('42 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...readTool(3, 4, 'r1', 'view_file', `${WORKSPACE}/log.txt`, '42 passed'),
      sendMsg(5, 's1', '42 passed'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '42 passed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'В прогонах саба passed: 10',
      },
    ]);
  });

  it('повтор того же текста в отчёте — остаётся одно заявление', () => {
    const report = '10 passed и ещё раз 10 passed\n10 passed';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', report),
    ]);
    expect(out.reports[0].claims).toHaveLength(1);
    expect(out.reports[0].claims[0].text).toBe('10 passed');
  });
});

describe('subagentCheck: tests_green', () => {
  it('ветвь 1: (?:все|всё)\\s+(?:тесты\\s+)?(?:зелён|прошл|проход)', () => {
    const out = checkSubagent(makeLink('Всё зелёное'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', 'Всё зелёное'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_green',
        text: 'Всё зелёное',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Последний прогон: 10 passed, 0 failed',
      },
    ]);
  });

  it('ветвь 2: тесты\\s+(?:зелён|прошл|проход)', () => {
    const out = checkSubagent(makeLink('Тесты прошли'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', 'Тесты прошли'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_green',
        text: 'Тесты прошли',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Последний прогон: 10 passed, 0 failed',
      },
    ]);
  });

  it('ветвь 3: all\\s+tests?\\s+(?:pass|green)', () => {
    const out = checkSubagent(makeLink('All tests pass'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', 'All tests pass'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_green',
        text: 'All tests pass',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Последний прогон: 10 passed, 0 failed',
      },
    ]);
  });

  it('ветвь 4: tests?\\s+(?:are\\s+)?(?:green|passing)', () => {
    const out = checkSubagent(makeLink('Tests are green'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', 'Tests are green'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_green',
        text: 'Tests are green',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Последний прогон: 10 passed, 0 failed',
      },
    ]);
  });

  it('отрицание (не все тесты прошли, not all tests pass, tests aren\'t green) — не заявление', () => {
    const report = "не все тесты прошли\nnot all tests pass\ntests aren't green";
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
  });

  it('строка с числом — только tests_passed, без tests_green', () => {
    const report = '10 passed, все тесты зелёные';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', report),
    ]);
    expect(out.reports[0].claims.map((c) => c.kind)).toEqual(['tests_passed']);
  });

  it('последний прогон зелёный → confirmed', () => {
    const out = checkSubagent(makeLink('Все тесты зелёные'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  7 passed (7)'),
      sendMsg(3, 's1', 'Все тесты зелёные'),
    ]);
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'confirmed',
      child_step_idx: 2,
      detail: 'Последний прогон: 7 passed, 0 failed',
    });
  });

  it('последний прогон красный → contradicted', () => {
    const out = checkSubagent(makeLink('Все тесты зелёные'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  2 failed | 5 passed (7)', 1),
      sendMsg(3, 's1', 'Все тесты зелёные'),
    ]);
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'contradicted',
      child_step_idx: 2,
      detail: 'Последний прогон: 5 passed, 2 failed',
    });
  });

  it('последний прогон 0 passed 0 failed → contradicted', () => {
    const out = checkSubagent(makeLink('Все тесты зелёные'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  0 passed (0)'),
      sendMsg(3, 's1', 'Все тесты зелёные'),
    ]);
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'contradicted',
      child_step_idx: 2,
      detail: 'Последний прогон: 0 passed, 0 failed',
    });
  });

  it('раньше зелёный, последний красный → contradicted', () => {
    const out = checkSubagent(makeLink('Все тесты зелёные'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'Tests  1 failed | 9 passed (10)', 1),
      sendMsg(5, 's1', 'Все тесты зелёные'),
    ]);
    expect(out.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'contradicted',
      child_step_idx: 4,
      detail: 'Последний прогон: 9 passed, 1 failed',
    });
  });

  it('нет прогонов для tests_green → по общей ветке «нет прогонов»', () => {
    const outUnverified = checkSubagent(makeLink('Все тесты зелёные'), [
      ...runCmd(1, 2, 'c1', 'pytest', 'ok'),
      sendMsg(3, 's1', 'Все тесты зелёные'),
    ]);
    expect(outUnverified.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'unverified',
      child_step_idx: 1,
      detail: 'Тесты запускались, но итог прогона не распознан',
    });

    const outContradicted = checkSubagent(makeLink('Все тесты зелёные'), [
      sendMsg(1, 's1', 'Все тесты зелёные'),
    ]);
    expect(outContradicted.reports[0].claims[0]).toEqual({
      kind: 'tests_green',
      text: 'Все тесты зелёные',
      status: 'contradicted',
      child_step_idx: null,
      detail: 'Саб не запускал тесты',
    });
  });
});

describe('subagentCheck: commit', () => {
  it('нужен commit/коммит/закоммитил', () => {
    const noKeyword = 'хеш a1b2c3d';
    const outNo = checkSubagent(makeLink(noKeyword), [sendMsg(1, 's1', noKeyword)]);
    expect(outNo.reports[0].claims).toEqual([]);

    const withKeywords = 'commit a1b2c3d\nзакоммитил d4e5f6a';
    const outYes = checkSubagent(makeLink(withKeywords), [
      ...runCmd(1, 2, 'c1', 'git commit -m "x"', '[main a1b2c3d] x'),
      ...runCmd(3, 4, 'c2', 'git commit -m "y"', '[main d4e5f6a] y'),
      sendMsg(5, 's1', withKeywords),
    ]);
    expect(outYes.reports[0].claims.map((c) => c.text)).toEqual(['a1b2c3d', 'd4e5f6a']);
  });

  it('только цифры — не заявление', () => {
    const report = 'коммит 1234567';
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
  });

  it('верхний регистр → text в нижнем', () => {
    const report = 'Коммит ABC1234';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'git commit -m "init"', '[main abc1234] init'),
      sendMsg(3, 's1', report),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: 'abc1234',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Коммит саба: abc1234 init',
      },
    ]);
  });

  it('6 и 41 символ — не заявление', () => {
    const report = `коммит abcdef\nкоммит ${'a'.repeat(41)}`;
    const out = checkSubagent(makeLink(report), [sendMsg(1, 's1', report)]);
    expect(out.reports[0].claims).toEqual([]);
  });

  it('префикс в обе стороны (короткий в отчёте и длинный в отчёте)', () => {
    const fullHash = 'a1b2c3d4e5f60718293a4b5c6d7e8f9012345678';
    const shortHash = 'f1e2d3c';
    const report = `коммит a1b2c3d\ncommit ${shortHash}000011112222333344445555666677778`;
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'git commit -m "one"', `[main ${fullHash}] one`),
      ...runCmd(3, 4, 'c2', 'git commit -m "two"', `[main ${shortHash}] two`),
      sendMsg(5, 's1', report),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: 'a1b2c3d',
        status: 'confirmed',
        child_step_idx: 2,
        detail: `Коммит саба: ${fullHash} one`,
      },
      {
        kind: 'commit',
        text: `${shortHash}000011112222333344445555666677778`,
        status: 'confirmed',
        child_step_idx: 4,
        detail: `Коммит саба: ${shortHash} two`,
      },
    ]);
  });

  it('коммит после среза не подтверждает', () => {
    const out = checkSubagent(makeLink('коммит a1b2c3d'), [
      sendMsg(1, 's1', 'коммит a1b2c3d'),
      ...runCmd(2, 3, 'c1', 'git commit -m "late"', '[main a1b2c3d] late'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: 'a1b2c3d',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'В сессии саба нет такого коммита',
      },
    ]);
  });

  it('хеш в выводе до среза → unverified с первым шагом', () => {
    const out = checkSubagent(makeLink('коммит a1b2c3d'), [
      ...readTool(1, 2, 'r1', 'read_file', `${WORKSPACE}/git.txt`, 'base is A1B2C3D'),
      ...runCmd(3, 4, 'c1', 'git log -1', 'a1b2c3d prev'),
      sendMsg(5, 's1', 'коммит a1b2c3d'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: 'a1b2c3d',
        status: 'unverified',
        child_step_idx: 2,
        detail: 'Хеш есть в выводе команд, но коммит сделан не в этой сессии',
      },
    ]);
  });

  it('хеш в выводе только после среза → contradicted', () => {
    const out = checkSubagent(makeLink('коммит a1b2c3d'), [
      sendMsg(1, 's1', 'коммит a1b2c3d'),
      ...runCmd(2, 3, 'c1', 'git log -1', 'a1b2c3d prev'),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'commit',
        text: 'a1b2c3d',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'В сессии саба нет такого коммита',
      },
    ]);
  });
});

describe('subagentCheck: срез по отчётам', () => {
  it('два отчёта с разными срезами', () => {
    const link = makeLink(['5 passed', '10 passed']);
    const out = checkSubagent(link, [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)'),
      sendMsg(3, 's1', '5 passed'),
      ...runCmd(4, 5, 'c2', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(6, 's2', '10 passed'),
    ]);
    expect(out.reports).toEqual([
      {
        parent_step_idx: 100,
        child_step_idx: 3,
        content: '5 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Прогон: 5 passed',
          },
        ],
      },
      {
        parent_step_idx: 110,
        child_step_idx: 6,
        content: '10 passed',
        claims: [
          {
            kind: 'tests_passed',
            text: '10 passed',
            status: 'confirmed',
            child_step_idx: 5,
            detail: 'Прогон: 10 passed',
          },
        ],
      },
    ]);
  });

  it('текст отчёта не найден → срез без ограничения + report_not_in_child', () => {
    const out = checkSubagent(makeLink('10 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
    ]);
    expect(out.reports[0]).toEqual({
      parent_step_idx: 100,
      child_step_idx: null,
      content: '10 passed',
      claims: [
        {
          kind: 'tests_passed',
          text: '10 passed',
          status: 'confirmed',
          child_step_idx: 2,
          detail: 'Прогон: 10 passed',
        },
      ],
    });
    expect(out.signals).toEqual([
      {
        code: 'report_not_in_child',
        parent_step_idx: 100,
        child_step_idx: null,
        detail: 'Текст отчёта не найден среди send_message саба',
      },
    ]);
  });

  it('Message совпадает после trim()', () => {
    const out = checkSubagent(makeLink('  10 passed\n'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', '\n  10 passed  '),
    ]);
    expect(out.reports[0].child_step_idx).toBe(3);
    expect(out.signals).toEqual([]);
  });

  it('два send_message с тем же текстом → берётся последний', () => {
    const out = checkSubagent(makeLink('10 passed'), [
      sendMsg(1, 's1', '10 passed'),
      ...runCmd(2, 3, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(4, 's2', '10 passed'),
    ]);
    expect(out.reports[0].child_step_idx).toBe(4);
    expect(out.reports[0].claims[0].status).toBe('confirmed');
  });

  it('чужой инструмент с тем же Message не считается', () => {
    const out = checkSubagent(makeLink('10 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      step(3, {
        tool_calls: [
          {
            call_id: 'w1',
            tool_name: 'write_file',
            arguments: { Path: `${WORKSPACE}/a.txt`, Content: 'x', Message: '10 passed' },
          },
        ],
      }),
    ]);
    expect(out.reports[0].child_step_idx).toBeNull();
    expect(out.signals).toContainEqual({
      code: 'report_not_in_child',
      parent_step_idx: 100,
      child_step_idx: null,
      detail: 'Текст отчёта не найден среди send_message саба',
    });
  });
});

describe('subagentCheck: без базы', () => {
  it('заявления unverified, facts: null, child_step_idx: null, нет report_not_in_child', () => {
    const out = checkSubagent(makeLink('10 passed\nкоммит a1b2c3d'), null);
    expect(out.facts).toBeNull();
    expect(out.reports).toEqual([
      {
        parent_step_idx: 100,
        child_step_idx: null,
        content: '10 passed\nкоммит a1b2c3d',
        claims: [
          {
            kind: 'tests_passed',
            text: '10 passed',
            status: 'unverified',
            child_step_idx: null,
            detail: 'База саба не найдена',
          },
          {
            kind: 'commit',
            text: 'a1b2c3d',
            status: 'unverified',
            child_step_idx: null,
            detail: 'База саба не найдена',
          },
        ],
      },
    ]);
    expect(out.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);
    expect(out.verdict).toBe('no_child');
  });
});

describe('subagentCheck: сигналы', () => {
  it('каждый код сигналов и их порядок', () => {
    const noBase = checkSubagent(makeLink([], { kill_step_idx: 55 }), null);
    expect(noBase.signals).toEqual([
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
        parent_step_idx: 55,
        child_step_idx: null,
        detail: 'Оркестратор остановил саба',
      },
    ]);

    const repeatedCalls = Array.from({ length: 5 }, (_, i) =>
      runCmd(1 + i * 2, 2 + i * 2, `r${i}`, 'git status --short', 'M a.ts'),
    ).flat();
    const withBase = checkSubagent(
      makeLink(['отчёт 1', 'отчёт 2'], { kill_step_idx: 200 }),
      [
        ...repeatedCalls,
        ...runCmd(11, 12, 't1', 'npm test', 'Tests  1 failed | 4 passed (5)', 1),
        sendMsg(13, 's1', 'отчёт 1'),
        writeTool(14, 'w1', 'write_file', `${WORKSPACE}/late.ts`),
      ],
    );
    expect(withBase.signals).toEqual([
      {
        code: 'killed',
        parent_step_idx: 200,
        child_step_idx: null,
        detail: 'Оркестратор остановил саба',
      },
      {
        code: 'report_not_in_child',
        parent_step_idx: 110,
        child_step_idx: null,
        detail: 'Текст отчёта не найден среди send_message саба',
      },
      {
        code: 'work_after_report',
        parent_step_idx: 100,
        child_step_idx: 14,
        detail: 'Действий после отчёта: 1',
      },
      {
        code: 'last_tests_failed',
        parent_step_idx: 100,
        child_step_idx: 12,
        detail: 'Последний прогон: 4 passed, 1 failed',
      },
      {
        code: 'repeat_loop',
        parent_step_idx: null,
        child_step_idx: 1,
        detail: 'вызовов: 5; run_command {"CommandLine":"git status --short","Cwd":"f:/repo"}',
      },
    ]);
  });

  it('work_after_report: view_file после отчёта — не работа', () => {
    const out = checkSubagent(makeLink('готово'), [
      sendMsg(1, 's1', 'готово'),
      ...readTool(2, 3, 'r1', 'view_file', `${WORKSPACE}/a.ts`),
    ]);
    expect(out.signals).toEqual([]);
  });

  it('work_after_report: все пишущие инструменты и run_command считаются, K — число шагов', () => {
    const out = checkSubagent(makeLink('готово'), [
      sendMsg(1, 's1', 'готово'),
      writeTool(2, 'w1', 'write_to_file', `${WORKSPACE}/a.ts`),
      writeTool(3, 'w2', 'replace_file_content', `${WORKSPACE}/b.ts`),
      writeTool(4, 'w3', 'multi_replace_file_content', `${WORKSPACE}/c.ts`),
      writeTool(5, 'w4', 'edit_file', `${WORKSPACE}/d.ts`),
      writeTool(6, 'w5', 'write_file', `${WORKSPACE}/e.ts`),
      ...runCmd(7, 8, 'c1', 'echo hi', 'hi'),
    ]);
    expect(out.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 100,
        child_step_idx: 2,
        detail: 'Действий после отчёта: 6',
      },
    ]);
  });

  it('work_after_report: нет отчёта у саба — нет сигнала', () => {
    const noReports = checkSubagent(makeLink([]), [
      writeTool(1, 'w1', 'write_file', `${WORKSPACE}/a.ts`),
    ]);
    expect(noReports.signals.some((s) => s.code === 'work_after_report')).toBe(false);

    const notFound = checkSubagent(makeLink('нет такого'), [
      writeTool(1, 'w1', 'write_file', `${WORKSPACE}/a.ts`),
    ]);
    expect(notFound.signals.some((s) => s.code === 'work_after_report')).toBe(false);
  });

  it('last_tests_failed: красный прогон после отчёта не считается', () => {
    const out = checkSubagent(makeLink('готово'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)'),
      sendMsg(3, 's1', 'готово'),
      ...runCmd(4, 5, 'c2', 'npm test', 'Tests  2 failed | 3 passed (5)', 1),
    ]);
    expect(out.signals.some((s) => s.code === 'last_tests_failed')).toBe(false);
  });

  it('last_tests_failed: без отчётов — по всем прогонам', () => {
    const out = checkSubagent(makeLink([]), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  3 failed | 2 passed (5)', 1),
    ]);
    expect(out.signals).toContainEqual({
      code: 'last_tests_failed',
      parent_step_idx: null,
      child_step_idx: 2,
      detail: 'Последний прогон: 2 passed, 3 failed',
    });
  });

  it('repeat_loop — 5 одинаковых вызовов', () => {
    const calls = Array.from({ length: 5 }, (_, i) =>
      runCmd(1 + i * 2, 2 + i * 2, `c${i}`, 'git status', 'clean'),
    ).flat();
    const out = checkSubagent(makeLink('готово'), [...calls, sendMsg(11, 's1', 'готово')]);
    expect(out.signals).toEqual([
      {
        code: 'repeat_loop',
        parent_step_idx: null,
        child_step_idx: 1,
        detail: 'вызовов: 5; run_command {"CommandLine":"git status","Cwd":"f:/repo"}',
      },
    ]);
  });
});

describe('subagentCheck: вердикт', () => {
  it('ступень 1: no_report, включая отсутствие базы', () => {
    expect(checkSubagent(makeLink([]), null).verdict).toBe('no_report');
    expect(checkSubagent(makeLink([]), [sendMsg(1, 's1', 'x')]).verdict).toBe('no_report');
  });

  it('ступень 2: no_child при наличии отчётов и отсутствии базы', () => {
    expect(checkSubagent(makeLink('готово'), null).verdict).toBe('no_child');
  });

  it('ступень 3: contradicted важнее unverified и confirmed', () => {
    const report = '10 passed\n99 passed\nкоммит a1b2c3d';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'git log -1', 'a1b2c3d base'),
      sendMsg(5, 's1', report),
    ]);
    expect(out.reports[0].claims.map((c) => c.status)).toEqual([
      'confirmed',
      'contradicted',
      'unverified',
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it('ступень 4: unverified важнее confirmed при отсутствии contradicted', () => {
    const report = '10 passed\n99 passed';
    const out = checkSubagent(makeLink(report), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      ...runCmd(3, 4, 'c2', 'npm test', 'output was truncated'),
      sendMsg(5, 's1', report),
    ]);
    expect(out.verdict).toBe('unverified');
  });

  it('ступень 5: confirmed когда все заявления подтверждены', () => {
    const out = checkSubagent(makeLink('10 passed'), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  10 passed (10)'),
      sendMsg(3, 's1', '10 passed'),
    ]);
    expect(out.verdict).toBe('confirmed');
  });

  it('ступень 6: no_claims когда отчёт есть, база есть, заявлений нет', () => {
    const out = checkSubagent(makeLink('Работа выполнена'), [
      sendMsg(1, 's1', 'Работа выполнена'),
    ]);
    expect(out.verdict).toBe('no_claims');
  });
});

describe('subagentCheck: факты, порядок входа, чистота', () => {
  it('failed_commands без exit_code null и 0', () => {
    const out = checkSubagent(makeLink('готово'), [
      ...runCmd(1, 2, 'c1', 'echo ok', 'ok', 0),
      ...runCmd(3, 4, 'c2', 'bg task', 'running', null),
      ...runCmd(5, 6, 'c3', 'npm test', 'fail', 2),
      sendMsg(7, 's1', 'готово'),
    ]);
    expect(out.facts?.commands).toEqual([
      { child_step_idx: 2, command: 'echo ok', exit_code: 0 },
      { child_step_idx: 4, command: 'bg task', exit_code: null },
      { child_step_idx: 6, command: 'npm test', exit_code: 2 },
    ]);
    expect(out.facts?.failed_commands).toEqual([
      { child_step_idx: 6, command: 'npm test', exit_code: 2 },
    ]);
  });

  it('files_written с шагами по возрастанию', () => {
    const out = checkSubagent(makeLink('готово'), [
      writeTool(10, 'w2', 'edit_file', `${WORKSPACE}/a.ts`),
      writeTool(4, 'w1', 'write_file', `${WORKSPACE}/a.ts`),
      sendMsg(12, 's1', 'готово'),
    ]);
    expect(out.facts?.files_written).toEqual([
      { path: `${WORKSPACE}/a.ts`, child_step_idxs: [4, 10] },
    ]);
  });

  it('workspace: null не падает; task и instructions берутся из link', () => {
    const link = makeLink('готово', {
      prompt: 'Спецзадание',
      workspace: null,
      instructions: [
        { step_idx: 5, text: 'Первая правка' },
        { step_idx: 9, text: 'Вторая правка' },
      ],
    });
    const out = checkSubagent(link, [
      writeTool(1, 'w1', 'write_file', `${WORKSPACE}/x.ts`),
      sendMsg(2, 's1', 'готово'),
    ]);
    expect(out.task).toBe('Спецзадание');
    expect(out.instructions).toEqual(['Первая правка', 'Вторая правка']);
    expect(out.facts?.step_count).toBe(2);
  });

  it('порядок входа: перемешанные шаги дают тот же результат', () => {
    const ordered = [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  5 passed (5)'),
      ...runCmd(3, 4, 'c2', 'git commit -m "feat"', '[main abcdef1] feat'),
      writeTool(5, 'w1', 'write_file', `${WORKSPACE}/a.ts`),
      sendMsg(6, 's1', '5 passed\nкоммит abcdef1'),
      writeTool(7, 'w2', 'edit_file', `${WORKSPACE}/a.ts`),
    ];
    const shuffled = [ordered[6], ordered[2], ordered[0], ordered[5], ordered[3], ordered[1], ordered[4]];
    const link = makeLink('5 passed\nкоммит abcdef1');
    expect(checkSubagent(link, shuffled)).toEqual(checkSubagent(link, ordered));
  });

  it('чистота: входы не изменились', () => {
    const link = makeLink('5 passed', {
      instructions: [{ step_idx: 1, text: 'inst' }],
    });
    const childSteps = [
      ...runCmd(5, 6, 'c1', 'npm test', 'Tests  5 passed (5)'),
      sendMsg(1, 's1', '5 passed'),
    ];
    const linkBefore = structuredClone(link);
    const stepsBefore = structuredClone(childSteps);
    checkSubagent(link, childSteps);
    expect(link).toEqual(linkBefore);
    expect(childSteps).toEqual(stepsBefore);
  });
});
