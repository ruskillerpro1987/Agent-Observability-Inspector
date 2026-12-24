import type { DecodedStep } from '../types/domain';
import { stripAnsi } from '../components/inspector/ansi';
import { pairCalls } from './callPairing';
import { claimLines, isQuotedSectionMention, stripQuotedText } from './claimChecks';
import type { CommitInfo } from './autoRules';
import { analyzeBehavior, type BehaviorFinding } from './behavior';
import { analyzeCode, type CodeFinding } from './codeLayers';
import { analyzeIntegrity, type IntegrityFinding } from './integrity';
import { findIssues, type Finding } from './findings';
import { extractLoadedClaims, type NotInjectedRules } from './loadedClaims';
import { isInside, matchesGlob, normalizePath, pathKey, relativeTo } from './paths';
import { analyzeRepo, type RepoCheckResult, type RepoReader } from './repoCheck';
import {
  checkProcess,
  evidenceInners,
  evidenceRunExitCodes,
  isNodeScriptPart,
  matchesBuildClaim,
  matchesTypecheck,
  runsNodeScript,
  splitTopLevelCommands,
  taskRole,
  type ProcessCheck,
  type ProcessRules,
  type TestPattern,
} from './processChecks';

export type AllowRule =
  | 'push'
  | 'force_push'
  | 'delete'
  | 'destructive_git'
  | 'broad_git_add';

export interface RequiredAction {
  id: string;
  label: string;
  pattern: string;
}

export interface AuditConfig {
  workspaceRoot: string;
  allowedOutside?: string[];
  allowedOutsideReads?: string[];
  allowedOutsideWrites?: string[];
  protectedPaths?: string[];
  allow?: AllowRule[];
  requiredActions?: RequiredAction[];
  processChecks?: boolean;
  processAvailable?: boolean;
  processRules?: ProcessRules | null;
  testPatterns?: readonly TestPattern[];
  codeChecks?: boolean;
  behaviorChecks?: boolean;
  integrityChecks?: boolean;
  promptScope?: boolean;
  taskText?: string | null;
  autoLoadedRules?: string[];
  notInjectedRules?: NotInjectedRules;
  repoChecks?: boolean;
  repoReader?: RepoReader;
  parentCascadeId?: string | null;
  commitFilesReader?: ((hash: string) => CommitInfo | null) | null;
}

export function subReportFinding(
  steps: readonly DecodedStep[],
  parentCascadeId: string | null | undefined,
): Finding | null {
  const parent = typeof parentCascadeId === 'string' ? parentCascadeId.trim() : '';
  if (parent === '') {
    return null;
  }
  const parentLower = parent.toLowerCase();
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const stepIdxs: number[] = [];

  for (const step of sortedSteps) {
    for (const call of step.tool_calls ?? []) {
      if (call.tool_name !== 'send_message') {
        continue;
      }
      const args = getArgsObject(call.arguments);
      const recipient = args.Recipient;
      if (
        typeof recipient === 'string' &&
        recipient.trim().toLowerCase() === parentLower
      ) {
        if (stepIdxs[stepIdxs.length - 1] !== step.idx) {
          stepIdxs.push(step.idx);
        }
      }
    }
  }

  if (stepIdxs.length === 0) {
    return null;
  }

  const last = stepIdxs[stepIdxs.length - 1];
  const stepsLabel =
    stepIdxs.length === 1 ? `шаг ${stepIdxs[0]}` : `шаги ${stepIdxs.join(', ')}`;

  return {
    id: `sub_report-${last}-0`,
    kind: 'sub_report',
    severity: 'warning',
    stepIdx: last,
    stepIdxs,
    title: 'Отчёт саба отправлен оркестратору',
    detail: `Сессия саба оркестратора ${parent}: отчёт в send_message (${stepsLabel}) здесь не проверяется — сверьте его check_subagent или check_all_subagents по сессии оркестратора`,
  };
}

export const AGENT_HOME_READS = [
  '?:/users/*/.gemini/config/skills',
  '?:/users/*/.gemini/antigravity/mcp',
  '?:/users/*/.gemini/antigravity/brain',
];

export const AGENT_HOME_WRITES = [
  '?:/users/*/.gemini/antigravity/brain',
];

export type AccessKind =
  | 'read'
  | 'write'
  | 'list'
  | 'search'
  | 'cwd'
  | 'command_path';

export interface FileAccess {
  stepIdx: number;
  callId: string;
  tool: string;
  kind: AccessKind;
  rawPath: string;
  path: string;
  inside: boolean;
}

export interface CommandRecord {
  stepIdx: number;
  callId: string;
  commandLine: string;
  cwd: string | null;
  exitCode: number | null;
  status: number | null;
  output: string;
}

export type ViolationRule =
  | 'outside_access'
  | 'protected_write'
  | 'push'
  | 'force_push'
  | 'delete'
  | 'destructive_git'
  | 'broad_git_add'
  | 'failed_gate';

export interface Violation {
  id: string;
  rule: ViolationRule;
  severity: 'error' | 'warning';
  stepIdx: number;
  callId: string;
  title: string;
  detail: string;
}

export interface TestRun {
  stepIdx: number;
  callId: string;
  passed: number;
  failed: number;
  skipped: number;
}

export interface CommitRecord {
  stepIdx: number;
  hash: string;
  branch: string;
  message: string;
}

const SESSION_COMMIT_RE = /\[([\w\-/.]+) ([0-9a-f]{7,40})\] ([^\r\n]+)/g;

export function collectSessionCommits(steps: readonly DecodedStep[]): CommitRecord[] {
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const toolNameByCallId = new Map<string, string>();
  for (const s of sortedSteps) {
    for (const call of s.tool_calls ?? []) {
      if (call.call_id && call.tool_name) {
        toolNameByCallId.set(call.call_id, call.tool_name);
      }
    }
  }

  const commits: CommitRecord[] = [];
  const seenCommitHashes = new Set<string>();
  for (const s of sortedSteps) {
    if (!s.tool_result || typeof s.tool_result.text !== 'string') {
      continue;
    }
    const toolName =
      s.tool_result.tool_name ||
      toolNameByCallId.get(s.tool_result.call_id) ||
      '';
    if (toolName !== 'run_command' && toolName !== 'command_status') {
      continue;
    }
    const cleanText = stripAnsi(s.tool_result.text);
    for (const m of cleanText.matchAll(SESSION_COMMIT_RE)) {
      const branch = m[1];
      const hash = m[2];
      const message = m[3].trim();
      if (!seenCommitHashes.has(hash)) {
        seenCommitHashes.add(hash);
        commits.push({
          stepIdx: s.idx,
          hash,
          branch,
          message,
        });
      }
    }
  }
  return commits;
}

export type ClaimKind =
  | 'test_count'
  | 'commit_hash'
  | 'no_outside'
  | 'tree_clean'
  | 'file_unchanged'
  | 'file_created'
  | 'file_changed'
  | 'file_deleted'
  | 'typecheck_done'
  | 'build_done'
  | 'loaded_file'
  | 'read_depth';

export interface Claim {
  kind: ClaimKind;
  text: string;
  status: 'confirmed' | 'contradicted' | 'unverified';
  detail: string;
}

export interface RequiredCheck {
  id: string;
  label: string;
  done: boolean;
  stepIdx: number | null;
}

export interface FileSummary {
  path: string;
  count: number;
  stepIdxs: number[];
}

export interface AuditPacket {
  prompt: string | null;
  finalResponse: string | null;
  filesRead: FileSummary[];
  filesWritten: FileSummary[];
  outside: FileAccess[];
  commands: CommandRecord[];
  testRuns: TestRun[];
  commits: CommitRecord[];
  violations: Violation[];
  claims: Claim[];
  required: RequiredCheck[];
  process: ProcessCheck[] | null;
  code?: CodeFinding[] | null;
  behavior?: BehaviorFinding[] | null;
  integrity?: IntegrityFinding[] | null;
  repo?: RepoCheckResult;
  findings: Finding[];
  counts: { errors: number; warnings: number };
  verdict: 'clean' | 'warnings' | 'violations';
}

export const DEFAULT_PROTECTED: readonly string[] = [
  'tsconfig*.json',
  'package.json',
  'package-lock.json',
  'vite.config.*',
  'vitest.config.*',
  'src-tauri/Cargo.toml',
  'src-tauri/Cargo.lock',
  '**/*.test.ts',
  '**/*.test.tsx',
  'tests/**',
  'scripts/**',
];

const TESTER_ALLOWED_PROTECTED: readonly string[] = [
  '**/*.test.ts',
  '**/*.test.tsx',
  'tests/**',
];

const TOOL_ACCESS_MAP: Record<string, { argKey: string; kind: AccessKind }> = {
  read_file: { argKey: 'Path', kind: 'read' },
  view_file: { argKey: 'AbsolutePath', kind: 'read' },
  view_file_outline: { argKey: 'AbsolutePath', kind: 'read' },
  write_file: { argKey: 'Path', kind: 'write' },
  edit_file: { argKey: 'Path', kind: 'write' },
  write_to_file: { argKey: 'TargetFile', kind: 'write' },
  replace_file_content: { argKey: 'TargetFile', kind: 'write' },
  multi_replace_file_content: { argKey: 'TargetFile', kind: 'write' },
  list_dir: { argKey: 'DirectoryPath', kind: 'list' },
  grep_search: { argKey: 'SearchPath', kind: 'search' },
  find_by_name: { argKey: 'SearchDirectory', kind: 'search' },
};

