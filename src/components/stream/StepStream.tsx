import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { DecodedStep } from '../../types/domain';
import { StepCard } from './StepCard';

export const ESTIMATED_CARD_HEIGHT = 160;
export const OVERSCAN = 5;

export interface StepStreamProps {
  steps: DecodedStep[];
}

export function StepStream({ steps }: StepStreamProps): React.JSX.Element {
  const parentRef = useRef<HTMLDivElement | null>(null);

  const virtualizer = useVirtualizer({
    count: steps.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ESTIMATED_CARD_HEIGHT,
    overscan: OVERSCAN,
    getItemKey: (index: number) => steps[index].idx,
  });

  if (steps.length === 0) {
    return <p>В сессии нет шагов</p>;
  }

  return (
    <div
      ref={parentRef}
      role="list"
      aria-label="Лента шагов"
      style={{ height: '70vh', overflow: 'auto' }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: 'relative',
          width: '100%',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            role="listitem"
            data-index={virtualItem.index}
            ref={virtualizer.measureElement}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <StepCard step={steps[virtualItem.index]} />
          </div>
        ))}
      </div>
    </div>
  );
}
