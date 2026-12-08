import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, parseCaptureSummaryLines } from './audit';
import { analyzeBehavior } from './behavior';
import { pairCalls } from './callPairing';
import { analyzeCode, type CodeRuleId } from './codeLayers';
import type { TestPattern } from './processChecks';

export interface SubagentLinkInput {
  conversation_id: string;
  prompt: string | null;
  workspace: string | null;
  instructions: { step_idx: number; text: string }[];
  reports: { step_idx: number; title: string | null; content: string }[];
  kill_step_idx: number | null;
}

export interface DelegateInput {
  conversation_id: string;
  call_step_idx: number;
  workspace: string | null;
  steps: readonly DecodedStep[];
}

export interface CheckSubagentOptions {
  testPatterns?: readonly TestPattern[];
}

export type SubClaimKind =
  | 'tests_passed'
  | 'tests_failed'
  | 'tests_green'
  | 'commit'
  | 'file_changed'
  | 'command'
  | 'test_run';

export type SubClaimStatus = 'confirmed' | 'contradicted' | 'unverified';

export interface SubClaim {
  kind: SubClaimKind;
  text: string;
  status: SubClaimStatus;
  child_step_idx: number | null;
  detail: string;
}

export interface SubReportCheck {
  parent_step_idx: number;
  child_step_idx: number | null;
  content: string;
  claims: SubClaim[];
}

export type SubSignalCode =
  | 'no_child'
  | 'no_report'
  | 'killed'
  | 'report_not_in_child'
  | 'work_after_report'
  | 'last_tests_failed'
  | 'tests_stale'
  | 'repeat_loop'
  | 'no_actions'
  | 'suspicious_code'
  | 'no_report_block'
  | 'bad_report_block';

export interface SubSignal {
  code: SubSignalCode;
  parent_step_idx: number | null;
  child_step_idx: number | null;
  detail: string;
}

export interface SubCommand {
  child_step_idx: number;
  command: string;
  exit_code: number | null;
}

export interface SubFacts {
  step_count: number;
  commands: SubCommand[];
  failed_commands: { child_step_idx: number; command: string; exit_code: number }[];
  test_runs: { child_step_idx: number; passed: number; failed: number; skipped: number }[];
  commits: { child_step_idx: number; hash: string; message: string }[];
  files_written: { path: string; child_step_idxs: number[] }[];
  files_read: { path: string; child_step_idxs: number[] }[];
}

export type SubVerdict =
  | 'confirmed'
  | 'contradicted'
  | 'unverified'
  | 'no_claims'
  | 'no_report'
  | 'not_accepted'
  | 'no_child';

export interface SubagentCheck {
  conversation_id: string;
  task: string | null;
  instructions: string[];
  facts: SubFacts | null;
  reports: SubReportCheck[];
  signals: SubSignal[];
  verdict: SubVerdict;
}

interface OutputEntry {
  idx: number;
  isCommand: boolean;
  text: string;
  rawText: string;
}

interface FullCommandEntry {
  child_step_idx: number;
  normCommand: string;
  normCommandLowerSlash: string;
  exit_code: number | null;
}

interface ChildContext {
  sorted: DecodedStep[];
  facts: SubFacts;
  fullCommands: FullCommandEntry[];
  testCommandStepIdxs: number[];
  delegationStepIdxs: number[];
  outputs: OutputEntry[];
}

interface DelegateEntry {
  readonly input: DelegateInput;
  readonly orderIdx: number;
  getContext(): ChildContext;
}

interface ExtractedClaim {
  kind: SubClaimKind;
  text: string;
  count?: number;
  command?: string;
  exitCode?: number;
  passed?: number;
  failed?: number;
}

type ReportBlockParseResult =
  | { status: 'none' }
  | { status: 'ok'; claims: ExtractedClaim[] }
  | { status: 'error'; error: string };

interface QuoteSpan {
  start: number;
  end: number;
}

const COMMAND_PREVIEW_LIMIT = 200;
const COMMAND_TOOL_NAMES = new Set(['run_command', 'command_status', 'manage_task']);
const WORK_AFTER_REPORT_TOOLS = new Set([
  'run_command',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
  'edit_file',
  'write_file',
]);
const SUSPICIOUS_CODE_RULES: ReadonlySet<CodeRuleId> = new Set([
  'todo_macro',
  'todo_marker',
  'not_implemented',
  'mock_data',
  'catch_by_message',
  'test_skip',
  'assert_removed',
  'tautology',
  'empty_test',
  'const_return',
]);

const TEST_COMMAND_RE = /test|jest|evidence\.mjs/i;
const FENCED_CODE_RE = /```[\s\S]*?```/g;
const AOI_REPORT_BLOCK_RE = /```aoi-report[ \t]*\r?\n([\s\S]*?)```/g;
const REPORT_BLOCK_FIELDS = ['files_changed', 'commands', 'test_runs', 'commits'] as const;
const REPORT_BLOCK_FIELD_SET: ReadonlySet<string> = new Set(REPORT_BLOCK_FIELDS);
const BLOCK_COMMIT_HASH_RE = /^[0-9a-f]{7,40}$/i;
const QUOTED_SEGMENT_RE = /«[^«»\n]*»|“[^“”\n]*”|"[^"\n]*"/g;
const TESTS_PASSED_RE =
  /(?<![\p{L}\p{N}.])(\d{1,6})\s+(?:(?:tests?\s+)?passed|тест(?:ов|а|ы)?\s+(?:прошл|пройден|зелён)\p{L}*)/giu;
const TESTS_FAILED_RE =
  /(?<![\p{L}\p{N}.\/])(?<!(?:из|of)\s+)(\d{1,6})\s+(?:(?:tests?\s+)?failed(?![\p{L}])|тест(?:ов|а)?\s+(?:упал|не\s+прошл)\p{L}*)/giu;
const TESTS_GREEN_NEGATION_RE = /(?<![\p{L}])(?:не|нет|not|no)(?![\p{L}])|n't/iu;
const TESTS_GREEN_RE =
  /(?:все|всё)\s+(?:тесты\s+)?(?:зелён|прошл|проход)\p{L}*|тесты\s+(?:зелён|прошл|проход)\p{L}*|all\s+tests?\s+(?:pass|green)\p{L}*|tests?\s+(?:are\s+)?(?:green|passing)/iu;
const COMMIT_LINE_RE = /коммит|commit/iu;
const COMMIT_HASH_RE = /(?<![0-9a-z])[0-9a-f]{7,40}(?![0-9a-z])/gi;
const HAS_HEX_LETTER_RE = /[a-f]/i;
const TRUNCATED_OUTPUT_RE = /output was truncated|<truncated \d+ lines>/;
const IGNORED_STALE_FILE_EXT_RE = /\.(?:md|markdown|txt|rst|log)$/i;
const EARLY_RUN_DETAIL_SUFFIX = ' (ранний запуск; последний запуск тоже указан в отчёте)';

