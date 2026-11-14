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

const hasOwn = (obj: object, key: string): boolean =>
  Object.prototype.hasOwnProperty.call(obj, key);

function truncateSummary(text: string): string {
  return text.length > SUMMARY_MAX ? text.slice(0, SUMMARY_MAX) + '…' : text;
}

export function firstLine(text: unknown): string | null {
  if (typeof text !== 'string') {
    return null;
  }
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
  }
  return null;
}

export function shortPath(path: string): string {
  const seg = path.split(/[\\/]+/).filter((s) => s !== '');
  if (seg.length === 0) {
    return path;
  }
  if (seg.length === 1) {
    return seg[0];
  }
  return `${seg[seg.length - 2]}/${seg[seg.length - 1]}`;
}

export function callTarget(call: ToolCallInfo): string | null {
  if (hasOwn(TARGET_ARG, call.tool_name)) {
    const v = firstLine(call.arguments[TARGET_ARG[call.tool_name]]);
    if (v !== null) {
      return v;
    }
  }
  return firstLine(call.arguments.toolSummary);
}

export function callLabel(call: ToolCallInfo, short: boolean): string {
  const name = call.tool_name;
  if (short && PATH_TOOLS.has(name) && hasOwn(TARGET_ARG, name)) {
    const p = firstLine(call.arguments[TARGET_ARG[name]]);
    if (p !== null) {
      return `${name} ${shortPath(p)}`;
    }
  }
  const target = callTarget(call);
  return target === null ? name : `${name} ${target}`;
}

export function buildCallIndex(steps: readonly DecodedStep[]): CallIndex {
  const index = new Map<string, CallRef>();
  for (const step of steps) {
    for (const call of step.tool_calls) {
      if (call.call_id !== '' && !index.has(call.call_id)) {
        index.set(call.call_id, { stepIdx: step.idx, call });
      }
    }
  }
  return index;
}

export function buildResultIndex(steps: readonly DecodedStep[]): ResultIndex {
  const index = new Map<string, ResultRef>();
  for (const step of steps) {
    if (step.tool_result !== null) {
      const cid = step.tool_result.call_id;
      if (cid !== '' && !index.has(cid)) {
        index.set(cid, { stepIdx: step.idx, result: step.tool_result });
      }
    }
  }
  return index;
}

export function stepTypeShort(t: StepType): string {
  if (t === 'UserPrompt') return 'Задание';
  if (t === 'ModelTurn') return 'Модель';
  if (t === 'ToolResult') return 'Результат';
  if (t === 'IncomingMessage') return 'Сообщение';
  if (typeof t === 'object' && t !== null && 'Unknown' in t) {
    return `Тип ${t.Unknown}`;
  }
  return `Тип ${JSON.stringify(t)}`;
}

export function stepProblem(step: DecodedStep): StepProblem | null {
  const r = step.tool_result;
  if (r !== null) {
    if (r.exit_code !== null && r.exit_code !== 0) {
      return { kind: 'error', text: `код ${r.exit_code}` };
    }
    if (r.status === 7) {
      return { kind: 'error', text: 'ошибка' };
    }
    if (r.status === 6) {
      return { kind: 'cancelled', text: 'отменён' };
    }
  }
  if (step.status === 7) {
    return { kind: 'error', text: 'ошибка' };
  }
  if (step.status === 6) {
    return { kind: 'cancelled', text: 'отменён' };
  }
  return null;
}

export function summaryOf(step: DecodedStep, calls?: CallIndex): string {
  const prompt = firstLine(step.user_prompt);
  if (prompt !== null) {
    return truncateSummary(prompt);
  }

  const response = firstLine(step.final_response);
  if (response !== null) {
    return truncateSummary(response);
  }

  if (step.tool_calls && step.tool_calls.length > 0) {
    const labels = step.tool_calls
      .filter((c) => typeof c.tool_name === 'string' && c.tool_name !== '')
      .map((c) => callLabel(c, true));
    if (labels.length > 0) {
      const joined = firstLine(labels.join(', '));
      if (joined !== null) {
        return truncateSummary(joined);
      }
    }
  }

  if (step.tool_result !== null) {
    const cid = step.tool_result.call_id;
    const ref = cid !== '' ? calls?.get(cid) : undefined;
    if (ref) {
      return truncateSummary(callLabel(ref.call, true));
    }
    const resultTool = firstLine(step.tool_result.tool_name);
    if (resultTool !== null) {
      return truncateSummary(resultTool);
    }
  }

  const thoughts = firstLine(step.thoughts);
  if (thoughts !== null) {
    return truncateSummary(`Размышления: ${thoughts}`);
  }

  return '';
}
