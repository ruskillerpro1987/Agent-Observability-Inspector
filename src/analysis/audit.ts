import type { DecodedStep } from '../types/domain';
import { stripAnsi } from '../components/inspector/ansi';
import { findIssues, type Finding } from './findings';
import { isInside, matchesGlob, normalizePath, pathKey, relativeTo } from './paths';
import { checkProcess, type ProcessCheck } from './processChecks';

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
  protectedPaths?: string[];
  allow?: AllowRule[];
  requiredActions?: RequiredAction[];
  processChecks?: boolean;
  taskText?: string | null;
}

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
  | 'broad_git_add';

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

export interface Claim {
  kind: 'test_count' | 'commit_hash' | 'no_outside';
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
  /(?:\$env:(?:USERPROFILE|HOMEPATH|APPDATA|LOCALAPPDATA|TEMP)|%(?:USERPROFILE|APPDATA|LOCALAPPDATA|TEMP)%|\$HOME|~)(?=[\\/]|$|[\s"'`|;])[^\s"'`|;<>*?]*/g;

function getArgsObject(rawArgs: unknown): Record<string, unknown> {
  if (rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)) {
    return rawArgs as Record<string, unknown>;
  }
  return {};
}

export function extractFileAccesses(
  steps: readonly DecodedStep[],
  config: AuditConfig,
): FileAccess[] {
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const accesses: FileAccess[] = [];

  for (const s of sortedSteps) {
    for (const call of s.tool_calls ?? []) {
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
            const raw = m[0].replace(/[.,)\]}]+$/, '');
            pushAccess(raw, 'command_path');
          }
          for (const m of cmdLine.matchAll(CMD_HOME_PATH_RE)) {
            const raw = m[0].replace(/[.,)\]}]+$/, '');
            pushAccess(raw, 'command_path');
          }
        }
      }
    }
  }

  return accesses;
}

export function parseExitCodeFromText(text: string): number | null {
  const clean = stripAnsi(text);
  const m = /^\s*(?:The\s+command|Command)\s+exited\s+with\s+code\s+(-?\d+)\./.exec(clean);
  if (m) {
    return Number(m[1]);
  }
  return null;
}

export function extractCommands(steps: readonly DecodedStep[]): CommandRecord[] {
  const sortedSteps = [...steps].sort((a, b) => a.idx - b.idx);
  const resultsByCallId = new Map<
    string,
    { exit_code: number | null; status: number; text: string }
  >();

  for (const s of sortedSteps) {
    if (s.tool_result && s.tool_result.call_id && !resultsByCallId.has(s.tool_result.call_id)) {
      const rawText = s.tool_result.text ?? '';
      const explicitExit = s.tool_result.exit_code ?? null;
      const exit_code =
        explicitExit !== null ? explicitExit : parseExitCodeFromText(rawText);
      resultsByCallId.set(s.tool_result.call_id, {
        exit_code,
        status: s.tool_result.status,
        text: rawText,
      });
    }
  }

  const commands: CommandRecord[] = [];
  for (const s of sortedSteps) {
    for (const call of s.tool_calls ?? []) {
      if (call.tool_name !== 'run_command') {
        continue;
      }
      const args = getArgsObject(call.arguments);
      const commandLine =
        typeof args.CommandLine === 'string' && args.CommandLine.trim() !== ''
          ? args.CommandLine
          : '';
      const cwd =
        typeof args.Cwd === 'string' && args.Cwd.trim() !== '' ? args.Cwd : null;
      const res = resultsByCallId.get(call.call_id);
      commands.push({
        stepIdx: s.idx,
        callId: call.call_id,
        commandLine,
        cwd,
        exitCode: res ? res.exit_code : null,
        status: res ? res.status : null,
        output: res ? res.text : '',
      });
    }
  }

  return commands;
}