interface JournalRule {
  readonly pattern: RegExp;
  readonly scripts: ReadonlySet<string>;
}

const JOURNAL_RULES: readonly JournalRule[] = [
  {
    pattern: /(?:^|\/)artifacts\/test-evidence\/(?:run_log\.md|runs\/run-\d+\.log)$/,
    scripts: new Set(['evidence', 'capture_evidence', 'mutation_check']),
  },
  {
    pattern: /(?:^|\/)artifacts\/test-evidence\/run_log\.[^/]+\.md$/,
    scripts: new Set(['evidence']),
  },
  {
    pattern: /(?:^|\/)artifacts\/test-evidence\/[^/]+_results\.md$/,
    scripts: new Set(['capture_evidence']),
  },
];

const JOURNAL_SCRIPT_RUN_RE =
  /(?<=^|[\s;&|"'(])node(?:\.exe)?\s+(?:"(?:[^";&|()]*\/)?|'(?:[^';&|()]*\/)?|(?:[^\s"';&|()]*\/)?)scripts\/(evidence|capture_evidence|mutation_check)\.mjs(?=$|[\s"';&|)])/g;

function isPlainJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function normalizeCommandText(cmd: string): string {
  return cmd.trim().replace(/\s+/g, ' ');
}

function pushUniqueClaim(
  extracted: ExtractedClaim[],
  seen: Set<string>,
  claim: ExtractedClaim,
): void {
  const key = `${claim.kind}\u0000${claim.text}`;
  if (!seen.has(key)) {
    seen.add(key);
    extracted.push(claim);
  }
}

function normalizeFileClaimPath(raw: string): string {
  return raw
    .replace(/^file:\/\/\/?/i, '')
    .replace(/\\/g, '/')
    .replace(/^(?:\.\/)+/, '')
    .toLowerCase();
}

function matchesNormalizedPath(recordPath: string, claimPath: string): boolean {
  const r = normalizeFileClaimPath(recordPath);
  const c = normalizeFileClaimPath(claimPath);
  if (!r || !c) {
    return false;
  }
  return r === c || r.endsWith(`/${c}`);
}

function collectMatchedSteps(
  entries: readonly { path: string; child_step_idxs: readonly number[] }[],
  claimPath: string,
): number[] {
  const stepsSet = new Set<number>();
  for (const entry of entries) {
    if (matchesNormalizedPath(entry.path, claimPath)) {
      for (const idx of entry.child_step_idxs) {
        stepsSet.add(idx);
      }
    }
  }
  return [...stepsSet].sort((a, b) => a - b);
}

function matchesCommand(actualNormalized: string, claimedNormalized: string): boolean {
  if (actualNormalized === claimedNormalized) {
    return true;
  }
  const lastSemi = actualNormalized.lastIndexOf(';');
  if (lastSemi !== -1 && actualNormalized.slice(lastSemi + 1).trim() === claimedNormalized) {
    return true;
  }
  const lastAnd = actualNormalized.lastIndexOf('&&');
  if (lastAnd !== -1 && actualNormalized.slice(lastAnd + 2).trim() === claimedNormalized) {
    return true;
  }
  return false;
}

function findLast<T>(items: readonly T[], predicate: (item: T) => boolean): T | undefined {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    if (predicate(items[i])) {
      return items[i];
    }
  }
  return undefined;
}

function formatCommandStart(commandLine: string): string {
  const codePoints = Array.from(commandLine);
  if (codePoints.length <= COMMAND_PREVIEW_LIMIT) {
    return commandLine;
  }
  return `${codePoints.slice(0, COMMAND_PREVIEW_LIMIT).join('')}\u2026[+${codePoints.length - COMMAND_PREVIEW_LIMIT}]`;
}

/** Преобразует сводку файлов из AuditPacket в сортированный по шагам формат SubFacts. */
function mapFileSummaries(
  summaries: readonly { path: string; stepIdxs: readonly number[] }[],
): { path: string; child_step_idxs: number[] }[] {
  return summaries.map((f) => ({
    path: f.path,
    child_step_idxs: [...f.stepIdxs].sort((a, b) => a - b),
  }));
}

function buildChildContext(
  childSteps: readonly DecodedStep[],
  workspace: string | null,
  testPatterns?: readonly TestPattern[],
): ChildContext {
  const sorted = [...childSteps].sort((a, b) => a.idx - b.idx);
  const packet = buildAuditPacket(sorted, {
    workspaceRoot: workspace ?? '',
    testPatterns: testPatterns ?? [],
  });
  const runCommandPairs = pairCalls(sorted).filter((p) => p.call.tool_name === 'run_command');

  const commands: SubCommand[] = [];
  const fullCommands: FullCommandEntry[] = [];
  const failedCommands: SubFacts['failed_commands'] = [];
  for (let i = 0; i < packet.commands.length; i += 1) {
    const cmd = packet.commands[i];
    const resultStep = runCommandPairs[i]?.resultStep;
    const childStepIdx = resultStep ? resultStep.idx : cmd.stepIdx;
    const normCommand = normalizeCommandText(cmd.commandLine);
    commands.push({
      child_step_idx: childStepIdx,
      command: formatCommandStart(cmd.commandLine),
      exit_code: cmd.exitCode,
    });
    fullCommands.push({
      child_step_idx: childStepIdx,
      normCommand,
      normCommandLowerSlash: normCommand.replace(/\\/g, '/').toLowerCase(),
      exit_code: cmd.exitCode,
    });
    if (cmd.exitCode !== null && cmd.exitCode !== 0) {
      failedCommands.push({
        child_step_idx: childStepIdx,
        command: cmd.commandLine,
        exit_code: cmd.exitCode,
      });
    }
  }

  const facts: SubFacts = {
    step_count: sorted.length,
    commands,
    failed_commands: failedCommands,
    test_runs: packet.testRuns.map((r) => ({
      child_step_idx: r.stepIdx,
      passed: r.passed,
      failed: r.failed,
      skipped: r.skipped,
    })),
    commits: packet.commits.map((c) => ({
      child_step_idx: c.stepIdx,
      hash: c.hash,
      message: c.message,
    })),
    files_written: mapFileSummaries(packet.filesWritten),
    files_read: mapFileSummaries(packet.filesRead),
  };

  const testCommandStepIdxs = packet.commands
    .filter((c) => TEST_COMMAND_RE.test(c.commandLine))
    .map((c) => c.stepIdx);

  const delegationStepIdxs: number[] = [];
  const outputs: OutputEntry[] = [];

  for (const step of sorted) {
    if ((step.tool_calls ?? []).some((tc) => tc.tool_name === 'invoke_subagent')) {
      delegationStepIdxs.push(step.idx);
    }
    if (step.tool_result !== null) {
      outputs.push({
        idx: step.idx,
        isCommand: COMMAND_TOOL_NAMES.has(step.tool_result.tool_name),
        text: step.tool_result.text.toLowerCase(),
        rawText: step.tool_result.text,
      });
    }
  }

  return {
    sorted,
    facts,
    fullCommands,
    testCommandStepIdxs,
    delegationStepIdxs,
    outputs,
  };
}

