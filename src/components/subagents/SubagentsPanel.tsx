import type React from 'react';
import type { ReviewLoadState } from './useOrchestratorReview';

// CONTRACT-STUB 10.1-C1: подпись объявлена orchestrator; компонент пишет builder (ТЗ п.4).

export interface SubagentsPanelProps {
  state: ReviewLoadState;
  onRetry: () => void;
  onSelectStep: (idx: number) => void;
}

/** CONTRACT-STUB 10.1-C1: вкладка «Сабы» (проверка работы оркестратора и его сабов); тело пишет builder. */
export function SubagentsPanel(_props: SubagentsPanelProps): React.JSX.Element {
  throw new Error('CONTRACT-STUB 10.1-C1: SubagentsPanel не реализована');
}
