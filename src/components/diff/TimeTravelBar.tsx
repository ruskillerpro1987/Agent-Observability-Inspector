import type React from 'react';

export interface TimeTravelBarProps {
  stepIdxs: number[];
  currentIdx: number;
  onSelect: (idx: number) => void;
}

/** Displays step slider and navigation buttons across sorted session step indices. */
export function TimeTravelBar({
  stepIdxs,
  currentIdx,
  onSelect,
}: TimeTravelBarProps): React.JSX.Element {
  const total = stepIdxs.length;
  const rawPos = stepIdxs.indexOf(currentIdx);
  const pos = rawPos >= 0 ? rawPos : 0;
  const lastPos = Math.max(0, total - 1);
  const atStart = pos <= 0;
  const atEnd = pos >= lastPos;
  const displayedIdx = total > 0 ? stepIdxs[pos] : currentIdx;

  const handleRangeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextPos = Number(event.target.value);
    if (Number.isInteger(nextPos) && nextPos >= 0 && nextPos < total) {
      onSelect(stepIdxs[nextPos]);
    }
  };

  return (
    <div className="timetravel-bar">
      <button
        type="button"
        disabled={atStart}
        onClick={() => {
          if (!atStart) {
            onSelect(stepIdxs[0]);
          }
        }}
      >
        В начало
      </button>
      <button
        type="button"
        disabled={atStart}
        onClick={() => {
          if (!atStart) {
            onSelect(stepIdxs[pos - 1]);
          }
        }}
      >
        Назад
      </button>
      <input
        type="range"
        aria-label="Шаг сессии"
        min={0}
        max={lastPos}
        value={pos}
        onChange={handleRangeChange}
      />
      <span>{`Шаг ${displayedIdx} (${pos + 1} из ${total})`}</span>
      <button
        type="button"
        disabled={atEnd}
        onClick={() => {
          if (!atEnd) {
            onSelect(stepIdxs[pos + 1]);
          }
        }}
      >
        Вперёд
      </button>
      <button
        type="button"
        disabled={atEnd}
        onClick={() => {
          if (!atEnd) {
            onSelect(stepIdxs[lastPos]);
          }
        }}
      >
        В конец
      </button>
    </div>
  );
}
