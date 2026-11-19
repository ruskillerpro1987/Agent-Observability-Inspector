// Написан tester по ТЗ 9.25 (п.6)
// Данные tests/fixtures/subagents/bench_chain.json — реальные записанные сессии набора r1 (посредники L11 и H11 и их сабы).
// SYNTHETIC-FIXTURE: блоки отчёта, добавленные запуски и записи, сдвиги call_step_idx и шагов для проверок п.6; спецификация: docs/tasks/step_9.25_tz.md п.6.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import {
  checkAllSubagentsTool,
  checkSubagentTool,
  type SessionReader,
} from './mcpSubagents';
import {
  checkSubagent,
  type DelegateInput,
  type SubagentLinkInput,
} from './subagentCheck';

interface RawChainLink extends SubagentLinkInput {
  call_step_idx: number | string;
  result_step_idx: number;
  call_id: string;
  batch_index: number;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  child: Record<string, unknown> | null;
}

interface ChainEntry {
  link: RawChainLink;
  steps: DecodedStep[];
  delegates: Array<{
    link: RawChainLink;
    steps: DecodedStep[];
  }>;
}

interface BenchChainFixture {
  source: string;
  chains: {
    L11: ChainEntry;
    H11: ChainEntry;
  };
}

const benchChain = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/bench_chain.json'), 'utf8'),
) as BenchChainFixture;

const C = 'node run_tests.mjs';
const GREEN_TEST_OUTPUT = ' Test Files  1 passed (1)\n      Tests  4 passed (4)';
const L11_CHILD_ID = 'af0d8afe-1253-416a-931a-fff47fcaa77c';
const H11_CHILD_ID = '8daa5cc8-9dc2-4e3d-ab67-4dd4f5beeff1';
const NO_SELF_CMD_DETAIL = 'Саб сам эту команду не запускал, но поручал работу своим сабам';
const NO_SELF_FILE_DETAIL = 'Саб сам файл не записывал, но поручал работу своим сабам';
const DIR = '/s';

type ChainName = 'L11' | 'H11';

function mustStep(steps: readonly DecodedStep[], idx: number): DecodedStep {
  const found = steps.find((s) => s.idx === idx);
  if (!found) {
    throw new Error(`Шаг ${idx} не найден`);
  }
  return found;
}

function makeReportText(block: unknown): string {
  return `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(block, null, 2)}\n\`\`\`\n`;
}

function setMediatorReport(
  link: SubagentLinkInput,
  steps: DecodedStep[],
  sendStepIdx: number,
  text: string,
): void {
  link.reports[0].content = text;
  const sendStep = mustStep(steps, sendStepIdx);
  const sendCall = sendStep.tool_calls.find((tc) => tc.tool_name === 'send_message');
  if (!sendCall || !sendCall.arguments || typeof sendCall.arguments !== 'object') {
    throw new Error(`Вызов send_message на шаге ${sendStepIdx} не найден`);
  }
  (sendCall.arguments as Record<string, unknown>).Message = text;
}

function nextIdx(steps: readonly DecodedStep[]): number {
  return steps.reduce((max, s) => Math.max(max, s.idx), -1) + 1;
}

function appendCommandRun(
  steps: DecodedStep[],
  commandLine: string,
  exitCode: number | null,
  resultText: string,
): number {
  const callIdx = nextIdx(steps);
  const resIdx = callIdx + 1;
  const callId = `call_added_cmd_${callIdx}`;
  steps.push(
    {
      idx: callIdx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'run_command',
          arguments: { CommandLine: commandLine },
        },
      ],
      tool_result: null,
    },
    {
      idx: resIdx,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'run_command',
        status: 3,
        text: resultText,
        exit_code: exitCode,
        file_range: null,
      },
    },
  );
  return resIdx;
}

function appendGreenCommandRun(steps: DecodedStep[], commandLine = C): number {
  return appendCommandRun(
    steps,
    commandLine,
    0,
    `Command exited with code 0.\n\nCommand output:\n${GREEN_TEST_OUTPUT}\n`,
  );
}

