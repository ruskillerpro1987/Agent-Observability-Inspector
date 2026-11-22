import type {
  SubagentCheck,
  SubClaimKind,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from './subagentCheck';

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

const ATTENTION_VERDICTS: ReadonlySet<SubVerdict> = new Set([
  'contradicted',
  'unverified',
  'no_report',
  'no_child',
  'not_accepted',
]);

/** Требует ли саб внимания: ошибка чтения, проблемный вердикт или хотя бы один сигнал. */
export function subagentNeedsAttention(check: SubagentCheck | null): boolean {
  if (check === null) {
    return true;
  }
  return ATTENTION_VERDICTS.has(check.verdict) || check.signals.length > 0;
}

/** Сводный итог проверки сабов (summary ответа check_all_subagents и экрана оркестратора). */
export function summarizeSubagentChecks(
  entries: readonly SubagentSummaryEntry[],
): SubagentsSummary {
  const byVerdict: Record<SubVerdict, number> = {
    confirmed: 0,
    contradicted: 0,
    unverified: 0,
    no_claims: 0,
    no_report: 0,
    no_child: 0,
    not_accepted: 0,
  };
  const bySignal: Record<SubSignalCode, number> = {
    no_child: 0,
    no_report: 0,
    killed: 0,
    report_not_in_child: 0,
    work_after_report: 0,
    last_tests_failed: 0,
    tests_stale: 0,
    repeat_loop: 0,
    no_actions: 0,
    suspicious_code: 0,
    no_report_block: 0,
    bad_report_block: 0,
  };
  let needsAttention = 0;
  const attentionIds: string[] = [];
  const attention: SubagentAttention[] = [];
  let withSignals = 0;
  let errors = 0;

  for (const entry of entries) {
    if (entry.check === null) {
      errors += 1;
      needsAttention += 1;
      attentionIds.push(entry.id);
      attention.push({
        id: entry.id,
        role: entry.role,
        verdict: null,
        problem_claims: [],
        signals: [],
        error: true,
      });
      continue;
    }

    const { check } = entry;
    byVerdict[check.verdict] += 1;
    if (check.signals.length > 0) {
      withSignals += 1;
    }
    const seenSignals = new Set<SubSignalCode>();
    for (const signal of check.signals) {
      seenSignals.add(signal.code);
    }
    for (const code of seenSignals) {
      bySignal[code] += 1;
    }
    if (subagentNeedsAttention(check)) {
      needsAttention += 1;
      attentionIds.push(entry.id);
      const problemClaims: SubagentProblemClaim[] = check.reports.flatMap((report) =>
        report.claims
          .filter((claim) => claim.status !== 'confirmed')
          .map((claim) => ({
            kind: claim.kind,
            text: claim.text,
            status: claim.status,
            detail: claim.detail,
            child_step_idx: claim.child_step_idx,
            report_parent_step_idx: report.parent_step_idx,
            report_child_step_idx: report.child_step_idx,
          })),
      );
      attention.push({
        id: entry.id,
        role: entry.role,
        verdict: check.verdict,
        problem_claims: problemClaims,
        signals: [...seenSignals],
        error: false,
      });
    }
  }

  return {
    total: entries.length,
    needs_attention: needsAttention,
    attention_ids: attentionIds,
    attention,
    by_verdict: byVerdict,
    with_signals: withSignals,
    by_signal: bySignal,
    errors,
  };
}
