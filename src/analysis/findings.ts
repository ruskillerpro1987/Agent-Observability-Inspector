import type { DecodedStep } from '../types/domain';
import { stripAnsi } from '../components/inspector/ansi';

export type Severity = 'error' | 'warning' | 'info';

export type FindingKind =
  | 'step_error'
  | 'step_cancelled'
  | 'command_failed'
  | 'repeated_calls'
  | 'no_final_response'
  | 'call_without_result';

export interface Finding {
  id: string;
  kind: FindingKind;
  severity: Severity;
  stepIdx: number;
  stepIdxs: number[];
  title: string;
  detail: string;
}

export const STATUS_ERROR = 7;
export const STATUS_CANCELLED = 6;
export const DETAIL_MAX = 200;
export const LOOP_MIN_REPEATS = 3;
export const LOOP_MAX_PERIOD = 3;

const SEVERITY_ORDER: Record<Severity, number> = {
  error: 0,
  warning: 1,
  info: 2,
};

function firstLine(text?: string | null): string {
  if (!text) {
    return '';
  }
  const clean = stripAnsi(text);
  const lines = clean.split(/\r?\n/);
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed !== '') {
      if (trimmed.length > DETAIL_MAX) {
        return trimmed.slice(0, DETAIL_MAX) + '…';
      }
      return trimmed;
    }
  }
  return '';
}

function canonicalJson(val: unknown): string {
  if (val === null || typeof val !== 'object') {
    return JSON.stringify(val) ?? 'null';
  }
  if (Array.isArray(val)) {
    return '[' + val.map((item) => canonicalJson(item === undefined ? null : item)).join(',') + ']';
  }
  const obj = val as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => obj[k] !== undefined)
    .sort();
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + canonicalJson(obj[k])).join(',') + '}';
}

interface FlatCall {
  stepIdx: number;
  tool_name: string;
  key: string;
}

