// Контракт TS-типов телеметрии модели (шаг 5.2-A, раздел 4 ТЗ).
import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import fixture from './fixtures/telemetry/telemetry_rows.json';
import type { SessionDetails } from '../src/types/sessions';
import type {
  ContextEvent,
  ContextWindow,
  ExecutionRun,
  ModelCall,
  ModelIdentity,
  ModelSummary,
  SessionTelemetry,
  TokenUsage,
  UndecodedRow,
} from '../src/types/telemetry';

const tokenUsageKeys: Record<keyof TokenUsage, true> = {
  input_tokens: true,
  output_tokens: true,
  cache_read_tokens: true,
  cache_write_tokens: true,
  thinking_output_tokens: true,
  response_output_tokens: true,
};

const contextWindowKeys: Record<keyof ContextWindow, true> = {
  estimated_tokens_used: true,
  max_context_tokens: true,
  truncation_reason: true,
};

const modelIdentityKeys: Record<keyof ModelIdentity, true> = {
  display_name: true,
  response_model: true,
  model_enum: true,
  label: true,
};

const modelCallKeys: Record<keyof ModelCall, true> = {
  gen_idx: true,
  step_indices: true,
  model: true,
  usage: true,
  context: true,
  time_to_first_token_ms: true,
  streaming_duration_ms: true,
  retries: true,
  error: true,
};

const executionRunKeys: Record<keyof ExecutionRun, true> = {
  exec_idx: true,
  termination_reason: true,
  termination_name: true,
  generator_invocations: true,
  last_step_idx: true,
  execution_error: true,
};

const modelSummaryKeys: Record<keyof ModelSummary, true> = {
  label: true,
  calls: true,
  usage: true,
};

const contextEventKeys: Record<keyof ContextEvent, true> = {
  gen_idx: true,
  step_indices: true,
  truncation_reason: true,
  estimated_tokens_used: true,
};

const undecodedRowKeys: Record<keyof UndecodedRow, true> = {
  table: true,
  idx: true,
  reason: true,
};

const sessionTelemetryKeys: Record<keyof SessionTelemetry, true> = {
  calls: true,
  executions: true,
  models: true,
  totals: true,
  calls_with_usage: true,
  compactions: true,
  undecoded: true,
};

const sorted = (o: object): string[] => Object.keys(o).sort();

describe('telemetry types contract', () => {
  it('T1: ключи всех новых типов телеметрии зафиксированы в snake_case', () => {
    expect(sorted(tokenUsageKeys)).toEqual([
      'cache_read_tokens',
      'cache_write_tokens',
      'input_tokens',
      'output_tokens',
      'response_output_tokens',
      'thinking_output_tokens',
    ]);
    expect(sorted(contextWindowKeys)).toEqual([
      'estimated_tokens_used',
      'max_context_tokens',
      'truncation_reason',
    ]);
    expect(sorted(modelIdentityKeys)).toEqual([
      'display_name',
      'label',
      'model_enum',
      'response_model',
    ]);
    expect(sorted(modelCallKeys)).toEqual([
      'context',
      'error',
      'gen_idx',
      'model',
      'retries',
      'step_indices',
      'streaming_duration_ms',
      'time_to_first_token_ms',
      'usage',
    ]);
    expect(sorted(executionRunKeys)).toEqual([
      'exec_idx',
      'execution_error',
      'generator_invocations',
      'last_step_idx',
      'termination_name',
      'termination_reason',
    ]);
    expect(sorted(modelSummaryKeys)).toEqual(['calls', 'label', 'usage']);
    expect(sorted(contextEventKeys)).toEqual([
      'estimated_tokens_used',
      'gen_idx',
      'step_indices',
      'truncation_reason',
    ]);
    expect(sorted(undecodedRowKeys)).toEqual(['idx', 'reason', 'table']);
    expect(sorted(sessionTelemetryKeys)).toEqual([
      'calls',
      'calls_with_usage',
      'compactions',
      'executions',
      'models',
      'totals',
      'undecoded',
    ]);
  });

  it('T2: SessionDetails принимает опциональное поле telemetry: SessionTelemetry', () => {
    const dbExp = fixture.fixture_db_7363ff4a;
    const totals: TokenUsage = dbExp.totals;
    const telemetry: SessionTelemetry = {
      calls: [],
      executions: dbExp.executions.map((e) => ({
        exec_idx: e.exec_idx,
        termination_reason: e.termination_reason,
        termination_name: 'EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL',
        generator_invocations: e.generator_invocations,
        last_step_idx: e.last_step_idx,
        execution_error: e.execution_error,
      })),
      models: dbExp.models.map((m) => ({
        label: m.label,
        calls: m.calls,
        usage: totals,
      })),
      totals,
      calls_with_usage: dbExp.calls_with_usage,
      compactions: [],
      undecoded: [],
    };

    const withTelemetry: SessionDetails = {
      cascade_id: '7363ff4a-5f34-40b5-85c8-0b899c254816',
      trajectory: {
        trajectory_id: 't',
        cascade_id: '7363ff4a-5f34-40b5-85c8-0b899c254816',
        trajectory_type: 4,
        source: 1,
      },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: 0,
      steps: [],
      telemetry,
    };

    const withoutTelemetry: SessionDetails = {
      cascade_id: '7363ff4a-5f34-40b5-85c8-0b899c254816',
      trajectory: {
        trajectory_id: 't',
        cascade_id: '7363ff4a-5f34-40b5-85c8-0b899c254816',
        trajectory_type: 4,
        source: 1,
      },
      parent_cascade_id: null,
      parent_missing: false,
      step_count: 0,
      steps: [],
    };

    expect(withTelemetry.telemetry).toBe(telemetry);
    expect(withoutTelemetry.telemetry).toBeUndefined();
  });
});
