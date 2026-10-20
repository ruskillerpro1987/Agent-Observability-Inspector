export interface TrajectoryMeta {
  trajectory_id: string;
  cascade_id: string;
  trajectory_type: number;
  source: number;
}

export type StepType =
  | 'UserPrompt'
  | 'ModelTurn'
  | 'ToolResult'
  | 'IncomingMessage'
  | { Unknown: number };

export const STEP_TYPE_VARIANTS: readonly string[] = [
  'UserPrompt',
  'ModelTurn',
  'ToolResult',
  'IncomingMessage',
] as const;

export interface FileReadRange {
  start_line: number;
  end_line: number;
  total_lines: number;
}

export interface ToolCallInfo {
  call_id: string;
  tool_name: string;
  arguments: Record<string, unknown>;
}

export interface ToolResultInfo {
  call_id: string;
  tool_name: string;
  status: number;
  text: string;
  exit_code: number | null;
  file_range: FileReadRange | null;
}

export interface DecodedStep {
  idx: number;
  step_type: StepType;
  status: number;
  user_prompt: string | null;
  thoughts: string | null;
  final_response: string | null;
  tool_calls: ToolCallInfo[];
  tool_result: ToolResultInfo | null;
}

export type AnalysisStatus = 'Verified' | 'Skipped' | 'Unavailable' | 'Failed';

export const ANALYSIS_STATUS_VARIANTS: readonly AnalysisStatus[] = [
  'Verified',
  'Skipped',
  'Unavailable',
  'Failed',
] as const;

export type FileCoverageStatus = 'FullRead' | 'PartialRead' | 'NeverOpened';

export const FILE_COVERAGE_STATUS_VARIANTS: readonly FileCoverageStatus[] = [
  'FullRead',
  'PartialRead',
  'NeverOpened',
] as const;
