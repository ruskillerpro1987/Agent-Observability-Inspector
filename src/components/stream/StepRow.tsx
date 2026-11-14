import React from 'react';
import type { DecodedStep } from '../../types/domain';
import {
  SUMMARY_MAX,
  stepProblem,
  stepTypeShort,
  summaryOf,
  type CallIndex,
} from './stepSummary';

export const ROW_HEIGHT = 28;
export const ROW_GAP = 2;
export const ROW_STRIDE = ROW_HEIGHT + ROW_GAP;
export { SUMMARY_MAX, summaryOf };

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
  calls,
}: StepRowProps): React.JSX.Element {
  const summary = summaryOf(step, calls);
  const problem = stepProblem(step);

  return (
    <article
      className={selected ? 'step-row step-row--selected' : 'step-row'}
      aria-label={`Шаг ${step.idx}`}
      {...(selected ? { 'aria-current': 'true' as const } : {})}
      tabIndex={0}
      title={summary || undefined}
      style={{
        height: ROW_HEIGHT,
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        whiteSpace: 'nowrap',
      }}
      onClick={() => onSelect(step.idx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(step.idx);
        }
      }}
    >
      <span className="step-row__idx">{step.idx}</span>
      <span className="step-row__type">{stepTypeShort(step.step_type)}</span>
      <span className="step-row__summary">{summary}</span>
      {problem && (
        <span className={`step-row__problem step-row__problem--${problem.kind}`}>
          {problem.text}
        </span>
      )}
    </article>
  );
}
