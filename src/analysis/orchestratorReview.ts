import type { DecodedStep } from '../types/domain';
import type { LinkProblem, SubagentLink, SubagentLinks, UnlinkedReport } from '../types/sessions';
import { parseExitCodeFromText } from './audit';
import { pairCalls, type PairedCall } from './callPairing';
import {
  checkSubagent,
  reportClaimSources,
  type DelegateInput,
  type ReportClaimSource,
  type SubagentCheck,
} from './subagentCheck';
import {
  subagentNeedsAttention,
  summarizeSubagentChecks,
  type SubagentsSummary,
} from './subagentSummary';

/** Сессия оркестратора: шаги и связи с сабами (как в SessionDetails). */
export interface OrchestratorSession {
  cascade_id: string;
  steps: readonly DecodedStep[];
  subagents: SubagentLinks;
}

/** Загрузка базы саба (или саба саба): ok, базы нет, ошибка чтения. */
export type ChildLoad =
  | { status: 'ok'; steps: readonly DecodedStep[]; subagents: SubagentLinks }
  | { status: 'not_found' }
  | { status: 'error'; message: string };

export type ReviewSubState = 'loaded' | 'not_found' | 'error';

export interface ReviewSub {
  id: string;
  link: SubagentLink;
  state: ReviewSubState;
  error: string | null;
  check: SubagentCheck | null;
  report_sources: ReportClaimSource[];
  needs_attention: boolean;
  last_report_step_idx: number | null;
  aoi_checked_after_last_report: boolean;
  orchestrator_read_files: { path: string; step_idx: number }[];
  /** Число своих сабов у саба (посредник, если > 0); null, если база саба не загружена. */
  delegate_count: number | null;
}

export type AoiCallResult = 'ok' | 'error' | 'missing';

export type OrchestratorEvent =
  | {
      kind: 'aoi';
      step_idx: number;
      tool: string;
      target_id: string | null;
      target_path: string | null;
      from: number | null;
      to: number | null;
      sub_ids: string[];
      result: AoiCallResult;
      result_step_idx: number | null;
      saved_to: string | null;
      saved_read_step_idx: number | null;
    }
  | {
      kind: 'command';
      step_idx: number;
      command: string;
      exit_code: number | null;
      sub_ids: string[];
    }
  | { kind: 'question'; step_idx: number; text: string | null }
  | { kind: 'user'; step_idx: number; text: string };

export interface OrchestratorReview {
  session_id: string;
  task: string | null;
  final_response: string | null;
  summary: SubagentsSummary;
  problems: LinkProblem[];
  unlinked_reports: UnlinkedReport[];
  subs: ReviewSub[];
  events: OrchestratorEvent[];
}

interface SuccessfulFileRead {
  stepIdx: number;
  normPath: string;
}

const AOI_SAVED_TO_RE = /saved to:\s*(?:file:\/\/\/)?(\S+)/i;
const AOI_CHECK_TOOLS: ReadonlySet<string> = new Set([
  'check_subagent',
  'check_all_subagents',
  'get_steps',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFailedStatus(status: number): boolean {
  return status === 6 || status === 7;
}

function normalizeComparePath(raw: string): string {
  return raw.replace(/^file:\/\/\/?/i, '').replace(/\\/g, '/').toLowerCase();
}

function extractReadFilePath(args: unknown): string | null {
  if (!isRecord(args)) {
    return null;
  }
  if (typeof args.Path === 'string' && args.Path.length > 0) {
    return args.Path;
  }
  if (typeof args.AbsolutePath === 'string' && args.AbsolutePath.length > 0) {
    return args.AbsolutePath;
  }
  return null;
}

function parseAoiArguments(raw: unknown): Record<string, unknown> {
  if (isRecord(raw)) {
    return raw;
  }
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (isRecord(parsed)) {
        return parsed;
      }
    } catch {
      return {};
    }
  }
  return {};
}

function findEarliestReadStepAfter(
  reads: readonly SuccessfulFileRead[],
  afterStepIdx: number,
  targetNormPath: string,
): number | null {
  for (const read of reads) {
    if (read.stepIdx > afterStepIdx && read.normPath === targetNormPath) {
      return read.stepIdx;
    }
  }
  return null;
}

function collectDelegates(
  subagents: SubagentLinks,
  children: ReadonlyMap<string, ChildLoad>,
): DelegateInput[] {
  const delegates: DelegateInput[] = [];
  for (const delLink of subagents.subagents) {
    if (typeof delLink.conversation_id !== 'string' || !Number.isInteger(delLink.call_step_idx)) {
      continue;
    }
    const delLoaded = children.get(delLink.conversation_id);
    if (!delLoaded || delLoaded.status !== 'ok') {
      continue;
    }
    delegates.push({
      conversation_id: delLink.conversation_id,
      call_step_idx: delLink.call_step_idx,
      workspace: typeof delLink.workspace === 'string' ? delLink.workspace : null,
      steps: delLoaded.steps,
    });
  }
  return delegates;
}

