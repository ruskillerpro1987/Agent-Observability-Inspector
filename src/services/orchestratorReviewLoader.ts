import type { DecodedStep } from '../types/domain';
import type { ChildError, SubagentLinks } from '../types/sessions';
import {
  buildOrchestratorReview,
  neededDelegateIds,
  type ChildLoad,
  type OrchestratorReview,
  type OrchestratorSession,
} from '../analysis/orchestratorReview';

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

/** Преобразует ответ команды load_subagent_sessions в загрузку для buildOrchestratorReview. */
export function toChildLoad(item: SubagentLoad): ChildLoad {
  if (item.status === 'ok' && item.session !== null && item.error === null) {
    return {
      status: 'ok',
      steps: item.session.steps,
      subagents: item.session.subagents,
    };
  }
  if (item.status === 'not_found' && item.session === null && item.error === null) {
    return { status: 'not_found' };
  }
  if (item.status === 'error' && item.session === null && item.error !== null) {
    return {
      status: 'error',
      message: `${item.error.code}: ${item.error.message}`,
    };
  }
  throw new Error(
    `Invalid SubagentLoad for id "${item.id}" with status "${String(item.status)}"`,
  );
}

async function loadBatch(
  ids: string[],
  loader: SubagentLoader,
  children: Map<string, ChildLoad>,
): Promise<void> {
  if (ids.length === 0) {
    return;
  }
  const items = await loader(ids);
  if (items.length !== ids.length) {
    throw new Error(
      `SubagentLoader returned ${items.length} items, expected ${ids.length}`,
    );
  }
  for (let i = 0; i < ids.length; i += 1) {
    const item = items[i];
    if (item.id !== ids[i]) {
      throw new Error(
        `SubagentLoader response mismatch at index ${i}: expected id "${ids[i]}", got "${item.id}"`,
      );
    }
    children.set(ids[i], toChildLoad(item));
  }
}

/** Собирает сводку «Проверка оркестратора» с загрузкой баз сабов и сабов посредников. */
export async function loadOrchestratorReview(
  parent: OrchestratorSession,
  loader: SubagentLoader,
): Promise<OrchestratorReview> {
  const children = new Map<string, ChildLoad>();

  const firstIds: string[] = [];
  const seen = new Set<string>();
  for (const link of parent.subagents.subagents) {
    if (!seen.has(link.conversation_id)) {
      seen.add(link.conversation_id);
      firstIds.push(link.conversation_id);
    }
  }

  await loadBatch(firstIds, loader, children);

  const secondIds = neededDelegateIds(parent, children).filter((id) => !children.has(id));
  await loadBatch(secondIds, loader, children);

  return buildOrchestratorReview(parent, children);
}