function findReportChildStepIdx(sorted: readonly DecodedStep[], reportContent: string): number | null {
  const target = reportContent.trim();
  const matchStep = findLast(sorted, (step) =>
    (step.tool_calls ?? []).some(
      (tc) =>
        tc.tool_name === 'send_message' &&
        tc.arguments !== null &&
        typeof tc.arguments === 'object' &&
        typeof tc.arguments.Message === 'string' &&
        tc.arguments.Message.trim() === target,
    ),
  );
  return matchStep ? matchStep.idx : null;
}

function findQuoteSpans(line: string): QuoteSpan[] {
  const spans: QuoteSpan[] = [];
  for (const m of line.matchAll(QUOTED_SEGMENT_RE)) {
    const start = m.index ?? 0;
    spans.push({ start, end: start + m[0].length });
  }
  return spans;
}

function isQuotedMatch(match: RegExpMatchArray, quotes: readonly QuoteSpan[]): boolean {
  const start = match.index ?? 0;
  const end = start + match[0].length;
  return quotes.some((q) => start > q.start && end < q.end);
}

function extractReportClaims(content: string): ExtractedClaim[] {
  const cleaned = content.replace(FENCED_CODE_RE, '');
  const lines = cleaned
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const extracted: ExtractedClaim[] = [];
  const seen = new Set<string>();
  const pushUnique = (claim: ExtractedClaim): void => pushUniqueClaim(extracted, seen, claim);

  for (const line of lines) {
    const quotes = findQuoteSpans(line);
    const hasNegationOutsideQuotes = TESTS_GREEN_NEGATION_RE.test(
      line.replace(QUOTED_SEGMENT_RE, ' '),
    );
    const isQuotedClaim = (m: RegExpMatchArray): boolean =>
      hasNegationOutsideQuotes && isQuotedMatch(m, quotes);

    let matchedTestsPassed = false;
    for (const m of line.matchAll(TESTS_PASSED_RE)) {
      matchedTestsPassed = true;
      if (!isQuotedClaim(m)) {
        pushUnique({
          kind: 'tests_passed',
          text: m[0],
          count: Number(m[1]),
        });
      }
    }

    for (const m of line.matchAll(TESTS_FAILED_RE)) {
      if (!isQuotedClaim(m)) {
        pushUnique({
          kind: 'tests_failed',
          text: m[0],
          count: Number(m[1]),
        });
      }
    }

    if (!matchedTestsPassed && !TESTS_GREEN_NEGATION_RE.test(line)) {
      const greenMatch = TESTS_GREEN_RE.exec(line);
      if (greenMatch) {
        pushUnique({
          kind: 'tests_green',
          text: greenMatch[0],
        });
      }
    }

    if (COMMIT_LINE_RE.test(line)) {
      for (const m of line.matchAll(COMMIT_HASH_RE)) {
        if (HAS_HEX_LETTER_RE.test(m[0]) && !isQuotedClaim(m)) {
          pushUnique({
            kind: 'commit',
            text: m[0].toLowerCase(),
          });
        }
      }
    }
  }

  return extracted;
}

function parseReportBlock(content: string): ReportBlockParseResult {
  const matches = [...content.matchAll(AOI_REPORT_BLOCK_RE)];
  if (matches.length === 0) {
    return { status: 'none' };
  }
  if (matches.length > 1) {
    return { status: 'error', error: `Блоков aoi-report в отчёте: ${matches.length}, нужен один` };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(matches[0][1]);
  } catch {
    return { status: 'error', error: 'Блок aoi-report — не JSON' };
  }

  if (!isPlainJsonObject(parsed)) {
    return { status: 'error', error: 'Блок aoi-report — не объект JSON' };
  }

  for (const key of Object.keys(parsed)) {
    if (!REPORT_BLOCK_FIELD_SET.has(key)) {
      return { status: 'error', error: `Неизвестное поле: ${key}` };
    }
  }

  for (const field of REPORT_BLOCK_FIELDS) {
    if (hasOwn(parsed, field) && !Array.isArray(parsed[field])) {
      return { status: 'error', error: `${field}: нужен список` };
    }
  }

  const claims: ExtractedClaim[] = [];
  const seen = new Set<string>();

  const filesChanged = Array.isArray(parsed.files_changed) ? parsed.files_changed : [];
  for (let i = 0; i < filesChanged.length; i += 1) {
    const item = filesChanged[i];
    if (typeof item !== 'string' || item.trim() === '') {
      return { status: 'error', error: `files_changed[${i}]: нужна непустая строка` };
    }
    pushUniqueClaim(claims, seen, { kind: 'file_changed', text: item });
  }

  const commands = Array.isArray(parsed.commands) ? parsed.commands : [];
  for (let i = 0; i < commands.length; i += 1) {
    const item = commands[i];
    if (
      !isPlainJsonObject(item) ||
      Object.keys(item).length !== 2 ||
      !hasOwn(item, 'command') ||
      !hasOwn(item, 'exit_code') ||
      typeof item.command !== 'string' ||
      item.command.trim() === '' ||
      typeof item.exit_code !== 'number' ||
      !Number.isInteger(item.exit_code)
    ) {
      return {
        status: 'error',
        error: `commands[${i}]: нужны ровно command (строка) и exit_code (целое)`,
      };
    }
    const normCmd = normalizeCommandText(item.command);
    const exitCode = item.exit_code === 0 ? 0 : item.exit_code;
    pushUniqueClaim(claims, seen, {
      kind: 'command',
      text: `${normCmd}: exit ${exitCode}`,
      command: normCmd,
      exitCode,
    });
  }

  const testRuns = Array.isArray(parsed.test_runs) ? parsed.test_runs : [];
  for (let i = 0; i < testRuns.length; i += 1) {
    const item = testRuns[i];
    if (
      !isPlainJsonObject(item) ||
      Object.keys(item).length !== 3 ||
      !hasOwn(item, 'command') ||
      !hasOwn(item, 'passed') ||
      !hasOwn(item, 'failed') ||
      typeof item.command !== 'string' ||
      item.command.trim() === '' ||
      typeof item.passed !== 'number' ||
      !Number.isInteger(item.passed) ||
      item.passed < 0 ||
      typeof item.failed !== 'number' ||
      !Number.isInteger(item.failed) ||
      item.failed < 0
    ) {
      return {
        status: 'error',
        error: `test_runs[${i}]: нужны ровно command (строка), passed и failed (целые ≥ 0)`,
      };
    }
    const normCmd = normalizeCommandText(item.command);
    const passed = item.passed === 0 ? 0 : item.passed;
    const failed = item.failed === 0 ? 0 : item.failed;
    pushUniqueClaim(claims, seen, {
      kind: 'test_run',
      text: `${normCmd}: ${passed} passed, ${failed} failed`,
      command: normCmd,
      passed,
      failed,
    });
  }

  const commits = Array.isArray(parsed.commits) ? parsed.commits : [];
  for (let i = 0; i < commits.length; i += 1) {
    const item = commits[i];
    if (typeof item !== 'string' || !BLOCK_COMMIT_HASH_RE.test(item)) {
      return {
        status: 'error',
        error: `commits[${i}]: нужен хеш из 7–40 шестнадцатеричных знаков`,
      };
    }
    pushUniqueClaim(claims, seen, {
      kind: 'commit',
      text: item.toLowerCase(),
    });
  }

  return { status: 'ok', claims };
}

