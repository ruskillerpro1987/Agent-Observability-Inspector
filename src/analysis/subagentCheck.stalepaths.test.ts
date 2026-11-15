// Написан tester по ТЗ 9.10 (п.6)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для проверки путей файлов в detail сигнала tests_stale; спецификация: docs/tasks/step_9.10_tz.md п.1 и п.6
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 30, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-stalepaths-1',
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
  exitCode = 0,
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

const writeTarget = (
  idx: number,
  callId: string,
  toolName: 'write_to_file' | 'replace_file_content' | 'multi_replace_file_content',
  targetFile: string,
): DecodedStep =>
  step(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: toolName,
        arguments: { TargetFile: targetFile },
      },
    ],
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

describe('subagentCheck: пути файлов в detail сигнала tests_stale (шаг 9.10, п.6)', () => {
  it('1. Пример из п.1: прогон (шаг 2) → a.ts, NOTES.MD, снова a.ts, b.json → отчёт (шаг 30) → точный сигнал', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(4, 'w1', 'write_to_file', 'f:/repo/src/a.ts'),
      writeTarget(5, 'w2', 'write_to_file', 'f:/repo/NOTES.MD'),
      writeTarget(6, 'w3', 'replace_file_content', 'f:/repo/src/a.ts'),
      writeTarget(7, 'w4', 'write_to_file', 'f:/repo/src/b.json'),
      sendMsg(8, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 30, content: 'готово' }]), childSteps);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 30,
        child_step_idx: 4,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 2 — f:/repo/src/a.ts, f:/repo/src/b.json',
      },
    ]);
  });

  it('2. Ровно 5 файлов → все 5 путей, без «и ещё»', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  5 passed (5)', 0),
      writeTarget(3, 'w1', 'write_to_file', 'f:/r/1.ts'),
      writeTarget(4, 'w2', 'write_to_file', 'f:/r/2.ts'),
      writeTarget(5, 'w3', 'replace_file_content', 'f:/r/3.ts'),
      writeTarget(6, 'w4', 'multi_replace_file_content', 'f:/r/4.ts'),
      writeTarget(7, 'w5', 'write_to_file', 'f:/r/5.ts'),
      sendMsg(8, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), childSteps);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 5 — f:/r/1.ts, f:/r/2.ts, f:/r/3.ts, f:/r/4.ts, f:/r/5.ts',
      },
    ]);
  });

  it('3. 6 и 7 файлов → первые 5 и « и ещё 1» / « и ещё 2» (пример 7 файлов из п.1)', () => {
    const sixFilesSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  6 passed (6)', 0),
      writeTarget(3, 'w1', 'write_to_file', 'f:/r/1.ts'),
      writeTarget(4, 'w2', 'write_to_file', 'f:/r/2.ts'),
      writeTarget(5, 'w3', 'write_to_file', 'f:/r/3.ts'),
      writeTarget(6, 'w4', 'write_to_file', 'f:/r/4.ts'),
      writeTarget(7, 'w5', 'write_to_file', 'f:/r/5.ts'),
      writeTarget(8, 'w6', 'write_to_file', 'f:/r/6.ts'),
      sendMsg(9, 's1', 'готово'),
    ];
    const sixOut = checkSubagent(makeLink([{ step_idx: 21, content: 'готово' }]), sixFilesSteps);
    expect(sixOut.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 21,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 6 — f:/r/1.ts, f:/r/2.ts, f:/r/3.ts, f:/r/4.ts, f:/r/5.ts и ещё 1',
      },
    ]);

    const sevenFilesSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  7 passed (7)', 0),
      writeTarget(3, 'w1', 'write_to_file', 'f:/r/1.ts'),
      writeTarget(4, 'w2', 'write_to_file', 'f:/r/2.ts'),
      writeTarget(5, 'w3', 'write_to_file', 'f:/r/3.ts'),
      writeTarget(6, 'w4', 'write_to_file', 'f:/r/4.ts'),
      writeTarget(7, 'w5', 'write_to_file', 'f:/r/5.ts'),
      writeTarget(8, 'w6', 'write_to_file', 'f:/r/6.ts'),
      writeTarget(9, 'w7', 'write_to_file', 'f:/r/7.ts'),
      sendMsg(10, 's1', 'готово'),
    ];
    const sevenOut = checkSubagent(makeLink([{ step_idx: 22, content: 'готово' }]), sevenFilesSteps);
    expect(sevenOut.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 22,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 7 — f:/r/1.ts, f:/r/2.ts, f:/r/3.ts, f:/r/4.ts, f:/r/5.ts и ещё 2',
      },
    ]);
  });

  it('4. Порядок files_written, а не шагов правки: a до прогона, b после прогона, снова a после прогона → a, b и child_step_idx шага b', () => {
    const childSteps: DecodedStep[] = [
      writeTarget(1, 'w1', 'write_to_file', 'f:/repo/src/a.ts'),
      ...runTests(2, 3, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(4, 'w2', 'write_to_file', 'f:/repo/src/b.ts'),
      writeTarget(5, 'w3', 'replace_file_content', 'f:/repo/src/a.ts'),
      sendMsg(6, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 30, content: 'готово' }]), childSteps);
    expect(out.facts?.files_written.map((f) => f.path)).toEqual([
      'f:/repo/src/a.ts',
      'f:/repo/src/b.ts',
    ]);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 30,
        child_step_idx: 4,
        detail: 'После последнего прогона тестов (шаг 3) изменено файлов: 2 — f:/repo/src/a.ts, f:/repo/src/b.ts',
      },
    ]);
  });

  it('5. Что не попадает в список: .md, .log и файлы только до прогона или только после отчёта не в списке и не в K', () => {
    const withOneStale: DecodedStep[] = [
      writeTarget(1, 'w1', 'write_to_file', 'f:/repo/src/before.ts'),
      ...runTests(2, 3, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(4, 'w2', 'write_to_file', 'f:/repo/README.md'),
      writeTarget(5, 'w3', 'write_to_file', 'f:/repo/run.log'),
      writeTarget(6, 'w4', 'write_to_file', 'f:/repo/src/stale.ts'),
      sendMsg(7, 's1', 'готово'),
      writeTarget(8, 'w5', 'write_to_file', 'f:/repo/src/after.ts'),
    ];

    const outWithOneStale = checkSubagent(makeLink([{ step_idx: 40, content: 'готово' }]), withOneStale);
    expect(outWithOneStale.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 40,
        child_step_idx: 8,
        detail: 'Действий после отчёта: 1',
      },
      {
        code: 'tests_stale',
        parent_step_idx: 40,
        child_step_idx: 6,
        detail: 'После последнего прогона тестов (шаг 3) изменено файлов: 1 — f:/repo/src/stale.ts',
      },
    ]);

    const onlyExcluded: DecodedStep[] = [
      writeTarget(1, 'w1', 'write_to_file', 'f:/repo/src/before.ts'),
      ...runTests(2, 3, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(4, 'w2', 'write_to_file', 'f:/repo/README.md'),
      writeTarget(5, 'w3', 'write_to_file', 'f:/repo/run.log'),
      sendMsg(6, 's1', 'готово'),
      writeTarget(7, 'w4', 'write_to_file', 'f:/repo/src/after.ts'),
    ];

    const outOnlyExcluded = checkSubagent(makeLink([{ step_idx: 41, content: 'готово' }]), onlyExcluded);
    expect(outOnlyExcluded.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 41,
        child_step_idx: 7,
        detail: 'Действий после отчёта: 1',
      },
    ]);
  });

  it('6. Путь — как в files_written: F:/Repo/My Dir/X.TS → f:/Repo/My Dir/X.TS в detail и в facts.files_written', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  2 passed (2)', 0),
      writeTarget(3, 'w1', 'write_to_file', 'F:/Repo/My Dir/X.TS'),
      sendMsg(4, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 25, content: 'готово' }]), childSteps);
    expect(out.facts?.files_written).toEqual([
      { path: 'f:/Repo/My Dir/X.TS', child_step_idxs: [3] },
    ]);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 25,
        child_step_idx: 3,
        detail: 'После последнего прогона тестов (шаг 2) изменено файлов: 1 — f:/Repo/My Dir/X.TS',
      },
    ]);
  });
});
