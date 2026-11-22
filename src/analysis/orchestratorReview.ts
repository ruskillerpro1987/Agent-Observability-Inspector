import type { DecodedStep } from '../types/domain';
import type { LinkProblem, SubagentLink, SubagentLinks, UnlinkedReport } from '../types/sessions';
import type { ReportClaimSource, SubagentCheck } from './subagentCheck';
import type { SubagentsSummary } from './subagentSummary';

// CONTRACT-STUB 10.1-A: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.3–4).

/** Сессия оркестратора: шаги и связи с сабами (как в SessionDetails). */
export interface OrchestratorSession {
  cascade_id: string;
  steps: readonly DecodedStep[];
  subagents: SubagentLinks;
}

/** Загрузка базы саба (или саба саба): ok, базы нет, ошибка чтения. */
export type ChildLoad =
  | { status: 'ok'; steps: readonly DecodedStep[]; subagents: SubagentLinks }
  | { status: 'not_found' }
  | { status: 'error'; message: string };

export type ReviewSubState = 'loaded' | 'not_found' | 'error';

export interface ReviewSub {
  id: string;
  link: SubagentLink;
  state: ReviewSubState;
  error: string | null;
  check: SubagentCheck | null;
  report_sources: ReportClaimSource[];
  needs_attention: boolean;
  last_report_step_idx: number | null;
  aoi_checked_after_last_report: boolean;
  orchestrator_read_files: { path: string; step_idx: number }[];
}

export type AoiCallResult = 'ok' | 'error' | 'missing';

export type OrchestratorEvent =
  | {
      kind: 'aoi';
      step_idx: number;
      tool: string;
      target_id: string | null;
      target_path: string | null;
      from: number | null;
      to: number | null;
      sub_ids: string[];
      result: AoiCallResult;
      result_step_idx: number | null;
      saved_to: string | null;
      saved_read_step_idx: number | null;
    }
  | {
      kind: 'command';
      step_idx: number;
      command: string;
      exit_code: number | null;
      sub_ids: string[];
    }
  | { kind: 'question'; step_idx: number; text: string | null }
  | { kind: 'user'; step_idx: number; text: string };

export interface OrchestratorReview {
  session_id: string;
  task: string | null;
  final_response: string | null;
  summary: SubagentsSummary;
  problems: LinkProblem[];
  unlinked_reports: UnlinkedReport[];
  subs: ReviewSub[];
  events: OrchestratorEvent[];
}

/** CONTRACT-STUB 10.1-A: id сабов посредников для загрузки; тело пишет builder. */
export function neededDelegateIds(
  _parent: OrchestratorSession,
  _children: ReadonlyMap<string, ChildLoad>,
): string[] {
  throw new Error('CONTRACT-STUB 10.1-A: neededDelegateIds не реализована');
}

/** CONTRACT-STUB 10.1-A: сводка экрана «Проверка оркестратора»; тело пишет builder. */
export function buildOrchestratorReview(
  _parent: OrchestratorSession,
  _children: ReadonlyMap<string, ChildLoad>,
): OrchestratorReview {
  throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована');
}
