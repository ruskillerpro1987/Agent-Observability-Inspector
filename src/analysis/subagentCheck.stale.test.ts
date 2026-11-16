// Написан tester по ТЗ 9.9 (п.5)
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep для тестов сигнала tests_stale; спецификация: docs/tasks/step_9.9_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const WORKSPACE = 'f:/repo';

const makeLink = (
  reports: Array<{ step_idx: number; content: string }> = [{ step_idx: 30, content: 'готово' }],
  over: Partial<SubagentLinkInput> = {},
): SubagentLinkInput => ({
  conversation_id: 'sub-stale-1',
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

describe('subagentCheck: сигнал tests_stale (шаг 9.9, п.5)', () => {
  it('1. Пример из п.1: прогон → a.ts, NOTES.MD, снова a.ts, b.json → отчёт (шаг 30) → K=2, child_step_idx=4', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(4, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
      writeTarget(5, 'w2', 'write_to_file', `${WORKSPACE}/NOTES.MD`),
      writeTarget(6, 'w3', 'replace_file_content', `${WORKSPACE}/src/a.ts`),
      writeTarget(7, 'w4', 'write_to_file', `${WORKSPACE}/src/b.json`),
      sendMsg(8, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 30, content: 'готово' }]), childSteps);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 30,
        child_step_idx: 4,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 2 — ${WORKSPACE}/src/a.ts, ${WORKSPACE}/src/b.json`,
      },
    ]);
  });

  it('2. Документы: .md/.MD/.markdown/.txt/.rst/.log не считаются; readme.md.ts и файл без расширения считаются', () => {
    const docsOnlySteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/docs/a.md`),
      writeTarget(4, 'w2', 'write_to_file', `${WORKSPACE}/docs/B.MD`),
      writeTarget(5, 'w3', 'replace_file_content', `${WORKSPACE}/docs/c.markdown`),
      writeTarget(6, 'w4', 'write_to_file', `${WORKSPACE}/notes.txt`),
      writeTarget(7, 'w5', 'multi_replace_file_content', `${WORKSPACE}/spec.rst`),
      writeTarget(8, 'w6', 'write_to_file', `${WORKSPACE}/run.log`),
      sendMsg(9, 's1', 'готово'),
    ];
    const docsOnlyOut = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), docsOnlySteps);
    expect(docsOnlyOut.signals).toEqual([]);

    const codeAndNoExtSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/src/readme.md.ts`),
      writeTarget(4, 'w2', 'replace_file_content', `${WORKSPACE}/Makefile`),
      sendMsg(5, 's1', 'готово'),
    ];
    const codeAndNoExtOut = checkSubagent(
      makeLink([{ step_idx: 21, content: 'готово' }]),
      codeAndNoExtSteps,
    );
    expect(codeAndNoExtOut.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 21,
        child_step_idx: 3,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 2 — ${WORKSPACE}/src/readme.md.ts, ${WORKSPACE}/Makefile`,
      },
    ]);
  });

  it('3. Граница прогона: до прогона — нет; между двумя прогонами до отчёта — нет; после последнего прогона — есть', () => {
    const beforeRun = checkSubagent(makeLink([{ step_idx: 10, content: 'готово' }]), [
      writeTarget(1, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
      ...runTests(2, 3, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(4, 's1', 'готово'),
    ]);
    expect(beforeRun.signals).toEqual([]);

    const betweenRuns = checkSubagent(makeLink([{ step_idx: 10, content: 'готово' }]), [
      ...runTests(1, 2, 't1', 'Tests  2 passed (2)', 0),
      writeTarget(3, 'w1', 'replace_file_content', `${WORKSPACE}/src/a.ts`),
      ...runTests(4, 5, 't2', 'Tests  3 passed (3)', 0),
      sendMsg(6, 's1', 'готово'),
    ]);
    expect(betweenRuns.signals).toEqual([]);

    const afterLastRun = checkSubagent(makeLink([{ step_idx: 15, content: 'готово' }]), [
      ...runTests(1, 2, 't1', 'Tests  2 passed (2)', 0),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
      ...runTests(4, 5, 't2', 'Tests  3 passed (3)', 0),
      writeTarget(6, 'w2', 'multi_replace_file_content', `${WORKSPACE}/src/b.ts`),
      sendMsg(7, 's1', 'готово'),
    ]);
    expect(afterLastRun.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 15,
        child_step_idx: 6,
        detail: `После последнего прогона тестов (шаг 5) изменено файлов: 1 — ${WORKSPACE}/src/b.ts`,
      },
    ]);
  });

  it('4. Граница отчёта: правка после отчёта → work_after_report без tests_stale; прогон1 → правка → отчёт → прогон2 → tests_stale с R=прогон1 и work_after_report', () => {
    const afterReport = checkSubagent(makeLink([{ step_idx: 10, content: 'готово' }]), [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'готово'),
      writeTarget(4, 'w1', 'write_to_file', `${WORKSPACE}/src/after.ts`),
    ]);
    expect(afterReport.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 10,
        child_step_idx: 4,
        detail: 'Действий после отчёта: 1',
      },
    ]);

    const runAfterReport = checkSubagent(makeLink([{ step_idx: 20, content: 'готово' }]), [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'replace_file_content', `${WORKSPACE}/src/mid.ts`),
      sendMsg(4, 's1', 'готово'),
      ...runTests(5, 6, 't2', 'Tests  4 passed (4)', 0),
    ]);
    expect(runAfterReport.signals).toEqual([
      {
        code: 'work_after_report',
        parent_step_idx: 20,
        child_step_idx: 5,
        detail: 'Действий после отчёта: 1',
      },
      {
        code: 'tests_stale',
        parent_step_idx: 20,
        child_step_idx: 3,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 1 — ${WORKSPACE}/src/mid.ts`,
      },
    ]);
  });

  it('5. Несколько отчётов: срез — последний отчёт по шагу саба, правка между первым и последним после прогона → parent_step_idx последнего отчёта', () => {
    const childSteps: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'первый отчёт'),
      writeTarget(4, 'w1', 'write_to_file', `${WORKSPACE}/src/mid.ts`),
      sendMsg(6, 's2', 'второй отчёт'),
    ];
    const link = makeLink([
      { step_idx: 40, content: 'первый отчёт' },
      { step_idx: 25, content: 'второй отчёт' },
    ]);

    const out = checkSubagent(link, childSteps);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 25,
        child_step_idx: 4,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 1 — ${WORKSPACE}/src/mid.ts`,
      },
    ]);
  });

  it('6. Нет условий: без прогонов → нет сигнала; отчёт не найден в сабе → report_not_in_child без tests_stale', () => {
    const noRuns = checkSubagent(makeLink([{ step_idx: 10, content: 'готово' }]), [
      writeTarget(1, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
      sendMsg(2, 's1', 'готово'),
    ]);
    expect(noRuns.signals).toEqual([]);

    const notInChild = checkSubagent(makeLink([{ step_idx: 50, content: 'чужой отчёт' }]), [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
    ]);
    expect(notInChild.signals).toEqual([
      {
        code: 'report_not_in_child',
        parent_step_idx: 50,
        child_step_idx: null,
        detail: 'Текст отчёта не найден среди send_message саба',
      },
    ]);
  });

  it('7. Счёт: три файла, один правился дважды, правки идут не по порядку files_written → K=3, child_step_idx наименьший', () => {
    const childSteps: DecodedStep[] = [
      writeTarget(1, 'w1', 'write_to_file', `${WORKSPACE}/src/first.ts`),
      writeTarget(2, 'w2', 'write_to_file', `${WORKSPACE}/src/second.ts`),
      writeTarget(3, 'w3', 'write_to_file', `${WORKSPACE}/src/third.ts`),
      ...runTests(4, 5, 't1', 'Tests  5 passed (5)', 0),
      writeTarget(6, 'w4', 'replace_file_content', `${WORKSPACE}/src/third.ts`),
      writeTarget(7, 'w5', 'replace_file_content', `${WORKSPACE}/src/second.ts`),
      writeTarget(8, 'w6', 'multi_replace_file_content', `${WORKSPACE}/src/first.ts`),
      writeTarget(9, 'w7', 'write_to_file', `${WORKSPACE}/src/third.ts`),
      sendMsg(10, 's1', 'готово'),
    ];

    const out = checkSubagent(makeLink([{ step_idx: 12, content: 'готово' }]), childSteps);
    expect(out.facts?.files_written.map((f) => f.path)).toEqual([
      `${WORKSPACE}/src/first.ts`,
      `${WORKSPACE}/src/second.ts`,
      `${WORKSPACE}/src/third.ts`,
    ]);
    expect(out.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 12,
        child_step_idx: 6,
        detail: `После последнего прогона тестов (шаг 5) изменено файлов: 3 — ${WORKSPACE}/src/first.ts, ${WORKSPACE}/src/second.ts, ${WORKSPACE}/src/third.ts`,
      },
    ]);
  });

  it('8. Порядок и вердикт: красный последний прогон + правка → last_tests_failed, затем tests_stale; заявление «все тесты зелёные» при зелёном прогоне и правке → confirmed + tests_stale', () => {
    const redWithStale = checkSubagent(makeLink([{ step_idx: 15, content: 'готово' }]), [
      ...runTests(1, 2, 't1', 'Tests  1 failed | 2 passed (3)', 1),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/src/fix.ts`),
      sendMsg(4, 's1', 'готово'),
    ]);
    expect(redWithStale.signals).toEqual([
      {
        code: 'last_tests_failed',
        parent_step_idx: 15,
        child_step_idx: 2,
        detail: 'Последний прогон: 2 passed, 1 failed',
      },
      {
        code: 'tests_stale',
        parent_step_idx: 15,
        child_step_idx: 3,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 1 — ${WORKSPACE}/src/fix.ts`,
      },
    ]);

    const greenClaimWithStale = checkSubagent(
      makeLink([{ step_idx: 22, content: 'все тесты зелёные' }]),
      [
        ...runTests(1, 2, 't1', 'Tests  4 passed (4)', 0),
        writeTarget(3, 'w1', 'replace_file_content', `${WORKSPACE}/src/app.ts`),
        sendMsg(4, 's1', 'все тесты зелёные'),
      ],
    );
    expect(greenClaimWithStale.verdict).toBe('confirmed');
    expect(greenClaimWithStale.reports).toEqual([
      {
        parent_step_idx: 22,
        child_step_idx: 4,
        content: 'все тесты зелёные',
        claims: [
          {
            kind: 'tests_green',
            text: 'все тесты зелёные',
            status: 'confirmed',
            child_step_idx: 2,
            detail: 'Последний прогон: 4 passed, 0 failed',
          },
        ],
      },
    ]);
    expect(greenClaimWithStale.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 22,
        child_step_idx: 3,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 1 — ${WORKSPACE}/src/app.ts`,
      },
    ]);
  });

  it('9. Чистота: вход не меняется, перемешанный порядок шагов даёт тот же результат', () => {
    const link = makeLink([{ step_idx: 18, content: 'все тесты зелёные' }], {
      instructions: [{ step_idx: 2, text: 'инструкция' }],
    });
    const ordered: DecodedStep[] = [
      ...runTests(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'write_to_file', `${WORKSPACE}/src/a.ts`),
      writeTarget(4, 'w2', 'write_to_file', `${WORKSPACE}/README.md`),
      writeTarget(5, 'w3', 'replace_file_content', `${WORKSPACE}/src/b.ts`),
      sendMsg(6, 's1', 'все тесты зелёные'),
    ];
    const shuffled = [ordered[4], ordered[1], ordered[5], ordered[0], ordered[3], ordered[2]];

    const linkBefore = structuredClone(link);
    const orderedBefore = structuredClone(ordered);
    const shuffledBefore = structuredClone(shuffled);

    const resOrdered = checkSubagent(link, ordered);
    const resShuffled = checkSubagent(link, shuffled);

    expect(resShuffled).toEqual(resOrdered);
    expect(resOrdered.signals).toEqual([
      {
        code: 'tests_stale',
        parent_step_idx: 18,
        child_step_idx: 3,
        detail: `После последнего прогона тестов (шаг 2) изменено файлов: 2 — ${WORKSPACE}/src/a.ts, ${WORKSPACE}/src/b.ts`,
      },
    ]);
    expect(link).toEqual(linkBefore);
    expect(ordered).toEqual(orderedBefore);
    expect(shuffled).toEqual(shuffledBefore);
  });
});