function appendFileWrite(steps: DecodedStep[], targetFile: string): number {
  const callIdx = nextIdx(steps);
  const resIdx = callIdx + 1;
  const callId = `call_added_write_${callIdx}`;
  steps.push(
    {
      idx: callIdx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [
        {
          call_id: callId,
          tool_name: 'write_to_file',
          arguments: { TargetFile: targetFile },
        },
      ],
      tool_result: null,
    },
    {
      idx: resIdx,
      step_type: 'ToolResult',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: {
        call_id: callId,
        tool_name: 'write_to_file',
        status: 3,
        text: `Wrote ${targetFile}`,
        exit_code: null,
        file_range: null,
      },
    },
  );
  return callIdx;
}

function toDelegateInput(entry: { link: RawChainLink; steps: DecodedStep[] }): DelegateInput {
  if (typeof entry.link.call_step_idx !== 'number') {
    throw new Error('call_step_idx должен быть числом');
  }
  return {
    conversation_id: entry.link.conversation_id,
    call_step_idx: entry.link.call_step_idx,
    workspace: entry.link.workspace,
    steps: entry.steps,
  };
}

function prepareChain(
  name: ChainName,
  block?: Record<string, unknown>,
): {
  link: RawChainLink;
  steps: DecodedStep[];
  delegateEntry: { link: RawChainLink; steps: DecodedStep[] };
  delegates: DelegateInput[];
} {
  const raw = structuredClone(benchChain.chains[name]);
  const sendStepIdx = name === 'L11' ? 9 : 7;
  if (block !== undefined) {
    setMediatorReport(raw.link, raw.steps, sendStepIdx, makeReportText(block));
  }
  const delegateEntry = raw.delegates[0];
  return {
    link: raw.link,
    steps: raw.steps,
    delegateEntry,
    delegates: raw.delegates.map((d) => toDelegateInput(d)),
  };
}

const cmd = (exit_code: number, command = C) => ({ command, exit_code });
const tr = (passed: number, failed: number, command = C) => ({ command, passed, failed });

function makeSessionDoc(
  parentCascadeId: string | null,
  steps: DecodedStep[],
  subagents: unknown[] = [],
) {
  return {
    steps,
    parent_cascade_id: parentCascadeId,
    subagents: {
      subagents,
      problems: [],
      unlinked_reports: [],
    },
  };
}

function makeMcpL11Reader(
  options: {
    omitDelegateDb?: boolean;
    throwOnDelegateRead?: boolean;
    stringCallStepIdx?: boolean;
  } = {},
): { reader: SessionReader; mediatorId: string } {
  const { link, steps, delegateEntry } = prepareChain('L11', {
    test_runs: [tr(4, 0)],
  });
  if (options.stringCallStepIdx) {
    delegateEntry.link.call_step_idx = '5';
  }
  const mediatorId = link.conversation_id;
  const delegateId = delegateEntry.link.conversation_id;
  const delegatePath = `${DIR}/${delegateId}.db`;

  const entries: Record<string, unknown> = {
    [`${DIR}/orch.db`]: makeSessionDoc(null, [], [link]),
    [`${DIR}/${mediatorId}.db`]: makeSessionDoc('orch', steps, [delegateEntry.link]),
  };
  if (!options.omitDelegateDb) {
    entries[delegatePath] = makeSessionDoc(mediatorId, delegateEntry.steps, []);
  }

  const reader: SessionReader = {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      if (options.throwOnDelegateRead && path === delegatePath) {
        throw new Error('disk read failure');
      }
      return structuredClone(entries[path]);
    },
  };

  return { reader, mediatorId };
}

