import React, { useMemo } from 'react';
import type { ContextWindow, ExecutionRun, SessionTelemetry } from '../../types/telemetry';
import { formatCount } from './format';

export interface TelemetryHeaderProps {
  telemetry: SessionTelemetry | undefined;
  stepIdxs: readonly number[];
  onJumpToStep: (idx: number) => void;
}

const TERMINATION_LABELS: Readonly<Record<number, string>> = {
  1: 'ошибка',
  2: 'остановлен пользователем',
  3: 'лимит вызовов модели',
  6: 'лимит принудительных вызовов',
  11: 'исчерпан бюджет токенов',
};

function compactionReasonText(reason: number): string {
  if (reason === 1) {
    return 'истёк кэш';
  }
  if (reason === 2) {
    return 'лимит токенов';
  }
  return `причина ${reason}`;
}

function terminationLabel(exec: ExecutionRun): string {
  return TERMINATION_LABELS[exec.termination_reason] ?? exec.termination_name;
}

function findLastContext(telemetry: SessionTelemetry): ContextWindow | null {
  for (let i = telemetry.calls.length - 1; i >= 0; i -= 1) {
    const ctx = telemetry.calls[i].context;
    if (ctx !== null) {
      return ctx;
    }
  }
  return null;
}

export function TelemetryHeader({
  telemetry,
  stepIdxs,
  onJumpToStep,
}: TelemetryHeaderProps): React.JSX.Element {
  const stepSet = useMemo(() => new Set(stepIdxs), [stepIdxs]);

  if (telemetry === undefined) {
    return (
      <section className="telemetry-header" aria-label="Телеметрия модели">
        <div className="telemetry-row">Нет данных телеметрии</div>
      </section>
    );
  }

  const undecodedAlert =
    telemetry.undecoded.length > 0 ? (
      <div className="telemetry-row telemetry-alert" role="alert">
        {`Не разобрано строк телеметрии: ${telemetry.undecoded.length} — данные неполные`}
      </div>
    ) : null;

  if (telemetry.calls.length === 0) {
    return (
      <section className="telemetry-header" aria-label="Телеметрия модели">
        <div className="telemetry-row">В базе нет записей о вызовах модели</div>
        {undecodedAlert}
      </section>
    );
  }

  const renderStepButtons = (indices: readonly number[], keyPrefix: string) =>
    indices.map((idx, pos) => {
      const exists = stepSet.has(idx);
      return (
        <button
          key={`${keyPrefix}-${idx}-${pos}`}
          type="button"
          className="telemetry-step-btn"
          disabled={!exists}
          title={exists ? undefined : 'шага нет в сессии'}
          onClick={exists ? () => onJumpToStep(idx) : undefined}
        >
          {`шаг ${idx}`}
        </button>
      );
    });

  const { totals } = telemetry;
  let tokensLine = `Токены: вход ${formatCount(totals.input_tokens)}, из кэша ${formatCount(totals.cache_read_tokens)}, выход ${formatCount(totals.output_tokens)} (размышления ${formatCount(totals.thinking_output_tokens)}, ответ ${formatCount(totals.response_output_tokens)})`;
  if (totals.cache_write_tokens > 0) {
    tokensLine += `, запись в кэш ${formatCount(totals.cache_write_tokens)}`;
  }
  if (telemetry.calls_with_usage < telemetry.calls.length) {
    tokensLine += ` — по ${telemetry.calls_with_usage} из ${telemetry.calls.length} вызовов`;
  }

  const lastContext = findLastContext(telemetry);
  const nonNormalExecutions = telemetry.executions.filter(
    (exec) => exec.termination_reason !== 4,
  );
  const errorCalls = telemetry.calls.filter((call) => Boolean(call.error));

  return (
    <section className="telemetry-header" aria-label="Телеметрия модели">
      <div className="telemetry-row">
        {`Модели: ${telemetry.models.map((m) => `${m.label} (${m.calls})`).join(', ')}`}
      </div>
      <div className="telemetry-row">{tokensLine}</div>
      {lastContext !== null && (
        <div className="telemetry-row">
          {`Контекст: ${formatCount(lastContext.estimated_tokens_used)} из ${formatCount(lastContext.max_context_tokens)} (оценка)`}
        </div>
      )}
      {telemetry.compactions.length === 0 ? (
        <div className="telemetry-row">Сжатий контекста не было</div>
      ) : (
        <>
          <div className="telemetry-row">
            {`Сжатий контекста: ${telemetry.compactions.length}`}
          </div>
          {telemetry.compactions.map((comp) => (
            <div key={`comp-${comp.gen_idx}`} className="telemetry-row">
              {compactionReasonText(comp.truncation_reason)}{' '}
              {renderStepButtons(comp.step_indices, `comp-${comp.gen_idx}`)}
            </div>
          ))}
        </>
      )}
      {telemetry.executions.length > 0 && (
        <>
          <div className="telemetry-row">
            {`Запусков агента: ${telemetry.executions.length}`}
          </div>
          {nonNormalExecutions.map((exec) => {
            const errorSuffix = exec.execution_error ? `: ${exec.execution_error}` : '';
            return (
              <div key={`exec-${exec.exec_idx}`} className="telemetry-row">
                {`Запуск ${exec.exec_idx}: ${terminationLabel(exec)}${errorSuffix}`}{' '}
                {renderStepButtons([exec.last_step_idx], `exec-${exec.exec_idx}`)}
              </div>
            );
          })}
        </>
      )}
      {errorCalls.length > 0 && (
        <>
          <div className="telemetry-row">{`Ошибки модели: ${errorCalls.length}`}</div>
          {errorCalls.map((call) => (
            <div key={`err-${call.gen_idx}`} className="telemetry-row">
              {`вызов ${call.gen_idx}: ${call.error}`}{' '}
              {renderStepButtons(call.step_indices, `err-${call.gen_idx}`)}
            </div>
          ))}
        </>
      )}
      {undecodedAlert}
    </section>
  );
}
