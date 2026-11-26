import React, { useEffect, useMemo, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { ROW_GAP, ROW_STRIDE, StepRow } from './StepRow';
import { buildCallIndex, stepProblem } from './stepSummary';

export const OVERSCAN = 5;

export interface StepStreamProps {
  steps: DecodedStep[];
  onlyProblems?: boolean;
}

export function StepStream({
  steps: allSteps,
  onlyProblems = false,
}: StepStreamProps): React.JSX.Element {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const selectStep = useSessionStore((s) => s.selectStep);
  const calls = useMemo(() => buildCallIndex(allSteps), [allSteps]);
  const steps = useMemo(
    () => (onlyProblems ? allSteps.filter((step) => stepProblem(step) !== null) : allSteps),
    [allSteps, onlyProblems],
  );

  const virtualizer = useVirtualizer({
    count: steps.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_STRIDE,
    overscan: OVERSCAN,
    getItemKey: (index: number) => steps[index].idx,
  });

  useEffect(() => {
    if (selectedStepIdx === null) {
      return;
    }
    const index = steps.findIndex((s) => s.idx === selectedStepIdx);
    if (index !== -1) {
      virtualizer.scrollToIndex(index, { align: 'auto' });
    }
  }, [selectedStepIdx, steps, virtualizer]);

  if (steps.length === 0) {
    return <p>В сессии нет шагов</p>;
  }

  return (
    <div
      ref={parentRef}
      role="list"
      aria-label="Лента шагов"
      style={{ height: '100%', overflow: 'auto' }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: 'relative',
          width: '100%',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const step = steps[virtualItem.index];
          return (
            <div
              key={virtualItem.key}
              role="listitem"
              data-index={virtualItem.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: ROW_STRIDE,
                transform: `translateY(${virtualItem.start}px)`,
                boxSizing: 'border-box',
                paddingBottom: ROW_GAP,
              }}
            >
              <StepRow
                step={step}
                selected={step.idx === selectedStepIdx}
                onSelect={selectStep}
                calls={calls}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
