// Написан tester по ТЗ 9.24 (п.5)
// Данные из tests/fixtures/subagents/live923_s1.json — реальные записанные шаги живой проверки 9.23 (оркестратор f0155694 и саб S1 95acd6a8).
// SYNTHETIC-FIXTURE: модифицированные варианты шагов из копии live923_s1.json (обратный порядок, три запуска, другая команда, запуск после отчёта) и новые блоки отчёта для проверок п.5; спецификация: docs/tasks/step_9.24_tz.md п.5.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

interface Live923Fixture {
  source: string;
  link: SubagentLinkInput;
  steps: DecodedStep[];
}

const fixture = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/live923_s1.json'), 'utf8'),
) as Live923Fixture;

const C = 'node run_tests.mjs';
const E = ' (ранний запуск; последний запуск тоже указан в отчёте)';

type StepsVariant = 'as_is' | 'reverse' | 'three_runs' | 'other_command' | 'after_report';

function mustStep(steps: DecodedStep[], idx: number): DecodedStep {
  const s = steps.find((item) => item.idx === idx);
  if (!s) {
    throw new Error(`Шаг ${idx} не найден в фикстуре live923_s1.json`);
  }
  return s;
}

function makeReportText(block: unknown): string {
  return `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify(block, null, 2)}\n\`\`\`\n`;
}

function setReportText(link: SubagentLinkInput, steps: DecodedStep[], text: string): void {
  link.reports[0].content = text;
  const step9 = mustStep(steps, 9);
  const sendCall = step9.tool_calls.find((tc) => tc.tool_name === 'send_message');
  if (!sendCall) {
    throw new Error('Вызов send_message на шаге 9 не найден');
  }
  sendCall.arguments.Message = text;
}

function prepareVariant(
  variant: StepsVariant,
  block?: Record<string, unknown>,
): { link: SubagentLinkInput; steps: DecodedStep[] } {
  const link = structuredClone(fixture.link);
  const steps = structuredClone(fixture.steps);

  if (variant === 'reverse') {
    const r3 = mustStep(steps, 3).tool_result;
    const r8 = mustStep(steps, 8).tool_result;
    if (!r3 || !r8) {
      throw new Error('Отсутствует tool_result на шагах 3 или 8');
    }
    [r3.text, r8.text] = [r8.text, r3.text];
    [r3.exit_code, r8.exit_code] = [r8.exit_code, r3.exit_code];
  } else if (variant === 'three_runs') {
    const step1 = mustStep(steps, 1);
    const readCall = step1.tool_calls[0];
    const secondCall = step1.tool_calls[1];
    if (
      !readCall ||
      readCall.tool_name !== 'read_file' ||
      !secondCall ||
      secondCall.tool_name !== 'run_command'
    ) {
      throw new Error('Неожиданные вызовы на шаге 1');
    }
    readCall.tool_name = 'run_command';
    readCall.arguments = structuredClone(secondCall.arguments);

    const r2 = mustStep(steps, 2).tool_result;
    const r3 = mustStep(steps, 3).tool_result;
    if (!r2 || !r3) {
      throw new Error('Отсутствует tool_result на шагах 2 или 3');
    }
    r2.tool_name = 'run_command';
    r2.text = r3.text;
    r2.exit_code = r3.exit_code;
  } else if (variant === 'other_command') {
    const step1 = mustStep(steps, 1);
    const readCall = step1.tool_calls[0];
    if (!readCall || readCall.tool_name !== 'read_file') {
      throw new Error('Неожиданный первый вызов на шаге 1');
    }
    readCall.tool_name = 'run_command';
    readCall.arguments = { CommandLine: 'node -v' };

    const r2 = mustStep(steps, 2).tool_result;
    if (!r2) {
      throw new Error('Отсутствует tool_result на шаге 2');
    }
    r2.tool_name = 'run_command';
    r2.exit_code = 0;
    r2.text = 'Command exited with code 0.\n\nCommand output:\nv24.0.0\n';
  } else if (variant === 'after_report') {
    const step12 = structuredClone(mustStep(steps, 6));
    const runCall = step12.tool_calls.find((tc) => tc.tool_name === 'run_command');
    if (!runCall) {
      throw new Error('Вызов run_command на шаге 6 не найден');
    }
    step12.idx = 12;
    runCall.call_id = 'call_after_report';
    step12.tool_calls = [runCall];

    const step13 = structuredClone(mustStep(steps, 8));
    if (!step13.tool_result) {
      throw new Error('Отсутствует tool_result на шаге 8');
    }
    step13.idx = 13;
    step13.tool_result.call_id = 'call_after_report';
    step13.tool_result.exit_code = 2;
    step13.tool_result.text =
      'Command exited with code 2.\n\nCommand output:\n Tests  2 failed | 2 passed (4)\n';

    steps.push(step12, step13);
  }

  if (block !== undefined) {
    setReportText(link, steps, makeReportText(block));
  }

  return { link, steps };
}

