import React, { useState } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import { StepCard, statusLabel } from '../stream/StepCard';
import { formatArgument } from '../stream/stepFormat';
import { stripAnsi } from './ansi';
import { AnsiText } from './AnsiText';

export const RESULT_VIEW_LIMIT = 100000;

export type InspectorTab = 'overview' | 'thoughts' | 'calls' | 'result';

export const INSPECTOR_TABS: ReadonlyArray<{ id: InspectorTab; label: string }> = [
  { id: 'overview', label: 'Обзор' },
  { id: 'thoughts', label: 'Размышления' },
  { id: 'calls', label: 'Вызовы' },
  { id: 'result', label: 'Результат' },
];

function renderPanelContent(step: DecodedStep, tab: InspectorTab): React.JSX.Element {
  switch (tab) {
    case 'overview':
      return <StepCard key={step.idx} step={step} />;
    case 'thoughts': {
      if (step.thoughts === null || step.thoughts.trim() === '') {
        return <p>Размышлений нет</p>;
      }
      return (
        <pre className="inspector-pre" aria-label="Размышления модели">
          {step.thoughts}
        </pre>
      );
    }
    case 'calls': {
      if (step.tool_calls.length === 0) {
        return <p>Вызовов нет</p>;
      }
      return (
        <>
          {step.tool_calls.map((call, index) => {
            const entries = Object.entries(call.arguments);
            return (
              <section
                key={call.call_id ? `${call.call_id}-${index}` : index}
                aria-label="Вызов инструмента"
              >
                <h4>{call.tool_name}</h4>
                <p>
                  Идентификатор вызова: <code>{call.call_id}</code>
                </p>
                {entries.length === 0 ? (
                  <p>Без аргументов</p>
                ) : (
                  <dl>
                    {entries.map(([k, v]) => (
                      <React.Fragment key={k}>
                        <dt>{k}</dt>
                        <dd>
                          <pre className="inspector-pre">{formatArgument(v)}</pre>
                        </dd>
                      </React.Fragment>
                    ))}
                  </dl>
                )}
              </section>
            );
          })}
        </>
      );
    }
    case 'result': {
      if (step.tool_result === null) {
        return <p>Результата нет</p>;
      }
      const res = step.tool_result;
      const cleanText = stripAnsi(res.text);
      const truncated = cleanText.length > RESULT_VIEW_LIMIT;
      return (
        <section aria-label="Результат вызова">
          <h4>{res.tool_name}</h4>
          <p>
            Идентификатор вызова: <code>{res.call_id}</code>
          </p>
          <p>Статус результата: {statusLabel(res.status)}</p>
          {res.exit_code !== null && <p>Код выхода: {res.exit_code}</p>}
          {res.file_range !== null && (
            <p>
              Прочитано строк: {res.file_range.start_line}..{res.file_range.end_line} из{' '}
              {res.file_range.total_lines}
            </p>
          )}
          {cleanText.length === 0 ? (
            <p>Вывод пуст</p>
          ) : (
            <>
              <pre className="inspector-pre inspector-terminal" aria-label="Вывод">
                <AnsiText text={res.text} limit={RESULT_VIEW_LIMIT} />
              </pre>
              {truncated && (
                <p>
                  Показано {RESULT_VIEW_LIMIT} из {cleanText.length} символов
                </p>
              )}
            </>
          )}
        </section>
      );
    }
  }
}

export function StepInspector(): React.JSX.Element {
  const details = useSessionStore((s) => s.details);
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');

  if (selectedStepIdx === null || !details) {
    return <p>Подробности шага появятся здесь</p>;
  }

  const step = details.steps.find((s) => s.idx === selectedStepIdx);
  if (!step) {
    return <p>Подробности шага появятся здесь</p>;
  }

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % INSPECTOR_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = INSPECTOR_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = INSPECTOR_TABS[nextIndex].id;
      setActiveTab(nextTab);
      document.getElementById(`inspector-tab-${nextTab}`)?.focus();
    }
  };

  return (
    <>
      <div className="inspector-tabs" role="tablist" aria-label="Разделы шага">
        {INSPECTOR_TABS.map((t, index) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              id={`inspector-tab-${t.id}`}
              type="button"
              role="tab"
              className="inspector-tab"
              aria-selected={selected}
              aria-controls={`inspector-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(t.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div
        key={activeTab}
        id={`inspector-panel-${activeTab}`}
        role="tabpanel"
        className="inspector-panel"
        aria-labelledby={`inspector-tab-${activeTab}`}
        tabIndex={0}
      >
        {renderPanelContent(step, activeTab)}
      </div>
    </>
  );
}
