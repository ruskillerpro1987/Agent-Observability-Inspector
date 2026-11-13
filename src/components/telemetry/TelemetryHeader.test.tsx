// @vitest-environment jsdom
// Тесты компонента шапки телеметрии модели (шаг 5.2-B, п.2 и п.4 ТЗ).
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import fixture from '../../../tests/fixtures/telemetry/telemetry_rows.json';
import type {
  ExecutionRun,
  ModelCall,
  SessionTelemetry,
  TokenUsage,
} from '../../types/telemetry';
import { TelemetryHeader } from './TelemetryHeader';

const NBSP = '\u00A0';
const EXACT = { normalizer: (s: string) => s };

const ZERO_USAGE: TokenUsage = {
  input_tokens: 0,
  output_tokens: 0,
  cache_read_tokens: 0,
  cache_write_tokens: 0,
  thinking_output_tokens: 0,
  response_output_tokens: 0,
};

function callFromFixture(index: number): ModelCall {
  const row = fixture.gen_metadata[index];
  const e = row.expected;
  const label = e.display_name || e.response_model || `unknown model (enum ${e.model_enum})`;
  return {
    gen_idx: row.origin.gen_metadata_idx,
    step_indices: [...e.step_indices],
    model: {
      display_name: e.display_name,
      response_model: e.response_model,
      model_enum: e.model_enum,
      label,
    },
    usage: { ...e.usage },
    context: { ...e.context },
    time_to_first_token_ms: e.time_to_first_token_ms,
    streaming_duration_ms: e.streaming_duration_ms,
    retries: e.retries,
    error: e.error,
  };
}

function sumUsage(usages: TokenUsage[]): TokenUsage {
  return usages.reduce<TokenUsage>(
    (acc, u) => ({
      input_tokens: acc.input_tokens + u.input_tokens,
      output_tokens: acc.output_tokens + u.output_tokens,
      cache_read_tokens: acc.cache_read_tokens + u.cache_read_tokens,
      cache_write_tokens: acc.cache_write_tokens + u.cache_write_tokens,
      thinking_output_tokens: acc.thinking_output_tokens + u.thinking_output_tokens,
      response_output_tokens: acc.response_output_tokens + u.response_output_tokens,
    }),
    { ...ZERO_USAGE },
  );
}

// SYNTHETIC-FIXTURE: минимальный объект телеметрии для изолированной проверки отдельных веток п.2 ТЗ (B, D, E, F, G, H).
function makeSyntheticTelemetry(over: Partial<SessionTelemetry> = {}): SessionTelemetry {
  const baseCall = callFromFixture(0);
  return {
    calls: [baseCall],
    executions: [],
    models: [{ label: baseCall.model.label, calls: 1, usage: { ...baseCall.usage! } }],
    totals: { ...baseCall.usage! },
    calls_with_usage: 1,
    compactions: [],
    undecoded: [],
    ...over,
  };
}

function rowOfText(region: HTMLElement, prefix: RegExp): HTMLElement {
  const el = within(region).getByText(prefix);
  return el.querySelector('button') ? el : (el.parentElement as HTMLElement);
}

afterEach(cleanup);

