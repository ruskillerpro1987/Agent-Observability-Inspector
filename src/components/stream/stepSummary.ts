// CONTRACT-STUB
import type { DecodedStep, StepType, ToolCallInfo, ToolResultInfo } from '../../types/domain';

export const SUMMARY_MAX = 200;

export const TARGET_ARG: Readonly<Record<string, string>> = {
  read_file: 'Path',
  write_file: 'Path',
  edit_file: 'Path',
  view_file: 'AbsolutePath',
  view_file_outline: 'AbsolutePath',
  write_to_file: 'TargetFile',
  replace_file_content: 'TargetFile',
  multi_replace_file_content: 'TargetFile',
  list_dir: 'DirectoryPath',
  run_command: 'CommandLine',
  search_web: 'query',
  read_url_content: 'Url',
};

export const PATH_TOOLS: ReadonlySet<string> = new Set([
  'read_file',
  'write_file',
  'edit_file',
  'view_file',
  'view_file_outline',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
  'list_dir',
]);

export interface CallRef {
  stepIdx: number;
  call: ToolCallInfo;
}

export interface ResultRef {
  stepIdx: number;
  result: ToolResultInfo;
}

export type CallIndex = ReadonlyMap<string, CallRef>;
export type ResultIndex = ReadonlyMap<string, ResultRef>;

export interface StepProblem {
  kind: 'error' | 'cancelled';
  text: string;
}

export function firstLine(_text: unknown): string | null {
  throw new Error('CONTRACT-STUB');
}

export function shortPath(_path: string): string {
  throw new Error('CONTRACT-STUB');
}

export function callTarget(_call: ToolCallInfo): string | null {
  throw new Error('CONTRACT-STUB');
}

export function callLabel(_call: ToolCallInfo, _short: boolean): string {
  throw new Error('CONTRACT-STUB');
}

export function buildCallIndex(_steps: readonly DecodedStep[]): CallIndex {
  throw new Error('CONTRACT-STUB');
}

export function buildResultIndex(_steps: readonly DecodedStep[]): ResultIndex {
  throw new Error('CONTRACT-STUB');
}

export function stepTypeShort(_t: StepType): string {
  throw new Error('CONTRACT-STUB');
}

export function stepProblem(_step: DecodedStep): StepProblem | null {
  throw new Error('CONTRACT-STUB');
}

export function summaryOf(_step: DecodedStep, _calls?: CallIndex): string {
  throw new Error('CONTRACT-STUB');
}
