// Тесты форматирования телеметрии в Markdown (шаг 5.2-A, п.2.2 и раздел 4 ТЗ).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import fixture from './fixtures/telemetry/telemetry_rows.json';
import { formatTelemetryMarkdown } from '../src/analysis/telemetryReport';
import type { ModelCall, SessionTelemetry, TokenUsage } from '../src/types/telemetry';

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
    {
      input_tokens: 0,
      output_tokens: 0,
      cache_read_tokens: 0,
      cache_write_tokens: 0,
      thinking_output_tokens: 0,
      response_output_tokens: 0,
    },
  );
}

describe('formatTelemetryMarkdown', () => {
  it('M1: полный отчёт по expected фикстурам (модели, точные числа, оценка, обе причины сжатия, запуски, ошибки, undecoded)', () => {
    // 7423b335 #28 (idx 3), #29 (idx 4), 59203904 #45 (idx 2), ad874d40 #80 (idx 5)
    const c28 = callFromFixture(3);
    const c29 = callFromFixture(4);
    const c45 = callFromFixture(2);
    const c80 = callFromFixture(5);

    const flashCalls = [c28, c29, c80];
    const flashUsage = sumUsage(flashCalls.map((c) => c.usage!));
    const hydrogenUsage = c45.usage!;
    const totals = sumUsage([flashUsage, hydrogenUsage]);

    const exec0 = fixture.executor_metadata[0]; // ad874d40 #6, USER_CANCELED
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
        {
          exec_idx: 7,
          termination_reason: 1,
          termination_name: 'EXECUTOR_TERMINATION_REASON_ERROR',
          generator_invocations: 2,
          last_step_idx: 205,
          execution_error: 'backend timeout',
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
          truncation_reason: 2,
          estimated_tokens_used: c29.context!.estimated_tokens_used,
        },
        {
          gen_idx: c45.gen_idx,
          step_indices: c45.step_indices,
          truncation_reason: 1,
          estimated_tokens_used: c45.context!.estimated_tokens_used,
        },
      ],
      undecoded: [
        { table: 'gen_metadata', idx: 12, reason: 'missing field 1 (chat_model)' },
        { table: 'executor_metadata', idx: 3, reason: 'NULL data' },
      ],
    };

    const md = formatTelemetryMarkdown(tel);
    const lines = md.split('\n');

    expect(lines[0]).toBe('## Модели и токены');

    // Для каждой модели строка с label и числом вызовов
    expect(lines.some((l) => l.includes('Gemini 3.8 Flash (High)') && /\b3\b/.test(l))).toBe(true);
    expect(lines.some((l) => l.includes('Gemini 4 Hydrogen (High)') && /\b1\b/.test(l))).toBe(true);

    // Итоги точными числами без округления
    for (const num of [
      totals.input_tokens,
      totals.cache_read_tokens,
      totals.cache_write_tokens,
      totals.output_tokens,
      totals.thinking_output_tokens,
      totals.response_output_tokens,
    ]) {
      expect(md).toContain(String(num));
    }

    // Контекст: последний вызов (c80: 242502 / 512000) со словом «оценка»
    expect(
      lines.some(
        (l) =>
          l.includes(String(c80.context!.estimated_tokens_used)) &&
          l.includes(String(c80.context!.max_context_tokens)) &&
          /оценка/i.test(l),
      ),
    ).toBe(true);

    // Сжатия контекста: номера шагов и обе причины («лимит токенов», «истёк кэш»)
    expect(md).toContain('лимит токенов');
    expect(md).toContain('истёк кэш');
    expect(md).toContain('81');
    expect(md).toContain('82');
    expect(md).toContain('155');

    // Запуски агента: номер, termination_name, last_step_idx, execution_error
    expect(
      lines.some(
        (l) =>
          l.includes('6') &&
          l.includes('EXECUTOR_TERMINATION_REASON_USER_CANCELED') &&
          l.includes('193'),
      ),
    ).toBe(true);
    expect(
      lines.some(
        (l) =>
          l.includes('7') &&
          l.includes('EXECUTOR_TERMINATION_REASON_ERROR') &&
          l.includes('205') &&
          l.includes('backend timeout'),
      ),
    ).toBe(true);

    // Вызовы с error: номер и текст
    expect(
      lines.some(
        (l) => l.includes('80') && l.includes('stream reading error: context canceled'),
      ),
    ).toBe(true);

    // Неразобранные строки телеметрии
    expect(md).toContain('Не разобрано строк телеметрии: 2');
    expect(md).toContain('gen_metadata#12: missing field 1 (chat_model)');
    expect(md).toContain('executor_metadata#3: NULL data');
  });

  it('M2: без сжатий и без ошибок по fixture_db_7363ff4a («сжатий контекста не было»)', () => {
    const db = fixture.fixture_db_7363ff4a;
    const c0 = callFromFixture(6); // 7363ff4a #0
    const lastCall: ModelCall = {
      ...c0,
      gen_idx: db.last_call.gen_idx,
      step_indices: [...db.last_call.step_indices],
      context: { ...db.last_call.context },
    };

    const tel: SessionTelemetry = {
      calls: [c0, lastCall],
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

    const md = formatTelemetryMarkdown(tel);
    expect(md.startsWith('## Модели и токены')).toBe(true);
    expect(md).toContain('gemini-3.8-flash-n');
    expect(md).toContain('23');
    expect(md).toContain(String(db.totals.input_tokens));
    expect(md).toContain(String(db.totals.cache_read_tokens));
    expect(md).toContain(String(db.totals.output_tokens));
    expect(md).toContain(String(db.totals.thinking_output_tokens));
    expect(md).toContain(String(db.totals.response_output_tokens));
    expect(md).toContain(String(db.last_call.context.estimated_tokens_used));
    expect(md).toContain(String(db.last_call.context.max_context_tokens));
    expect(md).toMatch(/оценка/i);
    expect(md).toMatch(/сжатий контекста не было/i);
    expect(md).not.toContain('Не разобрано строк телеметрии');
  });
});
