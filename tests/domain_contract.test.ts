import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import golden from './fixtures/domain_golden.json';
import {
  ANALYSIS_STATUS_VARIANTS,
  FILE_COVERAGE_STATUS_VARIANTS,
  STEP_TYPE_VARIANTS,
  type AnalysisStatus,
  type DecodedStep,
  type FileCoverageStatus,
  type FileReadRange,
  type StepType,
  type ToolCallInfo,
  type ToolResultInfo,
  type TrajectoryMeta,
} from '../src/types/domain';

// Литералы-эталоны ПЕРЕИМЕНОВАНИЕ/ИЗМЕНЕНИЕ типа в domain.ts ломает `tsc --noEmit`.
// Никаких `as`: приведение типов отключило бы проверку.
const stepTypeLiterals: StepType[] = ['UserPrompt', 'ModelTurn', 'ToolResult', 'IncomingMessage', { Unknown: 17 }];
const analysisLiterals: AnalysisStatus[] = ['Verified', 'Skipped', 'Unavailable', 'Failed'];
const coverageLiterals: FileCoverageStatus[] = ['FullRead', 'PartialRead', 'NeverOpened'];

const meta: TrajectoryMeta = golden.trajectory_meta;
const rangeFull: FileReadRange = golden.file_read_range_full;
const rangePartial: FileReadRange = golden.file_read_range_partial;
const toolCall: ToolCallInfo = golden.tool_call_info;
const toolResult: ToolResultInfo = golden.tool_result_info;
const step: DecodedStep = { ...golden.decoded_step, step_type: stepTypeLiterals[0] };

describe('domain TypeScript contracts', () => {
  it('type literals equal golden values (union <-> JSON)', () => {
    expect(stepTypeLiterals.slice(0, 4)).toEqual([
      golden.step_type_user_prompt,
      golden.step_type_model_turn,
      golden.step_type_tool_result,
      golden.step_type_incoming_message,
    ]);
    expect(stepTypeLiterals[4]).toEqual(golden.step_type_unknown);
    expect(analysisLiterals).toEqual([
      golden.analysis_status_verified,
      golden.analysis_status_skipped,
      golden.analysis_status_unavailable,
      golden.analysis_status_failed,
    ]);
    expect(coverageLiterals).toEqual([
      golden.file_coverage_status_full_read,
      golden.file_coverage_status_partial_read,
      golden.file_coverage_status_never_opened,
    ]);
  });

  it('exported variant constants equal the golden enums exactly', () => {
    expect([...STEP_TYPE_VARIANTS]).toEqual(stepTypeLiterals.slice(0, 4));
    expect([...ANALYSIS_STATUS_VARIANTS]).toEqual(analysisLiterals);
    expect([...FILE_COVERAGE_STATUS_VARIANTS]).toEqual(coverageLiterals);
  });

  it('golden object keys equal the exact set of model fields', () => {
    const keys = (o: object) => Object.keys(o).sort();
    expect(keys(meta)).toEqual(['cascade_id', 'source', 'trajectory_id', 'trajectory_type']);
    expect(keys(rangeFull)).toEqual(['end_line', 'start_line', 'total_lines']);
    expect(keys(rangePartial)).toEqual(['end_line', 'start_line', 'total_lines']);
    expect(keys(toolCall)).toEqual(['arguments', 'call_id', 'tool_name']);
    expect(keys(toolResult)).toEqual(['call_id', 'exit_code', 'file_range', 'status', 'text', 'tool_name']);
    expect(keys(step)).toEqual([
      'final_response', 'idx', 'status', 'step_type', 'thoughts', 'tool_calls', 'tool_result', 'user_prompt',
    ]);
  });
});
