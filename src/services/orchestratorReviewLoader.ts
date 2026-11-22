import type { DecodedStep } from '../types/domain';
import type { ChildError, SubagentLinks } from '../types/sessions';
import type { ChildLoad, OrchestratorReview, OrchestratorSession } from '../analysis/orchestratorReview';

// CONTRACT-STUB 10.1-B: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.3).

/** Сессия саба из команды load_subagent_sessions (у связей child всегда null). */
export interface SubagentSession {
  cascade_id: string;
  steps: DecodedStep[];
  subagents: SubagentLinks;
}

export type SubagentLoadStatus = 'ok' | 'not_found' | 'error';

/** Ответ load_subagent_sessions по одному id (src-tauri SubagentLoadDto). */
export interface SubagentLoad {
  id: string;
  status: SubagentLoadStatus;
  session: SubagentSession | null;
  error: ChildError | null;
}

/** Загрузчик баз сабов: по одному ответу на каждый id в том же порядке. */
export type SubagentLoader = (ids: string[]) => Promise<SubagentLoad[]>;

/** CONTRACT-STUB 10.1-B: ответ команды → загрузка для buildOrchestratorReview; тело пишет builder. */
export function toChildLoad(_item: SubagentLoad): ChildLoad {
  throw new Error('CONTRACT-STUB 10.1-B: toChildLoad не реализована');
}

/** CONTRACT-STUB 10.1-B: сводка «Проверка оркестратора» с загрузкой баз сабов; тело пишет builder. */
export async function loadOrchestratorReview(
  _parent: OrchestratorSession,
  _loader: SubagentLoader,
): Promise<OrchestratorReview> {
  throw new Error('CONTRACT-STUB 10.1-B: loadOrchestratorReview не реализована');
}
