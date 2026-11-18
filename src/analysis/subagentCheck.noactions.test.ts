// Написан tester по ТЗ 9.13 (п.6)
// Правка верификатора 9.14: child_step_idx у no_actions — шаг send_message последнего отчёта, найденного в сессии саба
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для тестов сигнала no_actions; спецификация: docs/tasks/step_9.13_tz.md п.1 и п.6
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';
const NO_ACTIONS_DETAIL =
  'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-noactions-1',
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

describe('subagentCheck: сигнал no_actions (шаг 9.13, п.6)', () => {
  it('1. Только отчёт: один send_message, отчёт на шаге 20 → сигнал no_actions с parent_step_idx: 20 и verdict: no_claims', () => {
    const out = checkSubagent(
      makeLink([{ step_idx: 20, content: 'готово, задание выполнено' }]),
      [sendMsg(1, 's1', 'готово, задание выполнено')],
    );

    expect(out.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 1,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
    expect(out.verdict).toBe('no_claims');
  });

  it('2. Чтение — работа: view_file, read_file, list_dir, grep_search, find_by_name перед send_message → signals: []', () => {
    const viewOut = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      toolStep(1, 't1', 'view_file', { AbsolutePath: `${WORKSPACE}/README.md` }),
      sendMsg(2, 's1', 'готово'),
    ]);
    expect(viewOut.signals).toEqual([]);

    const otherReadTools: Array<[string, Record<string, unknown>]> = [
      ['read_file', { Path: `${WORKSPACE}/README.md` }],
      ['list_dir', { DirectoryPath: WORKSPACE }],
      ['grep_search', { SearchPath: WORKSPACE, Query: 'checkSubagent' }],
      ['find_by_name', { SearchDirectory: WORKSPACE, Pattern: '*.ts' }],
    ];
    for (const [toolName, args] of otherReadTools) {
      const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
        toolStep(1, 't1', toolName, args),
        sendMsg(2, 's1', 'готово'),
      ]);
      expect(out.signals, toolName).toEqual([]);
    }
  });

  it('3. Команда — работа: run_command с результатом, потом send_message → no_actions нет', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      ...runCmd(1, 2, 'c1', 'nothing to commit', 0),
      sendMsg(3, 's1', 'готово'),
    ]);
    expect(out.signals).toEqual([]);
  });

  it('4. Запись — работа: write_to_file, потом send_message → no_actions нет', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      toolStep(1, 'w1', 'write_to_file', { TargetFile: `${WORKSPACE}/src/a.ts` }),
      sendMsg(2, 's1', 'готово'),
    ]);
    expect(out.signals).toEqual([]);
  });

  it('5. Делегирование и прочие инструменты: invoke_subagent, generate_image, some_new_tool → no_actions нет', () => {
    const tools: Array<[string, Record<string, unknown>]> = [
      ['invoke_subagent', { Role: 'Worker', Prompt: 'Сделай часть работы' }],
      ['generate_image', { Prompt: 'Схема архитектуры' }],
      ['some_new_tool', { input: 'value' }],
    ];
    for (const [toolName, args] of tools) {
      const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
        toolStep(1, 't1', toolName, args),
        sendMsg(2, 's1', 'готово'),
      ]);
      expect(out.signals, toolName).toEqual([]);
    }
  });

  it('6. Нет отчёта: связка без отчётов, в сессии только шаг без вызовов → ровно [no_report], без no_actions', () => {
    const out = checkSubagent(makeLink([]), [step(1, { thoughts: 'думаю над задачей' })]);
    expect(out.signals).toEqual([
      {
        code: 'no_report',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'Саб не прислал отчёт',
      },
    ]);
  });

  it('7. Нет базы: childSteps === null, отчёт есть → ровно [no_child], без no_actions', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), null);
    expect(out.signals).toEqual([
      {
        code: 'no_child',
        parent_step_idx: null,
        child_step_idx: null,
        detail: 'База саба не найдена',
      },
    ]);
  });

  it('8. Пустая сессия: база есть, шагов 0, отчёт есть → ровно [report_not_in_child, no_actions], verdict: no_claims', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), []);
    expect(out.signals).toEqual([
      {
        code: 'report_not_in_child',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: 'Текст отчёта не найден среди send_message саба',
      },
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: null,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
    expect(out.verdict).toBe('no_claims');
  });

  it('9. Шаги без вызовов не считаются: шаг с мыслями и пустым tool_calls, шаг с tool_calls: null, потом send_message → no_actions есть', () => {
    const out = checkSubagent(makeLink([{ step_idx: 25, content: 'готово' }]), [
      step(1, { thoughts: 'рассуждаю без инструментов', tool_calls: [] }),
      step(2, { tool_calls: null as unknown as DecodedStep['tool_calls'] }),
      sendMsg(3, 's1', 'готово'),
    ]);
    expect(out.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 25,
        child_step_idx: 3,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });

  it('10. Несколько send_message и отчётов: порядок 30, потом 12 и порядок 12, потом 30 → один no_actions с parent_step_idx: 30', () => {
    const childSteps: DecodedStep[] = [
      sendMsg(1, 's1', 'первый отчёт'),
      sendMsg(2, 's2', 'второй отчёт'),
    ];
    const r30 = { step_idx: 30, content: 'первый отчёт' };
    const r12 = { step_idx: 12, content: 'второй отчёт' };

    const outDesc = checkSubagent(makeLink([r30, r12]), childSteps);
    expect(outDesc.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 30,
        child_step_idx: 2,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);

    const outAsc = checkSubagent(makeLink([r12, r30]), childSteps);
    expect(outAsc.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 30,
        child_step_idx: 2,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });

  it('11. Порядок с другими сигналами: kill_step_idx: 15 (до отчёта, шаг 9.20) и только send_message → ровно [killed, no_actions]', () => {
    const out = checkSubagent(
      makeLink([{ step_idx: 20, content: 'готово' }], { kill_step_idx: 15 }),
      [sendMsg(1, 's1', 'готово')],
    );
    expect(out.signals).toEqual([
      {
        code: 'killed',
        parent_step_idx: 15,
        child_step_idx: null,
        detail: 'Оркестратор остановил саба',
      },
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 1,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });

  it('12. Вердикт не меняется: «все тесты зелёные» при одном send_message → verdict: contradicted и сигнал no_actions', () => {
    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'все тесты зелёные' }]), [
      sendMsg(1, 's1', 'все тесты зелёные'),
    ]);
    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_green',
        text: 'все тесты зелёные',
        status: 'contradicted',
        child_step_idx: null,
        detail: 'Саб не запускал тесты',
      },
    ]);
    expect(out.signals).toEqual([
      {
        code: 'no_actions',
        parent_step_idx: 20,
        child_step_idx: 1,
        detail: NO_ACTIONS_DETAIL,
      },
    ]);
  });
});
