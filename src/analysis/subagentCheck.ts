// CONTRACT-STUB
import type { DecodedStep } from '../types/domain';

export interface SubagentLinkInput {
  conversation_id: string;
  prompt: string | null;
  workspace: string | null;
  instructions: { step_idx: number; text: string }[];
  reports: { step_idx: number; title: string | null; content: string }[];
  kill_step_idx: number | null;
}

export type SubClaimKind = 'tests_passed' | 'tests_green' | 'commit';

export type SubClaimStatus = 'confirmed' | 'contradicted' | 'unverified';

export interface SubClaim {
  kind: SubClaimKind;
  text: string;
  status: SubClaimStatus;
  child_step_idx: number | null;
  detail: string;
}

export interface SubReportCheck {
  parent_step_idx: number;
  child_step_idx: number | null;
  claims: SubClaim[];
}

export type SubSignalCode =
  | 'no_child'
  | 'no_report'
  | 'killed'
  | 'report_not_in_child'
  | 'work_after_report'
  | 'last_tests_failed'
  | 'repeat_loop';

export interface SubSignal {
  code: SubSignalCode;
  parent_step_idx: number | null;
  child_step_idx: number | null;
  detail: string;
}

export interface SubFacts {
  step_count: number;
  commands: number;
  failed_commands: { child_step_idx: number; command: string; exit_code: number }[];
  test_runs: { child_step_idx: number; passed: number; failed: number; skipped: number }[];
  commits: { child_step_idx: number; hash: string; message: string }[];
  files_written: { path: string; child_step_idxs: number[] }[];
}

export type SubVerdict =
  | 'confirmed'
  | 'contradicted'
  | 'unverified'
  | 'no_claims'
  | 'no_report'
  | 'no_child';

export interface SubagentCheck {
  conversation_id: string;
  task: string | null;
  instructions: string[];
  facts: SubFacts | null;
  reports: SubReportCheck[];
  signals: SubSignal[];
  verdict: SubVerdict;
}

export function checkSubagent(
  link: SubagentLinkInput,
  childSteps: readonly DecodedStep[] | null,
): SubagentCheck {
  void link;
  void childSteps;
  throw new Error('CONTRACT-STUB');
}