/** Возвращает уникальные id сабов посредников в порядке первого появления для загрузки их баз. */
export function neededDelegateIds(
  parent: OrchestratorSession,
  children: ReadonlyMap<string, ChildLoad>,
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();

  for (const link of parent.subagents.subagents) {
    if (typeof link.conversation_id !== 'string') {
      continue;
    }
    const loaded = children.get(link.conversation_id);
    if (!loaded || loaded.status !== 'ok') {
      continue;
    }
    for (const delLink of loaded.subagents.subagents) {
      if (typeof delLink.conversation_id !== 'string') {
        continue;
      }
      if (!seen.has(delLink.conversation_id)) {
        seen.add(delLink.conversation_id);
        result.push(delLink.conversation_id);
      }
    }
  }

  return result;
}

/** Собирает сводку экрана «Проверка оркестратора» по его шагам, связям и загруженным базам сабов. */
export function buildOrchestratorReview(
  parent: OrchestratorSession,
  children: ReadonlyMap<string, ChildLoad>,
): OrchestratorReview {
  const sortedSteps = [...parent.steps].sort((a, b) => a.idx - b.idx);
  const pairs = pairCalls(sortedSteps);

  const pairsByStep = new Map<DecodedStep, PairedCall[]>();
  const successfulReads: SuccessfulFileRead[] = [];

  for (const pair of pairs) {
    let list = pairsByStep.get(pair.callStep);
    if (!list) {
      list = [];
      pairsByStep.set(pair.callStep, list);
    }
    list.push(pair);

    if (
      (pair.call.tool_name === 'read_file' || pair.call.tool_name === 'view_file') &&
      pair.result !== null &&
      !isFailedStatus(pair.result.status)
    ) {
      const readPath = extractReadFilePath(pair.call.arguments);
      if (readPath !== null) {
        successfulReads.push({
          stepIdx: pair.callStep.idx,
          normPath: normalizeComparePath(readPath),
        });
      }
    }
  }

  let task: string | null = null;
  let seenFirstUserPrompt = false;
  let finalResponse: string | null = null;
  const events: OrchestratorEvent[] = [];

  for (const step of sortedSteps) {
    if (typeof step.final_response === 'string' && step.final_response.trim().length > 0) {
      finalResponse = step.final_response;
    }

    if (step.step_type === 'UserPrompt') {
      if (!seenFirstUserPrompt) {
        seenFirstUserPrompt = true;
        task = step.user_prompt;
      } else {
        events.push({
          kind: 'user',
          step_idx: step.idx,
          text: step.user_prompt ?? '',
        });
      }
    }

    const stepPairs = pairsByStep.get(step);
    if (!stepPairs) {
      continue;
    }

    for (const pair of stepPairs) {
      const stepIdx = pair.callStep.idx;
      const args = isRecord(pair.call.arguments) ? pair.call.arguments : {};

      if (pair.call.tool_name === 'call_mcp_tool') {
        if (String(args.ServerName ?? '').toLowerCase() !== 'aoi') {
          continue;
        }
        const tool = typeof args.ToolName === 'string' ? args.ToolName : '';
        const a = parseAoiArguments(args.Arguments);
        const targetId = typeof a.id === 'string' ? a.id : null;
        const targetPath = typeof a.path === 'string' ? a.path : null;
        const from = typeof a.from === 'number' && Number.isInteger(a.from) ? a.from : null;
        const to = typeof a.to === 'number' && Number.isInteger(a.to) ? a.to : null;

        const targetPathLower = targetPath !== null ? targetPath.toLowerCase() : null;
        const isParentAllTool =
          (tool === 'check_all_subagents' || tool === 'list_subagents') &&
          targetId === parent.cascade_id;

        const subIds: string[] = [];
        for (const link of parent.subagents.subagents) {
          const subId = link.conversation_id;
          const matchesId = targetId !== null && subId === targetId;
          const matchesPath =
            targetPathLower !== null &&
            subId.length > 0 &&
            targetPathLower.includes(subId.toLowerCase());
          const matchesAll = isParentAllTool && link.call_step_idx < stepIdx;
          if (matchesId || matchesPath || matchesAll) {
            subIds.push(subId);
          }
        }

        const result: AoiCallResult =
          pair.result === null
            ? 'missing'
            : isFailedStatus(pair.result.status)
              ? 'error'
              : 'ok';
        const resultStepIdx = pair.resultStep !== null ? pair.resultStep.idx : null;
        const savedMatch = pair.result !== null ? AOI_SAVED_TO_RE.exec(pair.result.text) : null;
        const savedTo = savedMatch ? savedMatch[1] : null;
        const savedReadStepIdx =
          savedTo !== null
            ? findEarliestReadStepAfter(successfulReads, stepIdx, normalizeComparePath(savedTo))
            : null;

        events.push({
          kind: 'aoi',
          step_idx: stepIdx,
          tool,
          target_id: targetId,
          target_path: targetPath,
          from,
          to,
          sub_ids: subIds,
          result,
          result_step_idx: resultStepIdx,
          saved_to: savedTo,
          saved_read_step_idx: savedReadStepIdx,
        });
      } else if (pair.call.tool_name === 'run_command') {
        const command = typeof args.CommandLine === 'string' ? args.CommandLine : '';
        const exitCode =
          pair.result === null
            ? null
            : pair.result.exit_code !== null
              ? pair.result.exit_code
              : parseExitCodeFromText(pair.result.text);
        const commandLower = command.toLowerCase();
        const subIds: string[] = [];
        for (const link of parent.subagents.subagents) {
          const subId = link.conversation_id;
          if (subId.length > 0 && commandLower.includes(subId.toLowerCase())) {
            subIds.push(subId);
          }
        }
        events.push({
          kind: 'command',
          step_idx: stepIdx,
          command,
          exit_code: exitCode,
          sub_ids: subIds,
        });
      } else if (pair.call.tool_name === 'ask_question') {
        const questions = args.questions;
        const firstQuestion = Array.isArray(questions) && questions.length > 0 ? questions[0] : null;
        const text =
          isRecord(firstQuestion) && typeof firstQuestion.question === 'string'
            ? firstQuestion.question
            : null;
        events.push({
          kind: 'question',
          step_idx: stepIdx,
          text,
        });
      }
    }
  }

  const subs: ReviewSub[] = parent.subagents.subagents.map((link) => {
    const id = link.conversation_id;
    const loaded = children.get(id);

    let state: ReviewSubState;
    let error: string | null;
    let check: SubagentCheck | null;
    let delegateCount: number | null;

    if (loaded && loaded.status === 'error') {
      state = 'error';
      error = loaded.message;
      check = null;
      delegateCount = null;
    } else if (loaded && loaded.status === 'ok') {
      state = 'loaded';
      error = null;
      const delegates = collectDelegates(loaded.subagents, children);
      check = checkSubagent(link, loaded.steps, delegates);
      delegateCount = loaded.subagents.subagents.length;
    } else {
      state = 'not_found';
      error = null;
      check = checkSubagent(link, null, []);
      delegateCount = null;
    }

    const reportSources = reportClaimSources(link);
    const needsAttention = subagentNeedsAttention(check);

    let lastReportStepIdx: number | null = null;
    for (const report of link.reports) {
      if (lastReportStepIdx === null || report.step_idx > lastReportStepIdx) {
        lastReportStepIdx = report.step_idx;
      }
    }

    const aoiCheckedAfterLastReport =
      lastReportStepIdx !== null &&
      events.some(
        (event) =>
          event.kind === 'aoi' &&
          event.result === 'ok' &&
          AOI_CHECK_TOOLS.has(event.tool) &&
          event.sub_ids.includes(id) &&
          event.step_idx > lastReportStepIdx,
      );

    const orchestratorReadFiles: { path: string; step_idx: number }[] = [];
    if (check !== null && check.facts !== null) {
      for (const written of check.facts.files_written) {
        const readStepIdx = findEarliestReadStepAfter(
          successfulReads,
          link.call_step_idx,
          normalizeComparePath(written.path),
        );
        if (readStepIdx !== null) {
          orchestratorReadFiles.push({ path: written.path, step_idx: readStepIdx });
        }
      }
    }

    return {
      id,
      link,
      state,
      error,
      check,
      report_sources: reportSources,
      needs_attention: needsAttention,
      last_report_step_idx: lastReportStepIdx,
      aoi_checked_after_last_report: aoiCheckedAfterLastReport,
      orchestrator_read_files: orchestratorReadFiles,
      delegate_count: delegateCount,
    };
  });

  const summary = summarizeSubagentChecks(
    subs.map((sub) => ({
      id: sub.id,
      role: sub.link.role,
      check: sub.check,
    })),
  );

  return {
    session_id: parent.cascade_id,
    task,
    final_response: finalResponse,
    summary,
    problems: parent.subagents.problems,
    unlinked_reports: parent.subagents.unlinked_reports,
    subs,
    events,
  };
}