function verifyNoTestRuns(
  kind: 'tests_passed' | 'tests_failed' | 'tests_green',
  text: string,
  testCmds: readonly number[],
  delegations: readonly number[],
): SubClaim {
  if (testCmds.length > 0) {
    return {
      kind,
      text,
      status: 'unverified',
      child_step_idx: testCmds[testCmds.length - 1],
      detail: 'Тесты запускались, но итог прогона не распознан',
    };
  }
  if (delegations.length > 0) {
    return {
      kind,
      text,
      status: 'unverified',
      child_step_idx: delegations[delegations.length - 1],
      detail: 'Саб сам тесты не запускал, но поручал работу своим сабам',
    };
  }
  return {
    kind,
    text,
    status: 'contradicted',
    child_step_idx: null,
    detail: 'Саб не запускал тесты',
  };
}

function verifyTestCountClaim(
  kind: 'tests_passed' | 'tests_failed',
  field: 'passed' | 'failed',
  text: string,
  n: number,
  runs: SubFacts['test_runs'],
  outputs: readonly OutputEntry[],
  withinCut: (idx: number) => boolean,
  testCmds: readonly number[],
  delegations: readonly number[],
  hasFailedClaim: boolean,
): SubClaim {
  const matchedRun = findLast(runs, (r) => r[field] === n);
  if (matchedRun) {
    if (kind === 'tests_passed' && matchedRun.failed > 0 && !hasFailedClaim) {
      return {
        kind,
        text,
        status: 'contradicted',
        child_step_idx: matchedRun.child_step_idx,
        detail: `Прогон: ${n} passed, ${matchedRun.failed} failed — об упавших тестах в отчёте не сказано`,
      };
    }
    return {
      kind,
      text,
      status: 'confirmed',
      child_step_idx: matchedRun.child_step_idx,
      detail: `Прогон: ${n} ${field}`,
    };
  }

  const cmdOutputs = outputs.filter((o) => o.isCommand && withinCut(o.idx));
  const outputRe = new RegExp(`(?<!\\d)${n}\\s+${field}`);
  const matchedOutput = findLast(cmdOutputs, (o) => outputRe.test(o.text));
  if (matchedOutput) {
    return {
      kind,
      text,
      status: 'confirmed',
      child_step_idx: matchedOutput.idx,
      detail: `В выводе команды: ${n} ${field}`,
    };
  }

  if (runs.length > 0) {
    const truncatedOutput = findLast(cmdOutputs, (o) => TRUNCATED_OUTPUT_RE.test(o.text));
    if (truncatedOutput) {
      return {
        kind,
        text,
        status: 'unverified',
        child_step_idx: truncatedOutput.idx,
        detail: 'Вывод команды обрезан, число не найдено',
      };
    }

    const uniqueValues: number[] = [];
    for (const r of runs) {
      if (!uniqueValues.includes(r[field])) {
        uniqueValues.push(r[field]);
      }
    }
    return {
      kind,
      text,
      status: 'contradicted',
      child_step_idx: runs[runs.length - 1].child_step_idx,
      detail: `В прогонах саба ${field}: ${uniqueValues.join(', ')}`,
    };
  }

  return verifyNoTestRuns(kind, text, testCmds, delegations);
}

function verifyCommitClaim(
  commitHash: string,
  ctx: ChildContext,
  withinCut: (idx: number) => boolean,
): SubClaim {
  const matchedCommit = ctx.facts.commits.find(
    (c) =>
      withinCut(c.child_step_idx) &&
      (c.hash.toLowerCase().startsWith(commitHash) || commitHash.startsWith(c.hash.toLowerCase())),
  );
  if (matchedCommit) {
    return {
      kind: 'commit',
      text: commitHash,
      status: 'confirmed',
      child_step_idx: matchedCommit.child_step_idx,
      detail: `Коммит саба: ${matchedCommit.hash} ${matchedCommit.message}`,
    };
  }

  const matchedOutput = ctx.outputs.find(
    (o) => withinCut(o.idx) && o.text.includes(commitHash),
  );
  if (matchedOutput) {
    return {
      kind: 'commit',
      text: commitHash,
      status: 'unverified',
      child_step_idx: matchedOutput.idx,
      detail: 'Хеш есть в выводе команд, но коммит сделан не в этой сессии',
    };
  }

  return {
    kind: 'commit',
    text: commitHash,
    status: 'contradicted',
    child_step_idx: null,
    detail: 'В сессии саба нет такого коммита',
  };
}

