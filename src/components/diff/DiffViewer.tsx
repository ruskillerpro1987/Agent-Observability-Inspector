import type React from 'react';
import type { ConflictReason, FileSnapshot } from '../../types/timetravel';
import { lineDiff } from './lineDiff';

export interface DiffViewerProps {
  current: FileSnapshot;
  base: FileSnapshot | null;
  baseLabel: string;
}

const CONFLICT_REASON_LABELS: Record<ConflictReason, string> = {
  TargetNotFound: 'фрагмент не найден',
  AmbiguousTarget: 'фрагмент встречается несколько раз',
  EmptyTarget: 'пустой фрагмент',
};

function renderDiffBody(oldText: string | null, newText: string | null): React.JSX.Element {
  if (newText === null) {
    return <p>Текст неизвестен</p>;
  }

  const diff = lineDiff(oldText, newText);
  if ('tooLarge' in diff) {
    return <p>{`Слишком большой для сравнения: ${diff.oldLines} → ${diff.newLines} строк`}</p>;
  }

  return (
    <>
      {diff.oldNoEol && (
        <p>
          <span>Старая версия: </span>
          <span>нет перевода строки в конце</span>
        </p>
      )}
      {diff.newNoEol && (
        <p>
          <span>Новая версия: </span>
          <span>нет перевода строки в конце</span>
        </p>
      )}
      <div className="diff-lines">
        {diff.lines.map((line, idx) => (
          <div
            key={idx}
            data-testid="diff-line"
            data-kind={line.kind}
            data-old={line.kind === 'add' ? undefined : line.oldNo}
            data-new={line.kind === 'del' ? undefined : line.newNo}
          >
            <span>{line.kind === 'add' ? '+' : line.kind === 'del' ? '−' : ' '}</span>
            <span>{line.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** Renders line diff, partial patches, or conflict details for a single file snapshot. */
export function DiffViewer({ current, base, baseLabel }: DiffViewerProps): React.JSX.Element {
  const basePatchIds = new Set(base?.partial_patches.map((patch) => patch.call_id) ?? []);

  return (
    <section aria-label="Просмотр файла">
      <h3>{current.path}</h3>
      {current.deleted && <p>Помечен удалённым на этом шаге или раньше</p>}
      {base === null && <p>{baseLabel}</p>}

      {current.completeness === 'Partial' ? (
        <ul aria-label="Частичные правки">
          {current.partial_patches.map((patch, idx) => {
            const isNew = base === null || !basePatchIds.has(patch.call_id);
            const summary = `шаг ${patch.step_idx}, ${patch.tool}: ${patch.target} → ${patch.replacement}`;
            return (
              <li
                key={`${patch.call_id}-${idx}`}
                data-new={isNew ? 'true' : undefined}
              >
                {isNew ? `${summary} (новая)` : summary}
              </li>
            );
          })}
        </ul>
      ) : (
        <>
          {renderDiffBody(base?.content ?? null, current.content)}
          {current.completeness === 'Conflict' && (
            <ul aria-label="Конфликты">
              {current.conflicts.map((conflict, idx) => (
                <li key={`${conflict.call_id}-${idx}`}>
                  {`шаг ${conflict.step_idx}, ${conflict.tool}: ${CONFLICT_REASON_LABELS[conflict.reason]}`}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