export function findIssues(steps: readonly DecodedStep[]): Finding[] {
  if (steps.length === 0) {
    return [];
  }

  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const findings: Finding[] = [];

  // a & b: Step status and command exit codes
  for (const s of sortedSteps) {
    if (s.status === STATUS_ERROR) {
      const toolName = s.tool_result?.tool_name || 'инструмент';
      const title = s.tool_result ? `Ошибка инструмента ${toolName}` : 'Ошибка шага';
      const isManageTask = s.tool_result?.tool_name === 'manage_task';
      findings.push({
        id: '',
        kind: 'step_error',
        severity: isManageTask ? 'info' : 'error',
        stepIdx: s.idx,
        stepIdxs: [s.idx],
        title,
        detail: firstLine(s.tool_result?.text),
      });
    } else if (s.status === STATUS_CANCELLED) {
      findings.push({
        id: '',
        kind: 'step_cancelled',
        severity: 'warning',
        stepIdx: s.idx,
        stepIdxs: [s.idx],
        title: 'Шаг отменён',
        detail: firstLine(s.tool_result?.text),
      });
    }

    if (s.status !== STATUS_ERROR && s.tool_result) {
      const code = s.tool_result.exit_code;
      if (code !== null && code !== 0) {
        findings.push({
          id: '',
          kind: 'command_failed',
          severity: 'warning',
          stepIdx: s.idx,
          stepIdxs: [s.idx],
          title: `Команда завершилась с кодом ${code}`,
          detail: firstLine(s.tool_result.text),
        });
      }
    }
  }

  // d: Cycles / repeated calls
  const flatCalls: FlatCall[] = [];
  for (const s of sortedSteps) {
    if (s.tool_calls && s.tool_calls.length > 0) {
      for (const call of s.tool_calls) {
        const toolName = call.tool_name ?? '';
        const canonicalArgs = canonicalJson(call.arguments ?? {});
        const key = `${toolName}\u0000${canonicalArgs}`;
        flatCalls.push({
          stepIdx: s.idx,
          tool_name: toolName,
          key,
        });
      }
    }
  }

  let i = 0;
  const callCount = flatCalls.length;
  while (i < callCount) {
    let bestLen = 0;
    let bestPeriod = 0;

    for (let p = 1; p <= LOOP_MAX_PERIOD; p++) {
      let j = i + p;
      while (j < callCount && flatCalls[j].key === flatCalls[j - p].key) {
        j++;
      }
      const len = j - i;
      if (len >= p * LOOP_MIN_REPEATS) {
        if (len > bestLen) {
          bestLen = len;
          bestPeriod = p;
        }
      }
    }

    if (bestLen > 0) {
      const slice = flatCalls.slice(i, i + bestLen);
      const stepIdx = slice[0].stepIdx;
      const stepIdxs = Array.from(new Set(slice.map((c) => c.stepIdx))).sort((a, b) => a - b);
      const repeats = Math.floor(bestLen / bestPeriod);

      let title: string;
      if (bestPeriod === 1) {
        const tool = slice[0].tool_name || 'инструмент';
        title = `Повтор вызова ${tool} ×${repeats}`;
      } else {
        title = `Цикл из ${bestPeriod} вызовов ×${repeats}`;
      }

      const firstP = slice.slice(0, bestPeriod);
      const toolNames = firstP.map((c) => c.tool_name || 'инструмент');
      const uniqueToolNames: string[] = [];
      for (const name of toolNames) {
        if (!uniqueToolNames.includes(name)) {
          uniqueToolNames.push(name);
        }
      }
      const detail = `Инструменты: ${uniqueToolNames.join(', ')}; вызовов подряд: ${bestLen}`;

      findings.push({
        id: '',
        kind: 'repeated_calls',
        severity: 'warning',
        stepIdx,
        stepIdxs,
        title,
        detail,
      });

      i += bestLen;
    } else {
      i++;
    }
  }

  // e: Call without result
  const resultCallIds = new Set<string>();
  for (const s of sortedSteps) {
    if (s.tool_result?.call_id) {
      resultCallIds.add(s.tool_result.call_id);
    }
  }

  for (const s of sortedSteps) {
    if (s.tool_calls && s.tool_calls.length > 0) {
      for (const call of s.tool_calls) {
        if (!resultCallIds.has(call.call_id)) {
          const toolName = call.tool_name || 'инструмент';
          findings.push({
            id: '',
            kind: 'call_without_result',
            severity: 'info',
            stepIdx: s.idx,
            stepIdxs: [s.idx],
            title: `Нет результата вызова ${toolName}`,
            detail: call.call_id,
          });
        }
      }
    }
  }

  // f: No final response
  let hasFinalResponse = false;
  for (const s of sortedSteps) {
    if (s.final_response !== null && s.final_response.trim() !== '') {
      hasFinalResponse = true;
      break;
    }
  }

  if (!hasFinalResponse) {
    const lastStep = sortedSteps[sortedSteps.length - 1];
    findings.push({
      id: '',
      kind: 'no_final_response',
      severity: 'warning',
      stepIdx: lastStep.idx,
      stepIdxs: [lastStep.idx],
      title: 'Нет финального ответа',
      detail: `Последний шаг: ${lastStep.idx}`,
    });
  }

  // g: Sort
  findings.sort((a, b) => {
    if (a.stepIdx !== b.stepIdx) {
      return a.stepIdx - b.stepIdx;
    }
    const sevA = SEVERITY_ORDER[a.severity];
    const sevB = SEVERITY_ORDER[b.severity];
    if (sevA !== sevB) {
      return sevA - sevB;
    }
    return a.kind.localeCompare(b.kind);
  });

  // Assign IDs
  const kindIdxCounters = new Map<string, number>();
  for (const f of findings) {
    const counterKey = `${f.kind}:${f.stepIdx}`;
    const count = kindIdxCounters.get(counterKey) ?? 0;
    kindIdxCounters.set(counterKey, count + 1);
    f.id = `${f.kind}-${f.stepIdx}-${count}`;
  }

  return findings;
}

export function worstSeverityByStep(findings: readonly Finding[]): Map<number, Severity> {
  const map = new Map<number, Severity>();
  for (const f of findings) {
    for (const stepIdx of f.stepIdxs) {
      const current = map.get(stepIdx);
      if (!current) {
        map.set(stepIdx, f.severity);
      } else {
        if (SEVERITY_ORDER[f.severity] < SEVERITY_ORDER[current]) {
          map.set(stepIdx, f.severity);
        }
      }
    }
  }
  return map;
}

export function countBySeverity(findings: readonly Finding[]): Record<Severity, number> {
  const counts: Record<Severity, number> = {
    error: 0,
    warning: 0,
    info: 0,
  };
  for (const f of findings) {
    counts[f.severity]++;
  }
  return counts;
}
