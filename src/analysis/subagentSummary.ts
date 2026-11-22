import type {
  SubagentCheck,
  SubClaimKind,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from './subagentCheck';

// CONTRACT-STUB 10.1-A: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.1).

export interface SubagentProblemClaim {
  kind: SubClaimKind;
  text: string;
  status: SubClaimStatus;
  detail: string;
  child_step_idx: number | null;
  report_parent_step_idx: number;
  report_child_step_idx: number | null;
}

export interface SubagentAttention {
  id: string;
  role: unknown;
  verdict: SubVerdict | null;
  problem_claims: SubagentProblemClaim[];
  signals: SubSignalCode[];
  error: boolean;
}

export interface SubagentsSummary {
  total: number;
  needs_attention: number;
  attention_ids: string[];
  attention: SubagentAttention[];
  by_verdict: Record<SubVerdict, number>;
  with_signals: number;
  by_signal: Record<SubSignalCode, number>;
  errors: number;
}

/** Проверка одного саба: check === null — базу саба прочитать не удалось. */
export interface SubagentSummaryEntry {
  id: string;
  role: unknown;
  check: SubagentCheck | null;
}

/** CONTRACT-STUB 10.1-A: требует ли саб внимания; тело пишет builder. */
export function subagentNeedsAttention(_check: SubagentCheck | null): boolean {
  throw new Error('CONTRACT-STUB 10.1-A: subagentNeedsAttention не реализована');
}

/** CONTRACT-STUB 10.1-A: итог проверки сабов (summary check_all_subagents); тело пишет builder. */
export function summarizeSubagentChecks(
  _entries: readonly SubagentSummaryEntry[],
): SubagentsSummary {
  throw new Error('CONTRACT-STUB 10.1-A: summarizeSubagentChecks не реализована');
}