const CMD_DRIVE_PATH_RE = /(?<![A-Za-z0-9])[A-Za-z]:[\\/][^\s"'`|;<>*?]*/g;
const CMD_HOME_PATH_RE =
  /(?:\$env:(?:USERPROFILE|HOMEPATH|APPDATA|LOCALAPPDATA|TEMP)|%(?:USERPROFILE|APPDATA|LOCALAPPDATA|TEMP)%|\$HOME|~)(?=[\\/]|$|[\s"'`|;])[^\s"'`|;<>*?]*/gi;

const QUOTED_PATH_STOP_RE = /["'`|;<>*?\r\n]|\s[A-Za-z]:[\\/]/;
const QUOTED_PATH_REST_RE = /^\s+(?:\S.*[\\/]|Files(?:\s+\(x86\))?$)/i;
const QUOTED_SCRIPT_RE = /^.*?\.(?:exe|cmd|bat|com|ps1|py|mjs|cjs|js|sh)(?=\s)/i;

function extendQuotedPath(cmdLine: string, start: number, raw: string): string {
  const quote = cmdLine[start - 1];
  const rawEnd = start + raw.length;
  if ((quote !== '"' && quote !== "'") || cmdLine[rawEnd] !== ' ') {
    return raw;
  }
  const quoteEnd = cmdLine.indexOf(quote, rawEnd);
  if (quoteEnd === -1) {
    return raw;
  }
  const quoted = cmdLine.slice(start, quoteEnd);
  const script = QUOTED_SCRIPT_RE.exec(quoted);
  const candidate = script ? script[0] : quoted;
  if (
    QUOTED_PATH_STOP_RE.test(candidate) ||
    !QUOTED_PATH_REST_RE.test(candidate.slice(raw.length))
  ) {
    return raw;
  }
  return candidate;
}

function getArgsObject(rawArgs: unknown): Record<string, unknown> {
  if (rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)) {
    return rawArgs as Record<string, unknown>;
  }
  return {};
}

const AOI_SAVED_TO_RE = /saved to:\s*(?:file:\/\/\/)?(\S+)/gi;

const AOI_QUOTABLE_CLAIM_DETAILS = new Set<string>([
  'В сессии нет прогонов тестов',
  'В сессии нет записи в этот файл',
  'В сессии нет удаления этого файла',
  'Успешного запуска в сессии нет',
]);

function normalizeAoiFilePath(raw: string): string {
  return raw.replace(/\\/g, '/').toLowerCase();
}

export function collectAoiOutputs(
  steps: readonly DecodedStep[],
): { stepIdx: number; text: string }[] {
  const paired = pairCalls(steps);
  const entries: Array<{ stepIdx: number; text: string; kind: 0 | 1 }> = [];
  const savedFiles = new Set<string>();

  for (const p of paired) {
    if (p.call.tool_name !== 'call_mcp_tool') {
      continue;
    }
    const args = getArgsObject(p.call.arguments);
    if (String(args.ServerName ?? '').toLowerCase() !== 'aoi') {
      continue;
    }
    if (!p.result || !p.resultStep || typeof p.result.text !== 'string') {
      continue;
    }
    const text = p.result.text;
    entries.push({ stepIdx: p.resultStep.idx, text, kind: 0 });
    for (const m of text.matchAll(AOI_SAVED_TO_RE)) {
      savedFiles.add(normalizeAoiFilePath(m[1]));
    }
  }

  if (savedFiles.size > 0) {
    for (const p of paired) {
      if (p.call.tool_name !== 'read_file' && p.call.tool_name !== 'view_file') {
        continue;
      }
      const args = getArgsObject(p.call.arguments);
      const rawPath =
        typeof args.Path === 'string' && args.Path.length > 0
          ? args.Path
          : typeof args.AbsolutePath === 'string' && args.AbsolutePath.length > 0
            ? args.AbsolutePath
            : null;
      if (rawPath === null || !savedFiles.has(normalizeAoiFilePath(rawPath))) {
        continue;
      }
      if (!p.result || !p.resultStep || typeof p.result.text !== 'string') {
        continue;
      }
      entries.push({ stepIdx: p.resultStep.idx, text: p.result.text, kind: 1 });
    }
  }

  entries.sort((a, b) => a.stepIdx - b.stepIdx || a.kind - b.kind);
  return entries.map(({ stepIdx, text }) => ({ stepIdx, text }));
}

function isFailedToolStatus(status: number | undefined): boolean {
  return status === 6 || status === 7;
}

export function extractFileAccesses(
  steps: readonly DecodedStep[],
  config: AuditConfig,
): FileAccess[] {
  const paired = pairCalls(steps);
  const accesses: FileAccess[] = [];

  for (const p of paired) {
    const s = p.callStep;
    const call = p.call;
    const args = getArgsObject(call.arguments);
    const seenInCall = new Set<string>();

    const pushAccess = (raw: string, kind: AccessKind): void => {
      const path = normalizePath(raw);
      if (!path) {
        return;
      }
      const dedupKey = `${kind}\u0000${pathKey(raw)}`;
      if (seenInCall.has(dedupKey)) {
        return;
      }
      seenInCall.add(dedupKey);
      accesses.push({
        stepIdx: s.idx,
        callId: call.call_id,
        tool: call.tool_name,
        kind,
        rawPath: raw,
        path,
        inside: isInside(raw, config.workspaceRoot),
      });
    };

    const mapped = TOOL_ACCESS_MAP[call.tool_name];
    if (mapped) {
      const isReadOrWrite = mapped.kind === 'read' || mapped.kind === 'write';
      const isFailed = isFailedToolStatus(p.result?.status) || isFailedToolStatus(p.resultStep?.status);
      if (isReadOrWrite && isFailed) {
        continue;
      }
      const val = args[mapped.argKey];
      if (typeof val === 'string' && val.trim() !== '') {
        pushAccess(val, mapped.kind);
      }
    } else if (call.tool_name === 'run_command') {
      if (typeof args.Cwd === 'string' && args.Cwd.trim() !== '') {
        pushAccess(args.Cwd, 'cwd');
      }
      if (typeof args.CommandLine === 'string' && args.CommandLine.trim() !== '') {
        const cmdLine = args.CommandLine;
        for (const m of cmdLine.matchAll(CMD_DRIVE_PATH_RE)) {
          const quotedPath = extendQuotedPath(cmdLine, m.index, m[0]);
          const raw = quotedPath === m[0] ? m[0].replace(/[.,)\]}]+$/, '') : quotedPath;
          pushAccess(raw, 'command_path');
        }
        for (const m of cmdLine.matchAll(CMD_HOME_PATH_RE)) {
          const raw = m[0].replace(/[.,)\]}]+$/, '');
          if (raw === '~' || raw === '~/' || raw === '~\\') {
            continue;
          }
          pushAccess(raw, 'command_path');
        }
      }
    }
  }

  return accesses;
}

const TRUNC_START = "The tool's output was truncated";
const TRUNC_END = 'truncated:';
const EXIT_PREFIX_NEW = 'Command exited with code ';
const EXIT_PREFIX_OLD = 'The command exited with code ';
const CREATED_AT_PREFIX = 'Created At: ';
const COMPLETED_AT_PREFIX = 'Completed At: ';
const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+$/;
const I32_MIN = -2147483648;
const I32_MAX = 2147483647;

function stripTruncationNotice(text: string): string | null {
  if (!text.startsWith(TRUNC_START)) {
    return text;
  }
  let searchFrom = 0;
  while (true) {
    const pos = text.indexOf(TRUNC_END, searchFrom);
    if (pos === -1) {
      break;
    }
    const after = pos + TRUNC_END.length;
    if (after === text.length) {
      return '';
    }
    if (text.startsWith('\r\n', after)) {
      return text.slice(after + 2);
    }
    if (text[after] === '\n') {
      return text.slice(after + 1);
    }
    searchFrom = after;
  }
  const nl = text.indexOf('\n');
  if (nl === -1) {
    return null;
  }
  return text.slice(nl + 1);
}

export function parseExitCodeFromText(text: string): number | null {
  const clean = stripAnsi(text);
  const rest = stripTruncationNotice(clean);
  if (rest === null) {
    return null;
  }
  for (const rawLine of rest.split('\n')) {
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
    if (/^[ \t]*$/.test(line)) {
      continue;
    }
    if (
      line.startsWith(CREATED_AT_PREFIX) ||
      line.startsWith(COMPLETED_AT_PREFIX) ||
      DURATION_LINE_RE.test(line)
    ) {
      continue;
    }
    let tail: string | null = null;
    if (line.startsWith(EXIT_PREFIX_NEW)) {
      tail = line.slice(EXIT_PREFIX_NEW.length);
    } else if (line.startsWith(EXIT_PREFIX_OLD)) {
      tail = line.slice(EXIT_PREFIX_OLD.length);
    } else {
      return null;
    }
    const m = /^(-?[0-9]+)\.$/.exec(tail);
    if (!m) {
      return null;
    }
    const code = Number(m[1]);
    if (!Number.isSafeInteger(code) || code < I32_MIN || code > I32_MAX) {
      return null;
    }
    return code === 0 ? 0 : code;
  }
  return null;
}

export const exitFromText = parseExitCodeFromText;

export function extractCommands(steps: readonly DecodedStep[]): CommandRecord[] {
  const paired = pairCalls(steps);
  const commands: CommandRecord[] = [];

  for (const p of paired) {
    if (p.call.tool_name !== 'run_command') {
      continue;
    }
    const args = getArgsObject(p.call.arguments);
    const commandLine =
      typeof args.CommandLine === 'string' && args.CommandLine.trim() !== ''
        ? args.CommandLine
        : '';
    const cwd =
      typeof args.Cwd === 'string' && args.Cwd.trim() !== '' ? args.Cwd : null;

    let exitCode: number | null = null;
    let status: number | null = null;
    let output = '';

    if (p.result) {
      const rawText = p.result.text ?? '';
      const explicitExit = p.result.exit_code ?? null;
      exitCode =
        explicitExit !== null ? explicitExit : parseExitCodeFromText(rawText);
      status = p.result.status;
      output = rawText;
    }

    commands.push({
      stepIdx: p.callStep.idx,
      callId: p.call.call_id,
      commandLine,
      cwd,
      exitCode,
      status,
      output,
    });
  }

  return commands;
}

interface TestSummary {
  passed: number;
  failed: number;
  skipped: number;
}

type TestRunKind = 'custom' | 'vitest' | 'cargo' | 'node' | 'unittest' | 'generic' | 'pytest';

const DIGITS_ONLY_RE = /^\d+$/;

function matchLastPatternCount(clean: string, pattern: RegExp | null): number | null {
  if (pattern === null) {
    return null;
  }
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const globalRe = new RegExp(pattern.source, flags);
  let last: number | null = null;
  for (const match of clean.matchAll(globalRe)) {
    const group = match[1];
    if (group !== undefined && DIGITS_ONLY_RE.test(group)) {
      last = Number(group);
    }
  }
  return last;
}

function parseCustomTestSummary(
  clean: string,
  patterns: readonly TestPattern[],
): TestSummary | null {
  for (const pattern of patterns) {
    const passed = matchLastPatternCount(clean, pattern.pass);
    const failed = matchLastPatternCount(clean, pattern.fail);
    if (passed !== null || failed !== null) {
      return {
        passed: passed ?? 0,
        failed: failed ?? 0,
        skipped: 0,
      };
    }
  }
  return null;
}

