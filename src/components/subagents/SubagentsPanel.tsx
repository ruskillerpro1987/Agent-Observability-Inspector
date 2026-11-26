import React, { useMemo } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { MarkedText } from '../audit/MarkedText';
import {
  buildSubagentsView,
  type ReviewRow,
  type SubCardView,
} from './subagentsView';
import type { ReviewLoadState } from './useOrchestratorReview';

export interface SubagentsPanelProps {
  state: ReviewLoadState;
  onRetry: () => void;
  onSelectStep: (idx: number) => void;
}

/** Тон строки заявления по отметке в начале: ✔ — ok, ✘ — error, ? — warning. */
const CLAIM_TONES: Readonly<Record<string, string>> = {
  '✔ ': 'ok',
  '✘ ': 'error',
  '? ': 'warning',
};

function openSubSession(subId: string, stepIdx: number | null): void {
  void useSessionStore.getState().openLinkedSession(subId, { stepIdx, view: 'stream' });
}

function ReviewRows({
  rows,
  onSelectStep,
  subSteps,
  onOpenSubStep,
}: {
  rows: readonly ReviewRow[];
  onSelectStep: (idx: number) => void;
  subSteps?: Readonly<Record<string, number>>;
  onOpenSubStep?: (stepIdx: number) => void;
}): React.JSX.Element {
  return (
    <ul>
      {rows.map((row) => {
        const { stepIdx } = row;
        const subStepIdx =
          subSteps !== undefined && Object.prototype.hasOwnProperty.call(subSteps, row.key)
            ? subSteps[row.key]
            : undefined;
        return (
          <li key={row.key}>
            {stepIdx !== null ? (
              <button
                type="button"
                className="audit-row"
                onClick={() => onSelectStep(stepIdx)}
              >
                {row.text}
              </button>
            ) : (
              <span className="audit-row">{row.text}</span>
            )}
            {subStepIdx !== undefined && onOpenSubStep !== undefined && (
              <button
                type="button"
                className="session-jump"
                onClick={() => onOpenSubStep(subStepIdx)}
              >
                {`Открыть шаг саба ${subStepIdx}`}
              </button>
            )}
            {row.long !== null && (
              <details>
                <summary>Текст</summary>
                <pre>{row.long}</pre>
              </details>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function StringListDetails({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}): React.JSX.Element | null {
  if (items.length === 0) {
    return null;
  }
  return (
    <details>
      <summary>{`${label} (${items.length})`}</summary>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>
            <span className="audit-row">{item}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

function SubCard({
  card,
  onSelectStep,
}: {
  card: SubCardView;
  onSelectStep: (idx: number) => void;
}): React.JSX.Element {
  const handleOpenSubStep = (stepIdx: number) => {
    openSubSession(card.id, stepIdx);
  };

  return (
    <details
      className="subagent-card"
      data-attention={card.attention ? 'true' : 'false'}
    >
      <summary>
        <Icon name={card.attention ? 'warning' : 'pass'} />
        {card.title}
      </summary>
      {card.openable && (
        <button
          type="button"
          className="session-jump"
          onClick={() => openSubSession(card.id, null)}
        >
          Открыть сессию саба
        </button>
      )}
      <h4>Саб</h4>
      <ReviewRows rows={card.info} onSelectStep={onSelectStep} />
      <details>
        <summary>Задание саба</summary>
        <pre>{card.task === null ? '— нет —' : card.task}</pre>
      </details>
      <h4>Отчёты</h4>
      {card.reports.length === 0 ? (
        <p>Отчётов нет</p>
      ) : (
        card.reports.map((report) => (
          <div key={report.key} className="subagent-report">
            <ReviewRows
              rows={[report.heading]}
              onSelectStep={onSelectStep}
              subSteps={card.subSteps}
              onOpenSubStep={handleOpenSubStep}
            />
            <p>{report.source}</p>
            <details>
              <summary>Текст отчёта</summary>
              <pre>{report.content}</pre>
            </details>
            {report.claims.length > 0 && (
              <ul>
                {report.claims.map((claim, idx) => (
                  <li key={idx}>
                    <span className="audit-row" data-tone={CLAIM_TONES[claim.slice(0, 2)]}>
                      <MarkedText text={claim} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))
      )}
      <h4>Что нашёл AOI</h4>
      <ReviewRows
        rows={card.aoi}
        onSelectStep={onSelectStep}
        subSteps={card.subSteps}
        onOpenSubStep={handleOpenSubStep}
      />
      <StringListDetails label="Записанные файлы" items={card.filesWritten} />
      <StringListDetails label="Прочитанные файлы" items={card.filesRead} />
      <StringListDetails label="Команды" items={card.commands} />
      <h4>Что сделал оркестратор</h4>
      <ReviewRows rows={card.actions} onSelectStep={onSelectStep} />
    </details>
  );
}

function SubagentsSuccessContent({
  state,
  onSelectStep,
}: {
  state: Extract<ReviewLoadState, { status: 'success' }>;
  onSelectStep: (idx: number) => void;
}): React.JSX.Element {
  const view = useMemo(() => buildSubagentsView(state.review), [state]);

  return (
    <>
      <p role="status" className="subagents-summary">
        {view.summary}
      </p>
      <p>{view.recount}</p>
      <details>
        <summary>Задание оркестратору</summary>
        <pre>{view.task === null ? '— нет —' : view.task}</pre>
      </details>
      <section aria-labelledby="subagents-common">
        <h3 id="subagents-common">Общие действия оркестратора</h3>
        {view.common.length === 0 ? (
          <p>— нет —</p>
        ) : (
          <ReviewRows rows={view.common} onSelectStep={onSelectStep} />
        )}
      </section>
      {view.linking.length > 0 && (
        <section aria-labelledby="subagents-linking">
          <h3 id="subagents-linking">Предупреждения связывания</h3>
          <ReviewRows rows={view.linking} onSelectStep={onSelectStep} />
        </section>
      )}
      <section aria-labelledby="subagents-cards">
        <h3 id="subagents-cards">Сабы</h3>
        {view.cards.length === 0 ? (
          <p>Сабов нет</p>
        ) : (
          <ul>
            {view.cards.map((card, idx) => (
              <li key={`${card.id}-${idx}`}>
                <SubCard card={card} onSelectStep={onSelectStep} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <details>
        <summary>Финальный ответ оркестратора</summary>
        <pre>{view.finalResponse === null ? '— нет —' : view.finalResponse}</pre>
      </details>
    </>
  );
}

/** Вкладка «Сабы» (проверка работы оркестратора и его сабов). */
export function SubagentsPanel({
  state,
  onRetry,
  onSelectStep,
}: SubagentsPanelProps): React.JSX.Element {
  return (
    <div
      className="subagents-panel"
      role="region"
      aria-label="Проверка оркестратора"
    >
      {(state.status === 'idle' || state.status === 'loading') && (
        <p role="status">Загрузка баз сабов…</p>
      )}
      {state.status === 'error' && (
        <>
          <p role="alert">{`Не удалось загрузить сабов: ${state.message}`}</p>
          <button type="button" onClick={onRetry}>
            Повторить
          </button>
        </>
      )}
      {state.status === 'success' && (
        <SubagentsSuccessContent state={state} onSelectStep={onSelectStep} />
      )}
    </div>
  );
}