describe('TelemetryHeader', () => {
  it('T1 (п.2 A): telemetry === undefined — единственная строка «Нет данных телеметрии» без чисел и кнопок', () => {
    render(<TelemetryHeader telemetry={undefined} stepIdxs={[1, 2]} onJumpToStep={vi.fn()} />);

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(region.textContent).toBe('Нет данных телеметрии');
    expect(within(region).queryAllByRole('button')).toHaveLength(0);
    expect(within(region).queryByRole('alert')).toBeNull();
  });

  it('T2 (п.2 B): calls.length === 0 — сообщение об отсутствии вызовов, с undecoded и без него', () => {
    const emptyTel: SessionTelemetry = {
      calls: [],
      executions: [],
      models: [],
      totals: { ...ZERO_USAGE },
      calls_with_usage: 0,
      compactions: [],
      undecoded: [],
    };
    const { rerender } = render(
      <TelemetryHeader telemetry={emptyTel} stepIdxs={[]} onJumpToStep={vi.fn()} />,
    );

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(within(region).getByText('В базе нет записей о вызовах модели', EXACT).textContent).toBe(
      'В базе нет записей о вызовах модели',
    );
    expect(within(region).queryByRole('alert')).toBeNull();
    expect(region.textContent).not.toContain('Модели:');
    expect(region.textContent).not.toContain('Токены:');
    expect(region.textContent).not.toContain('Контекст:');
    expect(region.textContent).not.toContain('Сжатий контекста');

    rerender(
      <TelemetryHeader
        telemetry={{
          ...emptyTel,
          undecoded: [
            { table: 'gen_metadata', idx: 0, reason: 'corrupt protobuf' },
            { table: 'executor_metadata', idx: 1, reason: 'NULL data' },
          ],
        }}
        stepIdxs={[]}
        onJumpToStep={vi.fn()}
      />,
    );

    expect(within(region).getByText('В базе нет записей о вызовах модели', EXACT)).toBeTruthy();
    const alert = within(region).getByRole('alert');
    expect(alert.textContent).toBe('Не разобрано строк телеметрии: 2 — данные неполные');
  });

  it('T3 (п.2 C–H): точный вывод строк на expected-данных фикстуры telemetry_rows.json', () => {
    const c28 = callFromFixture(3);
    const c29 = callFromFixture(4);
    const c45 = callFromFixture(2);
    const c80 = callFromFixture(5);

    const flashUsage = sumUsage([c28.usage!, c29.usage!, c80.usage!]);
    const hydrogenUsage = c45.usage!;
    const totals = sumUsage([flashUsage, hydrogenUsage]);
    const exec0 = fixture.executor_metadata[0];

    const tel: SessionTelemetry = {
      calls: [c28, c29, c45, c80],
      executions: [
        {
          exec_idx: exec0.origin.executor_metadata_idx,
          termination_reason: exec0.expected.termination_reason,
          termination_name: 'EXECUTOR_TERMINATION_REASON_USER_CANCELED',
          generator_invocations: exec0.expected.generator_invocations,
          last_step_idx: exec0.expected.last_step_idx,
          execution_error: exec0.expected.execution_error,
        },
      ],
      models: [
        { label: 'Gemini 3.8 Flash (High)', calls: 3, usage: flashUsage },
        { label: 'Gemini 4 Hydrogen (High)', calls: 1, usage: hydrogenUsage },
      ],
      totals,
      calls_with_usage: 4,
      compactions: [
        {
          gen_idx: c29.gen_idx,
          step_indices: c29.step_indices,
          truncation_reason: c29.context!.truncation_reason,
          estimated_tokens_used: c29.context!.estimated_tokens_used,
        },
        {
          gen_idx: c45.gen_idx,
          step_indices: c45.step_indices,
          truncation_reason: c45.context!.truncation_reason,
          estimated_tokens_used: c45.context!.estimated_tokens_used,
        },
      ],
      undecoded: [],
    };

    render(
      <TelemetryHeader
        telemetry={tel}
        stepIdxs={[78, 81, 82, 155, 193]}
        onJumpToStep={vi.fn()}
      />,
    );

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });

    expect(
      within(region).getByText(
        'Модели: Gemini 3.8 Flash (High) (3), Gemini 4 Hydrogen (High) (1)',
        EXACT,
      ).textContent,
    ).toBe('Модели: Gemini 3.8 Flash (High) (3), Gemini 4 Hydrogen (High) (1)');

    const expectedTokens = `Токены: вход 286${NBSP}880, из кэша 281${NBSP}245, выход 31${NBSP}733 (размышления 1${NBSP}948, ответ 29${NBSP}785)`;
    expect(within(region).getByText(expectedTokens, EXACT).textContent).toBe(expectedTokens);
    expect(region.textContent).not.toContain('запись в кэш');
    expect(region.textContent).not.toContain('вызовов');

    const expectedContext = `Контекст: 242${NBSP}502 из 512${NBSP}000 (оценка)`;
    expect(within(region).getByText(expectedContext, EXACT).textContent).toBe(expectedContext);

    expect(within(region).getByText('Сжатий контекста: 2', EXACT).textContent).toBe(
      'Сжатий контекста: 2',
    );
    const compactionRows = within(region).getAllByText(/^лимит токенов/);
    expect(compactionRows).toHaveLength(2);
    const compRow0 = compactionRows[0].querySelector('button')
      ? compactionRows[0]
      : (compactionRows[0].parentElement as HTMLElement);
    const compRow1 = compactionRows[1].querySelector('button')
      ? compactionRows[1]
      : (compactionRows[1].parentElement as HTMLElement);
    expect(within(compRow0).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'шаг 81',
      'шаг 82',
    ]);
    expect(within(compRow1).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 155']);

    expect(within(region).getByText('Запусков агента: 1', EXACT).textContent).toBe(
      'Запусков агента: 1',
    );
    const execRow = rowOfText(region, /^Запуск 6: остановлен пользователем/);
    expect(within(execRow).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 193']);

    expect(within(region).getByText('Ошибки модели: 1', EXACT).textContent).toBe(
      'Ошибки модели: 1',
    );
    const errRow = rowOfText(region, /^вызов 80: stream reading error: context canceled/);
    expect(within(errRow).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 193']);

    expect(within(region).queryByRole('alert')).toBeNull();
  });

  it('T4 (п.2 D): условные части строки «Токены» (запись в кэш, «по N из M вызовов» и оба условия вместе)', () => {
    const c0 = callFromFixture(0);
    const c1: ModelCall = { ...callFromFixture(1), usage: null };

    // 1) Только cache_write_tokens > 0
    const { rerender } = render(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          totals: { ...c0.usage!, cache_write_tokens: 12345 },
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );
    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    const onlyCacheWrite = `Токены: вход 26${NBSP}404, из кэша 0, выход 473 (размышления 263, ответ 210), запись в кэш 12${NBSP}345`;
    expect(within(region).getByText(onlyCacheWrite, EXACT).textContent).toBe(onlyCacheWrite);

    // 2) Только calls_with_usage < calls.length
    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [c0, c1],
          calls_with_usage: 1,
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );
    const onlyPartial = `Токены: вход 26${NBSP}404, из кэша 0, выход 473 (размышления 263, ответ 210) — по 1 из 2 вызовов`;
    expect(within(region).getByText(onlyPartial, EXACT).textContent).toBe(onlyPartial);

    // 3) Оба условия одновременно
    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [c0, c1],
          calls_with_usage: 1,
          totals: { ...c0.usage!, cache_write_tokens: 3333 },
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );
    const both = `Токены: вход 26${NBSP}404, из кэша 0, выход 473 (размышления 263, ответ 210), запись в кэш 3${NBSP}333 — по 1 из 2 вызовов`;
    expect(within(region).getByText(both, EXACT).textContent).toBe(both);
  });

  it('T5 (п.2 E): берёт последний вызов с не-null context; если у всех context: null — строки нет', () => {
    const c0 = callFromFixture(0); // estimated 41487 / 256000
    const c1 = callFromFixture(1); // estimated 72347 / 256000
    const cLastNull: ModelCall = { ...callFromFixture(2), context: null };

    const { rerender } = render(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [c0, c1, cLastNull],
          calls_with_usage: 3,
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    const expected = `Контекст: 72${NBSP}347 из 256${NBSP}000 (оценка)`;
    expect(within(region).getByText(expected, EXACT).textContent).toBe(expected);

    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [{ ...c0, context: null }, cLastNull],
          calls_with_usage: 2,
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );
    expect(region.textContent).not.toContain('Контекст:');
  });

  it('T6 (п.2 F): причины сжатия (1, 2, иное), порядок событий и «Сжатий контекста не было»', () => {
    const { rerender } = render(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({ compactions: [] })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(within(region).getByText('Сжатий контекста не было', EXACT).textContent).toBe(
      'Сжатий контекста не было',
    );

    // SYNTHETIC-FIXTURE: проверка всех трёх веток причины сжатия (1, 2, иное=9) в заданном порядке (п.2 F).
    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          compactions: [
            { gen_idx: 2, step_indices: [10], truncation_reason: 1, estimated_tokens_used: 100000 },
            { gen_idx: 5, step_indices: [20, 21], truncation_reason: 2, estimated_tokens_used: 200000 },
            { gen_idx: 8, step_indices: [30], truncation_reason: 9, estimated_tokens_used: 220000 },
          ],
        })}
        stepIdxs={[10, 20, 21, 30]}
        onJumpToStep={vi.fn()}
      />,
    );

    expect(region.textContent).not.toContain('Сжатий контекста не было');
    expect(within(region).getByText('Сжатий контекста: 3', EXACT).textContent).toBe(
      'Сжатий контекста: 3',
    );

    const r1 = rowOfText(region, /^истёк кэш/);
    const r2 = rowOfText(region, /^лимит токенов/);
    const r3 = rowOfText(region, /^причина 9/);

    expect(within(r1).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 10']);
    expect(within(r2).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'шаг 20',
      'шаг 21',
    ]);
    expect(within(r3).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 30']);

    expect(r1.compareDocumentPosition(r2) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(r2.compareDocumentPosition(r3) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('T7 (п.2 G): все строки таблицы termination_reason (1, 2, 3, 6, 11, иное), пропуск 4 и execution_error', () => {
    const { rerender } = render(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({ executions: [] })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );
    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(region.textContent).not.toContain('Запусков агента');

    // SYNTHETIC-FIXTURE: все значения таблицы G (1, 2, 3, 4, 6, 11, 7, 99) с проверкой execution_error и порядка (п.2 G).
    const executions: ExecutionRun[] = [
      {
        exec_idx: 0,
        termination_reason: 4,
        termination_name: 'EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL',
        generator_invocations: 2,
        last_step_idx: 5,
        execution_error: null,
      },
      {
        exec_idx: 1,
        termination_reason: 1,
        termination_name: 'EXECUTOR_TERMINATION_REASON_ERROR',
        generator_invocations: 1,
        last_step_idx: 11,
        execution_error: 'stream timeout',
      },
      {
        exec_idx: 2,
        termination_reason: 2,
        termination_name: 'EXECUTOR_TERMINATION_REASON_USER_CANCELED',
        generator_invocations: 1,
        last_step_idx: 12,
        execution_error: null,
      },
      {
        exec_idx: 3,
        termination_reason: 3,
        termination_name: 'EXECUTOR_TERMINATION_REASON_MAX_INVOCATIONS',
        generator_invocations: 50,
        last_step_idx: 13,
        execution_error: null,
      },
      {
        exec_idx: 4,
        termination_reason: 6,
        termination_name: 'EXECUTOR_TERMINATION_REASON_MAX_FORCED_INVOCATIONS',
        generator_invocations: 5,
        last_step_idx: 14,
        execution_error: null,
      },
      {
        exec_idx: 5,
        termination_reason: 11,
        termination_name: 'EXECUTOR_TERMINATION_REASON_MAX_TOKEN_BUDGET_EXCEEDED',
        generator_invocations: 3,
        last_step_idx: 15,
        execution_error: null,
      },
      {
        exec_idx: 6,
        termination_reason: 7,
        termination_name: 'EXECUTOR_TERMINATION_REASON_EARLY_CONTINUE',
        generator_invocations: 1,
        last_step_idx: 16,
        execution_error: null,
      },
      {
        exec_idx: 7,
        termination_reason: 99,
        termination_name: 'UNKNOWN(99)',
        generator_invocations: 1,
        last_step_idx: 17,
        execution_error: 'unexpected code',
      },
    ];

    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({ executions })}
        stepIdxs={[5, 11, 12, 13, 14, 15, 16, 17]}
        onJumpToStep={vi.fn()}
      />,
    );

    expect(within(region).getByText('Запусков агента: 8', EXACT).textContent).toBe(
      'Запусков агента: 8',
    );
    expect(region.textContent).not.toContain('Запуск 0:');
    expect(region.textContent).not.toContain('NO_TOOL_CALL');

    const expectedRows: Array<[RegExp, string]> = [
      [/^Запуск 1: ошибка: stream timeout/, 'шаг 11'],
      [/^Запуск 2: остановлен пользователем/, 'шаг 12'],
      [/^Запуск 3: лимит вызовов модели/, 'шаг 13'],
      [/^Запуск 4: лимит принудительных вызовов/, 'шаг 14'],
      [/^Запуск 5: исчерпан бюджет токенов/, 'шаг 15'],
      [/^Запуск 6: EXECUTOR_TERMINATION_REASON_EARLY_CONTINUE/, 'шаг 16'],
      [/^Запуск 7: UNKNOWN\(99\): unexpected code/, 'шаг 17'],
    ];

    const rowEls = expectedRows.map(([pattern, btnText]) => {
      const row = rowOfText(region, pattern);
      const buttons = within(row).getAllByRole('button');
      expect(buttons.map((b) => b.textContent)).toEqual([btnText]);
      expect(row.lastElementChild?.tagName === 'BUTTON' || row.lastChild?.nodeName === 'BUTTON').toBe(
        true,
      );
      return row;
    });

    for (let i = 0; i < rowEls.length - 1; i++) {
      expect(
        rowEls[i].compareDocumentPosition(rowEls[i + 1]) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  });

  it('T8 (п.2 H): ошибки модели (игнор пустых/null) и role="alert" только при undecoded.length > 0', () => {
    const cOk = { ...callFromFixture(0), gen_idx: 0, error: null };
    const cEmptyErr = { ...callFromFixture(1), gen_idx: 1, error: '' };
    const cErr1 = { ...callFromFixture(5), gen_idx: 2, step_indices: [193, 194] };
    // SYNTHETIC-FIXTURE: вторая ошибка модели для проверки множественных строк ошибок (п.2 H).
    const cErr2: ModelCall = {
      ...callFromFixture(1),
      gen_idx: 3,
      step_indices: [200],
      error: 'rate limit exceeded',
    };

    const { rerender } = render(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [cOk, cEmptyErr],
          calls_with_usage: 2,
          undecoded: [],
        })}
        stepIdxs={[1]}
        onJumpToStep={vi.fn()}
      />,
    );

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(region.textContent).not.toContain('Ошибки модели');
    expect(within(region).queryByRole('alert')).toBeNull();

    rerender(
      <TelemetryHeader
        telemetry={makeSyntheticTelemetry({
          calls: [cOk, cEmptyErr, cErr1, cErr2],
          calls_with_usage: 4,
          undecoded: [{ table: 'gen_metadata', idx: 4, reason: 'missing field 1' }],
        })}
        stepIdxs={[193, 194, 200]}
        onJumpToStep={vi.fn()}
      />,
    );

    expect(within(region).getByText('Ошибки модели: 2', EXACT).textContent).toBe(
      'Ошибки модели: 2',
    );
    const e1 = rowOfText(region, /^вызов 2: stream reading error: context canceled/);
    const e2 = rowOfText(region, /^вызов 3: rate limit exceeded/);
    expect(within(e1).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'шаг 193',
      'шаг 194',
    ]);
    expect(within(e2).getAllByRole('button').map((b) => b.textContent)).toEqual(['шаг 200']);

    const alert = within(region).getByRole('alert');
    expect(alert.textContent).toBe('Не разобрано строк телеметрии: 1 — данные неполные');
  });

  it('T9 (п.2 Кнопки шагов): нажатие вызывает onJumpToStep(idx), отсутствующий шаг — disabled, title «шага нет в сессии»', () => {
    const onJumpToStep = vi.fn();
    const cErr = callFromFixture(5); // gen_idx 80, step_indices [193]

    // SYNTHETIC-FIXTURE: кнопки в сжатиях, запусках и ошибках — часть idx есть в stepIdxs, часть отсутствует (п.2).
    const tel = makeSyntheticTelemetry({
      calls: [cErr],
      compactions: [
        { gen_idx: 1, step_indices: [10, 999], truncation_reason: 1, estimated_tokens_used: 50000 },
      ],
      executions: [
        {
          exec_idx: 0,
          termination_reason: 2,
          termination_name: 'EXECUTOR_TERMINATION_REASON_USER_CANCELED',
          generator_invocations: 1,
          last_step_idx: 888,
          execution_error: null,
        },
        {
          exec_idx: 1,
          termination_reason: 1,
          termination_name: 'EXECUTOR_TERMINATION_REASON_ERROR',
          generator_invocations: 1,
          last_step_idx: 20,
          execution_error: 'err',
        },
      ],
    });

    render(<TelemetryHeader telemetry={tel} stepIdxs={[10, 20]} onJumpToStep={onJumpToStep} />);

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });

    for (const existingIdx of [10, 20]) {
      const btn = within(region).getByRole('button', {
        name: `шаг ${existingIdx}`,
      }) as HTMLButtonElement;
      expect(btn.getAttribute('type')).toBe('button');
      expect(btn.disabled).toBe(false);
      fireEvent.click(btn);
    }
    expect(onJumpToStep).toHaveBeenCalledTimes(2);
    expect(onJumpToStep).toHaveBeenNthCalledWith(1, 10);
    expect(onJumpToStep).toHaveBeenNthCalledWith(2, 20);

    onJumpToStep.mockClear();

    for (const missingIdx of [999, 888, 193]) {
      const btn = within(region).getByRole('button', {
        name: `шаг ${missingIdx}`,
      }) as HTMLButtonElement;
      expect(btn.getAttribute('type')).toBe('button');
      expect(btn.disabled).toBe(true);
      expect(btn.getAttribute('title')).toBe('шага нет в сессии');
      fireEvent.click(btn);
    }
    expect(onJumpToStep).not.toHaveBeenCalled();
  });

  it('T10 (п.4 Настоящие данные): объект из fixture_db_7363ff4a в telemetry_rows.json', () => {
    const db = fixture.fixture_db_7363ff4a;
    const firstCall = callFromFixture(6); // 7363ff4a #0
    const lastCall: ModelCall = {
      ...firstCall,
      gen_idx: db.last_call.gen_idx,
      step_indices: [...db.last_call.step_indices],
      context: { ...db.last_call.context },
    };
    // SYNTHETIC-FIXTURE: промежуточные gen_idx 1..21 для соответствия calls.length === gen_metadata_rows === 23 из fixture_db_7363ff4a.
    const middleCalls: ModelCall[] = Array.from({ length: db.gen_metadata_rows - 2 }, (_, i) => ({
      ...firstCall,
      gen_idx: i + 1,
      step_indices: [i + 4],
      context: null,
    }));

    const tel: SessionTelemetry = {
      calls: [firstCall, ...middleCalls, lastCall],
      executions: db.executions.map((e) => ({
        exec_idx: e.exec_idx,
        termination_reason: e.termination_reason,
        termination_name: 'EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL',
        generator_invocations: e.generator_invocations,
        last_step_idx: e.last_step_idx,
        execution_error: e.execution_error,
      })),
      models: db.models.map((m) => ({
        label: m.label,
        calls: m.calls,
        usage: { ...db.totals },
      })),
      totals: { ...db.totals },
      calls_with_usage: db.calls_with_usage,
      compactions: [],
      undecoded: [],
    };

    render(<TelemetryHeader telemetry={tel} stepIdxs={[1, 2, 3, 102]} onJumpToStep={vi.fn()} />);

    const region = screen.getByRole('region', { name: 'Телеметрия модели' });
    expect(within(region).getByText('Модели: gemini-3.8-flash-n (23)', EXACT).textContent).toBe(
      'Модели: gemini-3.8-flash-n (23)',
    );

    const expectedTotals = `Токены: вход 106${NBSP}100, из кэша 1${NBSP}122${NBSP}706, выход 34${NBSP}392 (размышления 22${NBSP}340, ответ 12${NBSP}052)`;
    expect(within(region).getByText(expectedTotals, EXACT).textContent).toBe(expectedTotals);
    expect(region.textContent).not.toContain('запись в кэш');
    expect(region.textContent).not.toContain('из 23 вызовов');

    const expectedContext = `Контекст: 95${NBSP}808 из 256${NBSP}000 (оценка)`;
    expect(within(region).getByText(expectedContext, EXACT).textContent).toBe(expectedContext);

    expect(within(region).getByText('Сжатий контекста не было', EXACT).textContent).toBe(
      'Сжатий контекста не было',
    );
    expect(within(region).getByText('Запусков агента: 2', EXACT).textContent).toBe(
      'Запусков агента: 2',
    );
    expect(region.textContent).not.toContain('Запуск 0:');
    expect(region.textContent).not.toContain('Запуск 1:');
    expect(region.textContent).not.toContain('Ошибки модели');
    expect(within(region).queryByRole('alert')).toBeNull();
  });
});