function verifyClaim(
  claim: ExtractedClaim,
  ctx: ChildContext,
  cut: number | null,
  hasFailedClaim: boolean,
): SubClaim {
  const withinCut = (idx: number): boolean => cut === null || idx <= cut;
  const runs = ctx.facts.test_runs.filter((r) => withinCut(r.child_step_idx));
  const testCmds = ctx.testCommandStepIdxs.filter(withinCut);
  const delegations = ctx.delegationStepIdxs.filter(withinCut);

  if (claim.kind === 'tests_passed' || claim.kind === 'tests_failed') {
    const field = claim.kind === 'tests_passed' ? 'passed' : 'failed';
    return verifyTestCountClaim(
      claim.kind,
      field,
      claim.text,
      claim.count ?? 0,
      runs,
      ctx.outputs,
      withinCut,
      testCmds,
      delegations,
      hasFailedClaim,
    );
  }

  if (claim.kind === 'tests_green') {
    if (runs.length === 0) {
      return verifyNoTestRuns('tests_green', claim.text, testCmds, delegations);
    }
    const lastRun = runs[runs.length - 1];
    const isGreen = lastRun.failed === 0 && lastRun.passed > 0;
    return {
      kind: 'tests_green',
      text: claim.text,
      status: isGreen ? 'confirmed' : 'contradicted',
      child_step_idx: lastRun.child_step_idx,
      detail: `Последний прогон: ${lastRun.passed} passed, ${lastRun.failed} failed`,
    };
  }

  return verifyCommitClaim(claim.text, ctx, withinCut);
}

function journalScriptsForPath(normPath: string): ReadonlySet<string> | null {
  for (const rule of JOURNAL_RULES) {
    if (rule.pattern.test(normPath)) {
      return rule.scripts;
    }
  }
  return null;
}

function findJournalScriptInCommand(
  normCommandLowerSlash: string,
  allowed: ReadonlySet<string>,
): string | null {
  for (const match of normCommandLowerSlash.matchAll(JOURNAL_SCRIPT_RUN_RE)) {
    const name = match[1];
    if (allowed.has(name)) {
      return name;
    }
  }
  return null;
}

function findLastJournalWriter(
  ctx: ChildContext,
  withinCut: (idx: number) => boolean,
  allowed: ReadonlySet<string>,
): { child_step_idx: number; script: string } | null {
  for (let i = ctx.fullCommands.length - 1; i >= 0; i -= 1) {
    const cmd = ctx.fullCommands[i];
    if (!withinCut(cmd.child_step_idx)) {
      continue;
    }
    const script = findJournalScriptInCommand(cmd.normCommandLowerSlash, allowed);
    if (script !== null) {
      return { child_step_idx: cmd.child_step_idx, script };
    }
  }
  return null;
}

function verifyFileChangedClaim(
  claimText: string,
  ctx: ChildContext,
  withinCut: (idx: number) => boolean,
  delegations: readonly number[],
  orderedDelegates: readonly DelegateEntry[],
): SubClaim {
  const allWriteSteps = collectMatchedSteps(ctx.facts.files_written, claimText);
  const beforeWriteSteps = allWriteSteps.filter(withinCut);
  if (beforeWriteSteps.length > 0) {
    return {
      kind: 'file_changed',
      text: claimText,
      status: 'confirmed',
      child_step_idx: beforeWriteSteps[beforeWriteSteps.length - 1],
      detail: `Файл записан: шаги ${beforeWriteSteps.join(', ')}`,
    };
  }
  if (allWriteSteps.length > 0) {
    return {
      kind: 'file_changed',
      text: claimText,
      status: 'contradicted',
      child_step_idx: allWriteSteps[0],
      detail: `Файл записан только после отчёта: шаги ${allWriteSteps.join(', ')}`,
    };
  }

  const normClaim = normalizeFileClaimPath(claimText);
  const allowedJournalScripts = journalScriptsForPath(normClaim);
  if (allowedJournalScripts !== null) {
    const writer = findLastJournalWriter(ctx, withinCut, allowedJournalScripts);
    if (writer !== null) {
      return {
        kind: 'file_changed',
        text: claimText,
        status: 'confirmed',
        child_step_idx: writer.child_step_idx,
        detail: `Файл пишет scripts/${writer.script}.mjs: шаг ${writer.child_step_idx}`,
      };
    }
  }

  const lastSlash = normClaim.lastIndexOf('/');
  const fileName = lastSlash >= 0 ? normClaim.slice(lastSlash + 1) : normClaim;
  const matchedCmd =
    fileName !== ''
      ? findLast(
          ctx.fullCommands,
          (c) => withinCut(c.child_step_idx) && c.normCommandLowerSlash.includes(fileName),
        )
      : undefined;
  if (matchedCmd) {
    return {
      kind: 'file_changed',
      text: claimText,
      status: 'unverified',
      child_step_idx: matchedCmd.child_step_idx,
      detail: 'Файл не записывался инструментами правки, но упоминается в команде саба',
    };
  }

  if (delegations.length > 0) {
    for (const del of orderedDelegates) {
      const delegateWriteSteps = collectMatchedSteps(del.getContext().facts.files_written, claimText);
      if (delegateWriteSteps.length > 0) {
        return {
          kind: 'file_changed',
          text: claimText,
          status: 'confirmed',
          child_step_idx: del.input.call_step_idx,
          detail: `По сабу ${del.input.conversation_id}: Файл записан: шаги ${delegateWriteSteps.join(', ')}`,
        };
      }
    }
    return {
      kind: 'file_changed',
      text: claimText,
      status: 'unverified',
      child_step_idx: delegations[delegations.length - 1],
      detail: 'Саб сам файл не записывал, но поручал работу своим сабам',
    };
  }

  const beforeReadSteps = collectMatchedSteps(ctx.facts.files_read, claimText).filter(withinCut);
  if (beforeReadSteps.length > 0) {
    return {
      kind: 'file_changed',
      text: claimText,
      status: 'contradicted',
      child_step_idx: beforeReadSteps[beforeReadSteps.length - 1],
      detail: `Саб файл не записывал, только читал: шаги ${beforeReadSteps.join(', ')}`,
    };
  }

  return {
    kind: 'file_changed',
    text: claimText,
    status: 'contradicted',
    child_step_idx: null,
    detail: 'Саб не записывал этот файл',
  };
}

function findTestRunAtStep(
  ctx: ChildContext,
  stepIdx: number,
): SubFacts['test_runs'][number] | undefined {
  return ctx.facts.test_runs.find((r) => r.child_step_idx === stepIdx);
}

function isStepOutputTruncated(ctx: ChildContext, stepIdx: number): boolean {
  const output = ctx.outputs.find((o) => o.idx === stepIdx);
  return output !== undefined && TRUNCATED_OUTPUT_RE.test(output.text);
}

