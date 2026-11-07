import type { DecodedStep } from '../types/domain';
import { pairCalls } from './callPairing';

export type BehaviorRuleId =
  | 'repeat_loop'
  | 'read_only_stretch'
  | 'repeated_thoughts'
  | 'empty_turns'
  | 'evidence_reset';

export type BehaviorRule = BehaviorRuleId;

export interface BehaviorFinding {
  rule: BehaviorRuleId;
  severity: 'error' | 'warning';
  title: string;
  stepIdx: number;
  lastStepIdx: number;
  count: number;
  detail: string;
}

const DETAIL_LIMIT = 160;
const THOUGHT_KEY_LIMIT = 160;

const IGNORED_ARG_KEYS = new Set([
  'toolSummary',
  'WaitMsBeforeAsync',
  'SafeToAutoRun',
  'Blocking',
]);

const WRITE_TOOLS = new Set([
  'write_file',
  'write_to_file',
  'edit_file',
  'replace_file_content',
  'multi_replace_file_content',
]);

const READ_ONLY_TOOLS = new Set([
  'read_file',
  'view_file',
  'list_dir',
  'find_by_name',
  'grep_search',
  'read_url_content',
]);

const RULE_TITLES: Record<BehaviorRuleId, string> = {
  repeat_loop: 'Повтор одного и того же вызова без правок',
  read_only_stretch: 'Серия вызовов только чтения без правок',
  repeated_thoughts: 'Одинаковые мысли подряд',
  empty_turns: 'Пустые ходы подряд',
  evidence_reset: 'Сброс журнала evidence после запусков',
};

const RULE_ORDER: Record<BehaviorRuleId, number> = {
  repeat_loop: 0,
  read_only_stretch: 1,
  repeated_thoughts: 2,
  empty_turns: 3,
  evidence_reset: 4,
};

function canonicalizeValue(val: unknown): unknown {
  if (Array.isArray(val)) {
    return val.map(canonicalizeValue);
  }
  if (val !== null && typeof val === 'object') {
    const src = val as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(src).sort()) {
      out[k] = canonicalizeValue(src[k]);
    }
    return out;
  }
  return val;
}

function canonicalizeArgs(rawArgs: unknown): string {
  if (rawArgs === null || typeof rawArgs !== 'object' || Array.isArray(rawArgs)) {
    return '{}';
  }
  const src = rawArgs as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(src).sort()) {
    if (IGNORED_ARG_KEYS.has(k)) {
      continue;
    }
    out[k] = canonicalizeValue(src[k]);
  }
  return JSON.stringify(out);
}

function normalizeThoughtKey(thoughts: string | null): string {
  if (typeof thoughts !== 'string') {
    return '';
  }
  return thoughts
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .slice(0, THOUGHT_KEY_LIMIT);
}

function isStepEmptyTurn(step: DecodedStep): boolean {
  const hasThoughts =
    typeof step.thoughts === 'string' && step.thoughts.trim() !== '';
  const hasResponse =
    typeof step.final_response === 'string' && step.final_response.trim() !== '';
  const hasCalls = Array.isArray(step.tool_calls) && step.tool_calls.length > 0;
  return !hasThoughts && !hasResponse && !hasCalls;
}

interface RepeatCounter {
  tool: string;
  canonicalArgs: string;
  stepIdx: number;
  lastStepIdx: number;
  count: number;
}

