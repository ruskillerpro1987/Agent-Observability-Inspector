// CONTRACT-STUB
export interface TokenUsage {
  input_tokens: number;
  output_tokens: number;
  cache_read_tokens: number;
  cache_write_tokens: number;
  thinking_output_tokens: number;
  response_output_tokens: number;
}

export interface ContextWindow {
  estimated_tokens_used: number;
  max_context_tokens: number;
  truncation_reason: number;
}

export interface ModelIdentity {
  display_name: string | null;
  response_model: string | null;
  model_enum: number | null;
  label: string;
}

export interface ModelCall {
  gen_idx: number;
  step_indices: number[];
  model: ModelIdentity;
  usage: TokenUsage | null;
  context: ContextWindow | null;
  time_to_first_token_ms: number | null;
  streaming_duration_ms: number | null;
  retries: number;
  error: string | null;
}

export interface ExecutionRun {
  exec_idx: number;
  termination_reason: number;
  termination_name: string;
  generator_invocations: number;
  last_step_idx: number;
  execution_error: string | null;
}

export interface ModelSummary {
  label: string;
  calls: number;
  usage: TokenUsage;
}

export interface ContextEvent {
  gen_idx: number;
  step_indices: number[];
  truncation_reason: number;
  estimated_tokens_used: number;
}

export interface UndecodedRow {
  table: string;
  idx: number;
  reason: string;
}

export interface SessionTelemetry {
  calls: ModelCall[];
  executions: ExecutionRun[];
  models: ModelSummary[];
  totals: TokenUsage;
  calls_with_usage: number;
  compactions: ContextEvent[];
  undecoded: UndecodedRow[];
}