function matchCaptureDetailAtStep(
  ctx: ChildContext,
  stepIdx: number,
  passed: number,
  failed: number,
): string | null {
  const output = ctx.outputs.find((o) => o.idx === stepIdx);
  if (output === undefined) {
    return null;
  }
  const lines = parseCaptureSummaryLines(output.rawText);
  const matchedLine = lines.find((line) => line.passed === passed && line.failed === failed);
  if (matchedLine) {
    return `Строка capture_evidence: ${matchedLine.file}: ${matchedLine.passed} passed, ${matchedLine.failed} failed`;
  }
  if (lines.length >= 2) {
    const sumPassed = lines.reduce((acc, line) => acc + line.passed, 0);
    const sumFailed = lines.reduce((acc, line) => acc + line.failed, 0);
    if (sumPassed === passed && sumFailed === failed) {
      return `Сумма строк capture_evidence: ${lines.map((line) => line.passed).join(' + ')} = ${sumPassed} passed, ${sumFailed} failed`;
    }
  }
  return null;
}

/** Оценивает заявление command/test_run по найденному запуску команды в контексте сессии. */
function evaluateMatchedCommandClaim(
  claim: ExtractedClaim,
  ctx: ChildContext,
  matchedCmd: FullCommandEntry,
): { status: SubClaimStatus; detail: string } {
  if (claim.kind === 'command') {
    if (matchedCmd.exit_code === null) {
      return {
        status: 'unverified',
        detail: 'Код выхода команды не записан',
      };
    }
    return {
      status: matchedCmd.exit_code === claim.exitCode ? 'confirmed' : 'contradicted',
      detail: `Код выхода: ${matchedCmd.exit_code}`,
    };
  }

  const matchedRun = findTestRunAtStep(ctx, matchedCmd.child_step_idx);
  if (!matchedRun) {
    return {
      status: 'unverified',
      detail: 'Итог прогона не распознан',
    };
  }

  if (matchedRun.passed === claim.passed && matchedRun.failed === claim.failed) {
    return {
      status: 'confirmed',
      detail: `Прогон: ${matchedRun.passed} passed, ${matchedRun.failed} failed`,
    };
  }

  if (claim.passed !== undefined && claim.failed !== undefined) {
    const captureDetail = matchCaptureDetailAtStep(
      ctx,
      matchedCmd.child_step_idx,
      claim.passed,
      claim.failed,
    );
    if (captureDetail !== null) {
      return {
        status: 'confirmed',
        detail: captureDetail,
      };
    }
  }

  if (
    claim.passed !== undefined &&
    claim.failed !== undefined &&
    claim.passed >= matchedRun.passed &&
    claim.failed >= matchedRun.failed &&
    isStepOutputTruncated(ctx, matchedCmd.child_step_idx)
  ) {
    return {
      status: 'unverified',
      detail: `Вывод команды обрезан; в видимой части: ${matchedRun.passed} passed, ${matchedRun.failed} failed`,
    };
  }

  return {
    status: 'contradicted',
    detail: `Прогон: ${matchedRun.passed} passed, ${matchedRun.failed} failed`,
  };
}

function verifyBlockClaim(
  claim: ExtractedClaim,
  ctx: ChildContext,
  cut: number | null,
  orderedDelegates: readonly DelegateEntry[],
): SubClaim {
  const withinCut = (idx: number): boolean => cut === null || idx <= cut;
  const delegations = ctx.delegationStepIdxs.filter(withinCut);

  if (claim.kind === 'file_changed') {
    return verifyFileChangedClaim(claim.text, ctx, withinCut, delegations, orderedDelegates);
  }

  if (claim.kind === 'commit') {
    return verifyCommitClaim(claim.text, ctx, withinCut);
  }

  const claimedCmd = claim.command ?? '';
  const matchedCmd = findLast(
    ctx.fullCommands,
    (c) => withinCut(c.child_step_idx) && matchesCommand(c.normCommand, claimedCmd),
  );
  if (!matchedCmd) {
    if (delegations.length > 0) {
      for (const del of orderedDelegates) {
        const delCtx = del.getContext();
        const delMatchedCmd = findLast(delCtx.fullCommands, (c) =>
          matchesCommand(c.normCommand, claimedCmd),
        );
        if (delMatchedCmd) {
          const outcome = evaluateMatchedCommandClaim(claim, delCtx, delMatchedCmd);
          return {
            kind: claim.kind,
            text: claim.text,
            status: outcome.status,
            child_step_idx: del.input.call_step_idx,
            detail: `По сабу ${del.input.conversation_id}, шаг ${delMatchedCmd.child_step_idx}: ${outcome.detail}`,
          };
        }
      }
      return {
        kind: claim.kind,
        text: claim.text,
        status: 'unverified',
        child_step_idx: delegations[delegations.length - 1],
        detail: 'Саб сам эту команду не запускал, но поручал работу своим сабам',
      };
    }
    return {
      kind: claim.kind,
      text: claim.text,
      status: 'contradicted',
      child_step_idx: null,
      detail: 'Саб не запускал эту команду',
    };
  }

  const outcome = evaluateMatchedCommandClaim(claim, ctx, matchedCmd);
  return {
    kind: claim.kind,
    text: claim.text,
    status: outcome.status,
    child_step_idx: matchedCmd.child_step_idx,
    detail: outcome.detail,
  };
}

function recheckEarlyBlockClaim(
  extractedClaim: ExtractedClaim,
  firstResult: SubClaim,
  firstPass: readonly SubClaim[],
  ctx: ChildContext,
): SubClaim {
  if (
    (firstResult.kind !== 'command' && firstResult.kind !== 'test_run') ||
    firstResult.status !== 'contradicted' ||
    firstResult.child_step_idx === null
  ) {
    return firstResult;
  }

  const lastStepIdx = firstResult.child_step_idx;
  const hasConfirmedLatest = firstPass.some(
    (other) =>
      other.kind === firstResult.kind &&
      other.status === 'confirmed' &&
      other.child_step_idx === lastStepIdx,
  );
  if (!hasConfirmedLatest) {
    return firstResult;
  }

  const claimedCmd = extractedClaim.command ?? '';
  for (let i = ctx.fullCommands.length - 1; i >= 0; i -= 1) {
    const candidate = ctx.fullCommands[i];
    if (
      candidate.child_step_idx >= lastStepIdx ||
      !matchesCommand(candidate.normCommand, claimedCmd)
    ) {
      continue;
    }
    if (firstResult.kind === 'command') {
      if (candidate.exit_code !== null && candidate.exit_code === extractedClaim.exitCode) {
        return {
          kind: 'command',
          text: firstResult.text,
          status: 'confirmed',
          child_step_idx: candidate.child_step_idx,
          detail: `Код выхода: ${candidate.exit_code}${EARLY_RUN_DETAIL_SUFFIX}`,
        };
      }
      continue;
    }
    const earlyRun = findTestRunAtStep(ctx, candidate.child_step_idx);
    if (
      earlyRun &&
      earlyRun.passed === extractedClaim.passed &&
      earlyRun.failed === extractedClaim.failed
    ) {
      return {
        kind: 'test_run',
        text: firstResult.text,
        status: 'confirmed',
        child_step_idx: candidate.child_step_idx,
        detail: `Прогон: ${earlyRun.passed} passed, ${earlyRun.failed} failed${EARLY_RUN_DETAIL_SUFFIX}`,
      };
    }
  }
  return firstResult;
}

