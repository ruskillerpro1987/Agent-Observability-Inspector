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
  session_rules?: SessionRules | null;
  step_count: number;
  steps: DecodedStep[];
  telemetry?: SessionTelemetry;
  // CONTRACT-STUB 10.1-A: поле и типы связей объявлены orchestrator; маркер убирает builder.
  subagents?: SubagentLinks;
}

/** Сообщение оркестратора сабу (send_message), шаг оркестратора. */
export interface ParentInstruction {
  step_idx: number;
  text: string;
}

/** Отчёт саба, полученный оркестратором на шаге step_idx. */
export interface ChildReport {
  step_idx: number;
  title: string | null;
  content: string;
}

export interface LinkProblem {
  step_idx: number;
  code: string;
}

export interface UnlinkedReport {
  step_idx: number;
  sender: string | null;
  title: string | null;
}

export interface ChildError {
  code: string;
  message: string;
}

export interface ChildSummary {
  db_found: boolean;
  parent_cascade_id: string | null;
  step_count: number;
  last_step_idx: number | null;
  models: string[];
  last_termination: string | null;
  error: ChildError | null;
}

/** Связь оркестратора с сабом (src-tauri/src/engine/subagent_links.rs SubagentLink). */
export interface SubagentLink {
  conversation_id: string;
  call_step_idx: number;
  result_step_idx: number;
  call_id: string;
  batch_index: number;
  prompt: string | null;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  workspace: string | null;
  instructions: ParentInstruction[];
  reports: ChildReport[];
  kill_step_idx: number | null;
  child: ChildSummary | null;
}

/** Сабы сессии (src-tauri/src/engine/subagent_links.rs SubagentLinks). */
export interface SubagentLinks {
  subagents: SubagentLink[];
  problems: LinkProblem[];
  unlinked_reports: UnlinkedReport[];
}
