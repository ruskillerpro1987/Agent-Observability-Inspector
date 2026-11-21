import type { DecodedStep, TrajectoryMeta } from './domain';
import type { SessionTelemetry } from './telemetry';

export const SUBAGENT_STATE_VARIANTS = ['alive', 'killed', 'unknown'] as const;
export type SubagentState = (typeof SUBAGENT_STATE_VARIANTS)[number];

export interface SubagentInfo {
  type_name: string;
  role: string;
  state: string;
  state_raw: string | null;
  spawn_step_index: number;
  workspace_uris: string[];
}

/** Правила из блока <user_rules> запроса модели в базе сессии. */
export interface SessionRules {
  injected: string[];
  excluded: string[];
  conditional: string[];
}

export interface ConversationInfo {
  title: string;
  preview: string;
  step_count: number;
  last_modified_unix_ms: number;
  workspace_uris: string[];
  agent_name: string;
  parent_conversation_id: string | null;
}

export interface SessionSummary {
  cascade_id: string;
  trajectory_id: string | null;
  parent_cascade_id: string | null;
  parent_missing: boolean;
  has_database: boolean;
  db_size_bytes: number | null;
  db_modified_unix_ms: number | null;
  has_brain_dir: boolean;
  subagent: SubagentInfo | null;
  child_ids: string[];
  info?: ConversationInfo | null;
}

export interface SessionProblem {
  path: string;
  code: string;
  message: string;
}

export interface SessionList {
  sessions: SessionSummary[];
  root_ids: string[];
  problems: SessionProblem[];
}

export interface SessionDetails {
  cascade_id: string;
  trajectory: TrajectoryMeta;
  parent_cascade_id: string | null;
  parent_missing: boolean;
  workspace_uri?: string | null;
  // CONTRACT-STUB 9.47: поле объявлено orchestrator; заполняет builder.
  session_rules?: SessionRules | null;
  step_count: number;
  steps: DecodedStep[];
  telemetry?: SessionTelemetry;
}