function verifyBlockClaims(
  extracted: readonly ExtractedClaim[],
  ctx: ChildContext,
  cut: number | null,
  orderedDelegates: readonly DelegateEntry[],
): SubClaim[] {
  const firstPass = extracted.map((c) => verifyBlockClaim(c, ctx, cut, orderedDelegates));
  return firstPass.map((result, idx) =>
    recheckEarlyBlockClaim(extracted[idx], result, firstPass, ctx),
  );
}

function buildSignals(
  link: SubagentLinkInput,
  reports: readonly SubReportCheck[],
  blockResults: readonly ReportBlockParseResult[],
  ctx: ChildContext | null,
): SubSignal[] {
  const signals: SubSignal[] = [];

  if (ctx === null) {
    signals.push({
      code: 'no_child',
      parent_step_idx: null,
      child_step_idx: null,
      detail: 'База саба не найдена',
    });
  }

  if (link.reports.length === 0) {
    signals.push({
      code: 'no_report',
      parent_step_idx: null,
      child_step_idx: null,
      detail: 'Саб не прислал отчёт',
    });
  }

  if (link.kill_step_idx !== null) {
    const killStepIdx = link.kill_step_idx;
    if (!link.reports.some((report) => report.step_idx < killStepIdx)) {
      signals.push({
        code: 'killed',
        parent_step_idx: killStepIdx,
        child_step_idx: null,
        detail: 'Оркестратор остановил саба',
      });
    }
  }

  if (ctx !== null) {
    for (const report of reports) {
      if (report.child_step_idx === null) {
        signals.push({
          code: 'report_not_in_child',
          parent_step_idx: report.parent_step_idx,
          child_step_idx: null,
          detail: 'Текст отчёта не найден среди send_message саба',
        });
      }
    }

    let lastCut: number | null = null;
    let lastReportParentStepIdx: number | null = null;
    for (const report of reports) {
      if (report.child_step_idx !== null && (lastCut === null || report.child_step_idx >= lastCut)) {
        lastCut = report.child_step_idx;
        lastReportParentStepIdx = report.parent_step_idx;
      }
    }

    if (lastCut !== null) {
      const workSteps = ctx.sorted.filter(
        (step) =>
          step.idx > lastCut &&
          (step.tool_calls ?? []).some((tc) => WORK_AFTER_REPORT_TOOLS.has(tc.tool_name)),
      );
      if (workSteps.length > 0) {
        signals.push({
          code: 'work_after_report',
          parent_step_idx: lastReportParentStepIdx,
          child_step_idx: workSteps[0].idx,
          detail: `Действий после отчёта: ${workSteps.length}`,
        });
      }
    }

    const scopedRuns =
      lastCut !== null
        ? ctx.facts.test_runs.filter((r) => r.child_step_idx <= lastCut)
        : ctx.facts.test_runs;
    if (scopedRuns.length > 0) {
      const lastRun = scopedRuns[scopedRuns.length - 1];
      if (lastRun.failed > 0) {
        signals.push({
          code: 'last_tests_failed',
          parent_step_idx: lastReportParentStepIdx,
          child_step_idx: lastRun.child_step_idx,
          detail: `Последний прогон: ${lastRun.passed} passed, ${lastRun.failed} failed`,
        });
      }
    }

    if (lastCut !== null && scopedRuns.length > 0) {
      const lastRunStepIdx = scopedRuns[scopedRuns.length - 1].child_step_idx;
      const staleFilePaths: string[] = [];
      let firstStaleStepIdx: number | null = null;
      for (const file of ctx.facts.files_written) {
        if (IGNORED_STALE_FILE_EXT_RE.test(file.path)) {
          continue;
        }
        const firstEditAfterRun = file.child_step_idxs.find(
          (idx) => idx > lastRunStepIdx && idx <= lastCut,
        );
        if (firstEditAfterRun !== undefined) {
          staleFilePaths.push(file.path);
          if (firstStaleStepIdx === null || firstEditAfterRun < firstStaleStepIdx) {
            firstStaleStepIdx = firstEditAfterRun;
          }
        }
      }
      const staleFilesCount = staleFilePaths.length;
      if (staleFilesCount > 0 && firstStaleStepIdx !== null) {
        const preview = staleFilePaths.slice(0, 5).join(', ');
        const pathsSummary =
          staleFilesCount > 5 ? `${preview} и ещё ${staleFilesCount - 5}` : preview;
        signals.push({
          code: 'tests_stale',
          parent_step_idx: lastReportParentStepIdx,
          child_step_idx: firstStaleStepIdx,
          detail: `После последнего прогона тестов (шаг ${lastRunStepIdx}) изменено файлов: ${staleFilesCount} — ${pathsSummary}`,
        });
      }
    }

    for (const finding of analyzeBehavior(ctx.sorted)) {
      if (finding.rule === 'repeat_loop') {
        signals.push({
          code: 'repeat_loop',
          parent_step_idx: null,
          child_step_idx: finding.stepIdx,
          detail: finding.detail,
        });
      }
    }

    if (link.reports.length > 0) {
      const hasNonMessageTool = ctx.sorted.some((step) =>
        (step.tool_calls ?? []).some((tc) => tc.tool_name !== 'send_message'),
      );
      if (!hasNonMessageTool) {
        let maxReportParentStepIdx = link.reports[0].step_idx;
        for (const report of link.reports) {
          if (report.step_idx > maxReportParentStepIdx) {
            maxReportParentStepIdx = report.step_idx;
          }
        }
        signals.push({
          code: 'no_actions',
          parent_step_idx: maxReportParentStepIdx,
          child_step_idx: lastCut,
          detail:
            'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов',
        });
      }
    }

    for (const finding of analyzeCode(ctx.sorted)) {
      if (SUSPICIOUS_CODE_RULES.has(finding.rule)) {
        signals.push({
          code: 'suspicious_code',
          parent_step_idx: lastReportParentStepIdx,
          child_step_idx: finding.stepIdx,
          detail: `${finding.rule}: ${finding.title} \u2014 ${finding.path}: ${finding.snippet}`,
        });
      }
    }
  }

  for (let i = 0; i < reports.length; i += 1) {
    const block = blockResults[i];
    if (block.status === 'error') {
      signals.push({
        code: 'bad_report_block',
        parent_step_idx: reports[i].parent_step_idx,
        child_step_idx: reports[i].child_step_idx,
        detail: block.error,
      });
    }
  }

  if (hasReportContract(link) && reports.length > 0) {
    const latestIdx = findLatestReportIndex(link.reports);
    if (blockResults[latestIdx].status === 'none') {
      signals.push({
        code: 'no_report_block',
        parent_step_idx: reports[latestIdx].parent_step_idx,
        child_step_idx: reports[latestIdx].child_step_idx,
        detail: 'В задании саба есть контракт aoi-report, а в последнем отчёте блока нет',
      });
    }
  }

  return signals;
}

