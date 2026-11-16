// Написан tester по ТЗ 9.15 (п.5)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для тестов reports[].content; спецификация: docs/tasks/step_9.15_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }>,
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-reportcontent-1',
  prompt: 'Выполни задачу и отчитайся',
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

const runCmd = (
  callIdx: number,
  resIdx: number,
  id: string,
  commandLine: string,
  text: string,
  exitCode: number | null = 0,
): DecodedStep[] => [
  toolStep(callIdx, id, 'run_command', { CommandLine: commandLine, Cwd: WORKSPACE }),
  step(resIdx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: id,
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  }),
];

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  toolStep(idx, callId, 'send_message', { Recipient: 'orch-1', Message: message });

describe('subagentCheck: reports[].content (шаг 9.15, п.5)', () => {
  it('1. Текст как есть: пробелы и переводы строк сохраняются, child_step_idx — шаг send_message', () => {
    const reportText = '  готово\n3 passed  \n';
    const out = checkSubagent(makeLink([{ step_idx: 20, content: reportText }]), [
      ...runCmd(1, 2, 'c1', 'npm test', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', reportText),
    ]);

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 3,
        content: '  готово\n3 passed  \n',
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

  it('2. Без базы: тот же отчёт при childSteps === null → content с пробелами, child_step_idx: null, заявление unverified, вердикт no_child', () => {
    const reportText = '  готово\n3 passed  \n';
    const out = checkSubagent(makeLink([{ step_idx: 20, content: reportText }]), null);

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: null,
        content: '  готово\n3 passed  \n',
        claims: [
          {
            kind: 'tests_passed',
            text: '3 passed',
            status: 'unverified',
            child_step_idx: null,
            detail: 'База саба не найдена',
          },
        ],
      },
    ]);
    expect(out.verdict).toBe('no_child');
  });

  it('3. Без базы и без заявлений: отчёт «готово, задание выполнено» при childSteps === null', () => {
    const out = checkSubagent(
      makeLink([{ step_idx: 20, content: 'готово, задание выполнено' }]),
      null,
    );

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: null,
        content: 'готово, задание выполнено',
        claims: [],
      },
    ]);
    expect(out.verdict).toBe('no_child');
  });

  it('4. Два отчёта: порядок 12, 30 и порядок 30, 12 сохраняют порядок связки и свой content у каждого', () => {
    const childSteps: DecodedStep[] = [
      sendMsg(2, 's1', 'первый'),
      ...runCmd(3, 4, 'c1', 'npm test', 'Tests  3 passed (3)', 0),
      sendMsg(5, 's2', 'второй, 3 passed'),
    ];
    const r12 = { step_idx: 12, content: 'первый' };
    const r30 = { step_idx: 30, content: 'второй, 3 passed' };

    const expected12 = {
      parent_step_idx: 12,
      child_step_idx: 2,
      content: 'первый',
      claims: [],
    };
    const expected30 = {
      parent_step_idx: 30,
      child_step_idx: 5,
      content: 'второй, 3 passed',
      claims: [
        {
          kind: 'tests_passed' as const,
          text: '3 passed',
          status: 'confirmed' as const,
          child_step_idx: 4,
          detail: 'Прогон: 3 passed',
        },
      ],
    };

    const forward = checkSubagent(makeLink([r12, r30]), childSteps);
    expect(forward.reports).toEqual([expected12, expected30]);

    const reversed = checkSubagent(makeLink([r30, r12]), childSteps);
    expect(reversed.reports).toEqual([expected30, expected12]);
  });

  it('5. Отчёт не найден в сессии саба: send_message «другой текст», отчёт 20 «готово» → child_step_idx: null и content сохраняется', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      sendMsg(4, 's1', 'другой текст'),
    ]);

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: null,
        content: 'готово',
        claims: [],
      },
    ]);
  });

  it('6. Блок кода и цитата не вырезаются из content, при этом claims: []', () => {
    const reportText = 'итог:\n```\n5 passed\n```\nне буду писать «2 failed»';
    const out = checkSubagent(makeLink([{ step_idx: 20, content: reportText }]), [
      sendMsg(2, 's1', reportText),
    ]);

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 2,
        content: reportText,
        claims: [],
      },
    ]);
  });

  it('7. Длинный текст (5000 кодовых точек с кириллицей и эмодзи) не обрезается', () => {
    const longText = 'я😀'.repeat(2500);
    const out = checkSubagent(makeLink([{ step_idx: 20, content: longText }]), [
      sendMsg(2, 's1', longText),
    ]);

    expect(out.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 2,
        content: longText,
        claims: [],
      },
    ]);
    expect(Array.from(out.reports[0].content).length).toBe(5000);
    expect(out.reports[0].content).not.toContain('\u2026[+');
  });

  it('8. Порядок ключей reports[0] ровно parent_step_idx, child_step_idx, content, claims с базой и без базы', () => {
    const link = makeLink([{ step_idx: 20, content: 'готово' }]);

    const withChild = checkSubagent(link, [sendMsg(2, 's1', 'готово')]);
    expect(withChild.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: 2,
        content: 'готово',
        claims: [],
      },
    ]);
    expect(Object.keys(withChild.reports[0])).toEqual([
      'parent_step_idx',
      'child_step_idx',
      'content',
      'claims',
    ]);

    const withoutChild = checkSubagent(link, null);
    expect(withoutChild.reports).toEqual([
      {
        parent_step_idx: 20,
        child_step_idx: null,
        content: 'готово',
        claims: [],
      },
    ]);
    expect(Object.keys(withoutChild.reports[0])).toEqual([
      'parent_step_idx',
      'child_step_idx',
      'content',
      'claims',
    ]);
  });
});
