// CONTRACT-STUB
import React from 'react';
import type { DecodedStep } from '../../types/domain';
import { statusLabel, stepTypeLabel } from './StepCard';
import type { CallIndex } from './stepSummary';

export const ROW_HEIGHT = 56;
export const ROW_GAP = 8;
export const ROW_STRIDE = ROW_HEIGHT + ROW_GAP;
export const SUMMARY_MAX = 200;

function firstNonEmptyLine(text: string | null | undefined): string | null {
  if (text == null) {
    return null;
  }
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
  }
  return null;
}

function truncate(text: string): string {
  if (text.length > SUMMARY_MAX) {
    return text.slice(0, SUMMARY_MAX) + '…';
  }
  return text;
}

export function summaryOf(step: DecodedStep): string {
  const prompt = firstNonEmptyLine(step.user_prompt);
  if (prompt !== null) {
    return truncate(prompt);
  }

  const response = firstNonEmptyLine(step.final_response);
  if (response !== null) {
    return truncate(response);
  }

  if (step.tool_calls && step.tool_calls.length > 0) {
    const joined = step.tool_calls
      .map((c) => c.tool_name)
      .filter((n) => typeof n === 'string' && n.length > 0)
      .join(', ');
    const calls = firstNonEmptyLine(joined);
    if (calls !== null) {
      return truncate(calls);
    }
  }

  if (step.tool_result && step.tool_result.tool_name) {
    const result = firstNonEmptyLine(step.tool_result.tool_name);
    if (result !== null) {
      return truncate(result);
    }
  }

  return '';
}

export interface StepRowProps {
  step: DecodedStep;
  selected?: boolean;
  onSelect: (idx: number) => void;
  calls?: CallIndex;
}

export function StepRow({
  step,
  selected = false,
  onSelect,
  calls: _calls,
}: StepRowProps): React.JSX.Element {
  return (
    <article
      className={selected ? 'step-row step-row--selected' : 'step-row'}
      aria-label={`Шаг ${step.idx}`}
      {...(selected ? { 'aria-current': 'true' as const } : {})}
      tabIndex={0}
      style={{
        height: ROW_HEIGHT,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
      onClick={() => onSelect(step.idx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(step.idx);
        }
      }}
    >
      <div className="step-row__head">
        <strong>Шаг {step.idx}</strong> · {stepTypeLabel(step.step_type)} ·{' '}
        Статус: {statusLabel(step.status)}
      </div>
      <div className="step-row__summary">{summaryOf(step)}</div>
    </article>
  );
}