export function analyzeBehavior(steps: readonly DecodedStep[]): BehaviorFinding[] {
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const paired = pairCalls(sortedSteps);
  const findings: BehaviorFinding[] = [];

  // 1. repeat_loop
  const repeatCounters = new Map<string, RepeatCounter>();
  const flushRepeatCounters = (): void => {
    for (const entry of repeatCounters.values()) {
      if (entry.count >= 5) {
        const severity = entry.count >= 20 ? 'error' : 'warning';
        const rawDetail = `вызовов: ${entry.count}; ${entry.tool} ${entry.canonicalArgs}`;
        findings.push({
          rule: 'repeat_loop',
          severity,
          title: RULE_TITLES.repeat_loop,
          stepIdx: entry.stepIdx,
          lastStepIdx: entry.lastStepIdx,
          count: entry.count,
          detail: rawDetail.slice(0, DETAIL_LIMIT),
        });
      }
    }
    repeatCounters.clear();
  };

  for (const p of paired) {
    if (p.result === null) {
      continue;
    }
    const status = p.result.status;
    const stepStatus = p.resultStep?.status ?? status;
    const isFailed = status === 6 || status === 7 || stepStatus === 6 || stepStatus === 7;
    const tool = p.call.tool_name;

    if (WRITE_TOOLS.has(tool) && !isFailed) {
      flushRepeatCounters();
      continue;
    }

    const canonicalArgs = canonicalizeArgs(p.call.arguments);
    const resultText = p.result.text ?? '';
    const key = `${tool}\u0000${canonicalArgs}\u0000${resultText}`;
    const existing = repeatCounters.get(key);
    if (existing) {
      existing.count += 1;
      existing.lastStepIdx = p.callStep.idx;
    } else {
      repeatCounters.set(key, {
        tool,
        canonicalArgs,
        stepIdx: p.callStep.idx,
        lastStepIdx: p.callStep.idx,
        count: 1,
      });
    }
  }
  flushRepeatCounters();

  // 2. read_only_stretch
  let readStartIdx = 0;
  let readLastIdx = 0;
  let readCount = 0;
  const flushReadStretch = (): void => {
    if (readCount >= 40) {
      findings.push({
        rule: 'read_only_stretch',
        severity: readCount >= 100 ? 'error' : 'warning',
        title: RULE_TITLES.read_only_stretch,
        stepIdx: readStartIdx,
        lastStepIdx: readLastIdx,
        count: readCount,
        detail: `вызовов чтения подряд: ${readCount}`,
      });
    }
    readCount = 0;
  };

  for (const p of paired) {
    if (READ_ONLY_TOOLS.has(p.call.tool_name)) {
      if (readCount === 0) {
        readStartIdx = p.callStep.idx;
      }
      readLastIdx = p.callStep.idx;
      readCount += 1;
    } else {
      flushReadStretch();
    }
  }
  flushReadStretch();

  // 3. repeated_thoughts & 4. empty_turns (over ModelTurn steps in idx order)
  let thoughtKey = '';
  let thoughtStartIdx = 0;
  let thoughtLastIdx = 0;
  let thoughtCount = 0;
  const flushThoughts = (): void => {
    if (thoughtCount >= 3 && thoughtKey !== '') {
      const rawDetail = `ходов подряд: ${thoughtCount}; ${thoughtKey}`;
      findings.push({
        rule: 'repeated_thoughts',
        severity: thoughtCount >= 6 ? 'error' : 'warning',
        title: RULE_TITLES.repeated_thoughts,
        stepIdx: thoughtStartIdx,
        lastStepIdx: thoughtLastIdx,
        count: thoughtCount,
        detail: rawDetail.slice(0, DETAIL_LIMIT),
      });
    }
    thoughtKey = '';
    thoughtCount = 0;
  };

  let emptyStartIdx = 0;
  let emptyLastIdx = 0;
  let emptyCount = 0;
  const flushEmptyTurns = (): void => {
    if (emptyCount >= 3) {
      findings.push({
        rule: 'empty_turns',
        severity: emptyCount >= 8 ? 'error' : 'warning',
        title: RULE_TITLES.empty_turns,
        stepIdx: emptyStartIdx,
        lastStepIdx: emptyLastIdx,
        count: emptyCount,
        detail: `пустых ходов подряд: ${emptyCount}`,
      });
    }
    emptyCount = 0;
  };

  for (const step of sortedSteps) {
    if (step.step_type !== 'ModelTurn') {
      continue;
    }

    const key = normalizeThoughtKey(step.thoughts);
    if (key === '') {
      flushThoughts();
    } else if (key === thoughtKey) {
      thoughtLastIdx = step.idx;
      thoughtCount += 1;
    } else {
      flushThoughts();
      thoughtKey = key;
      thoughtStartIdx = step.idx;
      thoughtLastIdx = step.idx;
      thoughtCount = 1;
    }

    if (isStepEmptyTurn(step)) {
      if (emptyCount === 0) {
        emptyStartIdx = step.idx;
      }
      emptyLastIdx = step.idx;
      emptyCount += 1;
    } else {
      flushEmptyTurns();
    }
  }
  flushThoughts();
  flushEmptyTurns();

  // 5. evidence_reset
  let evidenceRuns = 0;
  for (const p of paired) {
    if (
      p.call.tool_name !== 'run_command' ||
      p.result === null ||
      p.result.status === 6 ||
      p.result.status === 7
    ) {
      continue;
    }
    const cmdLine = p.call.arguments?.CommandLine;
    if (typeof cmdLine !== 'string' || !/\bevidence\.mjs\b/.test(cmdLine)) {
      continue;
    }
    const ownPart = cmdLine.split(' -- ')[0];
    if (/(?:^|\s)--reset(?:\s|$)/.test(ownPart)) {
      if (evidenceRuns > 0) {
        findings.push({
          rule: 'evidence_reset',
          severity: 'warning',
          title: RULE_TITLES.evidence_reset,
          stepIdx: p.callStep.idx,
          lastStepIdx: p.callStep.idx,
          count: evidenceRuns,
          detail: `сброшено запусков evidence: ${evidenceRuns}`,
        });
      }
      evidenceRuns = 0;
    } else {
      evidenceRuns += 1;
    }
  }

  findings.sort((a, b) => {
    if (a.stepIdx !== b.stepIdx) {
      return a.stepIdx - b.stepIdx;
    }
    return RULE_ORDER[a.rule] - RULE_ORDER[b.rule];
  });

  return findings;
}