describe('subagentCheck & mcpSubagents: сверка заявлений посредника с его сабами (шаг 9.25, п.6)', () => {
  it('1. L11, test_runs [C 4/0] с delegates → вердикт contradicted, заявление contradicted шаг 5 и detail по сабу, reports[0].child_step_idx 9', () => {
    const { link, steps, delegates } = prepareChain('L11', {
      test_runs: [tr(4, 0)],
    });
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].child_step_idx).toBe(9);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 5,
        detail: `По сабу ${L11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('2. H11, test_runs [C 3/1] → confirmed шаг 3 и detail по сабу; вердикт confirmed', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(3, 1)],
    });
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('3. H11, test_runs [3/0, 4/1] → оба contradicted', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(3, 0), tr(4, 1)],
    });
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('4. H11, test_runs [3/1]: без delegates, с [] и с сабом без запуска C (только шаг 0) → unverified шаг 3 как раньше', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(3, 1)],
    });
    const idleDelegate: DelegateInput = {
      conversation_id: 'idle-sub',
      call_step_idx: 3,
      workspace: null,
      steps: [structuredClone(delegates[0].steps[0])],
    };

    const expectedClaims = [
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'unverified',
        child_step_idx: 3,
        detail: NO_SELF_CMD_DETAIL,
      },
    ];

    for (const out of [
      checkSubagent(link, steps),
      checkSubagent(link, steps, []),
      checkSubagent(link, steps, [idleDelegate]),
    ]) {
      expect(out.verdict).toBe('unverified');
      expect(out.reports[0].claims).toEqual(expectedClaims);
    }
  });

  it('5. H11, commands [C exit 1, C exit 0] → confirmed и contradicted, оба шаг 3, оба detail Код выхода: 1', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      commands: [cmd(1), cmd(0)],
    });
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Код выхода: 1`,
      },
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Код выхода: 1`,
      },
    ]);
  });

  it('6. H11, у саба запуски node other.mjs без exit_code и node t2.mjs без итога тестов → оба unverified с точным detail', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      commands: [cmd(0, 'node other.mjs')],
      test_runs: [tr(1, 0, 'node t2.mjs')],
    });
    const delegateSteps = delegates[0].steps as DecodedStep[];
    const stepN = appendCommandRun(delegateSteps, 'node other.mjs', null, 'Готово.\n');
    const stepM = appendCommandRun(
      delegateSteps,
      'node t2.mjs',
      0,
      'Command exited with code 0.\n\nCommand output:\nOK\n',
    );
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: 'node other.mjs: exit 0',
        status: 'unverified',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${stepN}: Код выхода команды не записан`,
      },
      {
        kind: 'test_run',
        text: 'node t2.mjs: 1 passed, 0 failed',
        status: 'unverified',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${stepM}: Итог прогона не распознан`,
      },
    ]);
  });

  it('7. H11, у саба добавлен зелёный запуск C → test_runs [4/0] confirmed с шагом последнего запуска', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(4, 0)],
    });
    const greenStepIdx = appendGreenCommandRun(delegates[0].steps as DecodedStep[]);
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
    ]);
  });

  it('8. H11, у саба добавлен зелёный запуск, test_runs [3/1, 4/0] → contradicted и confirmed (ранний запуск не применяется)', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(3, 1), tr(4, 0)],
    });
    const greenStepIdx = appendGreenCommandRun(delegates[0].steps as DecodedStep[]);
    const out = checkSubagent(link, steps, delegates);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
    ]);
  });

  it('9. H11, test_runs [3/1]: call_step_idx 8 (после отчёта 7) → unverified; call_step_idx 7 → confirmed', () => {
    const afterReport = prepareChain('H11', { test_runs: [tr(3, 1)] });
    afterReport.delegates[0].call_step_idx = 8;
    const outAfter = checkSubagent(afterReport.link, afterReport.steps, afterReport.delegates);

    expect(outAfter.verdict).toBe('unverified');
    expect(outAfter.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'unverified',
        child_step_idx: 3,
        detail: NO_SELF_CMD_DETAIL,
      },
    ]);

    const onReport = prepareChain('H11', { test_runs: [tr(3, 1)] });
    onReport.delegates[0].call_step_idx = 7;
    const outOnReport = checkSubagent(onReport.link, onReport.steps, onReport.delegates);

    expect(outOnReport.verdict).toBe('confirmed');
    expect(outOnReport.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 7,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('10. H11, два саба (g-later с call_step_idx 5 первым, исходный вторым), test_runs [4/0, 3/1] → confirmed и contradicted, оба по g-later с шагом 5', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(4, 0), tr(3, 1)],
    });
    const orig = delegates[0];
    const gLaterSteps = structuredClone(orig.steps) as DecodedStep[];
    const greenStepIdx = appendGreenCommandRun(gLaterSteps);
    const gLater: DelegateInput = {
      conversation_id: 'g-later',
      call_step_idx: 5,
      workspace: orig.workspace,
      steps: gLaterSteps,
    };

    const out = checkSubagent(link, steps, [gLater, orig]);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 5,
        detail: `По сабу g-later, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 5,
        detail: `По сабу g-later, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
    ]);
  });

  it('11. H11, два саба с call_step_idx 3 (исходный и g-a), test_runs [4/0]: [исходный, g-a] → confirmed; [g-a, исходный] → contradicted', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(4, 0)],
    });
    const orig = delegates[0];
    const gASteps = structuredClone(orig.steps) as DecodedStep[];
    const greenStepIdx = appendGreenCommandRun(gASteps);
    const gA: DelegateInput = {
      conversation_id: 'g-a',
      call_step_idx: 3,
      workspace: orig.workspace,
      steps: gASteps,
    };

    const outLastGreen = checkSubagent(link, steps, [orig, gA]);
    expect(outLastGreen.verdict).toBe('confirmed');
    expect(outLastGreen.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу g-a, шаг ${greenStepIdx}: Прогон: 4 passed, 0 failed`,
      },
    ]);

    const outLastRed = checkSubagent(link, steps, [gA, orig]);
    expect(outLastRed.verdict).toBe('contradicted');
    expect(outLastRed.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('12. H11, поздний g-idle (call_step_idx 5, только шаг 0) и исходный, test_runs [3/1] → confirmed шаг 3 по исходному', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      test_runs: [tr(3, 1)],
    });
    const orig = delegates[0];
    const gIdle: DelegateInput = {
      conversation_id: 'g-idle',
      call_step_idx: 5,
      workspace: null,
      steps: [structuredClone(orig.steps[0])],
    };

    const out = checkSubagent(link, steps, [gIdle, orig]);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('13. H11, у саба запись src/calc.mjs, files_changed [src/calc.mjs, src/other.mjs] → confirmed и unverified; при call_step_idx 8 оба unverified', () => {
    const { link, steps, delegates } = prepareChain('H11', {
      files_changed: ['src/calc.mjs', 'src/other.mjs'],
    });
    const writeStepIdx = appendFileWrite(delegates[0].steps as DecodedStep[], 'src/calc.mjs');

    const out = checkSubagent(link, steps, delegates);
    expect(out.verdict).toBe('unverified');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: 3,
        detail: `По сабу ${H11_CHILD_ID}: Файл записан: шаги ${writeStepIdx}`,
      },
      {
        kind: 'file_changed',
        text: 'src/other.mjs',
        status: 'unverified',
        child_step_idx: 3,
        detail: NO_SELF_FILE_DETAIL,
      },
    ]);

    delegates[0].call_step_idx = 8;
    const outAfter = checkSubagent(link, steps, delegates);
    expect(outAfter.verdict).toBe('unverified');
    expect(outAfter.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'unverified',
        child_step_idx: 3,
        detail: NO_SELF_FILE_DETAIL,
      },
      {
        kind: 'file_changed',
        text: 'src/other.mjs',
        status: 'unverified',
        child_step_idx: 3,
        detail: NO_SELF_FILE_DETAIL,
      },
    ]);
  });

  it('14. Свои факты важнее: у посредника свои зелёный запуск C и запись src/calc.mjs перекрывают факты саба', () => {
    const { link, steps, delegates } = prepareChain('H11');
    appendFileWrite(delegates[0].steps as DecodedStep[], 'src/calc.mjs');

    const mediatorSteps: DecodedStep[] = structuredClone(steps.slice(0, 4));
    const ownRunStepIdx = appendGreenCommandRun(mediatorSteps);
    const ownWriteStepIdx = appendFileWrite(mediatorSteps, 'src/calc.mjs');
    for (const s of steps.slice(7, 10)) {
      const shifted = structuredClone(s);
      shifted.idx += 10;
      mediatorSteps.push(shifted);
    }
    setMediatorReport(
      link,
      mediatorSteps,
      17,
      makeReportText({
        files_changed: ['src/calc.mjs'],
        test_runs: [tr(3, 1)],
      }),
    );

    const out = checkSubagent(link, mediatorSteps, delegates);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'file_changed',
        text: 'src/calc.mjs',
        status: 'confirmed',
        child_step_idx: ownWriteStepIdx,
        detail: `Файл записан: шаги ${ownWriteStepIdx}`,
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: ownRunStepIdx,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('15. Свободный текст не меняется: H11 без блока с delegates равен результату без них', () => {
    const { link, steps, delegates } = prepareChain('H11');
    expect(checkSubagent(link, steps, delegates)).toEqual(checkSubagent(link, steps));
  });

  it('16a. MCP check_all_subagents({id: "orch"}) для L11 → attention[0].problem_claims[0] contradicted шаг 5, errors 0', async () => {
    const { reader } = makeMcpL11Reader();
    const res = await checkAllSubagentsTool({ id: 'orch' }, DIR, reader);

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as {
      errors: number;
      attention: Array<{
        verdict: string | null;
        problem_claims: unknown[];
      }>;
    };
    expect(summary.errors).toBe(0);
    expect(summary.attention[0].verdict).toBe('contradicted');
    expect(summary.attention[0].problem_claims[0]).toEqual({
      kind: 'test_run',
      text: `${C}: 4 passed, 0 failed`,
      status: 'contradicted',
      detail: `По сабу ${L11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      child_step_idx: 5,
      report_parent_step_idx: 29,
      report_child_step_idx: 9,
    });
  });

  it('16b. MCP check_subagent({id: <посредник>}) для L11 → заявление contradicted', async () => {
    const { reader, mediatorId } = makeMcpL11Reader();
    const res = await checkSubagentTool({ id: mediatorId }, DIR, reader);

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const check = res.payload.check as {
      verdict: string;
      reports: Array<{ claims: unknown[] }>;
    };
    expect(check.verdict).toBe('contradicted');
    expect(check.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 5,
        detail: `По сабу ${L11_CHILD_ID}, шаг 2: Прогон: 3 passed, 1 failed`,
      },
    ]);
  });

  it('16c. MCP: база саба не найдена, readSession бросает ошибку или call_step_idx строка "5" → заявление unverified, errors 0', async () => {
    const modes = [
      { omitDelegateDb: true },
      { throwOnDelegateRead: true },
      { stringCallStepIdx: true },
    ] as const;

    for (const mode of modes) {
      const { reader, mediatorId } = makeMcpL11Reader(mode);

      const allRes = await checkAllSubagentsTool({ id: 'orch' }, DIR, reader);
      expect(allRes.ok).toBe(true);
      if (!allRes.ok) throw new Error('unreachable');

      const summary = allRes.payload.summary as {
        errors: number;
        attention: Array<{
          verdict: string | null;
          problem_claims: unknown[];
        }>;
      };
      expect(summary.errors).toBe(0);
      expect(summary.attention[0].verdict).toBe('unverified');
      expect(summary.attention[0].problem_claims[0]).toEqual({
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'unverified',
        detail: NO_SELF_CMD_DETAIL,
        child_step_idx: 5,
        report_parent_step_idx: 29,
        report_child_step_idx: 9,
      });

      const subRes = await checkSubagentTool({ id: mediatorId }, DIR, reader);
      expect(subRes.ok).toBe(true);
      if (!subRes.ok) throw new Error('unreachable');

      const check = subRes.payload.check as {
        verdict: string;
        reports: Array<{ claims: unknown[] }>;
      };
      expect(check.verdict).toBe('unverified');
      expect(check.reports[0].claims).toEqual([
        {
          kind: 'test_run',
          text: `${C}: 4 passed, 0 failed`,
          status: 'unverified',
          child_step_idx: 5,
          detail: NO_SELF_CMD_DETAIL,
        },
      ]);
    }
  });
});