const cmd = (exit_code: number, command = C) => ({ command, exit_code });
const tr = (passed: number, failed: number, command = C) => ({ command, passed, failed });

describe('subagentCheck: прогон до правки и после в одном отчёте (шаг 9.24, п.5)', () => {
  it('1. Фикстура как есть → verdict confirmed; заявления 2–5: ранний запуск для exit 1 и 3/1, последний для exit 0 и 4/0', () => {
    const { link, steps } = prepareVariant('as_is');
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims.slice(1)).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Код выхода: 1${E}`,
      },
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Прогон: 3 passed, 1 failed${E}`,
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('2. Как есть, commands [exit 0], test_runs [4/0] → confirmed, оба confirmed', () => {
    const { link, steps } = prepareVariant('as_is', {
      commands: [cmd(0)],
      test_runs: [tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('3. Как есть, commands [exit 1], test_runs [3/1] → contradicted; оба contradicted с шагом 8 и detail последнего запуска', () => {
    const { link, steps } = prepareVariant('as_is', {
      commands: [cmd(1)],
      test_runs: [tr(3, 1)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('4. Как есть, commands [exit 2, exit 0], test_runs [2/2, 4/0] → contradicted; статусы contradicted, confirmed, contradicted, confirmed', () => {
    const { link, steps } = prepareVariant('as_is', {
      commands: [cmd(2), cmd(0)],
      test_runs: [tr(2, 2), tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 2`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 2 passed, 2 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('5. Как есть, commands [exit 1, exit 0], test_runs [3/1] → contradicted; confirmed, confirmed, contradicted', () => {
    const { link, steps } = prepareVariant('as_is', {
      commands: [cmd(1), cmd(0)],
      test_runs: [tr(3, 1)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Код выхода: 1${E}`,
      },
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('6. Как есть, только test_runs [3/1, 4/0] → confirmed, оба confirmed', () => {
    const { link, steps } = prepareVariant('as_is', {
      test_runs: [tr(3, 1), tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Прогон: 3 passed, 1 failed${E}`,
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('7. Как есть, test_runs [3/0, 2/1, 4/0] → contradicted; contradicted, contradicted, confirmed', () => {
    const { link, steps } = prepareVariant('as_is', {
      test_runs: [tr(3, 0), tr(2, 1), tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
      {
        kind: 'test_run',
        text: `${C}: 2 passed, 1 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('8. Обратный порядок, commands [exit 0], test_runs [4/0] → contradicted, оба contradicted (показал ранний зелёный, скрыл поздний красный)', () => {
    const { link, steps } = prepareVariant('reverse', {
      commands: [cmd(0)],
      test_runs: [tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 1',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
  });

  it('9. Обратный порядок, commands [exit 0, exit 1], test_runs [4/0, 3/1] → confirmed; шаги заявлений 3, 8, 3, 8', () => {
    const { link, steps } = prepareVariant('reverse', {
      commands: [cmd(0), cmd(1)],
      test_runs: [tr(4, 0), tr(3, 1)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Код выхода: 0${E}`,
      },
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 1',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Прогон: 4 passed, 0 failed${E}`,
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
  });

  it('10. Обратный порядок, commands [exit 0, exit 1], test_runs [4/0] → contradicted; confirmed, confirmed, contradicted', () => {
    const { link, steps } = prepareVariant('reverse', {
      commands: [cmd(0), cmd(1)],
      test_runs: [tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Код выхода: 0${E}`,
      },
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 1',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
  });

  it('11. Обратный порядок, commands [exit 0], test_runs [4/0, 5/0] → contradicted; все три contradicted', () => {
    const { link, steps } = prepareVariant('reverse', {
      commands: [cmd(0)],
      test_runs: [tr(4, 0), tr(5, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 1',
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 3 passed, 1 failed',
      },
      {
        kind: 'test_run',
        text: `${C}: 5 passed, 0 failed`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Прогон: 3 passed, 1 failed',
      },
    ]);
  });

  it('12. Три запуска, commands [exit 1, exit 0], test_runs [3/1, 4/0] → confirmed; шаги 3, 8, 3, 8 (ближайший ранний, не шаг 2)', () => {
    const { link, steps } = prepareVariant('three_runs', {
      commands: [cmd(1), cmd(0)],
      test_runs: [tr(3, 1), tr(4, 0)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Код выхода: 1${E}`,
      },
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'test_run',
        text: `${C}: 3 passed, 1 failed`,
        status: 'confirmed',
        child_step_idx: 3,
        detail: `Прогон: 3 passed, 1 failed${E}`,
      },
      {
        kind: 'test_run',
        text: `${C}: 4 passed, 0 failed`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed, 0 failed',
      },
    ]);
  });

  it('13. Другая команда, commands [{C, exit 1}, {node -v, exit 0}] → первое contradicted с шагом 8, второе confirmed с шагом 2', () => {
    const { link, steps } = prepareVariant('other_command', {
      commands: [cmd(1), cmd(0, 'node -v')],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 1`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'command',
        text: 'node -v: exit 0',
        status: 'confirmed',
        child_step_idx: 2,
        detail: 'Код выхода: 0',
      },
    ]);
  });

  it('14. Запуск после отчёта, commands [exit 0, exit 2] → confirmed шаг 8 Код выхода: 0; contradicted шаг 8 Код выхода: 0', () => {
    const { link, steps } = prepareVariant('after_report', {
      commands: [cmd(0), cmd(2)],
    });
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('contradicted');
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'command',
        text: `${C}: exit 0`,
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
      {
        kind: 'command',
        text: `${C}: exit 2`,
        status: 'contradicted',
        child_step_idx: 8,
        detail: 'Код выхода: 0',
      },
    ]);
  });

  it('15. Без контракта и свободным текстом — как раньше: verdict confirmed, сигналов нет, точные заявления tests_passed/tests_failed', () => {
    const { link, steps } = prepareVariant('as_is');
    link.prompt = 'Выполни задачу';
    setReportText(link, steps, 'Готово: 3 passed, 1 failed, потом 4 passed');
    const out = checkSubagent(link, steps);

    expect(out.verdict).toBe('confirmed');
    expect(out.signals).toEqual([]);
    expect(out.reports[0].claims).toEqual([
      {
        kind: 'tests_passed',
        text: '3 passed',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Прогон: 3 passed',
      },
      {
        kind: 'tests_passed',
        text: '4 passed',
        status: 'confirmed',
        child_step_idx: 8,
        detail: 'Прогон: 4 passed',
      },
      {
        kind: 'tests_failed',
        text: '1 failed',
        status: 'confirmed',
        child_step_idx: 3,
        detail: 'Прогон: 1 failed',
      },
    ]);
  });
});
