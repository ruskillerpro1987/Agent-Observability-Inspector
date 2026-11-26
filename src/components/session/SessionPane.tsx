import React, { useMemo, useState } from 'react';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { useAuditState } from '../audit/useAuditState';
import { Icon } from '../shell/Icon';
import { FilesPanel } from '../diff/FilesPanel';
import { ProblemNav, collectProblemSteps } from '../stream/ProblemNav';
import { StepStream } from '../stream/StepStream';
import { SubagentsPanel } from '../subagents/SubagentsPanel';
import { useOrchestratorReview } from '../subagents/useOrchestratorReview';
import { TelemetryHeader } from '../telemetry/TelemetryHeader';
import { ViewBadgeMark, auditBadge, subagentsBadge } from './viewBadges';

function renderParentValue(details: SessionDetails): React.ReactNode {
  const parentId = details.parent_cascade_id;
  if (parentId === null) {
    return 'нет';
  }
  if (details.parent_missing) {
    return `${parentId} (не найдена)`;
  }
  return (
    <button
      type="button"
      className="session-jump"
      title="Открыть родительскую сессию"
      onClick={() => {
        void useSessionStore
          .getState()
          .openLinkedSession(parentId, { stepIdx: null, view: 'subagents' });
      }}
    >
      {parentId}
    </button>
  );
}

interface SessionContentProps {
  details: SessionDetails;
  infoOpen: boolean;
  onToggleInfo: () => void;
}

function SessionContent({
  details,
  infoOpen,
  onToggleInfo,
}: SessionContentProps): React.JSX.Element {
  const hasSubagentsTab =
    details.subagents !== undefined &&
    (details.subagents.subagents.length > 0 ||
      details.subagents.problems.length > 0 ||
      details.subagents.unlinked_reports.length > 0);
  const [view, setView] = useState<SessionView>(() => {
    const initial = useSessionStore.getState().openView;
    if (initial === 'subagents' && !hasSubagentsTab) {
      return 'stream';
    }
    return initial;
  });
  // Сводку сабов грузим сразу при открытии сессии — для метки на вкладке «Сабы».
  const { state: reviewState, retry: retryReview } = useOrchestratorReview(
    details,
    hasSubagentsTab,
  );
  const audit = useAuditState(details.steps, {
    workspaceUri: details.workspace_uri ?? null,
    sessionRules: details.session_rules ?? null,
    parentCascadeId: details.parent_cascade_id,
    trajectoryType: details.trajectory.trajectory_type,
  });
  const auditMark = auditBadge(audit.packet);
  const subagentsMark = subagentsBadge(reviewState);
  const stepIdxs = useMemo(() => {
    const unique = new Set<number>();
    for (const step of details.steps) {
      unique.add(step.idx);
    }
    return [...unique].sort((a, b) => a - b);
  }, [details.steps]);
  const problems = useMemo(() => collectProblemSteps(details.steps), [details.steps]);
  const [onlyProblems, setOnlyProblems] = useState<boolean>(false);

  const handleJumpToStep = (idx: number) => {
    setView('stream');
    useSessionStore.getState().selectStep(idx);
  };

  const handleSelectSubagentsStep = (idx: number) => {
    useSessionStore.getState().selectStep(idx);
  };

  return (
    <>
      <h2>Сессия {details.cascade_id.slice(0, 8)}</h2>
      <button
        type="button"
        className="session-info-toggle"
        aria-expanded={infoOpen}
        onClick={onToggleInfo}
      >
        <Icon name={infoOpen ? 'chevron-up' : 'chevron-down'} />
        {infoOpen ? 'Скрыть сведения' : 'Показать сведения'}
      </button>
      {infoOpen && (
        <dl>
          <dt>Идентификатор сессии</dt>
          <dd>{details.cascade_id}</dd>
          <dt>Траектория</dt>
          <dd>{details.trajectory.trajectory_id}</dd>
          <dt>Шагов</dt>
          <dd>{details.step_count}</dd>
          <dt>Родительская сессия</dt>
          <dd>{renderParentValue(details)}</dd>
        </dl>
      )}
      {infoOpen && (
        <TelemetryHeader
          telemetry={details.telemetry}
          stepIdxs={stepIdxs}
          onJumpToStep={handleJumpToStep}
        />
      )}
      <div className="view-switch" role="group" aria-label="Вид сессии">
        <button
          type="button"
          aria-pressed={view === 'stream'}
          title="Лента"
          onClick={() => setView('stream')}
        >
          <Icon name="list-flat" />
          <span className="view-switch__label">Лента</span>
        </button>
        <button
          type="button"
          aria-pressed={view === 'audit'}
          title={auditMark?.title ?? 'Аудит'}
          onClick={() => setView('audit')}
        >
          <Icon name="checklist" />
          <span className="view-switch__label">Аудит</span>
          <ViewBadgeMark badge={auditMark} />
        </button>
        <button
          type="button"
          aria-pressed={view === 'files'}
          title="Файлы"
          onClick={() => setView('files')}
        >
          <Icon name="files" />
          <span className="view-switch__label">Файлы</span>
        </button>
        {hasSubagentsTab && (
          <button
            type="button"
            aria-pressed={view === 'subagents'}
            title={subagentsMark?.title ?? 'Сабы'}
            onClick={() => setView('subagents')}
          >
            <Icon name="type-hierarchy-sub" />
            <span className="view-switch__label">Сабы</span>
            <ViewBadgeMark badge={subagentsMark} />
          </button>
        )}
      </div>
      {view === 'stream' && (
        <ProblemNav
          problems={problems}
          onlyProblems={onlyProblems}
          onToggleOnlyProblems={() => setOnlyProblems((on) => !on)}
        />
      )}
      {view === 'stream' && <StepStream steps={details.steps} onlyProblems={onlyProblems} />}
      {view === 'audit' && (
        <AuditPanel steps={details.steps} sessionId={details.cascade_id} audit={audit} />
      )}
      {view === 'files' &&
        (stepIdxs.length === 0 ? (
          <p>В сессии нет шагов</p>
        ) : (
          <FilesPanel cascadeId={details.cascade_id} stepIdxs={stepIdxs} />
        ))}
      {view === 'subagents' && (
        <SubagentsPanel
          state={reviewState}
          onRetry={retryReview}
          onSelectStep={handleSelectSubagentsStep}
        />
      )}
    </>
  );
}

export function SessionPane(): React.JSX.Element {
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const infoOpen = !useLayoutStore((state) => state.infoCollapsed);
  const toggleInfo = useLayoutStore((state) => state.toggleInfo);

  return (
    <section aria-label="Выбранная сессия">
      {detailsStatus === 'idle' && (
        <p className="empty-state">
          <Icon name="inbox" />
          Выберите сессию в списке слева или откройте файл .db
        </p>
      )}
      {detailsStatus === 'loading' && <p role="status">Загрузка сессии…</p>}
      {detailsStatus === 'error' && <p>Сессия не загружена.</p>}
      {detailsStatus === 'success' && details !== null && (
        <SessionContent
          key={details.cascade_id}
          details={details}
          infoOpen={infoOpen}
          onToggleInfo={toggleInfo}
        />
      )}
    </section>
  );
}
