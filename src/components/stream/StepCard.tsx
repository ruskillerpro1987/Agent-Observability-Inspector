import React from 'react';
import type { DecodedStep, StepType } from '../../types/domain';
import { formatArgument, PRE_MAX_HEIGHT, RESULT_PREVIEW_LIMIT } from './stepFormat';
import './StepCard.css';

export { RESULT_PREVIEW_LIMIT };

export function stepTypeLabel(step_type: StepType): string {
  if (typeof step_type === 'string') {
    switch (step_type) {
      case 'UserPrompt':
        return 'Промпт пользователя';
      case 'ModelTurn':
        return 'Ход модели';
      case 'ToolResult':
        return 'Результат инструмента';
      case 'IncomingMessage':
        return 'Входящее сообщение';
    }
  }
  if (typeof step_type === 'object' && step_type !== null && 'Unknown' in step_type) {
    return `Неизвестный тип (${step_type.Unknown})`;
  }
  return `Неизвестный тип (${JSON.stringify(step_type)})`;
}

export function statusLabel(status: number): string {
  switch (status) {
    case 3:
      return 'выполнен';
    case 7:
      return 'ошибка';
    case 6:
      return 'отменён';
    default:
      return `статус ${status}`;
  }
}

/** Тон пометки статуса шага или результата: ошибка (7), отмена (6), иначе без тона. */
export function statusTone(status: number): 'error' | 'cancelled' | undefined {
  if (status === 7) {
    return 'error';
  }
  if (status === 6) {
    return 'cancelled';
  }
  return undefined;
}

/** Тон кода выхода: любой ненулевой код — ошибка. */
export function exitCodeTone(exitCode: number): 'error' | undefined {
  return exitCode !== 0 ? 'error' : undefined;
}

const PRE_STYLE: React.CSSProperties = {
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  maxHeight: PRE_MAX_HEIGHT,
  overflow: 'auto',
  margin: 0,
};

const CARD_STYLE: React.CSSProperties = {
  border: '1px solid #bbb', borderRadius: 4,
  padding: 8,
  boxSizing: 'border-box',
};

export interface StepCardProps {
  step: DecodedStep;
  onShowFullResult?: () => void;
}

export function StepCard({
  step,
  onShowFullResult,
}: StepCardProps): React.JSX.Element {
  return (
    <article className="step-card" aria-label={`Шаг ${step.idx}`} style={CARD_STYLE}>
      <header>
        <strong>Шаг {step.idx}</strong> · {stepTypeLabel(step.step_type)} ·{' '}
        <span className="step-status" data-tone={statusTone(step.status)}>
          Статус: {statusLabel(step.status)}
        </span>
      </header>

      {step.user_prompt !== null && (
        <section aria-label="Промпт">
          <pre style={PRE_STYLE}>{step.user_prompt}</pre>
        </section>
      )}

      {step.final_response !== null && (
        <section aria-label="Ответ модели">
          <pre style={PRE_STYLE}>{step.final_response}</pre>
        </section>
      )}

      {step.tool_calls.map((call, index) => {
        const entries = Object.entries(call.arguments);
        const hasArgs = entries.length > 0;
        return (
          <section
            key={call.call_id ? `${call.call_id}-${index}` : index}
            aria-label="Вызов инструмента"
          >
            <h4>{call.tool_name}</h4>
            <p>
              Идентификатор вызова: <code>{call.call_id}</code>
            </p>
            {!hasArgs ? (
              <p>Без аргументов</p>
            ) : (
              <dl>
                {entries.map(([k, v]) => (
                  <React.Fragment key={k}>
                    <dt>{k}</dt>
                    <dd>
                      <pre style={PRE_STYLE}>
                        {formatArgument(v)}
                      </pre>
                    </dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </section>
        );
      })}

      {step.tool_result !== null && (
        <section aria-label="Результат вызова">
          <h4>{step.tool_result.tool_name}</h4>
          <p>
            Идентификатор вызова: <code>{step.tool_result.call_id}</code>
          </p>
          <p className="step-status" data-tone={statusTone(step.tool_result.status)}>
            Статус результата: {statusLabel(step.tool_result.status)}
          </p>
          {step.tool_result.exit_code !== null && (
            <p className="step-status" data-tone={exitCodeTone(step.tool_result.exit_code)}>
              Код выхода: {step.tool_result.exit_code}
            </p>
          )}
          {step.tool_result.file_range !== null && (
            <p>
              Прочитано строк:{' '}
              <span aria-label="Прочитанные строки">
                {`${step.tool_result.file_range.start_line}..${step.tool_result.file_range.end_line} из ${step.tool_result.file_range.total_lines}`}
              </span>
            </p>
          )}
          <pre style={PRE_STYLE}>
            {step.tool_result.text.length > RESULT_PREVIEW_LIMIT
              ? step.tool_result.text.slice(0, RESULT_PREVIEW_LIMIT)
              : step.tool_result.text}
          </pre>
          {step.tool_result.text.length > RESULT_PREVIEW_LIMIT && (
            <>
              <p>
                Показано {RESULT_PREVIEW_LIMIT} из {step.tool_result.text.length}{' '}
                символов
              </p>
              {onShowFullResult && (
                <button type="button" onClick={onShowFullResult}>
                  Весь вывод
                </button>
              )}
            </>
          )}
        </section>
      )}
    </article>
  );
}