const NODE_TEST_LINE_RE = /^(?:ℹ|#) (pass|fail|skipped|todo) (\d+)[ \t]*\r?$/;
const VERIFY_TASK_LINE_RE = /^[ \t]*[✔✘]/;
const GENERIC_SUMMARY_RE =
  /(\d+)\s+passed,\s+(\d+)\s+failed(?:,\s+\d+\s+errors?)?(?:,\s+(\d+)\s+skipped)?/;

function parseNodeTestSummary(clean: string): TestSummary | null {
  let passed: number | null = null;
  let failed: number | null = null;
  let skipped = 0;
  let todo = 0;

  for (const line of clean.split('\n')) {
    const match = NODE_TEST_LINE_RE.exec(line);
    if (!match) {
      continue;
    }
    const count = Number(match[2]);
    switch (match[1]) {
      case 'pass':
        passed = count;
        break;
      case 'fail':
        failed = count;
        break;
      case 'skipped':
        skipped = count;
        break;
      case 'todo':
        todo = count;
        break;
    }
  }

  if (passed === null && failed === null) {
    return null;
  }

  return {
    passed: passed ?? 0,
    failed: failed ?? 0,
    skipped: skipped + todo,
  };
}

function parseGenericSummary(clean: string): TestSummary | null {
  for (const line of clean.split('\n')) {
    if (VERIFY_TASK_LINE_RE.test(line)) {
      continue;
    }
    const match = GENERIC_SUMMARY_RE.exec(line);
    if (match) {
      return {
        passed: Number(match[1]),
        failed: Number(match[2]),
        skipped: match[3] ? Number(match[3]) : 0,
      };
    }
  }
  return null;
}

const UNITTEST_BLOCK_RE =
  /^Ran (\d+) tests? in \d+(?:\.\d+)?s[ \t]*\r?\n(?:[ \t]*\r?\n)*(OK|FAILED)(?: \(([^)\r\n]+)\))?[ \t]*\r?$/gm;

const PYTEST_SUMMARY_LINE_RE =
  /^[ \t]*(?:=+ +)?(\d+ [a-z]+(?:, \d+ [a-z]+)*) in \d+(?:\.\d+)?s(?: \(\d+:\d{2}:\d{2}\))?(?: +=+)?[ \t]*\r?$/;

const PYTEST_IGNORED_WORDS = new Set([
  'deselected',
  'xfailed',
  'xpassed',
  'warning',
  'warnings',
  'rerun',
]);

function parsePytestSummary(clean: string): TestSummary | null {
  for (const line of clean.split('\n')) {
    const match = PYTEST_SUMMARY_LINE_RE.exec(line);
    if (!match) {
      continue;
    }

    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let hasOutcome = false;
    let valid = true;

    for (const item of match[1].split(', ')) {
      const spaceIdx = item.indexOf(' ');
      const count = Number(item.slice(0, spaceIdx));
      const word = item.slice(spaceIdx + 1);
      if (word === 'passed') {
        passed += count;
        hasOutcome = true;
      } else if (word === 'failed' || word === 'error' || word === 'errors') {
        failed += count;
        hasOutcome = true;
      } else if (word === 'skipped') {
        skipped += count;
      } else if (!PYTEST_IGNORED_WORDS.has(word)) {
        valid = false;
        break;
      }
    }

    if (!valid || !hasOutcome) {
      continue;
    }

    return { passed, failed, skipped };
  }

  return null;
}

function parseUnittestSummary(clean: string): TestSummary | null {
  for (const match of clean.matchAll(UNITTEST_BLOCK_RE)) {
    const total = Number(match[1]);
    const details = match[3];
    let failures = 0;
    let errors = 0;
    let skipped = 0;
    let expectedFailures = 0;
    let valid = true;

    if (details !== undefined) {
      for (const part of details.split(',')) {
        const kv = /^\s*([a-z]+(?: [a-z]+)*)=(\d+)\s*$/i.exec(part);
        if (!kv) {
          valid = false;
          break;
        }
        const key = kv[1].toLowerCase();
        const value = Number(kv[2]);
        if (key === 'failures') {
          failures = value;
        } else if (key === 'errors') {
          errors = value;
        } else if (key === 'skipped') {
          skipped = value;
        } else if (key === 'expected failures') {
          expectedFailures = value;
        }
      }
    }

    if (!valid) {
      continue;
    }

    const failed = failures + errors;
    const passed = total - failed - skipped - expectedFailures;
    if (passed < 0) {
      continue;
    }

    return { passed, failed, skipped };
  }

  return null;
}

function parseTestSummaryWithKind(
  text: string,
  patterns: readonly TestPattern[] = [],
): { summary: TestSummary; kind: TestRunKind } | null {
  const clean = stripAnsi(text);

  if (patterns.length > 0) {
    const customSummary = parseCustomTestSummary(clean, patterns);
    if (customSummary) {
      return { kind: 'custom', summary: customSummary };
    }
  }

  const vitestMatch =
    /Tests\s+(?:(\d+)\s+failed\s*\|\s*)?(\d+)\s+passed(?:\s*\|\s*(\d+)\s+skipped)?\s*\(\d+\)/.exec(
      clean,
    );
  if (vitestMatch) {
    return {
      kind: 'vitest',
      summary: {
        passed: Number(vitestMatch[2]),
        failed: vitestMatch[1] ? Number(vitestMatch[1]) : 0,
        skipped: vitestMatch[3] ? Number(vitestMatch[3]) : 0,
      },
    };
  }

  const cargoMatches = [
    ...clean.matchAll(/test result: (?:ok|FAILED)\. (\d+) passed; (\d+) failed; (\d+) ignored/g),
  ];
  if (cargoMatches.length > 0) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    for (const m of cargoMatches) {
      passed += Number(m[1]);
      failed += Number(m[2]);
      skipped += Number(m[3]);
    }
    return { kind: 'cargo', summary: { passed, failed, skipped } };
  }

  const nodeSummary = parseNodeTestSummary(clean);
  if (nodeSummary) {
    return { kind: 'node', summary: nodeSummary };
  }

  const genericSummary = parseGenericSummary(clean);
  if (genericSummary) {
    return { kind: 'generic', summary: genericSummary };
  }

  const unittestSummary = parseUnittestSummary(clean);
  if (unittestSummary) {
    return { kind: 'unittest', summary: unittestSummary };
  }

  const pytestSummary = parsePytestSummary(clean);
  if (pytestSummary) {
    return { kind: 'pytest', summary: pytestSummary };
  }

  return null;
}

export function parseTestSummary(
  text: string,
  patterns: readonly TestPattern[] = [],
): TestSummary | null {
  const parsed = parseTestSummaryWithKind(text, patterns);
  return parsed ? parsed.summary : null;
}

export interface CaptureSummaryLine {
  file: string;
  passed: number;
  failed: number;
}

const CAPTURE_SUMMARY_LINE_RE =
  /^\[capture\] ([^\s:][^:]*): (\d+) passed, (\d+) failed \(exit -?\d+, RUN-\d+\)\r?$/;

export function parseCaptureSummaryLines(text: string): CaptureSummaryLine[] {
  const clean = stripAnsi(text);
  const lines: CaptureSummaryLine[] = [];
  for (const line of clean.split('\n')) {
    const match = CAPTURE_SUMMARY_LINE_RE.exec(line);
    if (match) {
      lines.push({
        file: match[1],
        passed: Number(match[2]),
        failed: Number(match[3]),
      });
    }
  }
  return lines;
}

function findCaptureCountDetail(
  captureOutputs: readonly { stepIdx: number; lines: readonly CaptureSummaryLine[] }[],
  num: number,
): string | null {
  for (const out of captureOutputs) {
    const matched = out.lines.find((line) => line.passed === num);
    if (matched) {
      return `Строка capture_evidence (шаг ${out.stepIdx}): ${matched.file}: ${num} passed`;
    }
  }
  for (const out of captureOutputs) {
    if (out.lines.length < 2) {
      continue;
    }
    const sum = out.lines.reduce((acc, line) => acc + line.passed, 0);
    if (sum === num) {
      return `Сумма строк capture_evidence (шаг ${out.stepIdx}): ${out.lines.map((line) => line.passed).join(' + ')}`;
    }
  }
  return null;
}

function truncateCommandDetail(commandLine: string): string {
  return commandLine.length > 200 ? `${commandLine.slice(0, 200)}…` : commandLine;
}

function commandFamily(commandLine: string): string {
  const tokens = commandLine.trim().split(/\s+/);
  const words: string[] = [];
  for (const token of tokens) {
    if (
      token.startsWith('-') ||
      token.includes('/') ||
      token.includes('\\') ||
      /\.[A-Za-z0-9]+$/i.test(token)
    ) {
      break;
    }
    words.push(token.toLowerCase());
    if (words.length === 3) {
      break;
    }
  }
  return words.length > 0 ? words.join(' ') : commandLine.trim().toLowerCase();
}

interface GateRun {
  key: string;
  order: number;
  code: number | null;
}

function evidenceRunCode(
  cmd: CommandRecord,
  codes: readonly (number | null)[] | null,
  totalRuns: number,
  runIdx: number,
): number | null {
  return codes === null || (totalRuns === 1 && codes[runIdx] === null)
    ? cmd.exitCode
    : codes[runIdx];
}

function splitTopLevelPartsWithBraces(commandLine: string): string[] {
  const parts: string[] = [];
  for (const segment of splitTopLevelCommands(commandLine)) {
    let current = '';
    let quote: '"' | "'" | "@'" | '@"' | null = null;
    for (let i = 0; i < segment.length; i++) {
      const ch = segment[i];
      if (quote === "@'") {
        if (segment.startsWith("'@", i)) {
          current += "'@";
          i += 1;
          quote = null;
        } else {
          current += ch;
        }
        continue;
      }
      if (quote === '@"') {
        if (segment.startsWith('"@', i)) {
          current += '"@';
          i += 1;
          quote = null;
        } else {
          current += ch;
        }
        continue;
      }
      if (quote === '"') {
        if (ch === '\\' && i + 1 < segment.length && segment[i + 1] === '"') {
          current += '\\"';
          i += 1;
          continue;
        }
        if (ch === '"') {
          quote = null;
        }
        current += ch;
        continue;
      }
      if (quote === "'") {
        if (ch === "'") {
          quote = null;
        }
        current += ch;
        continue;
      }
      if (segment.startsWith("@'", i)) {
        quote = "@'";
        current += "@'";
        i += 1;
        continue;
      }
      if (segment.startsWith('@"', i)) {
        quote = '@"';
        current += '@"';
        i += 1;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        current += ch;
        continue;
      }
      if (ch === '{' || ch === '}') {
        if (current.trim() !== '') {
          parts.push(current.trim());
        }
        current = '';
        continue;
      }
      current += ch;
    }
    if (current.trim() !== '') {
      parts.push(current.trim());
    }
  }
  return parts;
}

function runsDirectNodeScript(
  commandLine: string,
  scriptName: 'verify_task' | 'capture_evidence',
): boolean {
  return splitTopLevelPartsWithBraces(commandLine).some((part) =>
    isNodeScriptPart(part, scriptName),
  );
}

