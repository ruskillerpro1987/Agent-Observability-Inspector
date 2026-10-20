import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import golden from './fixtures/domain_golden.json';
import {
  TrajectoryMeta,
  StepType,
  FileReadRange,
  ToolCallInfo,
  ToolResultInfo,
  DecodedStep,
  AnalysisStatus,
  FileCoverageStatus,
  STEP_TYPE_VARIANTS,
  ANALYSIS_STATUS_VARIANTS,
  FILE_COVERAGE_STATUS_VARIANTS,
} from '../src/types/domain';

describe('domain TypeScript contracts', () => {
  it('compile-time type assignments from golden match interfaces', () => {
    const meta: TrajectoryMeta = golden.trajectory_meta;
    const rangeFull: FileReadRange = golden.file_read_range_full;
    const rangePartial: FileReadRange = golden.file_read_range_partial;
    const toolCall: ToolCallInfo = golden.tool_call_info;
    const toolResult: ToolResultInfo = golden.tool_result_info;
    const step: DecodedStep = {
      ...golden.decoded_step,
      step_type: golden.decoded_step.step_type as StepType,
    };
    const stepTypeUser: StepType = golden.step_type_user_prompt as StepType;
    const stepTypeUnknown: StepType = golden.step_type_unknown;
    const analysisVerified: AnalysisStatus = golden.analysis_status_verified as AnalysisStatus;
    const fileCoverageFull: FileCoverageStatus = golden.file_coverage_status_full_read as FileCoverageStatus;

    expect(meta.trajectory_id).toBe('11679288-bb7a-4662-bebd-296b56fb2b0c');
    expect(rangeFull.start_line).toBe(1);
    expect(rangePartial.end_line).toBe(4);
    expect(toolCall.call_id).toBe('call_3184980');
    expect(toolResult.call_id).toBe('call_3076432');
    expect(step.idx).toBe(0);
    expect(stepTypeUser).toBe('UserPrompt');
    expect(stepTypeUnknown).toEqual({ Unknown: 17 });
    expect(analysisVerified).toBe('Verified');
    expect(fileCoverageFull).toBe('FullRead');
  });

  it('StepType variants match golden and exported constants', () => {
    expect(STEP_TYPE_VARIANTS).toEqual(['UserPrompt', 'ModelTurn', 'ToolResult', 'IncomingMessage']);
    expect(STEP_TYPE_VARIANTS).toContain(golden.step_type_user_prompt);
    expect(STEP_TYPE_VARIANTS).toContain(golden.step_type_model_turn);
    expect(STEP_TYPE_VARIANTS).toContain(golden.step_type_tool_result);
    expect(STEP_TYPE_VARIANTS).toContain(golden.step_type_incoming_message);
  });

  it('AnalysisStatus variants match golden and exported constants', () => {
    expect(ANALYSIS_STATUS_VARIANTS).toEqual(['Verified', 'Skipped', 'Unavailable', 'Failed']);
    expect(ANALYSIS_STATUS_VARIANTS).toContain(golden.analysis_status_verified);
    expect(ANALYSIS_STATUS_VARIANTS).toContain(golden.analysis_status_skipped);
    expect(ANALYSIS_STATUS_VARIANTS).toContain(golden.analysis_status_unavailable);
    expect(ANALYSIS_STATUS_VARIANTS).toContain(golden.analysis_status_failed);
  });

  it('FileCoverageStatus variants match golden and exported constants', () => {
    expect(FILE_COVERAGE_STATUS_VARIANTS).toEqual(['FullRead', 'PartialRead', 'NeverOpened']);
    expect(FILE_COVERAGE_STATUS_VARIANTS).toContain(golden.file_coverage_status_full_read);
    expect(FILE_COVERAGE_STATUS_VARIANTS).toContain(golden.file_coverage_status_partial_read);
    expect(FILE_COVERAGE_STATUS_VARIANTS).toContain(golden.file_coverage_status_never_opened);
  });

  it('object keys from golden strictly match domain model field names', () => {
    expect(Object.keys(golden.trajectory_meta).sort()).toEqual([
      'cascade_id',
      'source',
      'trajectory_id',
      'trajectory_type',
    ]);
    expect(Object.keys(golden.file_read_range_full).sort()).toEqual([
      'end_line',
      'start_line',
      'total_lines',
    ]);
    expect(Object.keys(golden.tool_call_info).sort()).toEqual([
      'arguments',
      'call_id',
      'tool_name',
    ]);
    expect(Object.keys(golden.tool_result_info).sort()).toEqual([
      'call_id',
      'exit_code',
      'file_range',
      'status',
      'text',
      'tool_name',
    ]);
    expect(Object.keys(golden.decoded_step).sort()).toEqual([
      'final_response',
      'idx',
      'status',
      'step_type',
      'thoughts',
      'tool_calls',
      'tool_result',
      'user_prompt',
    ]);
  });
});
