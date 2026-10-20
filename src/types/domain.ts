export interface TrajectoryMeta {
  trajectory_id: string;
  cascade_id: string;
  trajectory_type: number;
  source: number;
}

export const STEP_TYPE_VARIANTS = [
  'UserPrompt',
  'ModelTurn',
  'ToolResult',
  'IncomingMessage',
] as const;

export type StepType = (typeof STEP_TYPE_VARIANTS)[number] | { Unknown: number };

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

export const ANALYSIS_STATUS_VARIANTS = ['Verified', 'Skipped', 'Unavailable', 'Failed'] as const;
export type AnalysisStatus = (typeof ANALYSIS_STATUS_VARIANTS)[number];

export const FILE_COVERAGE_STATUS_VARIANTS = ['FullRead', 'PartialRead', 'NeverOpened'] as const;
export type FileCoverageStatus = (typeof FILE_COVERAGE_STATUS_VARIANTS)[number];