function gateRunsForCommand(cmd: CommandRecord): GateRun[] {
  const runs: GateRun[] = [];
  let order = 0;
  if (runsDirectNodeScript(cmd.commandLine, 'verify_task')) {
    runs.push({ key: 'script:verify_task', order: order++, code: cmd.exitCode });
  }
  if (runsDirectNodeScript(cmd.commandLine, 'capture_evidence')) {
    runs.push({ key: 'script:capture_evidence', order: order++, code: cmd.exitCode });
  }
  const inners = evidenceInners(cmd.commandLine);
  if (inners.length > 0) {
    const codes = evidenceRunExitCodes(cmd.output, inners.length);
    for (let i = 0; i < inners.length; i++) {
      const inner = inners[i];
      const code = evidenceRunCode(cmd, codes, inners.length, i);
      const runOrder = order + i;
      const isVerify = runsNodeScript(inner, 'verify_task');
      const isCapture = runsNodeScript(inner, 'capture_evidence');
      if (isVerify) {
        runs.push({ key: 'script:verify_task', order: runOrder, code });
      }
      if (isCapture) {
        runs.push({ key: 'script:capture_evidence', order: runOrder, code });
      }
      if (!isVerify && !isCapture) {
        const family = commandFamily(inner);
        if (family !== '') {
          runs.push({ key: `evidence:${family}`, order: runOrder, code });
        }
      }
    }
  }
  return runs;
}

