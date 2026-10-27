// Общие помощники тестов боковой панели (шаг 2.2). Написаны верификатором.
import type { SessionList, SessionSummary, SubagentInfo } from '../src/types/sessions';

export function sub(role: string, typeName: string, state: string, spawn = 0): SubagentInfo {
  return { type_name: typeName, role, state, state_raw: null, spawn_step_index: spawn, workspace_uris: [] };
}

export function sess(id: string, over: Partial<SessionSummary> = {}): SessionSummary {
  return {
    cascade_id: id,
    trajectory_id: null,
    parent_cascade_id: null,
    parent_missing: false,
    has_database: true,
    db_size_bytes: null,
    db_modified_unix_ms: null,
    has_brain_dir: false,
    subagent: null,
    child_ids: [],
    ...over,
  };
}

export function listOf(sessions: SessionSummary[], rootIds: string[], problems: SessionList['problems'] = []): SessionList {
  return { sessions, root_ids: rootIds, problems };
}

export const TOP = '4dddb7de-e5f3-4ae6-8f09-385d50447ff2';
export const MID = '6c8c9cd8-f549-4add-938c-9611919cb1f7';
export const LEAF_A = '0e5b7a2f-662d-43ed-b3a4-854a9d70f952';
export const LEAF_B = '1b7b7cde-625b-4346-8236-b03ea909aba2';
export const OTHER = 'aaaaaaaa-0000-4000-8000-000000000001';

/** Реальная форма с машины пользователя: TOP -> MID -> (LEAF_A, LEAF_B), плюс одиночный корень OTHER. */
export function chain(): SessionList {
  return listOf(
    [
      sess(TOP, { child_ids: [MID], db_size_bytes: 622592 }),
      sess(MID, {
        parent_cascade_id: TOP,
        child_ids: [LEAF_A, LEAF_B],
        subagent: sub('Theme and UI Developer', 'DeepCoder', 'alive', 2),
      }),
      sess(LEAF_A, {
        parent_cascade_id: MID,
        subagent: sub('Layer 0 Worker', 'DeepCoderWorkerL0', 'killed', 3),
      }),
      sess(LEAF_B, {
        parent_cascade_id: MID,
        subagent: sub('Improvement Worker', 'DeepCoderImprovementWorker', 'unknown', 9),
      }),
      sess(OTHER),
    ],
    [TOP, OTHER],
  );
}
