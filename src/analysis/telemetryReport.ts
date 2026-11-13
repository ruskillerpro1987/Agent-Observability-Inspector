import type { SessionTelemetry } from '../types/telemetry';

function compactionReasonLabel(reason: number): string {
  switch (reason) {
    case 1:
      return 'истёк кэш';
    case 2:
      return 'лимит токенов';
    default:
      return `причина ${reason}`;
  }
}

export function formatTelemetryMarkdown(telemetry: SessionTelemetry): string {
  const lines: string[] = ['## Модели и токены'];

  if (telemetry.models.length === 0) {
    lines.push('- Модели: — нет —');
  } else {
    for (const model of telemetry.models) {
      lines.push(`- Модель ${model.label}: вызовов ${model.calls}`);
    }
  }

  const t = telemetry.totals;
  lines.push(
    `- Итого токенов (вызовов с usage: ${telemetry.calls_with_usage}): ` +
      `вход ${t.input_tokens}, из кэша ${t.cache_read_tokens}, запись в кэш ${t.cache_write_tokens}, ` +
      `выход ${t.output_tokens} (размышления ${t.thinking_output_tokens} / ответ ${t.response_output_tokens})`,
  );

  let lastContext: { estimated_tokens_used: number; max_context_tokens: number } | null = null;
  for (let i = telemetry.calls.length - 1; i >= 0; i--) {
    const ctx = telemetry.calls[i].context;
    if (ctx !== null) {
      lastContext = ctx;
      break;
    }
  }

  if (lastContext !== null) {
    lines.push(
      `- Контекст (оценка): ${lastContext.estimated_tokens_used} / ${lastContext.max_context_tokens}`,
    );
  } else {
    lines.push('- Контекст (оценка): — нет данных —');
  }

  if (telemetry.compactions.length === 0) {
    lines.push('- Сжатий контекста не было');
  } else {
    for (const c of telemetry.compactions) {
      const steps = c.step_indices.join(', ');
      lines.push(
        `- Сжатие контекста (#${c.gen_idx}): шаги ${steps} — ${compactionReasonLabel(c.truncation_reason)} (оценка ${c.estimated_tokens_used})`,
      );
    }
  }

  for (const ex of telemetry.executions) {
    const errSuffix = ex.execution_error ? ` — ${ex.execution_error}` : '';
    lines.push(
      `- Запуск #${ex.exec_idx}: ${ex.termination_name}, последний шаг ${ex.last_step_idx}, вызовов ${ex.generator_invocations}${errSuffix}`,
    );
  }

  for (const call of telemetry.calls) {
    if (call.error !== null && call.error !== '') {
      lines.push(`- Ошибка вызова #${call.gen_idx}: ${call.error}`);
    }
  }

  if (telemetry.undecoded.length > 0) {
    lines.push(`- Не разобрано строк телеметрии: ${telemetry.undecoded.length}`);
    for (const u of telemetry.undecoded) {
      lines.push(`  - ${u.table}#${u.idx}: ${u.reason}`);
    }
  }

  return lines.join('\n');
}