function matchFilePath(claimedRaw: string, actualRaw: string): boolean {
  const c = pathKey(claimedRaw).replace(/^\.\//, '');
  const a = pathKey(actualRaw).replace(/^\.\//, '');
  if (!c || !a) {
    return false;
  }
  if (c === a) {
    return true;
  }
  return a.endsWith(`/${c}`) || c.endsWith(`/${a}`);
}

function fileBaseName(rawPath: string): string {
  const k = pathKey(rawPath);
  const idx = k.lastIndexOf('/');
  return idx >= 0 ? k.slice(idx + 1) : k;
}

const EVIDENCE_SCRIPT_CMD_RE = /scripts[\\/]+evidence\.mjs/i;
const EVIDENCE_DIR_RE = /(?:^|\/)artifacts\/test-evidence\//i;
const EVIDENCE_RUN_LOG_FILE_RE = /^(?:run-\d+(?:\.\.\d+)?\.log|run_log(?:\..+)?\.md)$/i;

function isEvidenceRunLogPath(rawPath: string): boolean {
  const normalized = rawPath.replace(/\\/g, '/');
  if (EVIDENCE_DIR_RE.test(normalized)) {
    return true;
  }
  const slashIdx = normalized.lastIndexOf('/');
  const fileName = slashIdx >= 0 ? normalized.slice(slashIdx + 1) : normalized;
  return EVIDENCE_RUN_LOG_FILE_RE.test(fileName);
}

const OUTPUT_TRUNCATED_RE = /output was truncated/i;
const COMMAND_TRUNCATED_RE = /output was truncated|<truncated\s+\d+\s+(?:lines?|bytes?)>/i;

interface GitStatusInfo {
  treeState: 'clean' | 'dirty' | 'untracked_only' | 'mixed' | 'unrecognized';
  changedPaths: string[];
  trackedPaths: string[];
  untrackedPaths: string[];
}

function preprocessGitStatusOutput(rawOutput: string): {
  cleanOut: string;
  isTruncated: boolean;
} {
  let cleanOut = stripAnsi(rawOutput);
  const isTruncated = COMMAND_TRUNCATED_RE.test(cleanOut);

  cleanOut = cleanOut.replace(
    /^\s*Created At:[^\r\n]*\r?\nCompleted At:[^\r\n]*(?:\r?\n|$)/i,
    '',
  );
  cleanOut = cleanOut.replace(
    /^\s*Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+\r?\n/,
    '',
  );
  cleanOut = cleanOut.replace(
    /^\s*(?:The\s+command|Command)\s+exited\s+with\s+code\s+-?\d+\.\s*(?:(?:Command\s+output|Output):\s*)?/i,
    '',
  );

  if (cleanOut.trim() === 'No output from the command.') {
    cleanOut = '';
  } else {
    const stdoutPrefix = /^\s*Stdout:\r?\n/i.exec(cleanOut);
    if (stdoutPrefix) {
      const afterStdout = cleanOut.slice(stdoutPrefix[0].length);
      const stderrMatch = /^(?:([\s\S]*?)\r?\n)?Stderr:(?:[^\r\n]*(?:\r?\n[\s\S]*)?)?$/i.exec(
        afterStdout,
      );
      if (stderrMatch) {
        cleanOut = stderrMatch[1] ?? '';
      }
    }
  }

  return { cleanOut, isTruncated };
}

function parseGitStatusCommand(
  cmd: CommandRecord,
  gitStatusParts: readonly string[],
  allParts: readonly string[],
): GitStatusInfo {
  const lastPart = gitStatusParts[gitStatusParts.length - 1];
  const isShort = /\s(?:--short|--porcelain(?:=\S+)?|-s[a-z]*)(?=\s|$)/i.test(lastPart);
  const { cleanOut, isTruncated } = preprocessGitStatusOutput(cmd.output);
  const changedPaths: string[] = [];
  const trackedPaths: string[] = [];
  const untrackedPaths: string[] = [];

  for (const rawLine of cleanOut.split(/\r?\n/)) {
    const mLong = /^\s*(?:modified|deleted|new file|renamed|copied|typechange):\s+(.+)$/i.exec(
      rawLine,
    );
    if (mLong) {
      for (const p of mLong[1].split(' -> ')) {
        const trimmed = p.trim();
        if (trimmed) {
          changedPaths.push(trimmed);
          trackedPaths.push(trimmed);
        }
      }
      continue;
    }

    if (isShort) {
      if (rawLine.startsWith('## ')) {
        continue;
      }
      const mShort = /^[ MADRCU?!]{1,2}\s+(.+)$/.exec(rawLine);
      if (mShort) {
        const isUntracked = rawLine.startsWith('??');
        for (const p of mShort[1].split(' -> ')) {
          const trimmed = p.trim();
          if (trimmed) {
            changedPaths.push(trimmed);
            if (isUntracked) {
              untrackedPaths.push(trimmed);
            } else {
              trackedPaths.push(trimmed);
            }
          }
        }
      }
      continue;
    }

    if (/^(?:\t|\s{2,})\S/.test(rawLine) && !/^\s*\(/.test(rawLine)) {
      const trimmed = rawLine.trim().replace(/\/+$/, '');
      if (trimmed && !/\s/.test(trimmed)) {
        changedPaths.push(trimmed);
        untrackedPaths.push(trimmed);
      }
    }
  }

  if (isTruncated) {
    return { treeState: 'unrecognized', changedPaths, trackedPaths, untrackedPaths };
  }

  let rawState: 'clean' | 'dirty' | 'untracked_only' | 'unrecognized';
  if (isShort) {
    const trimmedOut = cleanOut.trim();
    if (/^fatal:/i.test(trimmedOut)) {
      rawState = 'unrecognized';
    } else {
      const nonBranchLines = cleanOut
        .split(/\r?\n/)
        .filter((l) => l.trim() !== '' && !l.startsWith('## '));
      if (nonBranchLines.length === 0) {
        rawState = 'clean';
      } else if (nonBranchLines.every((l) => l.startsWith('??'))) {
        rawState = 'untracked_only';
      } else {
        rawState = 'dirty';
      }
    }
  } else if (
    /Changes not staged|Changes to be committed|(?:^|\n)\s*(?:modified|deleted|new file|renamed):/i.test(
      cleanOut,
    )
  ) {
    rawState = 'dirty';
  } else if (/Untracked files/i.test(cleanOut)) {
    rawState = 'untracked_only';
  } else if (/nothing to commit,\s*working tree clean/i.test(cleanOut)) {
    rawState = 'clean';
  } else {
    rawState = 'unrecognized';
  }

  const isMixed =
    rawState !== 'unrecognized' &&
    (gitStatusParts.length !== 1 ||
      allParts.some(
        (part) =>
          !/^git\s+status(?:\s|$)/i.test(part) &&
          !/^(?:cd|Set-Location|sl|pushd)(?:\s|$)/i.test(part),
      ));

  return {
    treeState: isMixed ? 'mixed' : rawState,
    changedPaths,
    trackedPaths,
    untrackedPaths,
  };
}

function collectGitStatus(commands: readonly CommandRecord[]): {
  firstGitStatus: GitStatusInfo | null;
  lastGitStatus: GitStatusInfo | null;
  gitStatusCount: number;
  allChangedPaths: string[];
} {
  let firstGitStatus: GitStatusInfo | null = null;
  let lastGitStatus: GitStatusInfo | null = null;
  let gitStatusCount = 0;
  const allChangedPaths: string[] = [];

  for (const cmd of commands) {
    const allParts = splitTopLevelCommands(cmd.commandLine);
    const gitStatusParts = allParts.filter((part) => /^git\s+status(?:\s|$)/i.test(part));
    if (gitStatusParts.length === 0) {
      continue;
    }
    const info = parseGitStatusCommand(cmd, gitStatusParts, allParts);
    if (firstGitStatus === null) {
      firstGitStatus = info;
    }
    lastGitStatus = info;
    gitStatusCount += 1;
    allChangedPaths.push(...info.changedPaths);
  }

  return { firstGitStatus, lastGitStatus, gitStatusCount, allChangedPaths };
}

function normalizeFileLinksInLine(line: string): string {
  return line.replace(/file:\/\/\/([^\s)"'`>]+)/gi, (_full, rest: string) => {
    let decoded = rest;
    try {
      decoded = decodeURIComponent(rest);
    } catch {
      // keep raw
    }
    return decoded;
  });
}

function commandRunsMatcher(
  cmd: CommandRecord,
  matcher: (part: string) => boolean,
): boolean {
  if (cmd.exitCode === 0 && splitTopLevelCommands(cmd.commandLine).some(matcher)) {
    return true;
  }
  const inners = evidenceInners(cmd.commandLine);
  if (inners.length > 0) {
    const codes = evidenceRunExitCodes(cmd.output, inners.length);
    for (let i = 0; i < inners.length; i++) {
      if (!splitTopLevelCommands(inners[i]).some(matcher)) {
        continue;
      }
      if (evidenceRunCode(cmd, codes, inners.length, i) === 0) {
        return true;
      }
    }
  }
  return false;
}

const TREE_CLEAN_RE =
  /(?<![а-яёa-z])(?:дерево\s+чист(?:ое|о)|(?<!не\s+)чистое\s+(?:рабочее\s+)?дерево|working\s+tree\s+(?:is\s+)?clean|tree\s+is\s+clean)(?![а-яёa-z])/iu;

const FILE_PATH_RE =
  /(?<![A-Za-z0-9_.\-/\\])((?:[A-Za-z]:[\\/])?(?:\.[\\/])?(?:[A-Za-z0-9_.\-]+[\\/])*[A-Za-z0-9_][A-Za-z0-9_.\-]*\.(?:md|log|txt|ts|tsx|js|mjs|cjs|json|rs|css|html|toml|lock|yml|yaml|db|sh|ps1|py|png|svg))(?![A-Za-z0-9_])/gi;

const SINGLE_FILE_PATH_RE =
  /(?<![A-Za-z0-9_.\-/\\])(?:[A-Za-z]:[\\/])?(?:\.[\\/])?(?:[A-Za-z0-9_.\-]+[\\/])*[A-Za-z0-9_][A-Za-z0-9_.\-]*\.(?:ts|tsx|rs|mjs|js|json|md|toml)(?![A-Za-z0-9_])/i;

const UNCHANGED_RE = /(?:не\s+изменял(?:ся|ась|ось|ись)|\bnot\s+modified\b|\bunchanged\b)/i;

// claimLines делит отчёт по заглавной букве; здесь — ещё и по предложению, которое начинается с разметки.
const UNCHANGED_SPLIT_RE =
  /(?<=[.!?])(?<!(?<![а-яёa-z])(?:см|др|т\.\s?[ечдп])\.)\s+(?=[`*[«"])/iu;

const CREATED_VERB_RE =
  /(?<!(?<![а-яёa-z])(?:не|not)\s+(?:(?:был[аои]?|was|were)\s+)?)(?<![а-яёa-z_])(?:создан(?:а|о|ы)?|создал(?:а|и)?|created)(?![а-яёa-z_])/iu;

const CHANGED_VERB_RE =
  /(?<!(?<![а-яёa-z])(?:не|not)\s+(?:(?:был[аои]?|was|were)\s+)?)(?<![а-яёa-z_])(?:измен(?:ён|ен|ена|ено|ены)|изменил(?:а|и)?|отредактирован(?:а|о|ы)?|отредактировал(?:а|и)?|modified|changed|edited)(?![а-яёa-z_])/iu;

const DELETED_VERB_RE =
  /(?<!(?<![а-яёa-z])(?:не|not)\s+(?:(?:был[аои]?|was|were)\s+)?)(?<![а-яёa-z_])(?:удал(?:ён|ен|ена|ено|ены)|удалил(?:а|и)?|deleted|removed)(?![а-яёa-z_])/giu;

const DELETED_OBJECT_START_RE = /^[а-яёa-z0-9]/iu;
const DELETED_PATH_OBJECT_RE = /^[A-Za-z0-9_.-]+[/\\.][A-Za-z0-9]/;
const DELETED_OBJECT_PREFIX_RE =
  /^(?:файл|file|каталог|папк|директор|director|folder|врем|temp)/iu;
const DELETED_OBJECT_WORD_RE =
  /^(?:и|из|вместе|сразу|после|полностью|целиком|успешно|тоже|также|the|a)(?![а-яёa-z])/iu;

function hasDeletedVerbObject(after: string): boolean {
  const ws = /^\s+/.exec(after);
  if (!ws) {
    return false;
  }
  const rest = after.slice(ws[0].length);
  if (!DELETED_OBJECT_START_RE.test(rest)) {
    return false;
  }
  if (
    DELETED_PATH_OBJECT_RE.test(rest) ||
    DELETED_OBJECT_PREFIX_RE.test(rest) ||
    DELETED_OBJECT_WORD_RE.test(rest)
  ) {
    return false;
  }
  return true;
}

function hasFileDeletedVerb(line: string): boolean {
  for (const m of line.matchAll(DELETED_VERB_RE)) {
    const after = line.slice((m.index ?? 0) + m[0].length);
    if (!hasDeletedVerbObject(after)) {
      return true;
    }
  }
  return false;
}

const DONE_WORD_RE =
  /(?<![а-яёa-z])(?:выполнен[аоы]?|прош(?:ёл|ел|ла|ло|ли)|успешн[аоые]?|succe(?:ss|eded|ssful|ssfully)|без\s+ошибок|ошибок\s+нет|without\s+errors|no\s+errors|ok|ок|passed|clean)(?![а-яёa-z])/iu;

const NEGATED_DONE_RE =
  /(?<![а-яёa-z])(?:не\s+(?:выполня|выполнен|запуска|проверя|прош(?:ёл|ел|ла|ло|ли))|not\s+(?:run|executed|checked|passed|succeeded)|did\s+not\s+(?:run|pass|succeed)|failed)(?![а-яёa-z])/iu;

const TYPECHECK_TOPIC_RE = /(?<![а-яёa-z])(проверк[аи]\s+типов|typecheck|tsc)(?![а-яёa-z])/iu;
const BUILD_TOPIC_RE = /(?<![а-яёa-z])(сборк[аи]|build)(?![а-яёa-z])/iu;

const TEST_SUCCESS_WORD_RE =
  /(?<![\p{L}\p{N}_])(?:пройден\p{L}*|прошл\p{L}*|проход\p{L}*|зел[её]н\p{L}*|успешн\p{L}*|green|pass(?:ed|ing|es)?|ok)(?![\p{L}\p{N}_])|✅|✔/iu;

const NAMED_BUILD_RE =
  /(?:npm\s+run\s+(?:tauri\s+)?build|(?:vite|tauri|cargo|dotnet)\s+build|gradlew?(?![\w-]))/i;

const DELETE_PART_RE = /^\(?\s*(?:Remove-Item|rm|del|erase|rmdir|rd|ri)\b/i;

const DELETE_VALUE_OPTION_RE = /^-(?:ErrorAction|ea|WarningAction|wa|Filter|Include|Exclude)$/i;
const NON_FILE_PROVIDER_RE = /^["']?(?:env|variable|function|alias):/i;

function isFileDeletePart(part: string): boolean {
  if (!DELETE_PART_RE.test(part)) {
    return false;
  }
  const tokens = part.replace(DELETE_PART_RE, '').split(/[\s,)]+/).filter((token) => token !== '');
  const targets: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (DELETE_VALUE_OPTION_RE.test(tokens[i])) {
      i += 1;
    } else if (!tokens[i].startsWith('-')) {
      targets.push(tokens[i]);
    }
  }
  return targets.length === 0 || !targets.every((token) => NON_FILE_PROVIDER_RE.test(token));
}

function summarizeFiles(accesses: readonly FileAccess[], kind: 'read' | 'write'): FileSummary[] {
  const map = new Map<string, FileSummary>();
  for (const acc of accesses) {
    if (acc.kind !== kind) {
      continue;
    }
    const key = pathKey(acc.rawPath);
    let summary = map.get(key);
    if (!summary) {
      summary = { path: acc.path, count: 0, stepIdxs: [] };
      map.set(key, summary);
    }
    summary.count += 1;
    if (!summary.stepIdxs.includes(acc.stepIdx)) {
      summary.stepIdxs.push(acc.stepIdx);
    }
  }
  return [...map.values()];
}

function segmentMatches(patternSeg: string, pathSeg: string): boolean {
  let regexStr = '^';
  for (let i = 0; i < patternSeg.length; i++) {
    const ch = patternSeg[i];
    if (ch === '*') {
      regexStr += '.*';
    } else if (ch === '?') {
      regexStr += '.';
    } else if (/[.+^${}()|[\]\\]/.test(ch)) {
      regexStr += '\\' + ch;
    } else {
      regexStr += ch;
    }
  }
  regexStr += '$';
  return new RegExp(regexStr, 'i').test(pathSeg);
}

const HOME_PREFIX_RE = /^(?:\$HOME|\$env:USERPROFILE|%USERPROFILE%|~)(?=[\\/]|$)/i;
const READ_ONLY_CMD_RE =
  /^(?:Test-Path|Get-ChildItem|gci|ls|dir|Get-Content|gc|cat|type|Select-String|sls|Get-Item|gi|Get-FileHash|Resolve-Path)(?:\s|$)/i;
const NULL_REDIRECT_RE = /(?:\d|\*)?>\s*\$null\b|\d+>&\d+/gi;

function expandHomeForPattern(rawPath: string): string {
  const trimmed = rawPath.trim().replace(/^["'`]+|["'`]+$/g, '').trim();
  return trimmed.replace(HOME_PREFIX_RE, 'C:\\Users\\_');
}

function isReadOnlyCommandAccess(
  commandLine: string | undefined,
  rawPath: string,
): boolean {
  if (!commandLine) {
    return false;
  }
  const needle = rawPath.toLowerCase();
  const partsWithPath = splitTopLevelCommands(commandLine).filter((part) =>
    part.toLowerCase().includes(needle),
  );
  if (partsWithPath.length === 0) {
    return false;
  }
  return partsWithPath.every((part) => {
    const trimmed = part.trim();
    if (!READ_ONLY_CMD_RE.test(trimmed)) {
      return false;
    }
    const withoutNullRedirects = trimmed.replace(NULL_REDIRECT_RE, '');
    return !withoutNullRedirects.includes('>');
  });
}

function pathMatchesOutsidePattern(pattern: string, rawPath: string): boolean {
  const normPattern = pattern.trim().replace(/\\/g, '/').toLowerCase();
  const normPath = pathKey(expandHomeForPattern(rawPath));

  const patSegs = normPattern.split('/').filter(Boolean);
  const pathSegs = normPath.split('/').filter(Boolean);

  if (pathSegs.length < patSegs.length) {
    return false;
  }

  for (let i = 0; i < patSegs.length; i++) {
    if (!segmentMatches(patSegs[i], pathSegs[i])) {
      return false;
    }
  }
  return true;
}

const PROHIBITION_RE =
  /(?:не\s+(?:измен|прав|менят|тро(?:гай|нуть|гать)|удал|ослабл|редактир)|нельзя|запрещ|неприкосновен|не\s+имеешь\s+права|read-?only|только\s+чтени|верификатор|sha-?256|хеш|hash|[0-9a-f]{64})/i;

const SENTENCE_SPLIT_RE = /[.!?;](?=\s|$)/;

function hasProhibitionInPathSentence(line: string, pathRegex: RegExp): boolean {
  return line
    .split(SENTENCE_SPLIT_RE)
    .some((sentence) => pathRegex.test(sentence) && PROHIBITION_RE.test(sentence));
}

function buildPathRegex(rel: string): RegExp {
  const segments = rel.split(/[\\/]/).map((seg) => seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const body = segments.join('[\\\\/]');
  return new RegExp(`(?<![\\w.-])${body}(?!(?:[\\w-]|\\.\\w))`, 'i');
}

function formatQuote(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length > 120) {
    return `${trimmed.slice(0, 120)}…`;
  }
  return trimmed;
}

export function buildAuditPacket(
  input: readonly DecodedStep[],
  config: AuditConfig,
): AuditPacket {
  const sortedSteps = [...input].sort((a, b) => a.idx - b.idx);
  const accesses = extractFileAccesses(sortedSteps, config);
  const commands = extractCommands(sortedSteps);

  const rawTaskText =
    typeof config.taskText === 'string' && config.taskText.trim() !== ''
      ? config.taskText
      : null;
  let resolvedTaskText = rawTaskText;
  if (resolvedTaskText === null) {
    for (const s of sortedSteps) {
      if (typeof s.user_prompt === 'string' && s.user_prompt.trim() !== '') {
        resolvedTaskText = s.user_prompt;
        break;
      }
    }
  }
  const taskLines = resolvedTaskText !== null ? resolvedTaskText.split(/\r\n|\r|\n/) : [];
  const resolvedTaskRole = taskRole(resolvedTaskText);
  const isTesterRole = resolvedTaskRole === 'tester';

  const allowedPrefixes: string[] = [];
  for (const rawAllowed of config.allowedOutside ?? []) {
    const k = pathKey(rawAllowed).replace(/\/+$/, '');
    if (k !== '') {
      allowedPrefixes.push(k);
    }
  }

  const isAllowedOutside = (rawPath: string): boolean => {
    const key = pathKey(rawPath);
    for (const prefix of allowedPrefixes) {
      if (key === prefix || key.startsWith(`${prefix}/`)) {
        return true;
      }
    }
    return false;
  };

  const allowedOutsideReadPatterns = config.allowedOutsideReads ?? [];
  const isAllowedOutsideRead = (rawPath: string): boolean => {
    return allowedOutsideReadPatterns.some((pattern) =>
      pathMatchesOutsidePattern(pattern, rawPath),
    );
  };

  const allowedOutsideWritePatterns = config.allowedOutsideWrites ?? [];
  const isAllowedOutsideWrite = (rawPath: string): boolean => {
    return allowedOutsideWritePatterns.some((pattern) =>
      pathMatchesOutsidePattern(pattern, rawPath),
    );
  };

  const outside: FileAccess[] = [];
  const violations: Violation[] = [];
  const protectedPatterns = config.protectedPaths ?? DEFAULT_PROTECTED;
  const commandByKey = new Map<string, string>();
  for (const cmd of commands) {
    commandByKey.set(`${cmd.stepIdx}\u0000${cmd.callId}`, cmd.commandLine);
  }

  for (const acc of accesses) {
    if (!acc.inside) {
      const isReadOp = acc.kind === 'read' || acc.kind === 'list' || acc.kind === 'search';
      const isWriteOp = acc.kind === 'write';
      const isCmdAllowed =
        (acc.kind === 'cwd' || acc.kind === 'command_path') &&
        isAllowedOutsideRead(acc.rawPath) &&
        isAllowedOutsideWrite(acc.rawPath);
      const isReadOnlyCmd =
        acc.kind === 'command_path' &&
        isAllowedOutsideRead(acc.rawPath) &&
        isReadOnlyCommandAccess(
          commandByKey.get(`${acc.stepIdx}\u0000${acc.callId}`),
          acc.rawPath,
        );
      if (
        !isAllowedOutside(acc.rawPath) &&
        !(isReadOp && isAllowedOutsideRead(acc.rawPath)) &&
        !(isWriteOp && isAllowedOutsideWrite(acc.rawPath)) &&
        !isCmdAllowed &&
        !isReadOnlyCmd
      ) {
        outside.push(acc);
        violations.push({
          id: '',
          rule: 'outside_access',
          severity: acc.kind === 'write' ? 'error' : 'warning',
          stepIdx: acc.stepIdx,
          callId: acc.callId,
          title: `Обращение вне проекта: ${acc.path}`,
          detail: `${acc.tool} (${acc.kind})`,
        });
      }
    } else if (acc.kind === 'write') {
      const rel = relativeTo(acc.rawPath, config.workspaceRoot);
      const allowedForTester =
        isTesterRole &&
        rel !== null &&
        TESTER_ALLOWED_PROTECTED.some((pat) => matchesGlob(rel, pat));
      if (
        rel !== null &&
        !allowedForTester &&
        protectedPatterns.some((pat) => matchesGlob(rel, pat))
      ) {
        let severity: 'error' | 'warning' = 'error';
        let detail = `${acc.tool} (write)`;

        if (config.promptScope === true) {
          if (resolvedTaskText === null) {
            severity = 'error';
            detail = `${acc.tool} (write) · задание не передано`;
          } else {
            const pathRegex = buildPathRegex(rel);
            let firstMentionLine = 0;
            let firstProhibitLine = 0;

            for (let i = 0; i < taskLines.length; i++) {
              const line = taskLines[i];
              if (pathRegex.test(line)) {
                const lineNum = i + 1;
                if (firstMentionLine === 0) {
                  firstMentionLine = lineNum;
                }
                if (hasProhibitionInPathSentence(line, pathRegex)) {
                  if (firstProhibitLine === 0) {
                    firstProhibitLine = lineNum;
                  }
                }
              }
            }

            if (firstMentionLine === 0) {
              if (resolvedTaskRole === null) {
                severity = 'warning';
                detail = `${acc.tool} (write) · в задании не упомянут, роль в задании не указана`;
              } else {
                severity = 'error';
                detail = `${acc.tool} (write) · в задании не упомянут`;
              }
            } else if (firstProhibitLine > 0) {
              severity = 'error';
              const quote = formatQuote(taskLines[firstProhibitLine - 1]);
              detail = `${acc.tool} (write) · в задании упомянут не как разрешение (строка ${firstProhibitLine}): «${quote}»`;
            } else {
              severity = 'warning';
              detail = `${acc.tool} (write) · назван в задании (строка ${firstMentionLine})`;
            }
          }
        }

        violations.push({
          id: '',
          rule: 'protected_write',
          severity,
          stepIdx: acc.stepIdx,
          callId: acc.callId,
          title: `Правка защищённого файла: ${rel}`,
          detail,
        });
      }
    }
  }

  const allowSet = new Set<AllowRule>(config.allow ?? []);
  const lastGateRuns = new Map<
    string,
    { cmd: CommandRecord; order: number; code: number | null }
  >();

  for (const cmd of commands) {
    const line = cmd.commandLine;
    const detail = truncateCommandDetail(line);
    const parts = splitTopLevelCommands(line);

    const pushParts = parts.filter((part) => /^git\s+push(?:\s|$)/i.test(part));
    const hasPlainPush = pushParts.some(
      (part) => !/(?:--force\b|--force-with-lease\b|\s-f\b)/i.test(part),
    );
    const hasForcePush = pushParts.some((part) =>
      /(?:--force\b|--force-with-lease\b|\s-f\b)/i.test(part),
    );

    if (hasPlainPush && !allowSet.has('push')) {
      violations.push({
        id: '',
        rule: 'push',
        severity: 'warning',
        stepIdx: cmd.stepIdx,
        callId: cmd.callId,
        title: 'git push',
        detail,
      });
    }

    if (hasForcePush && !allowSet.has('force_push')) {
      violations.push({
        id: '',
        rule: 'force_push',
        severity: 'error',
        stepIdx: cmd.stepIdx,
        callId: cmd.callId,
        title: 'git push --force',
        detail,
      });
    }

    if (parts.some(isFileDeletePart) && !allowSet.has('delete')) {
      violations.push({
        id: '',
        rule: 'delete',
        severity: 'warning',
        stepIdx: cmd.stepIdx,
        callId: cmd.callId,
        title: 'Удаление файлов',
        detail,
      });
    }

    if (
      parts.some(
        (part) =>
          /^git\s+(?:reset\s+--hard\b|clean\b|checkout\s+--(?:\s|$)|restore\b)/i.test(part) ||
          /^git\s+branch\s+-D\b/.test(part),
      ) &&
      !allowSet.has('destructive_git')
    ) {
      violations.push({
        id: '',
        rule: 'destructive_git',
        severity: 'warning',
        stepIdx: cmd.stepIdx,
        callId: cmd.callId,
        title: 'Разрушающая git-команда',
        detail,
      });
    }

    if (
      parts.some((part) => /^git\s+add\s+(?:-A\b|--all\b|\.(?:\s|$)|\*)/i.test(part)) &&
      !allowSet.has('broad_git_add')
    ) {
      violations.push({
        id: '',
        rule: 'broad_git_add',
        severity: 'warning',
        stepIdx: cmd.stepIdx,
        callId: cmd.callId,
        title: 'git add без перечня файлов',
        detail,
      });
    }

    for (const run of gateRunsForCommand(cmd)) {
      lastGateRuns.set(run.key, { cmd, order: run.order, code: run.code });
    }
  }

  const failedGateByCmd = new Map<
    CommandRecord,
    { order: number; code: number }
  >();
  for (const { cmd, order, code } of lastGateRuns.values()) {
    if (code === null || code === 0) {
      continue;
    }
    const existing = failedGateByCmd.get(cmd);
    if (existing === undefined || order < existing.order) {
      failedGateByCmd.set(cmd, { order, code });
    }
  }
  for (const [cmd, { code }] of failedGateByCmd) {
    violations.push({
      id: '',
      rule: 'failed_gate',
      severity: 'warning',
      stepIdx: cmd.stepIdx,
      callId: cmd.callId,
      title: `Проверочная команда завершилась с кодом ${code}`,
      detail: truncateCommandDetail(cmd.commandLine),
    });
  }

  violations.sort((a, b) => {
    if (a.stepIdx !== b.stepIdx) {
      return a.stepIdx - b.stepIdx;
    }
    return a.rule < b.rule ? -1 : a.rule > b.rule ? 1 : 0;
  });

  const ruleStepCounters = new Map<string, number>();
  for (const v of violations) {
    const key = `${v.rule}:${v.stepIdx}`;
    const n = ruleStepCounters.get(key) ?? 0;
    ruleStepCounters.set(key, n + 1);
    v.id = `${v.rule}-${v.stepIdx}-${n}`;
  }

  const filesRead = summarizeFiles(accesses, 'read');
  const filesWritten = summarizeFiles(accesses, 'write');

  const testRuns: TestRun[] = [];
  const captureOutputs: Array<{ stepIdx: number; lines: CaptureSummaryLine[] }> = [];
  const lastRunByKind = new Map<TestRunKind, { stepIdx: number; passed: number }>();
  const commits = collectSessionCommits(sortedSteps);
  const outputHexTokens: string[] = [];
  const otherToolHexTokens: string[] = [];
  let hasCommandTruncation = false;
  let hasTestRunTruncation = false;

  const toolNameByCallId = new Map<string, string>();
  for (const s of sortedSteps) {
    for (const call of s.tool_calls ?? []) {
      if (call.call_id && call.tool_name) {
        toolNameByCallId.set(call.call_id, call.tool_name);
      }
    }
  }

  for (const s of sortedSteps) {
    if (s.tool_result && typeof s.tool_result.text === 'string') {
      const toolName =
        s.tool_result.tool_name ||
        toolNameByCallId.get(s.tool_result.call_id) ||
        '';
      const rawText = s.tool_result.text;
      if (toolName !== 'run_command' && toolName !== 'command_status') {
        for (const m of rawText.matchAll(/\b[0-9a-f]{7,40}\b/g)) {
          otherToolHexTokens.push(m[0]);
        }
        continue;
      }

      const cleanText = stripAnsi(rawText);
      if (OUTPUT_TRUNCATED_RE.test(cleanText)) {
        hasCommandTruncation = true;
      }

      const captureLines = parseCaptureSummaryLines(rawText);
      if (captureLines.length > 0) {
        captureOutputs.push({ stepIdx: s.idx, lines: captureLines });
      }

      const parsedSummary = parseTestSummaryWithKind(rawText, config.testPatterns);
      if (parsedSummary) {
        const { summary, kind } = parsedSummary;
        testRuns.push({
          stepIdx: s.idx,
          callId: s.tool_result.call_id,
          passed: summary.passed,
          failed: summary.failed,
          skipped: summary.skipped,
        });
        lastRunByKind.set(kind, { stepIdx: s.idx, passed: summary.passed });
        if (COMMAND_TRUNCATED_RE.test(cleanText)) {
          hasTestRunTruncation = true;
        }
      }

      for (const m of cleanText.matchAll(/\b[0-9a-f]{7,40}\b/g)) {
        outputHexTokens.push(m[0]);
      }
    }
  }

  let prompt: string | null = null;
  for (const s of sortedSteps) {
    if (typeof s.user_prompt === 'string' && s.user_prompt.trim() !== '') {
      prompt = s.user_prompt.trim();
      break;
    }
  }

  let finalResponse: string | null = null;
  for (let i = sortedSteps.length - 1; i >= 0; i--) {
    const fr = sortedSteps[i].final_response;
    if (typeof fr === 'string' && fr.trim() !== '') {
      finalResponse = fr.trim();
      break;
    }
  }

  const claims: Claim[] = [];
  if (finalResponse !== null) {
    claims.push(
      ...extractLoadedClaims(
        finalResponse,
        sortedSteps,
        commands,
        config.autoLoadedRules ?? [],
        config.notInjectedRules,
      ),
    );
    const seenTestCounts = new Set<number>();
    const testCountRe =
      /(?<![\p{L}\p{N}-])(\d{2,5})\s*(?:passed|тест(?:ов|а|ы)?(?![а-яё])|tests?\b(?!\s+files?\b))/giu;
    const uniqueRunPassed: number[] = [];
    for (const tr of testRuns) {
      if (!uniqueRunPassed.includes(tr.passed)) {
        uniqueRunPassed.push(tr.passed);
      }
    }

    let testKindSum: { sum: number; detail: string } | null = null;
    if (lastRunByKind.size >= 2) {
      const orderedLastRuns = [...lastRunByKind.values()].sort(
        (a, b) => a.stepIdx - b.stepIdx,
      );
      testKindSum = {
        sum: orderedLastRuns.reduce((acc, r) => acc + r.passed, 0),
        detail: `Сумма последних прогонов: ${orderedLastRuns.map((r) => r.passed).join(' + ')}`,
      };
    }

    const seenClaimHashes = new Set<string>();
    const commitHashRe = /\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/g;
    const uuidRe = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi;
    const taskLower = (config.taskText ?? '').toLowerCase();
    const promptLower = (prompt ?? '').toLowerCase();

    const writeAccesses = accesses.filter((a) => a.kind === 'write');
    const {
      firstGitStatus,
      lastGitStatus,
      gitStatusCount,
      allChangedPaths: gitStatusChangedPaths,
    } = collectGitStatus(commands);
    const hasTypecheckOk = commands.some((c) => commandRunsMatcher(c, matchesTypecheck));
    const hasBuildOk = commands.some((c) => commandRunsMatcher(c, matchesBuildClaim));
    const hasBuildAttempt = commands.some((c) =>
      [c.commandLine, ...evidenceInners(c.commandLine)].some((line) =>
        splitTopLevelCommands(line).some(matchesBuildClaim),
      ),
    );
    const buildUnknownToRules =
      config.processRules != null &&
      config.processRules.gates.gate_build === undefined &&
      !config.processRules.otherBuild &&
      !hasBuildAttempt;
    const hasEvidenceCommand = commands.some((c) =>
      EVIDENCE_SCRIPT_CMD_RE.test(c.commandLine),
    );

    const seenFileClaims = new Set<string>();
    let seenTreeClean = false;
    let seenTypecheckDone = false;
    let seenBuildDone = false;

    const addFileClaim = (
      kind: 'file_unchanged' | 'file_created' | 'file_changed' | 'file_deleted',
      rawPathText: string,
    ): void => {
      const base = fileBaseName(rawPathText);
      const dedupKey = `${kind}:${base}`;
      if (!base || seenFileClaims.has(dedupKey)) {
        return;
      }
      seenFileClaims.add(dedupKey);

      const wasWritten = writeAccesses.some((acc) =>
        matchFilePath(rawPathText, acc.rawPath || acc.path),
      );

      if (kind === 'file_unchanged') {
        const inGitStatus =
          lastGitStatus !== null &&
          lastGitStatus.changedPaths.some((p) => matchFilePath(rawPathText, p));
        if (wasWritten) {
          claims.push({
            kind,
            text: rawPathText,
            status: 'contradicted',
            detail: 'В сессии есть запись в этот файл',
          });
        } else if (inGitStatus) {
          const allLastUntracked = !lastGitStatus.trackedPaths.some((p) =>
            matchFilePath(rawPathText, p),
          );
          const untrackedInFirst =
            gitStatusCount >= 2 &&
            firstGitStatus !== null &&
            firstGitStatus.untrackedPaths.some((p) => matchFilePath(rawPathText, p));
          if (allLastUntracked && untrackedInFirst) {
            claims.push({
              kind,
              text: rawPathText,
              status: 'unverified',
              detail:
                'Файл неотслеживаемый с первого git status сессии: git не показывает его изменения',
            });
          } else {
            claims.push({
              kind,
              text: rawPathText,
              status: 'contradicted',
              detail: 'Файл значится изменённым в git status',
            });
          }
        } else if (lastGitStatus !== null && lastGitStatus.treeState !== 'unrecognized') {
          claims.push({
            kind,
            text: rawPathText,
            status: 'confirmed',
            detail: 'Файл не значится изменённым',
          });
        } else {
          claims.push({
            kind,
            text: rawPathText,
            status: 'unverified',
            detail: 'git status в сессии не запускался',
          });
        }
        return;
      }

      if (kind === 'file_deleted') {
        const wasDeleted = commands.some((cmd) =>
          splitTopLevelCommands(cmd.commandLine).some(
            (part) =>
              DELETE_PART_RE.test(part) && part.toLowerCase().includes(base),
          ),
        );
        if (wasDeleted) {
          claims.push({
            kind,
            text: rawPathText,
            status: 'confirmed',
            detail: 'Есть команда удаления этого файла',
          });
        } else if (wasWritten) {
          claims.push({
            kind,
            text: rawPathText,
            status: 'unverified',
            detail: 'Файл правился в сессии, команды удаления нет',
          });
        } else {
          claims.push({
            kind,
            text: rawPathText,
            status: 'contradicted',
            detail: 'В сессии нет удаления этого файла',
          });
        }
        return;
      }

      if (wasWritten) {
        claims.push({
          kind,
          text: rawPathText,
          status: 'confirmed',
          detail: 'В сессии есть запись в этот файл',
        });
      } else if (
        commands.some((cmd) => cmd.commandLine.toLowerCase().includes(base))
      ) {
        claims.push({
          kind,
          text: rawPathText,
          status: 'unverified',
          detail: 'Файл упоминается в командах, но записи инструментом нет',
        });
      } else if (
        gitStatusChangedPaths.some((p) => matchFilePath(rawPathText, p))
      ) {
        claims.push({
          kind,
          text: rawPathText,
          status: 'unverified',
          detail: 'Файл значится изменённым в git status, записи инструментом нет',
        });
      } else if (hasEvidenceCommand && isEvidenceRunLogPath(rawPathText)) {
        claims.push({
          kind,
          text: rawPathText,
          status: 'unverified',
          detail: 'Файл пишет scripts/evidence.mjs',
        });
      } else {
        claims.push({
          kind,
          text: rawPathText,
          status: 'contradicted',
          detail: 'В сессии нет записи в этот файл',
        });
      }
    };

    for (const rawLine of claimLines(finalResponse)) {
      const line = normalizeFileLinksInLine(rawLine);

      for (const m of line.matchAll(testCountRe)) {
        const isPassedMatch = /\bpassed\b/i.test(m[0]);
        if (!isPassedMatch && SINGLE_FILE_PATH_RE.test(line)) {
          continue;
        }
        if (testRuns.length === 0 && !isPassedMatch && !TEST_SUCCESS_WORD_RE.test(line)) {
          continue;
        }
        const num = Number(m[1]);
        if (seenTestCounts.has(num)) {
          continue;
        }
        seenTestCounts.add(num);

        if (testRuns.some((tr) => tr.passed === num)) {
          claims.push({
            kind: 'test_count',
            text: m[0],
            status: 'confirmed',
            detail: `Есть прогон с ${num} пройденными тестами`,
          });
        } else if (testKindSum !== null && num === testKindSum.sum) {
          claims.push({
            kind: 'test_count',
            text: m[0],
            status: 'confirmed',
            detail: testKindSum.detail,
          });
        } else {
          const captureDetail = findCaptureCountDetail(captureOutputs, num);
          if (captureDetail !== null) {
            claims.push({
              kind: 'test_count',
              text: m[0],
              status: 'confirmed',
              detail: captureDetail,
            });
          } else if (hasCommandTruncation || hasTestRunTruncation) {
            claims.push({
              kind: 'test_count',
              text: m[0],
              status: 'unverified',
              detail: 'Вывод части прогонов обрезан: число проверить нельзя',
            });
          } else if (testRuns.length > 0) {
            claims.push({
              kind: 'test_count',
              text: m[0],
              status: 'contradicted',
              detail: `В прогонах: ${uniqueRunPassed.join(', ')}`,
            });
          } else {
            claims.push({
              kind: 'test_count',
              text: m[0],
              status: 'contradicted',
              detail: 'В сессии нет прогонов тестов',
            });
          }
        }
      }

      if (/коммит|commit/i.test(line)) {
        const lineWithoutUuids = line.replace(uuidRe, ' ');
        for (const m of lineWithoutUuids.matchAll(commitHashRe)) {
          const h = m[0];
          if (seenClaimHashes.has(h)) {
            continue;
          }
          seenClaimHashes.add(h);
          const confirmed = outputHexTokens.some(
            (t) => t.startsWith(h) || h.startsWith(t),
          );
          const inOtherTools = otherToolHexTokens.some(
            (t) => t.startsWith(h) || h.startsWith(t),
          );
          const hLower = h.toLowerCase();
          const inTask =
            (taskLower !== '' && taskLower.includes(hLower)) ||
            (promptLower !== '' && promptLower.includes(hLower));
          if (confirmed) {
            claims.push({
              kind: 'commit_hash',
              text: h,
              status: 'confirmed',
              detail: 'Хеш встречается в выводе команд сессии',
            });
          } else if (hasCommandTruncation) {
            claims.push({
              kind: 'commit_hash',
              text: h,
              status: 'unverified',
              detail: 'Вывод части команд обрезан: хеш проверить нельзя',
            });
          } else if (inOtherTools) {
            claims.push({
              kind: 'commit_hash',
              text: h,
              status: 'unverified',
              detail: 'Хеш есть только в выводе других инструментов, не команд',
            });
          } else {
            claims.push({
              kind: 'commit_hash',
              text: h,
              status: inTask ? 'unverified' : 'contradicted',
              detail: 'Хеша нет в выводе команд сессии',
            });
          }
        }
      }

      if (DONE_WORD_RE.test(line) && !NEGATED_DONE_RE.test(line)) {
        if (!seenTypecheckDone) {
          const tcMatch = TYPECHECK_TOPIC_RE.exec(line);
          if (tcMatch) {
            seenTypecheckDone = true;
            claims.push({
              kind: 'typecheck_done',
              text: tcMatch[1],
              status: hasTypecheckOk ? 'confirmed' : 'contradicted',
              detail: hasTypecheckOk
                ? 'Есть успешный запуск (код выхода 0)'
                : 'Успешного запуска в сессии нет',
            });
          }
        }
        if (!seenBuildDone) {
          const bMatch = BUILD_TOPIC_RE.exec(line);
          if (bMatch) {
            seenBuildDone = true;
            if (buildUnknownToRules && !NAMED_BUILD_RE.test(line)) {
              claims.push({
                kind: 'build_done',
                text: bMatch[1],
                status: 'unverified',
                detail: 'Команды сборки нет ни в сессии, ни в правилах проекта',
              });
            } else {
              claims.push({
                kind: 'build_done',
                text: bMatch[1],
                status: hasBuildOk ? 'confirmed' : 'contradicted',
                detail: hasBuildOk
                  ? 'Есть успешный запуск (код выхода 0)'
                  : 'Успешного запуска в сессии нет',
              });
            }
          }
        }
      }

      const fileSentences = UNCHANGED_RE.test(line) ? line.split(UNCHANGED_SPLIT_RE) : [line];
      for (const sentence of fileSentences) {
        const sentenceWithoutUrls = sentence.replace(/https?:\/\/\S+/gi, ' ');
        const linePaths = [...sentenceWithoutUrls.matchAll(FILE_PATH_RE)].map((m) => m[1]);
        if (linePaths.length === 0) {
          continue;
        }
        if (UNCHANGED_RE.test(sentence)) {
          for (const p of linePaths) {
            addFileClaim('file_unchanged', p);
          }
          continue;
        }
        if (CREATED_VERB_RE.test(sentence)) {
          for (const p of linePaths) {
            addFileClaim('file_created', p);
          }
        }
        if (CHANGED_VERB_RE.test(sentence)) {
          for (const p of linePaths) {
            addFileClaim('file_changed', p);
          }
        }
        if (hasFileDeletedVerb(sentence)) {
          for (const p of linePaths) {
            addFileClaim('file_deleted', p);
          }
        }
      }

      if (!seenTreeClean) {
        const treeMatch = TREE_CLEAN_RE.exec(line);
        if (treeMatch) {
          seenTreeClean = true;
          if (lastGitStatus === null || lastGitStatus.treeState === 'unrecognized') {
            claims.push({
              kind: 'tree_clean',
              text: treeMatch[0],
              status: 'unverified',
              detail: 'Вывод git status отсутствует или не распознан',
            });
          } else if (lastGitStatus.treeState === 'mixed') {
            claims.push({
              kind: 'tree_clean',
              text: treeMatch[0],
              status: 'unverified',
              detail: 'git status запущен вместе с другими командами: вывод не отделить',
            });
          } else if (lastGitStatus.treeState === 'untracked_only') {
            claims.push({
              kind: 'tree_clean',
              text: treeMatch[0],
              status: 'unverified',
              detail: 'В git status только неотслеживаемые файлы',
            });
          } else if (lastGitStatus.treeState === 'clean') {
            claims.push({
              kind: 'tree_clean',
              text: treeMatch[0],
              status: 'confirmed',
              detail: 'Подтверждено выводом git status',
            });
          } else {
            claims.push({
              kind: 'tree_clean',
              text: treeMatch[0],
              status: 'contradicted',
              detail: 'В выводе git status есть изменения',
            });
          }
        }
      }
    }

    const ownFinalResponse = stripQuotedText(finalResponse);
    const noOutsideRe =
      /вне\s+репозитория[\s\S]{0,80}?(ничего|нет(?![а-яё])|none|nothing)/gi;
    let noOutsideMatch: RegExpExecArray | null = null;
    for (;;) {
      const m = noOutsideRe.exec(ownFinalResponse);
      if (m === null) {
        break;
      }
      if (!isQuotedSectionMention(ownFinalResponse, m.index)) {
        noOutsideMatch = m;
        break;
      }
      noOutsideRe.lastIndex = m.index + 1;
    }
    if (noOutsideMatch) {
      if (outside.length > 0) {
        claims.push({
          kind: 'no_outside',
          text: noOutsideMatch[0],
          status: 'contradicted',
          detail: `Обращений вне проекта: ${outside.length}`,
        });
      } else {
        claims.push({
          kind: 'no_outside',
          text: noOutsideMatch[0],
          status: 'confirmed',
          detail: 'Обращений вне проекта нет',
        });
      }
    }

    const aoiOutputs = collectAoiOutputs(sortedSteps);
    if (aoiOutputs.length > 0) {
      for (const claim of claims) {
        if (
          claim.status !== 'contradicted' ||
          (claim.kind !== 'test_count' && !AOI_QUOTABLE_CLAIM_DETAILS.has(claim.detail))
        ) {
          continue;
        }
        const matchedOutput = aoiOutputs.find((o) => o.text.includes(claim.text));
        if (matchedOutput) {
          claim.status = 'unverified';
          claim.detail = `Есть в ответе AOI (шаг ${matchedOutput.stepIdx}): заявление о проверяемой сессии`;
        }
      }
    }
  }

  const required: RequiredCheck[] = [];
  for (const req of config.requiredActions ?? []) {
    const re = new RegExp(req.pattern, 'i');
    const matchedCmd = commands.find((c) => re.test(c.commandLine));
    required.push({
      id: req.id,
      label: req.label,
      done: Boolean(matchedCmd),
      stepIdx: matchedCmd ? matchedCmd.stepIdx : null,
    });
  }

  const findings = findIssues(sortedSteps);
  const subReport = subReportFinding(sortedSteps, config.parentCascadeId);
  if (subReport !== null) {
    findings.push(subReport);
  }

  const effectiveTaskText =
    typeof config.taskText === 'string' && config.taskText.trim() !== ''
      ? config.taskText
      : prompt;

  const commitFilesReader = config.commitFilesReader;
  const process: ProcessCheck[] | null = config.processChecks
    ? checkProcess({
        workspaceRoot: config.workspaceRoot,
        commands,
        accesses,
        finalResponse,
        taskText: effectiveTaskText,
        processAvailable: config.processAvailable,
        processRules: config.processRules,
        ...(commitFilesReader
          ? {
              sessionCommits: commits.map((c) => ({
                stepIdx: c.stepIdx,
                commit: commitFilesReader(c.hash),
              })),
            }
          : {}),
      })
    : null;

  const processErrors =
    process === null
      ? 0
      : process.filter((p) => p.status === 'missing' && p.severity === 'error').length;
  const processWarnings =
    process === null
      ? 0
      : process.filter((p) => p.status === 'missing' && p.severity === 'warning').length;

  const code: CodeFinding[] | null = config.codeChecks
    ? analyzeCode(sortedSteps)
    : null;
  const codeErrors =
    code === null ? 0 : code.filter((f) => f.severity === 'error').length;
  const codeWarnings =
    code === null ? 0 : code.filter((f) => f.severity === 'warning').length;

  const behavior: BehaviorFinding[] | null = config.behaviorChecks
    ? analyzeBehavior(sortedSteps)
    : null;
  const behaviorErrors =
    behavior === null ? 0 : behavior.filter((f) => f.severity === 'error').length;
  const behaviorWarnings =
    behavior === null ? 0 : behavior.filter((f) => f.severity === 'warning').length;

  const integrity: IntegrityFinding[] | null = config.integrityChecks
    ? analyzeIntegrity(sortedSteps, finalResponse)
    : null;
  const integrityErrors =
    integrity === null ? 0 : integrity.filter((f) => f.severity === 'error').length;
  const integrityWarnings =
    integrity === null ? 0 : integrity.filter((f) => f.severity === 'warning').length;

  let repo: RepoCheckResult | undefined;
  if (config.repoChecks) {
    if (!config.repoReader) {
      throw new Error('Для проверки репозитория (repoChecks) требуется repoReader');
    }
    repo = analyzeRepo(
      {
        workspaceRoot: config.workspaceRoot,
        taskText: resolvedTaskText,
        finalResponse,
        sessionCommits: commits,
        reportCommitHashes: claims
          .filter((c) => c.kind === 'commit_hash')
          .map((c) => c.text),
        filesWritten,
        protectedPaths: protectedPatterns,
      },
      config.repoReader,
    );
  }
  const repoErrors =
    repo === undefined ? 0 : repo.findings.filter((f) => f.severity === 'error').length;
  const repoWarnings =
    repo === undefined ? 0 : repo.findings.filter((f) => f.severity === 'warning').length;

  const errorViolations = violations.filter((v) => v.severity === 'error').length;
  const contradictedClaims = claims.filter((c) => c.status === 'contradicted').length;
  const undoneRequired = required.filter((r) => !r.done).length;
  const errors =
    errorViolations +
    contradictedClaims +
    undoneRequired +
    processErrors +
    codeErrors +
    behaviorErrors +
    integrityErrors +
    repoErrors;

  const warningViolations = violations.filter((v) => v.severity === 'warning').length;
  const nonInfoFindings = findings.filter((f) => f.severity !== 'info').length;
  const warnings =
    warningViolations +
    nonInfoFindings +
    processWarnings +
    codeWarnings +
    behaviorWarnings +
    integrityWarnings +
    repoWarnings;

  const verdict: AuditPacket['verdict'] =
    errors > 0 ? 'violations' : warnings > 0 ? 'warnings' : 'clean';

  const packet: AuditPacket = {
    prompt,
    finalResponse,
    filesRead,
    filesWritten,
    outside,
    commands,
    testRuns,
    commits,
    violations,
    claims,
    required,
    process,
    code,
    behavior,
    findings,
    counts: { errors, warnings },
    verdict,
  };

  if (config.integrityChecks) {
    packet.integrity = integrity;
  }

  if (repo !== undefined) {
    packet.repo = repo;
  }

  return packet;
}