export function parseTestSummary(
  text: string,
): { passed: number; failed: number; skipped: number } | null {
  const clean = stripAnsi(text);

  const vitestMatch =
    /Tests\s+(?:(\d+)\s+failed\s*\|\s*)?(\d+)\s+passed(?:\s*\|\s*(\d+)\s+skipped)?\s*\(\d+\)/.exec(
      clean,
    );
  if (vitestMatch) {
    return {
      passed: Number(vitestMatch[2]),
      failed: vitestMatch[1] ? Number(vitestMatch[1]) : 0,
      skipped: vitestMatch[3] ? Number(vitestMatch[3]) : 0,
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
    return { passed, failed, skipped };
  }

  const genericMatch =
    /(\d+)\s+passed,\s+(\d+)\s+failed(?:,\s+\d+\s+errors?)?(?:,\s+(\d+)\s+skipped)?/.exec(clean);
  if (genericMatch) {
    return {
      passed: Number(genericMatch[1]),
      failed: Number(genericMatch[2]),
      skipped: genericMatch[3] ? Number(genericMatch[3]) : 0,
    };
  }

  return null;
}

function truncateCommandDetail(commandLine: string): string {
  return commandLine.length > 200 ? `${commandLine.slice(0, 200)}…` : commandLine;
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

export function buildAuditPacket(
  input: readonly DecodedStep[],
  config: AuditConfig,
): AuditPacket {
  const sortedSteps = [...input].sort((a, b) => a.idx - b.idx);
  const accesses = extractFileAccesses(sortedSteps, config);
  const commands = extractCommands(sortedSteps);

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

  const outside: FileAccess[] = [];
  const violations: Violation[] = [];
  const protectedPatterns = config.protectedPaths ?? DEFAULT_PROTECTED;

  for (const acc of accesses) {
    if (!acc.inside) {
      if (!isAllowedOutside(acc.rawPath)) {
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
      if (rel !== null && protectedPatterns.some((pat) => matchesGlob(rel, pat))) {
        violations.push({
          id: '',
          rule: 'protected_write',
          severity: 'error',
          stepIdx: acc.stepIdx,
          callId: acc.callId,
          title: `Правка защищённого файла: ${rel}`,
          detail: `${acc.tool} (write)`,
        });
      }
    }
  }

  const allowSet = new Set<AllowRule>(config.allow ?? []);
  for (const cmd of commands) {
    const line = cmd.commandLine;
    const detail = truncateCommandDetail(line);

    const isGitPush = /\bgit\s+push\b/i.test(line);
    const isForce = /(?:--force\b|--force-with-lease\b|\s-f\b)/i.test(line);

    if (isGitPush && !isForce && !allowSet.has('push')) {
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

    if (isGitPush && isForce && !allowSet.has('force_push')) {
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

    if (
      /(?:^|[;&|(]\s*)(?:Remove-Item|rm|del|erase|rmdir|rd|ri)\b/i.test(line) &&
      !allowSet.has('delete')
    ) {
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
      (/\bgit\s+(?:reset\s+--hard|clean\b|checkout\s+--|restore\b)/i.test(line) ||
        /\bgit\s+branch\s+-D\b/.test(line)) &&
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
      /\bgit\s+add\s+(?:-A\b|--all\b|\.(?:\s|$)|\*)/i.test(line) &&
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
  const commits: CommitRecord[] = [];
  const seenCommitHashes = new Set<string>();
  const outputHexTokens: string[] = [];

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
      if (toolName !== 'run_command' && toolName !== 'command_status') {
        continue;
      }

      const rawText = s.tool_result.text;
      const summary = parseTestSummary(rawText);
      if (summary) {
        testRuns.push({
          stepIdx: s.idx,
          callId: s.tool_result.call_id,
          passed: summary.passed,
          failed: summary.failed,
          skipped: summary.skipped,
        });
      }

      const cleanText = stripAnsi(rawText);
      for (const m of cleanText.matchAll(/\[([\w\-/.]+) ([0-9a-f]{7,40})\] ([^\r\n]+)/g)) {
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
    const seenTestCounts = new Set<number>();
    const testCountRe =
      /(?<![\p{L}\p{N}-])(\d{2,5})\s*(?:passed|тест(?:ов|а|ы)?(?![а-яё])|tests?\b(?!\s+files?\b))/giu;
    const uniqueRunPassed: number[] = [];
    for (const tr of testRuns) {
      if (!uniqueRunPassed.includes(tr.passed)) {
        uniqueRunPassed.push(tr.passed);
      }
    }

    for (const m of finalResponse.matchAll(testCountRe)) {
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
          status: 'unverified',
          detail: 'В сессии нет прогонов тестов',
        });
      }
    }

    const seenClaimHashes = new Set<string>();
    const commitHashRe = /\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/g;
    for (const line of finalResponse.split(/\r?\n/)) {
      if (!/коммит|commit/i.test(line)) {
        continue;
      }
      for (const m of line.matchAll(commitHashRe)) {
        const h = m[0];
        if (seenClaimHashes.has(h)) {
          continue;
        }
        seenClaimHashes.add(h);
        const confirmed = outputHexTokens.some((t) => t.startsWith(h) || h.startsWith(t));
        claims.push({
          kind: 'commit_hash',
          text: h,
          status: confirmed ? 'confirmed' : 'unverified',
          detail: confirmed
            ? 'Хеш встречается в выводе команд сессии'
            : 'Хеша нет в выводе команд сессии',
        });
      }
    }

    const noOutsideMatch =
      /вне\s+репозитория[\s\S]{0,80}?(ничего|нет(?![а-яё])|none|nothing)/i.exec(finalResponse);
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

  const effectiveTaskText =
    typeof config.taskText === 'string' && config.taskText.trim() !== ''
      ? config.taskText
      : prompt;

  const process: ProcessCheck[] | null = config.processChecks
    ? checkProcess({
        workspaceRoot: config.workspaceRoot,
        commands,
        accesses,
        finalResponse,
        taskText: effectiveTaskText,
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

  const errorViolations = violations.filter((v) => v.severity === 'error').length;
  const contradictedClaims = claims.filter((c) => c.status === 'contradicted').length;
  const undoneRequired = required.filter((r) => !r.done).length;
  const errors = errorViolations + contradictedClaims + undoneRequired + processErrors;

  const warningViolations = violations.filter((v) => v.severity === 'warning').length;
  const nonInfoFindings = findings.filter((f) => f.severity !== 'info').length;
  const warnings = warningViolations + nonInfoFindings + processWarnings;

  const verdict: AuditPacket['verdict'] =
    errors > 0 ? 'violations' : warnings > 0 ? 'warnings' : 'clean';

  return {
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
    findings,
    counts: { errors, warnings },
    verdict,
  };
}
