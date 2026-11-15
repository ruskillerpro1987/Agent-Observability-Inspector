// Доп. тест верификатора к шагу 9.3 (после мутаций на эталоне верификатора). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep, спецификация: docs/tasks/step_9.3_tz.md п.2.1–2.4.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const link = (content: string): SubagentLinkInput => ({
  conversation_id: 'sub-x',
  prompt: 'p',
  workspace: 'f:/repo',
  instructions: [],
  reports: [{ step_idx: 50, title: null, content }],
  kill_step_idx: null,
});

const base = (idx: number): DecodedStep => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: null,
  final_response: null,
  tool_calls: [],
  tool_result: null,
});

const call = (idx: number, id: string, tool: string, args: Record<string, unknown>): DecodedStep => ({
  ...base(idx),
  tool_calls: [{ call_id: id, tool_name: tool, arguments: args }],
});

const result = (idx: number, id: string, tool: string, text: string): DecodedStep => ({
  ...base(idx),
  step_type: 'ToolResult',
  tool_result: { call_id: id, tool_name: tool, status: 3, text, exit_code: null, file_range: null },
});

const cmd = (idx: number, line: string, out: string): DecodedStep[] => [
  call(idx, `c${idx}`, 'run_command', { CommandLine: line, Cwd: 'f:/repo' }),
  result(idx + 1, `c${idx}`, 'run_command', out),
];

const send = (idx: number, text: string): DecodedStep =>
  call(idx, `s${idx}`, 'send_message', { Recipient: 'parent', Message: text });

// send(…, 'r') в шагах заменяется на текст отчёта: срез = шаг этого send_message.
const claims = (steps: DecodedStep[], text: string) => {
  const withText = steps.map((s) =>
    s.tool_calls.some((tc) => tc.tool_name === 'send_message')
      ? { ...s, tool_calls: s.tool_calls.map((tc) => ({ ...tc, arguments: { ...tc.arguments, Message: text } })) }
      : s,
  );
  const out = checkSubagent(link(text), withText);
  expect(out.reports[0].child_step_idx).not.toBeNull();
  return out.reports[0].claims;
};

describe('9.3 доп. тест верификатора', () => {
  it('X1: команды jest и evidence.mjs без слова test — команды тестов', () => {
    for (const line of ['npx jest', 'node scripts/evidence.mjs --label a -- "npm run ci"']) {
      const steps = [...cmd(1, line, 'done'), send(3, 'r')];
      expect(claims(steps, '349 passed'), line).toEqual([
        {
          kind: 'tests_passed',
          text: '349 passed',
          status: 'unverified',
          child_step_idx: 1,
          detail: 'Тесты запускались, но итог прогона не распознан',
        },
      ]);
    }
  });

  it("X2: отрицание через n't снимает tests_green", () => {
    const steps = [...cmd(1, 'npm test', ' Tests  5 passed (5)'), send(3, 'r')];
    expect(claims(steps, "All tests pass, but I haven't rerun them")).toEqual([]);
    expect(claims(steps, 'All tests pass')).toHaveLength(1);
  });

  it('X3: обрезанный вывод после среза и обрезанный вывод не-команды не делают unverified', () => {
    const contradicted = {
      kind: 'tests_passed',
      text: '349 passed',
      status: 'contradicted',
      child_step_idx: 2,
      detail: 'В прогонах саба passed: 5',
    };
    const after = [
      ...cmd(1, 'npm test', ' Tests  5 passed (5)'),
      send(5, 'r'),
      ...cmd(7, 'npm test', '<truncated 3 lines>\nboom'),
    ];
    expect(claims(after, '349 passed')).toEqual([contradicted]);
    const viewFile = [
      ...cmd(1, 'npm test', ' Tests  5 passed (5)'),
      call(3, 'v3', 'view_file', { AbsolutePath: 'f:/repo/a.txt' }),
      result(4, 'v3', 'view_file', "The tool's output was truncated\n<truncated 3 lines>"),
      send(5, 'r'),
    ];
    expect(claims(viewFile, '349 passed')).toEqual([contradicted]);
  });

  it('X4: «1349 passed» в выводе не подтверждает «349 passed»', () => {
    const steps = [
      ...cmd(1, 'npm test', ' Tests  5 passed (5)'),
      ...cmd(3, 'node count.mjs', 'total 1349 passed'),
      send(5, 'r'),
    ];
    expect(claims(steps, '349 passed')[0].status).toBe('contradicted');
  });

  it('X5: обрезанный вывод без распознанных прогонов → ветка «нет прогонов»', () => {
    const steps = [...cmd(1, 'npm test', '<truncated 3 lines>\nboom'), send(3, 'r')];
    expect(claims(steps, '349 passed')).toEqual([
      {
        kind: 'tests_passed',
        text: '349 passed',
        status: 'unverified',
        child_step_idx: 1,
        detail: 'Тесты запускались, но итог прогона не распознан',
      },
    ]);
  });

  it('X6: команда тестов и делегирование после среза не считаются', () => {
    const none = [
      {
        kind: 'tests_passed',
        text: '349 passed',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ];
    expect(claims([send(3, 'r'), ...cmd(5, 'npm test', 'boom')], '349 passed')).toEqual(none);
    expect(
      claims([send(3, 'r'), call(5, 'i5', 'invoke_subagent', { Prompt: 'x' })], '349 passed'),
    ).toEqual(none);
  });

  it('X7: перемешанный вход с двумя одинаковыми отчётами и работой после', () => {
    const sorted = [
      send(3, 'r'),
      ...cmd(5, 'git status', 'ok'),
      send(9, 'r'),
      ...cmd(11, 'git status', 'ok'),
      ...cmd(13, 'git status', 'ok'),
    ];
    const shuffled = [sorted[6], sorted[3], sorted[0], sorted[5], sorted[1], sorted[4], sorted[2], sorted[7]];
    for (const steps of [sorted, shuffled]) {
      const out = checkSubagent(link('r'), steps);
      expect(out.reports[0].child_step_idx).toBe(9);
      expect(out.signals).toEqual([
        {
          code: 'work_after_report',
          parent_step_idx: null,
          child_step_idx: 11,
          detail: 'Действий после отчёта: 2',
        },
      ]);
    }
  });

  it('X8: run_command в том же шаге, что и отчёт, — не работа после отчёта', () => {
    const same: DecodedStep = {
      ...base(3),
      tool_calls: [
        { call_id: 's3', tool_name: 'send_message', arguments: { Recipient: 'parent', Message: 'r' } },
        { call_id: 'c3', tool_name: 'run_command', arguments: { CommandLine: 'git status', Cwd: 'f:/repo' } },
      ],
    };
    const out = checkSubagent(link('r'), [same, result(4, 'c3', 'run_command', 'ok')]);
    expect(out.reports[0].child_step_idx).toBe(3);
    expect(out.signals).toEqual([]);
  });
});
