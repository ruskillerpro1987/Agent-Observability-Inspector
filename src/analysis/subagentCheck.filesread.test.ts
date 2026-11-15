// Написан tester по ТЗ 9.14 (п.5)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput для тестов facts.files_read; спецификация: docs/tasks/step_9.14_tz.md п.1.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 20, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-filesread-1',
  prompt: 'Прочитай файлы и доложи',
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

describe('subagentCheck: facts.files_read (шаг 9.14, п.5)', () => {
  it('1. Одно чтение: view_file f:/repo/src/a.ts на шаге 3 → files_read ровно с шагом 3 и signals: []', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(3, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      sendMsg(4, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([{ path: 'f:/repo/src/a.ts', child_step_idxs: [3] }]);
    expect(out.signals).toEqual([]);
  });

  it('2. Три инструмента чтения: read_file (Path), view_file (AbsolutePath), view_file_outline (AbsolutePath) → три записи в этом порядке', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(1, 'r1', 'read_file', { Path: `${WORKSPACE}/README.md` }),
      toolStep(2, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      toolStep(3, 'o1', 'view_file_outline', { AbsolutePath: `${WORKSPACE}/src/b.ts` }),
      sendMsg(4, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([
      { path: 'f:/repo/README.md', child_step_idxs: [1] },
      { path: 'f:/repo/src/a.ts', child_step_idxs: [2] },
      { path: 'f:/repo/src/b.ts', child_step_idxs: [3] },
    ]);
  });

  it('3. Повторное чтение: a.ts на 2, b.ts на 4, a.ts на 5 и read_file a.ts на 9 → порядок первого чтения и шаги по возрастанию', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(2, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      toolStep(4, 'v2', 'view_file', { AbsolutePath: `${WORKSPACE}/src/b.ts` }),
      toolStep(5, 'v3', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      toolStep(9, 'r1', 'read_file', { Path: `${WORKSPACE}/src/a.ts` }),
      sendMsg(10, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([
      { path: 'f:/repo/src/a.ts', child_step_idxs: [2, 5, 9] },
      { path: 'f:/repo/src/b.ts', child_step_idxs: [4] },
    ]);
  });

  it('4. Не чтение файла: list_dir, grep_search, find_by_name и run_command type f:\\repo\\a.ts → files_read: []', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(1, 'l1', 'list_dir', { DirectoryPath: `${WORKSPACE}/src` }),
      toolStep(2, 'g1', 'grep_search', { SearchPath: `${WORKSPACE}/src`, Query: 'checkSubagent' }),
      toolStep(3, 'f1', 'find_by_name', { SearchDirectory: `${WORKSPACE}/src`, Pattern: '*.ts' }),
      toolStep(4, 'c1', 'run_command', { CommandLine: 'type f:\\repo\\a.ts', Cwd: WORKSPACE }),
      step(5, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'export const a = 1;',
          exit_code: 0,
          file_range: null,
        },
      }),
      sendMsg(6, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([]);
  });

  it('5. Чтение и запись одного файла: view_file на 1 и write_to_file на 2 → разделены в files_read и files_written', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(1, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      toolStep(2, 'w1', 'write_to_file', {
        TargetFile: `${WORKSPACE}/src/a.ts`,
        CodeContent: 'export const a = 1;\n',
      }),
      sendMsg(3, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([{ path: 'f:/repo/src/a.ts', child_step_idxs: [1] }]);
    expect(out.facts?.files_written).toEqual([{ path: 'f:/repo/src/a.ts', child_step_idxs: [2] }]);
  });

  it('6. Одно имя в разной записи: F:\\repo\\src\\A.ts на 2 и f:/repo/src/a.ts на 4 → одна запись с первым именем', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(2, 'v1', 'view_file', { AbsolutePath: 'F:\\repo\\src\\A.ts' }),
      toolStep(4, 'v2', 'view_file', { AbsolutePath: 'f:/repo/src/a.ts' }),
      sendMsg(5, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([{ path: 'f:/repo/src/A.ts', child_step_idxs: [2, 4] }]);
  });

  it('7. Пустой путь не считается: пустая строка, отсутствие аргументов, пробелы → files_read: []', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(1, 'v1', 'view_file', { AbsolutePath: '' }),
      toolStep(2, 'v2', 'view_file', {}),
      toolStep(3, 'r1', 'read_file', { Path: '   ' }),
      sendMsg(4, 's1', 'готово'),
    ]);

    expect(out.facts?.files_read).toEqual([]);
  });

  it('8. Без чтений и без базы: только send_message → files_read: []; childSteps === null → facts: null', () => {
    const noReads = checkSubagent(makeLink(), [sendMsg(1, 's1', 'готово')]);
    expect(noReads.facts?.files_read).toEqual([]);

    const noChild = checkSubagent(makeLink(), null);
    expect(noChild.facts).toBeNull();
  });

  it('9. Порядок ключей: Object.keys(facts) в точном порядке п.1.1 ТЗ', () => {
    const out = checkSubagent(makeLink(), [
      toolStep(1, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      sendMsg(2, 's1', 'готово'),
    ]);

    expect(out.facts).not.toBeNull();
    expect(Object.keys(out.facts!)).toEqual([
      'step_count',
      'commands',
      'failed_commands',
      'test_runs',
      'commits',
      'files_written',
      'files_read',
    ]);
  });

  it('10. Шаги не по порядку: вход 10 (send_message), 7 и 3 (view_file) → child_step_idxs: [3, 7]', () => {
    const out = checkSubagent(makeLink(), [
      sendMsg(10, 's1', 'готово'),
      toolStep(7, 'v2', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
      toolStep(3, 'v1', 'view_file', { AbsolutePath: `${WORKSPACE}/src/a.ts` }),
    ]);

    expect(out.facts?.files_read).toEqual([{ path: 'f:/repo/src/a.ts', child_step_idxs: [3, 7] }]);
    expect(out.signals).toEqual([]);
  });
});
