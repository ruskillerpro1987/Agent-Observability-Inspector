// Написан верификатором (шаг 9.21, после builder): команда саба без пробела после `;` и `&&`
// (MUT-002 builder: slice(lastSemi + 1) → slice(lastSemi + 2) выживал — во всех тестах после `;` был пробел).
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep и SubagentLinkInput; спецификация: docs/tasks/step_9.21_tz.md п.1.3 (совпадение команд).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const block = (obj: unknown): string =>
  `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(obj, null, 2)}\n\`\`\``;

const makeLink = (content: string): SubagentLinkInput => ({
  conversation_id: 'sub-contract-extra',
  prompt: 'Выполни задачу',
  workspace: WORKSPACE,
  instructions: [],
  reports: [{ step_idx: 20, title: null, content }],
  kill_step_idx: null,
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

const runCmd = (commandLine: string, text: string, exitCode: number): DecodedStep[] => [
  step(1, {
    tool_calls: [
      { call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: commandLine, Cwd: WORKSPACE } },
    ],
  }),
  step(2, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: 'c1',
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  }),
];

const sendMsg = (idx: number, message: string): DecodedStep =>
  step(idx, {
    tool_calls: [
      { call_id: 's1', tool_name: 'send_message', arguments: { Recipient: 'orch-1', Message: message } },
    ],
  });

describe('subagentCheck: контракт aoi-report — команда без пробела после ; и && (верификатор, шаг 9.21)', () => {
  it.each([
    ['Set-Location f:\\repo;node build.mjs'],
    ['cd f:/repo&&node build.mjs'],
    ['cd a; cd b;node build.mjs'],
    ['cd a && cd b&&node build.mjs'],
  ])('X1. %s совпадает с заявленной «node build.mjs»: command confirmed, шаг результата 2', (commandLine) => {
    const report = block({ commands: [{ command: 'node build.mjs', exit_code: 0 }] });
    const out = checkSubagent(makeLink(report), [...runCmd(commandLine, 'done', 0), sendMsg(3, report)]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node build.mjs: exit 0',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Код выхода: 0',
      },
    ]);
    expect(out.verdict).toBe('confirmed');
  });

  it('X2. test_run: Set-Location f:\\repo;node run_tests.mjs с выводом «Tests  1 failed | 3 passed (4)», заявлено 4/0 → contradicted с фактическим прогоном', () => {
    const report = block({ test_runs: [{ command: 'node run_tests.mjs', passed: 4, failed: 0 }] });
    const out = checkSubagent(makeLink(report), [
      ...runCmd('Set-Location f:\\repo;node run_tests.mjs', 'Tests  1 failed | 3 passed (4)', 1),
      sendMsg(3, report),
    ]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: 'node run_tests.mjs: 4 passed, 0 failed',
        status: 'contradicted',
        child_step_idx: 2,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
    expect(out.verdict).toBe('contradicted');
  });

  it.each([
    ['{"commands": [{"command": "   ", "exit_code": 0}]}', 'commands[0]: нужны ровно command (строка) и exit_code (целое)'],
    ['{"test_runs": [{"command": "   ", "passed": 1, "failed": 0}]}', 'test_runs[0]: нужны ровно command (строка), passed и failed (целые ≥ 0)'],
    ['{"test_runs": [{"command": "x", "passed": 1, "failed": -1}]}', 'test_runs[0]: нужны ровно command (строка), passed и failed (целые ≥ 0)'],
  ])('X3. Ошибка схемы %s → claims: [], bad_report_block с точным detail', (json, detail) => {
    const report = `Готово.\n\n\`\`\`aoi-report\n${json}\n\`\`\``;
    const out = checkSubagent(makeLink(report), [...runCmd('x', 'ok', 0), sendMsg(3, report)]);
    expect(out.reports[0].claims).toEqual([]);
    expect(out.verdict).toBe('no_claims');
    expect(out.signals).toEqual([
      { code: 'bad_report_block', parent_step_idx: 20, child_step_idx: 3, detail },
    ]);
  });
});
