import { useCallback, useEffect, useRef, useState } from 'react';
import type { OrchestratorReview } from '../../analysis/orchestratorReview';
import { loadSubagentSessions } from '../../services/ipcClient';
import { loadOrchestratorReview } from '../../services/orchestratorReviewLoader';
import { useSessionStore } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';

/** Состояние загрузки вкладки «Сабы». */
export type ReviewLoadState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; review: OrchestratorReview }
  | { status: 'error'; message: string };

export interface OrchestratorReviewHandle {
  state: ReviewLoadState;
  retry: () => void;
}

/** Загрузка баз сабов и сводки при первом active === true; повторные active не перезагружают. */
export function useOrchestratorReview(
  details: SessionDetails,
  active: boolean,
): OrchestratorReviewHandle {
  const [state, setState] = useState<ReviewLoadState>({ status: 'idle' });
  const mountedRef = useRef(true);
  const startedRef = useRef(false);
  const epochRef = useRef(0);
  const detailsRef = useRef(details);
  detailsRef.current = details;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const startLoad = useCallback(() => {
    const current = detailsRef.current;
    if (current.subagents === undefined) {
      return;
    }

    const epoch = epochRef.current + 1;
    epochRef.current = epoch;
    startedRef.current = true;
    setState({ status: 'loading' });

    const openedFile = useSessionStore.getState().openedFile;
    const source =
      openedFile !== null && openedFile.cascadeId === current.cascade_id
        ? { nearDb: openedFile.path }
        : {};
    const loader = (ids: string[]) => loadSubagentSessions(ids, source);

    void loadOrchestratorReview(
      {
        cascade_id: current.cascade_id,
        steps: current.steps,
        subagents: current.subagents,
      },
      loader,
    ).then(
      (review) => {
        if (mountedRef.current && epochRef.current === epoch) {
          setState({ status: 'success', review });
        }
      },
      (err: unknown) => {
        if (mountedRef.current && epochRef.current === epoch) {
          const message = err instanceof Error ? err.message : String(err);
          setState({ status: 'error', message });
        }
      },
    );
  }, []);

  useEffect(() => {
    if (active && !startedRef.current && details.subagents !== undefined) {
      startLoad();
    }
  }, [active, details.subagents, startLoad]);

  return { state, retry: startLoad };
}
