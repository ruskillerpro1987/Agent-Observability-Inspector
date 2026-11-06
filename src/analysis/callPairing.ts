import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../types/domain';

export interface PairedCall {
  call: ToolCallInfo;
  callStep: DecodedStep;
  callIndexInStep: number;
  result: ToolResultInfo | null;
  resultStep: DecodedStep | null;
}

export function pairCalls(steps: readonly DecodedStep[]): PairedCall[] {
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);

  const resultsByPair = new Map<string, Array<{ result: ToolResultInfo; resultStep: DecodedStep }>>();
  for (const s of sortedSteps) {
    if (s.tool_result && s.tool_result.call_id) {
      const toolName = s.tool_result.tool_name || '';
      const key = `${s.tool_result.call_id}\u0000${toolName}`;
      let list = resultsByPair.get(key);
      if (!list) {
        list = [];
        resultsByPair.set(key, list);
      }
      list.push({ result: s.tool_result, resultStep: s });
    }
  }

  const resultIndexByPair = new Map<string, number>();
  const paired: PairedCall[] = [];

  for (const s of sortedSteps) {
    const calls = s.tool_calls ?? [];
    for (let callIndex = 0; callIndex < calls.length; callIndex++) {
      const call = calls[callIndex];
      const toolName = call.tool_name || '';
      const key = `${call.call_id}\u0000${toolName}`;
      const results = resultsByPair.get(key);
      const consumed = resultIndexByPair.get(key) ?? 0;
      let matchedResult: ToolResultInfo | null = null;
      let matchedResultStep: DecodedStep | null = null;
      if (results && consumed < results.length) {
        matchedResult = results[consumed].result;
        matchedResultStep = results[consumed].resultStep;
        resultIndexByPair.set(key, consumed + 1);
      }

      paired.push({
        call,
        callStep: s,
        callIndexInStep: callIndex,
        result: matchedResult,
        resultStep: matchedResultStep,
      });
    }
  }

  return paired;
}
