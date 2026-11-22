import type { OrchestratorReview } from '../../analysis/orchestratorReview';
import type { SessionDetails } from '../../types/sessions';

// CONTRACT-STUB 10.1-C1: типы и подпись объявлены orchestrator; тело хука пишет builder (ТЗ п.3).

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

/** CONTRACT-STUB 10.1-C1: загрузка баз сабов и сводки при первом active === true; тело пишет builder. */
export function useOrchestratorReview(
  _details: SessionDetails,
  _active: boolean,
): OrchestratorReviewHandle {
  throw new Error('CONTRACT-STUB 10.1-C1: useOrchestratorReview не реализован');
}