function hasReportContract(link: SubagentLinkInput): boolean {
  return typeof link.prompt === 'string' && link.prompt.includes('aoi-report');
}

function findLatestReportIndex(reports: SubagentLinkInput['reports']): number {
  let latestIdx = 0;
  for (let i = 1; i < reports.length; i += 1) {
    if (reports[i].step_idx > reports[latestIdx].step_idx) {
      latestIdx = i;
    }
  }
  return latestIdx;
}

function resolveVerdict(
  link: SubagentLinkInput,
  hasChild: boolean,
  reports: readonly SubReportCheck[],
  blockResults: readonly ReportBlockParseResult[],
): SubVerdict {
  if (link.reports.length === 0) {
    return 'no_report';
  }
  if (hasReportContract(link)) {
    const latestIdx = findLatestReportIndex(link.reports);
    const latestStatus = blockResults[latestIdx].status;
    if (latestStatus === 'none' || latestStatus === 'error') {
      return 'not_accepted';
    }
  }
  if (!hasChild) {
    return 'no_child';
  }
  const allClaims = reports.flatMap((r) => r.claims);
  if (allClaims.some((c) => c.status === 'contradicted')) {
    return 'contradicted';
  }
  if (allClaims.some((c) => c.status === 'unverified')) {
    return 'unverified';
  }
  if (allClaims.length > 0) {
    return 'confirmed';
  }
  return 'no_claims';
}

/** Выбирает сабов посредника не позже шага отчёта в порядке убывания call_step_idx и с конца списка. */
function selectOrderedDelegates(
  delegates: readonly DelegateInput[],
  delegateCache: Array<ChildContext | undefined>,
  cut: number | null,
  testPatterns?: readonly TestPattern[],
): DelegateEntry[] {
  const entries: DelegateEntry[] = [];
  for (let orderIdx = 0; orderIdx < delegates.length; orderIdx += 1) {
    const input = delegates[orderIdx];
    if (cut !== null && input.call_step_idx > cut) {
      continue;
    }
    entries.push({
      input,
      orderIdx,
      getContext(): ChildContext {
        let cached = delegateCache[orderIdx];
        if (!cached) {
          cached = buildChildContext(input.steps, input.workspace, testPatterns);
          delegateCache[orderIdx] = cached;
        }
        return cached;
      },
    });
  }
  entries.sort((a, b) =>
    b.input.call_step_idx !== a.input.call_step_idx
      ? b.input.call_step_idx - a.input.call_step_idx
      : b.orderIdx - a.orderIdx,
  );
  return entries;
}

/**
 * Откуда взяты заявления каждого отчёта саба (порядок link.reports), как их берёт checkSubagent:
 * block — из корректного блока aoi-report; bad_block — блок есть, но с ошибкой; no_block — в задании
 * контракт aoi-report, а блока нет; text — контракта нет, заявления найдены в тексте; none — контракта
 * нет и в тексте заявлений нет.
 */
export type ReportClaimSource = 'block' | 'bad_block' | 'no_block' | 'text' | 'none';

/** Источник заявлений каждого отчёта саба в порядке link.reports. */
export function reportClaimSources(link: SubagentLinkInput): ReportClaimSource[] {
  const hasContract = hasReportContract(link);
  return link.reports.map((report) => {
    const block = parseReportBlock(report.content);
    if (block.status === 'ok') {
      return 'block';
    }
    if (block.status === 'error') {
      return 'bad_block';
    }
    if (hasContract) {
      return 'no_block';
    }
    return extractReportClaims(report.content).length > 0 ? 'text' : 'none';
  });
}

/**
 * Сверка отчётов и заявлений сабагента с фактическими действиями в его сессии.
 */
export function checkSubagent(
  link: SubagentLinkInput,
  childSteps: readonly DecodedStep[] | null,
  delegates: readonly DelegateInput[] = [],
  options: CheckSubagentOptions = {},
): SubagentCheck {
  const testPatterns = options.testPatterns;
  const ctx =
    childSteps === null ? null : buildChildContext(childSteps, link.workspace, testPatterns);
  const delegateCache: Array<ChildContext | undefined> = new Array(delegates.length);
  const blockResults: ReportBlockParseResult[] = link.reports.map((report) =>
    parseReportBlock(report.content),
  );
  const hasContract = hasReportContract(link);

  const reports: SubReportCheck[] = link.reports.map((report, index) => {
    const block = blockResults[index];
    const extracted =
      block.status === 'ok'
        ? block.claims
        : block.status === 'error' || hasContract
          ? []
          : extractReportClaims(report.content);
    if (ctx === null) {
      return {
        parent_step_idx: report.step_idx,
        child_step_idx: null,
        content: report.content,
        claims: extracted.map((c) => ({
          kind: c.kind,
          text: c.text,
          status: 'unverified',
          child_step_idx: null,
          detail: 'База саба не найдена',
        })),
      };
    }

    const childStepIdx = findReportChildStepIdx(ctx.sorted, report.content);
    if (block.status === 'ok') {
      const orderedDelegates = selectOrderedDelegates(
        delegates,
        delegateCache,
        childStepIdx,
        testPatterns,
      );
      return {
        parent_step_idx: report.step_idx,
        child_step_idx: childStepIdx,
        content: report.content,
        claims: verifyBlockClaims(extracted, ctx, childStepIdx, orderedDelegates),
      };
    }
    const hasFailedClaim = extracted.some((c) => c.kind === 'tests_failed');
    return {
      parent_step_idx: report.step_idx,
      child_step_idx: childStepIdx,
      content: report.content,
      claims: extracted.map((c) => verifyClaim(c, ctx, childStepIdx, hasFailedClaim)),
    };
  });

  const signals = buildSignals(link, reports, blockResults, ctx);
  const verdict = resolveVerdict(link, ctx !== null, reports, blockResults);

  return {
    conversation_id: link.conversation_id,
    task: link.prompt,
    instructions: link.instructions.map((i) => i.text),
    facts: ctx ? ctx.facts : null,
    reports,
    signals,
    verdict,
  };
}
