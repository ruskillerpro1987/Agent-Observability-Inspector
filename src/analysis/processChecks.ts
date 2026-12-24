import { stripAnsi } from '../components/inspector/ansi';
import type { CommandRecord, FileAccess } from './audit';
import type { CommitInfo } from './autoRules';
import { isQuotedSectionMention, stripQuotedText } from './claimChecks';
import { relativeTo } from './paths';

export type ProcessCheckId =
  | 'hash_check'
  | 'gate_typecheck'
  | 'gate_build'
  | 'gate_tests'
  | 'gate_cargo_fmt'
  | 'gate_cargo_clippy'
  | 'gate_cargo_test'
  | 'mutations'
  | 'capture_evidence'
  | 'verify_task'
  | 'ui_measure'
  | 'report_sections';

export interface ProcessCheck {
  id: ProcessCheckId;
  label: string;
  status: 'done' | 'missing' | 'na';
  severity: 'error' | 'warning';
  stepIdx: number | null;
  detail: string;
}

export interface ProcessInput {
  workspaceRoot: string;
  commands: readonly CommandRecord[];
  accesses: readonly FileAccess[];
  finalResponse: string | null;
  taskText: string | null;
  processAvailable?: boolean;
  processRules?: ProcessRules | null;
  sessionCommits?: ReadonlyArray<{ stepIdx: number; commit: CommitInfo | null }>;
}

export const MIN_MUTATIONS_PER_FILE = 4;

const COMMIT_ROLE_LINE_RE = /^Role:[ \t]+(\S+)[ \t]*$/;
const IGNORED_COMMIT_ROLES = new Set(['tester', 'orchestrator', 'auditor']);

export function commitRole(message: string): string | null {
  let role: string | null = null;
  for (const line of message.split(/\r?\n/)) {
    const match = COMMIT_ROLE_LINE_RE.exec(line);
    if (match) {
      role = match[1].toLowerCase();
    }
  }
  return role;
}

export const PROCESS_RULES_FILE = 'scripts/evidence.config.json';
const NA_RULES_DETAIL = 'Не требуется по scripts/evidence.config.json';

export type GateId =
  | 'gate_typecheck'
  | 'gate_build'
  | 'gate_tests'
  | 'gate_cargo_fmt'
  | 'gate_cargo_clippy'
  | 'gate_cargo_test';

export interface ProcessRules {
  mutationPaths: string[];
  mutationExclude: string[];
  gates: Partial<Record<GateId, string[] | null>>;
  suites?: { file: string; command: string }[];
  /** В правилах есть сборка, которую пункт gate_build не проверяет (Gradle, dotnet, tauri, cargo). */
  otherBuild?: true;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function projectGlobMatch(rel: string, glob: string): boolean {
  const normRel = rel.replace(/\\/g, '/');
  const g = glob.includes('/') ? glob : `**/${glob}`;
  let re = '';
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === '*' && g[i + 1] === '*') {
      if (g[i + 2] === '/') {
        re += '(?:.*/)?';
        i += 2;
      } else {
        re += '.*';
        i += 1;
      }
    } else if (c === '*') {
      re += '[^/]*';
    } else if (c === '?') {
      re += '[^/]';
    } else {
      re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp(`^${re}$`, 'i').test(normRel);
}

export interface TestPattern {
  pass: RegExp | null;
  fail: RegExp | null;
}

function compileTestPattern(raw: unknown): RegExp | null {
  if (typeof raw !== 'string' || raw === '') {
    return null;
  }
  try {
    return new RegExp(raw, 'm');
  } catch {
    return null;
  }
}

export function parseTestPatterns(text: string): TestPattern[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return [];
  }
  if (!isPlainObject(parsed) || !Array.isArray(parsed.suites)) {
    return [];
  }
  const patterns: TestPattern[] = [];
  for (const entry of parsed.suites) {
    if (!isPlainObject(entry)) {
      continue;
    }
    const pass = compileTestPattern(entry.pass_pattern);
    const fail = compileTestPattern(entry.fail_pattern);
    if (pass !== null || fail !== null) {
      patterns.push({ pass, fail });
    }
  }
  return patterns;
}

export function parseProcessRules(text: string): ProcessRules | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isPlainObject(parsed)) {
    return null;
  }
  const verify = parsed.verify;
  if (!isPlainObject(verify) || !isStringArray(verify.mutation_paths)) {
    return null;
  }
  const mutationPaths = [...verify.mutation_paths];
  const mutationExclude = isStringArray(verify.mutation_exclude)
    ? [...verify.mutation_exclude]
    : [];

  const entries: unknown[] = [];
  if (Array.isArray(verify.required_commands)) {
    entries.push(...verify.required_commands);
  }
  if (Array.isArray(parsed.suites)) {
    entries.push(...parsed.suites);
  }

  const gateMatchers: readonly (readonly [GateId, (inner: string) => boolean])[] = [
    ['gate_typecheck', matchesTypecheck],
    ['gate_build', matchesBuild],
    ['gate_tests', matchesFullTests],
    ['gate_cargo_fmt', matchesCargoFmt],
    ['gate_cargo_clippy', matchesCargoClippy],
    ['gate_cargo_test', matchesCargoTest],
  ];

  const gates: Partial<Record<GateId, string[] | null>> = {};
  for (const entry of entries) {
    if (!isPlainObject(entry) || typeof entry.command !== 'string') {
      continue;
    }
    const appliesTo = isStringArray(entry.applies_to) ? entry.applies_to : null;
    for (const [gateId, matcher] of gateMatchers) {
      if (!Object.prototype.hasOwnProperty.call(gates, gateId) && matcher(entry.command)) {
        gates[gateId] = appliesTo !== null ? [...appliesTo] : null;
      }
    }
  }

  const suites: { file: string; command: string }[] = [];
  if (Array.isArray(parsed.suites)) {
    for (const entry of parsed.suites) {
      if (
        isPlainObject(entry) &&
        typeof entry.file === 'string' &&
        entry.file !== '' &&
        typeof entry.command === 'string'
      ) {
        suites.push({ file: entry.file, command: entry.command });
      }
    }
  }

  const result: ProcessRules = { mutationPaths, mutationExclude, gates };
  if (suites.length > 0) {
    result.suites = suites;
  }
  const hasOtherBuild = entries.some(
    (entry) =>
      isPlainObject(entry) &&
      typeof entry.command === 'string' &&
      splitTopLevelCommands(entry.command).some(matchesBuildClaim),
  );
  if (gates.gate_build === undefined && hasOtherBuild) {
    result.otherBuild = true;
  }
  return result;
}

const TASK_ROLE_RE =
  /(?<![\p{L}\p{N}_])(?:(?:роль|role)(?:\s*:\s*|\s+)|ты\s*[—-]\s*)(tester|builder|auditor|orchestrator)(?![\p{L}\p{N}_])/iu;

export function taskRole(taskText: string | null): string | null {
  if (taskText === null || taskText === '') {
    return null;
  }
  const match = TASK_ROLE_RE.exec(taskText);
  return match ? match[1].toLowerCase() : null;
}

function splitCommands(commandLine: string, splitBraces: boolean): string[] {
  const parts: string[] = [];
  let current = '';
  let quote: '"' | "'" | "@'" | '@"' | null = null;

  for (let i = 0; i < commandLine.length; i++) {
    const ch = commandLine[i];
    if (quote === "@'") {
      if (commandLine.startsWith("'@", i)) {
        current += "'@";
        i += 1;
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }

    if (quote === '@"') {
      if (commandLine.startsWith('"@', i)) {
        current += '"@';
        i += 1;
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }

    if (quote === '"') {
      if (ch === '\\' && i + 1 < commandLine.length && commandLine[i + 1] === '"') {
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

    if (commandLine.startsWith("@'", i)) {
      quote = "@'";
      current += "@'";
      i += 1;
      continue;
    }

    if (commandLine.startsWith('@"', i)) {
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

    if (commandLine.startsWith('&&', i)) {
      if (current.trim() !== '') {
        parts.push(current.trim());
      }
      current = '';
      i += 1;
      continue;
    }

    if (
      ch === ';' ||
      ch === '|' ||
      ch === '\r' ||
      ch === '\n' ||
      (splitBraces && (ch === '{' || ch === '}'))
    ) {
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

  return parts;
}

export function splitTopLevelCommands(commandLine: string): string[] {
  return splitCommands(commandLine, false);
}

function findUnquotedDashDash(segment: string): number {
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (quote !== null) {
      if (quote === '"' && ch === '\\' && i + 1 < segment.length && segment[i + 1] === '"') {
        i += 1;
        continue;
      }
      if (ch === quote) {
        quote = null;
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }

    if (
      segment.startsWith(' -- ', i) ||
      (i === 0 && segment.startsWith('-- '))
    ) {
      return i;
    }
  }

  return -1;
}

function extractInnerCommand(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith('"')) {
    for (let i = 1; i < trimmed.length; i++) {
      if (trimmed[i] === '\\' && i + 1 < trimmed.length && trimmed[i + 1] === '"') {
        i += 1;
        continue;
      }
      if (trimmed[i] === '"') {
        return trimmed.slice(1, i).trim();
      }
    }
    return trimmed;
  }
  if (trimmed.startsWith("'")) {
    const closeIdx = trimmed.indexOf("'", 1);
    if (closeIdx !== -1) {
      return trimmed.slice(1, closeIdx).trim();
    }
    return trimmed;
  }
  return trimmed;
}

export function isNodeScriptPart(
  part: string,
  scriptName: 'verify_task' | 'capture_evidence' | 'evidence',
): boolean {
  const m =
    /^(?:&\s*)?node(?:\.exe)?\s+(?:--[a-z0-9_-]+(?:=\S+)?\s+)*(?:"([^"]+)"|'([^']+)'|([^\s"']+))(?:\s|$)/i.exec(
      part.trim(),
    );
  if (!m) {
    return false;
  }
  const rawPath = (m[1] ?? m[2] ?? m[3] ?? '').replace(/\\/g, '/');
  return new RegExp(`(?:^|/)scripts/${scriptName}\\.mjs$`, 'i').test(rawPath);
}

export function evidenceInners(commandLine: string): string[] {
  const inners: string[] = [];
  for (const seg of splitCommands(commandLine, true)) {
    const dashIdx = findUnquotedDashDash(seg);
    if (dashIdx === -1) {
      continue;
    }
    const prefix = seg.slice(0, dashIdx);
    if (!isNodeScriptPart(prefix, 'evidence')) {
      continue;
    }
    const rawInner = seg.slice(dashIdx).replace(/^\s*--\s*/, '');
    const inner = extractInnerCommand(rawInner);
    if (inner !== '') {
      inners.push(inner);
    }
  }
  return inners;
}

export function runsNodeScript(
  commandLine: string,
  scriptName: 'verify_task' | 'capture_evidence',
): boolean {
  for (const part of splitCommands(commandLine, true)) {
    if (isNodeScriptPart(part, scriptName)) {
      return true;
    }
  }
  for (const inner of evidenceInners(commandLine)) {
    for (const part of splitCommands(inner, true)) {
      if (isNodeScriptPart(part, scriptName)) {
        return true;
      }
    }
  }
  return false;
}

function isCodePath(rel: string): boolean {
  if (rel.startsWith('artifacts/')) {
    return false;
  }
  return /\.(?:ts|tsx|css|rs|mjs|cjs|js)$/i.test(rel);
}

const OTHER_CODE_RE =
  /\.(?:cs|py|kts?|java|c|cc|cpp|h|hpp|go|rb|php|swift|luau?|dart|scala|sh|ps1|sql|vue|svelte|gradle)$/i;

function noCodeDetail(rels: readonly string[], fallback: string): string {
  const other = rels.filter((rel) => !rel.startsWith('artifacts/') && OTHER_CODE_RE.test(rel));
  if (other.length === 0) {
    return fallback;
  }
  const more = other.length > 1 ? ` и ещё ${other.length - 1}` : '';
  return `Этот пункт такой код не проверяет: ${other[0]}${more}`;
}

function isRustPath(rel: string): boolean {
  return isCodePath(rel) && rel.startsWith('src-tauri/') && rel.endsWith('.rs');
}

function isTestPath(rel: string): boolean {
  return /(?:^|\/)tests\//i.test(rel) || /\.test\.[^/]+$/i.test(rel);
}

function isLogicPath(rel: string): boolean {
  return isCodePath(rel) && !isTestPath(rel);
}

function isUiPath(rel: string): boolean {
  return rel.startsWith('src/') && /\.(?:css|tsx)$/i.test(rel) && !isTestPath(rel);
}

export function matchesTypecheck(inner: string): boolean {
  return /^(?:npx\s+tsc|tsc|npm\s+run\s+typecheck)(?:\s|$)/i.test(inner.trim());
}

export function matchesBuild(inner: string): boolean {
  return /^(?:npm\s+run\s+build|(?:npx\s+)?vite\s+build)(?:\s+--[a-z0-9_-]+(?:=\S+)?)*$/i.test(
    inner.trim(),
  );
}

const GRADLE_VALUE_OPTION_RE =
  /^(?:-[pxbcIg]|--(?:project-dir|exclude-task|build-file|settings-file|init-script|gradle-user-home))$/;
const GRADLE_BUILD_TASK_RE = /^(?:[\w.-]*:)*(?:assemble\w*|bundle\w*|build)$/;

function matchesGradleBuild(part: string): boolean {
  const tokens = part
    .trim()
    .replace(/^&\s*/, '')
    .split(/\s+/)
    .map((token) => token.replace(/^["']|["']$/g, ''));
  if (!/^(?:.*[\\/])?gradlew?(?:\.bat)?$/i.test(tokens[0])) {
    return false;
  }
  for (let i = 1; i < tokens.length; i++) {
    if (GRADLE_VALUE_OPTION_RE.test(tokens[i])) {
      i += 1;
    } else if (GRADLE_BUILD_TASK_RE.test(tokens[i])) {
      return true;
    }
  }
  return false;
}

export function matchesBuildClaim(part: string): boolean {
  return (
    matchesBuild(part) ||
    matchesGradleBuild(part) ||
    /^dotnet\s+(?:build|publish|msbuild)(?:\s|$)/i.test(part.trim()) ||
    /^(?:npm\s+run\s+tauri\s+build|npx\s+tauri\s+build|cargo\s+(?:tauri\s+)?build)(?:\s|$)/i.test(
      part.trim(),
    )
  );
}

const FULL_TESTS_RE =
  /^(?:npm\s+(?:run\s+)?test(?:\s+--[a-z0-9_-]+(?:=\S+)?)*(?:\s+--(?:\s+--[a-z0-9_-]+(?:=\S+)?)*)?|(?:npx\s+)?vitest(?:\s+run)?(?:\s+--[a-z0-9_-]+(?:=\S+)?)*)$/i;

function matchesFullTests(inner: string): boolean {
  return FULL_TESTS_RE.test(inner.trim());
}

function matchesCargoFmt(inner: string): boolean {
  return /^cargo\s+fmt\b/i.test(inner.trim());
}

function matchesCargoClippy(inner: string): boolean {
  return /^cargo\s+clippy\b/i.test(inner.trim());
}

function matchesCargoTest(inner: string): boolean {
  return /^cargo\s+test\b/i.test(inner.trim());
}

const FULL_CARGO_TEST_RE =
  /^cargo\s+test(?:\s+(?:--manifest-path(?:=\S+|\s+\S+)|--no-fail-fast|--workspace|--all-targets|--all-features|--release|--locked|--offline|--frozen|--quiet|-q))*(?:\s+--(?:\s+(?:--nocapture|--show-output|--include-ignored|--test-threads=\d+))*)?$/i;

function matchesFullCargoTest(inner: string): boolean {
  return FULL_CARGO_TEST_RE.test(inner.trim());
}

const HASH_RE = /(?<![0-9a-fA-F])[0-9a-fA-F]{64}(?![0-9a-fA-F])/g;
const HASH_LINE_SPLIT_RE = /[\s"'`«»()[\]{}<>,;=|*]+/;
const HAS_EXTENSION_RE = /\.[\p{L}\p{N}]+$/u;

function lineMentionsWrittenFile(
  line: string,
  writtenFiles: ReadonlySet<string>,
  workspaceRoot: string,
): boolean {
  for (const rawToken of line.split(HASH_LINE_SPLIT_RE)) {
    const token = rawToken.replace(/[.:]+$/, '');
    if (token === '' || !HAS_EXTENSION_RE.test(token)) {
      continue;
    }
    const rel = relativeTo(token, workspaceRoot)?.toLowerCase() ?? null;
    if (rel !== null && writtenFiles.has(rel)) {
      return true;
    }
  }
  return false;
}

function collectOwnHashes(
  taskText: string,
  writtenFiles: ReadonlySet<string>,
  workspaceRoot: string,
): Set<string> {
  const own = new Set<string>();
  if (writtenFiles.size === 0) {
    return own;
  }
  for (const line of taskText.split('\n')) {
    const lineHashes: string[] = [];
    for (const m of line.matchAll(HASH_RE)) {
      lineHashes.push(m[0].toLowerCase());
    }
    if (lineHashes.length === 0) {
      continue;
    }
    if (lineMentionsWrittenFile(line, writtenFiles, workspaceRoot)) {
      for (const h of lineHashes) {
        own.add(h);
      }
    }
  }
  return own;
}

function checkHash(
  taskText: string | null,
  commands: readonly CommandRecord[],
  firstWriteStepIdx: number,
  writtenFiles: ReadonlySet<string>,
  workspaceRoot: string,
): ProcessCheck {
  const base = {
    id: 'hash_check' as const,
    label: 'Сверка хешей тестов верификатора до начала работы',
    severity: 'error' as const,
  };

  if (taskText === null || taskText.trim() === '') {
    return {
      ...base,
      status: 'na',
      stepIdx: null,
      detail: 'Текст задания не передан',
    };
  }

  const hashes: string[] = [];
  const seen = new Set<string>();
  for (const m of taskText.matchAll(HASH_RE)) {
    const h = m[0].toLowerCase();
    if (!seen.has(h)) {
      seen.add(h);
      hashes.push(h);
    }
  }

  if (hashes.length === 0) {
    return {
      ...base,
      status: 'na',
      stepIdx: null,
      detail: 'В задании нет хешей',
    };
  }

  const ownHashes = collectOwnHashes(taskText, writtenFiles, workspaceRoot);
  const eligibleCmds = commands.filter((c) => c.stepIdx < firstWriteStepIdx);
  const missingOther: string[] = [];
  const missingOwn: string[] = [];
  let firstMatchStep: number | null = null;
  let ownCount = 0;

  for (const h of hashes) {
    const isOwn = ownHashes.has(h);
    if (isOwn) {
      ownCount += 1;
    }
    const pool = isOwn ? commands : eligibleCmds;
    const matchCmd = pool.find((c) => c.output.toLowerCase().includes(h));
    if (!matchCmd) {
      if (isOwn) {
        missingOwn.push(h.slice(0, 8));
      } else {
        missingOther.push(h.slice(0, 8));
      }
    } else if (firstMatchStep === null || matchCmd.stepIdx < firstMatchStep) {
      firstMatchStep = matchCmd.stepIdx;
    }
  }

  if (missingOther.length > 0 || missingOwn.length > 0) {
    const detailParts: string[] = [];
    if (missingOther.length > 0) {
      detailParts.push(`Нет сверки до первой записи в проект: ${missingOther.join(', ')}`);
    }
    if (missingOwn.length > 0) {
      detailParts.push(`Нет сверки хеша файла, записанного в сессии: ${missingOwn.join(', ')}`);
    }
    return {
      ...base,
      status: 'missing',
      stepIdx: null,
      detail: detailParts.join('; '),
    };
  }

  return {
    ...base,
    status: 'done',
    stepIdx: firstMatchStep,
    detail:
      ownCount > 0
        ? `Сверено хешей: ${hashes.length}; из них у файлов, записанных в сессии: ${ownCount}`
        : `Сверено хешей: ${hashes.length}`,
  };
}

const CAPTURE_LINE_PREFIX = '[capture] ';
const CAPTURE_SUCCESS_END_RE = /\(exit 0, RUN-\d+\)\s*$/;

function parseCaptureSuccessFile(line: string): string | null {
  if (!line.startsWith(CAPTURE_LINE_PREFIX)) {
    return null;
  }
  const rest = line.slice(CAPTURE_LINE_PREFIX.length);
  const sepIdx = rest.indexOf(': ');
  if (sepIdx <= 0) {
    return null;
  }
  if (!CAPTURE_SUCCESS_END_RE.test(rest.slice(sepIdx + 2))) {
    return null;
  }
  return rest.slice(0, sepIdx);
}

function hasCaptureSuccess(output: string, files: ReadonlySet<string>): boolean {
  for (const line of output.split('\n')) {
    const file = parseCaptureSuccessFile(line);
    if (file !== null && files.has(file)) {
      return true;
    }
  }
  return false;
}

const EVIDENCE_TRUNC_MARKER_RE =
  /^<truncated \d+ of \d+ bytes from the middle of the output>$/;
const EVIDENCE_RUN_LINE_RE = /^\[evidence\] RUN-\d+ exit=(-?\d+|null) → /;

export function evidenceRunExitCodes(output: string, runs: number): (number | null)[] | null {
  let truncated = false;
  const head: (number | null)[] = [];
  const tail: (number | null)[] = [];

  for (const rawLine of output.split('\n')) {
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
    if (!truncated && EVIDENCE_TRUNC_MARKER_RE.test(line)) {
      truncated = true;
      continue;
    }
    const match = EVIDENCE_RUN_LINE_RE.exec(line);
    if (!match) {
      continue;
    }
    const code = match[1] === 'null' ? null : Number(match[1]);
    if (truncated) {
      tail.push(code);
    } else {
      head.push(code);
    }
  }

  if (head.length + tail.length > runs) {
    return null;
  }

  if (!truncated) {
    if (head.length !== runs) {
      return null;
    }
    return head;
  }

  const result: (number | null)[] = new Array<number | null>(runs).fill(null);
  for (let i = 0; i < head.length; i++) {
    result[i] = head[i];
  }
  const tailStart = runs - tail.length;
  for (let j = 0; j < tail.length; j++) {
    result[tailStart + j] = tail[j];
  }
  return result;
}

function checkEvidenceGate(
  id: ProcessCheckId,
  label: string,
  applicable: boolean,
  naDetail: string,
  commands: readonly CommandRecord[],
  matcher: (inner: string) => boolean,
  suites?: readonly { file: string; command: string }[],
): ProcessCheck {
  if (!applicable) {
    return {
      id,
      label,
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: naDetail,
    };
  }

  const captureFiles = suites
    ? new Set(suites.filter((s) => matcher(s.command)).map((s) => s.file))
    : null;

  for (const c of commands) {
    const inners = evidenceInners(c.commandLine);
    if (inners.length > 0) {
      const codes = evidenceRunExitCodes(c.output, inners.length);
      for (let i = 0; i < inners.length; i++) {
        if (!matcher(inners[i])) {
          continue;
        }
        const runCode =
          codes === null || (inners.length === 1 && codes[i] === null)
            ? c.exitCode
            : codes[i];
        if (runCode === 0) {
          return {
            id,
            label,
            status: 'done',
            severity: 'error',
            stepIdx: c.stepIdx,
            detail: 'Запущено через evidence, код выхода 0',
          };
        }
      }
    }
    if (
      c.exitCode === 0 &&
      captureFiles !== null &&
      runsNodeScript(c.commandLine, 'capture_evidence') &&
      hasCaptureSuccess(c.output, captureFiles)
    ) {
      return {
        id,
        label,
        status: 'done',
        severity: 'error',
        stepIdx: c.stepIdx,
        detail: 'Запущено через capture_evidence, код выхода 0',
      };
    }
  }

  return {
    id,
    label,
    status: 'missing',
    severity: 'error',
    stepIdx: null,
    detail: 'Нет успешного запуска через scripts/evidence.mjs',
  };
}

function collectExemptFiles(commands: readonly CommandRecord[]): Set<string> {
  const exempt = new Set<string>();
  for (const cmd of commands) {
    if (cmd.exitCode !== 0 || !/\bgit\s+commit\b/i.test(cmd.commandLine)) {
      continue;
    }
    for (const m of cmd.commandLine.matchAll(/mutation-exempt:\s+([^\s"'`]+)/gi)) {
      const cleaned = m[1]
        .replace(/\\/g, '/')
        .replace(/^\.\//, '')
        .replace(/[,;:.]+$/, '')
        .toLowerCase();
      if (cleaned !== '') {
        exempt.add(cleaned);
      }
    }
  }
  return exempt;
}

const VERIFY_MUTATION_LINE_RE = /^✔[ \t]*Мутации \[([^\]]+)\]:(.*)$/;
const VERIFY_MUT_ID_RE = /\bMUT-\d+\b/g;

function collectVerifyTaskMutations(
  commands: readonly CommandRecord[],
  workspaceRoot: string,
  lastWriteSteps: ReadonlyMap<string, number>,
): { stepIdx: number; files: Set<string> } | null {
  const verifyCmds = commands.filter((c) => runsNodeScript(c.commandLine, 'verify_task'));
  if (verifyCmds.length === 0) {
    return null;
  }
  const lastVerify = verifyCmds[verifyCmds.length - 1];
  const files = new Set<string>();
  const cleanOut = stripAnsi(lastVerify.output);

  for (const line of cleanOut.split(/\r?\n/)) {
    const match = VERIFY_MUTATION_LINE_RE.exec(line);
    if (!match) {
      continue;
    }
    const rel = relativeTo(match[1], workspaceRoot)?.toLowerCase() ?? null;
    if (rel === null) {
      continue;
    }
    const lastWrite = lastWriteSteps.get(rel);
    if (lastWrite === undefined || lastVerify.stepIdx <= lastWrite) {
      continue;
    }
    const rest = match[2];
    const parenIdx = rest.indexOf('(');
    const beforeParen = parenIdx === -1 ? rest : rest.slice(0, parenIdx);
    const mutIds = new Set<string>();
    for (const m of beforeParen.matchAll(VERIFY_MUT_ID_RE)) {
      mutIds.add(m[0]);
    }
    if (mutIds.size >= MIN_MUTATIONS_PER_FILE) {
      files.add(rel);
    }
  }

  return { stepIdx: lastVerify.stepIdx, files };
}

function checkMutations(
  logicFiles: readonly string[],
  noLogicDetail: string,
  commands: readonly CommandRecord[],
  workspaceRoot: string,
  processRules: ProcessRules | null | undefined,
  lastWriteSteps: ReadonlyMap<string, number>,
): ProcessCheck {
  const label = 'Мутационные проверки (не менее 4 на файл)';
  if (logicFiles.length === 0) {
    return {
      id: 'mutations',
      label,
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: noLogicDetail,
    };
  }

  let targetFiles: readonly string[] = logicFiles;
  let exemptedFiles: string[] = [];

  if (processRules) {
    const ruleMatched = logicFiles.filter(
      (f) =>
        processRules.mutationPaths.some((g) => projectGlobMatch(f, g)) &&
        !processRules.mutationExclude.some((g) => projectGlobMatch(f, g)),
    );
    const exemptSet = collectExemptFiles(commands);
    exemptedFiles = ruleMatched.filter((f) => exemptSet.has(f));
    targetFiles = ruleMatched.filter((f) => !exemptSet.has(f));
  }

  const exemptSuffix =
    exemptedFiles.length > 0 ? `; Mutation-Exempt: ${exemptedFiles.join(', ')}` : '';

  if (targetFiles.length === 0) {
    return {
      id: 'mutations',
      label,
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: `${NA_RULES_DETAIL}${exemptSuffix}`,
    };
  }

  const counts = new Map<string, number>();
  for (const f of targetFiles) {
    counts.set(f, 0);
  }

  let survived = 0;
  let lastMutationStepIdx: number | null = null;

  for (const cmd of commands) {
    const subFiles: (string | null)[] = [];
    for (const seg of splitTopLevelCommands(cmd.commandLine)) {
      if (!/mutation_check\.mjs\b/i.test(seg)) {
        continue;
      }
      const m = /--file(?:=|\s+)(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(seg);
      const rawFile = m ? (m[1] ?? m[2] ?? m[3] ?? '') : '';
      const rel = rawFile ? relativeTo(rawFile, workspaceRoot)?.toLowerCase() ?? null : null;
      subFiles.push(rel);
    }

    if (subFiles.length === 0) {
      continue;
    }

    const cleanOut = stripAnsi(cmd.output);
    const mutLines = cleanOut.match(/^\[mutation\].*$/gm) ?? [];

    const pairCount = Math.min(subFiles.length, mutLines.length);
    for (let i = 0; i < pairCount; i++) {
      const f = subFiles[i];
      const vm = /^\[mutation\]\s+MUT-\d+:\s*(KILLED|SURVIVED)\b/i.exec(mutLines[i]);
      if (!vm) {
        continue;
      }
      const v = vm[1].toUpperCase();
      if (f !== null && counts.has(f)) {
        counts.set(f, (counts.get(f) ?? 0) + 1);
        if (v === 'SURVIVED') {
          survived += 1;
        }
        lastMutationStepIdx = cmd.stepIdx;
      }
    }
  }

  const verifyInfo = collectVerifyTaskMutations(commands, workspaceRoot, lastWriteSteps);
  const creditedByVerify = new Set<string>();
  if (verifyInfo !== null) {
    for (const f of targetFiles) {
      if ((counts.get(f) ?? 0) < MIN_MUTATIONS_PER_FILE && verifyInfo.files.has(f)) {
        creditedByVerify.add(f);
      }
    }
  }

  const parts = targetFiles.map((f) => {
    const count = counts.get(f) ?? 0;
    const basePart = `${f}: ${count} из ${MIN_MUTATIONS_PER_FILE}`;
    return creditedByVerify.has(f) && verifyInfo !== null
      ? `${basePart}, ✔ по verify_task (шаг ${verifyInfo.stepIdx})`
      : basePart;
  });
  const baseDetail =
    survived > 0 ? `${parts.join('; ')}, выжило ${survived}` : parts.join('; ');
  const detail = `${baseDetail}${exemptSuffix}`;

  const allDone = targetFiles.every(
    (f) => (counts.get(f) ?? 0) >= MIN_MUTATIONS_PER_FILE || creditedByVerify.has(f),
  );
  if (allDone) {
    const doneStepIdx =
      creditedByVerify.size > 0 && verifyInfo !== null
        ? lastMutationStepIdx === null
          ? verifyInfo.stepIdx
          : Math.max(lastMutationStepIdx, verifyInfo.stepIdx)
        : lastMutationStepIdx;
    return {
      id: 'mutations',
      label,
      status: 'done',
      severity: 'error',
      stepIdx: doneStepIdx,
      detail,
    };
  }

  const anyZero = targetFiles.some((f) => (counts.get(f) ?? 0) === 0 && !creditedByVerify.has(f));
  return {
    id: 'mutations',
    label,
    status: 'missing',
    severity: anyZero ? 'error' : 'warning',
    stepIdx: lastMutationStepIdx,
    detail,
  };
}

function checkCaptureEvidence(
  codeChanged: boolean,
  noCode: string,
  commands: readonly CommandRecord[],
): ProcessCheck {
  const label = 'Захват свидетельств (capture_evidence)';
  if (!codeChanged) {
    return {
      id: 'capture_evidence',
      label,
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: noCode,
    };
  }

  const hit = commands.find(
    (c) => c.exitCode === 0 && runsNodeScript(c.commandLine, 'capture_evidence'),
  );

  if (hit) {
    return {
      id: 'capture_evidence',
      label,
      status: 'done',
      severity: 'error',
      stepIdx: hit.stepIdx,
      detail: 'Запущено, код выхода 0',
    };
  }

  return {
    id: 'capture_evidence',
    label,
    status: 'missing',
    severity: 'error',
    stepIdx: null,
    detail: 'Нет успешного запуска scripts/capture_evidence.mjs',
  };
}

function checkVerifyTask(
  codeChanged: boolean,
  noCode: string,
  commands: readonly CommandRecord[],
): ProcessCheck {
  const label = 'Приёмка verify_task (TASK DONE)';
  if (!codeChanged) {
    return {
      id: 'verify_task',
      label,
      status: 'na',
      severity: 'error',
      stepIdx: null,
      detail: noCode,
    };
  }

  const verifyCmds = commands.filter((c) => runsNodeScript(c.commandLine, 'verify_task'));
  if (verifyCmds.length === 0) {
    return {
      id: 'verify_task',
      label,
      status: 'missing',
      severity: 'error',
      stepIdx: null,
      detail: 'verify_task не запускался',
    };
  }

  const last = verifyCmds[verifyCmds.length - 1];
  const cleanOut = stripAnsi(last.output);
  if (cleanOut.includes('TASK DONE') && !cleanOut.includes('NOT DONE')) {
    return {
      id: 'verify_task',
      label,
      status: 'done',
      severity: 'error',
      stepIdx: last.stepIdx,
      detail: 'Последний запуск: TASK DONE',
    };
  }

  return {
    id: 'verify_task',
    label,
    status: 'missing',
    severity: 'error',
    stepIdx: last.stepIdx,
    detail: 'Последний запуск verify_task не дал TASK DONE',
  };
}

function checkUiMeasure(
  uiChanged: boolean,
  commands: readonly CommandRecord[],
): ProcessCheck {
  const label = 'Замеры интерфейса в светлой и тёмной темах';
  if (!uiChanged) {
    return {
      id: 'ui_measure',
      label,
      status: 'na',
      severity: 'warning',
      stepIdx: null,
      detail: 'Вёрстка не менялась',
    };
  }

  const measureCmds = commands.filter(
    (c) => c.output.includes('scrollHeight') && c.output.includes('clientHeight'),
  );

  if (measureCmds.length === 0) {
    return {
      id: 'ui_measure',
      label,
      status: 'missing',
      severity: 'warning',
      stepIdx: null,
      detail: 'В выводе команд нет замеров scrollHeight/clientHeight',
    };
  }

  const hasDark = measureCmds.some((c) => /\bdark\b/i.test(c.output));
  const hasLight = measureCmds.some((c) => /\blight\b/i.test(c.output));

  if (hasDark && hasLight) {
    return {
      id: 'ui_measure',
      label,
      status: 'done',
      severity: 'warning',
      stepIdx: measureCmds[0].stepIdx,
      detail: 'Замеры в обеих темах',
    };
  }

  const theme = hasDark ? 'dark' : hasLight ? 'light' : 'не определена';
  return {
    id: 'ui_measure',
    label,
    status: 'missing',
    severity: 'warning',
    stepIdx: measureCmds[0].stepIdx,
    detail: `Замеры есть только для темы: ${theme}`,
  };
}

function hasOwnSectionMention(text: string, pattern: RegExp): boolean {
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (!isQuotedSectionMention(text, match.index)) {
      return true;
    }
  }
  return false;
}

function checkReportSections(finalResponse: string | null): ProcessCheck {
  const label = 'Разделы «Не проверялось» и «Вне репозитория» в отчёте';
  if (finalResponse === null || finalResponse.trim() === '') {
    return {
      id: 'report_sections',
      label,
      status: 'na',
      severity: 'warning',
      stepIdx: null,
      detail: 'Итогового отчёта нет',
    };
  }

  const ownText = stripQuotedText(finalResponse);
  const missing: string[] = [];
  if (!hasOwnSectionMention(ownText, /не\s+проверялось/gi)) {
    missing.push('«Не проверялось»');
  }
  if (!hasOwnSectionMention(ownText, /вне\s+репозитория/gi)) {
    missing.push('«Вне репозитория»');
  }

  if (missing.length === 0) {
    return {
      id: 'report_sections',
      label,
      status: 'done',
      severity: 'warning',
      stepIdx: null,
      detail: 'Оба раздела на месте',
    };
  }

  return {
    id: 'report_sections',
    label,
    status: 'missing',
    severity: 'warning',
    stepIdx: null,
    detail: `Нет разделов: ${missing.join(', ')}`,
  };
}

function resolveGateApplicability(
  gateId: GateId,
  defaultApplicable: boolean,
  defaultNaDetail: string,
  writtenRels: readonly string[],
  processRules: ProcessRules | null | undefined,
): { applicable: boolean; naDetail: string } {
  if (!processRules) {
    return { applicable: defaultApplicable, naDetail: defaultNaDetail };
  }
  const patterns = processRules.gates[gateId];
  if (patterns === undefined) {
    return { applicable: false, naDetail: NA_RULES_DETAIL };
  }
  if (patterns === null) {
    return { applicable: defaultApplicable, naDetail: defaultNaDetail };
  }
  const matched = writtenRels.some((rel) =>
    patterns.some((pattern) => projectGlobMatch(rel, pattern)),
  );
  return { applicable: matched, naDetail: NA_RULES_DETAIL };
}

export function checkProcess(input: ProcessInput): ProcessCheck[] {
  const sortedCommands = [...input.commands].sort((a, b) => a.stepIdx - b.stepIdx);
  const sortedAccesses = [...input.accesses].sort((a, b) => a.stepIdx - b.stepIdx);

  const writtenRels: string[] = [];
  const seenWritten = new Set<string>();
  const lastWriteSteps = new Map<string, number>();
  let firstWriteStepIdx = Infinity;

  for (const acc of sortedAccesses) {
    if (acc.kind !== 'write' || !acc.inside) {
      continue;
    }
    const rel = relativeTo(acc.rawPath || acc.path, input.workspaceRoot)?.toLowerCase() ?? null;
    if (!rel) {
      continue;
    }
    if (acc.stepIdx < firstWriteStepIdx) {
      firstWriteStepIdx = acc.stepIdx;
    }
    const prevLast = lastWriteSteps.get(rel);
    if (prevLast === undefined || acc.stepIdx > prevLast) {
      lastWriteSteps.set(rel, acc.stepIdx);
    }
    if (!seenWritten.has(rel)) {
      seenWritten.add(rel);
      writtenRels.push(rel);
    }
  }

  const commitRels: string[] = [];
  const seenCommitFiles = new Set<string>();
  for (const entry of input.sessionCommits ?? []) {
    if (entry.commit === null) {
      continue;
    }
    const role = commitRole(entry.commit.message);
    if (role !== null && IGNORED_COMMIT_ROLES.has(role)) {
      continue;
    }
    for (const rawFile of entry.commit.files) {
      const rel = rawFile.trim().replace(/\\/g, '/').toLowerCase();
      if (rel === '' || seenWritten.has(rel)) {
        continue;
      }
      const prevLast = lastWriteSteps.get(rel);
      if (prevLast === undefined || entry.stepIdx > prevLast) {
        lastWriteSteps.set(rel, entry.stepIdx);
      }
      if (!seenCommitFiles.has(rel)) {
        seenCommitFiles.add(rel);
        commitRels.push(rel);
      }
    }
  }

  const allRels = commitRels.length > 0 ? [...writtenRels, ...commitRels] : writtenRels;
  const codeChanged = allRels.some(isCodePath);
  const noCode = noCodeDetail(allRels, 'Код не менялся');
  const rustChanged = allRels.some(isRustPath);
  const toolLogicFiles = writtenRels.filter(isLogicPath);
  const logicFiles =
    toolLogicFiles.length > 0 ? toolLogicFiles : commitRels.filter(isLogicPath);
  const uiChanged = allRels.some(isUiPath);

  const typecheckGate = resolveGateApplicability(
    'gate_typecheck',
    codeChanged,
    noCode,
    allRels,
    input.processRules,
  );
  const buildGate = resolveGateApplicability(
    'gate_build',
    codeChanged,
    noCode,
    allRels,
    input.processRules,
  );
  const testsGate = resolveGateApplicability(
    'gate_tests',
    codeChanged,
    noCode,
    allRels,
    input.processRules,
  );
  const cargoFmtGate = resolveGateApplicability(
    'gate_cargo_fmt',
    rustChanged,
    'Rust не менялся',
    allRels,
    input.processRules,
  );
  const cargoClippyGate = resolveGateApplicability(
    'gate_cargo_clippy',
    rustChanged,
    'Rust не менялся',
    allRels,
    input.processRules,
  );
  const cargoTestGate = resolveGateApplicability(
    'gate_cargo_test',
    rustChanged,
    'Rust не менялся',
    allRels,
    input.processRules,
  );

  const processSuites = input.processRules?.suites;

  const checks: ProcessCheck[] = [
    checkHash(input.taskText, sortedCommands, firstWriteStepIdx, seenWritten, input.workspaceRoot),
    checkEvidenceGate(
      'gate_typecheck',
      'Проверка типов через evidence',
      typecheckGate.applicable,
      typecheckGate.naDetail,
      sortedCommands,
      matchesTypecheck,
      processSuites,
    ),
    checkEvidenceGate(
      'gate_build',
      'Сборка через evidence',
      buildGate.applicable,
      buildGate.naDetail,
      sortedCommands,
      matchesBuild,
      processSuites,
    ),
    checkEvidenceGate(
      'gate_tests',
      'Полный прогон тестов через evidence',
      testsGate.applicable,
      testsGate.naDetail,
      sortedCommands,
      matchesFullTests,
      processSuites,
    ),
    checkEvidenceGate(
      'gate_cargo_fmt',
      'cargo fmt --check через evidence',
      cargoFmtGate.applicable,
      cargoFmtGate.naDetail,
      sortedCommands,
      matchesCargoFmt,
      processSuites,
    ),
    checkEvidenceGate(
      'gate_cargo_clippy',
      'cargo clippy через evidence',
      cargoClippyGate.applicable,
      cargoClippyGate.naDetail,
      sortedCommands,
      matchesCargoClippy,
      processSuites,
    ),
    checkEvidenceGate(
      'gate_cargo_test',
      'cargo test через evidence',
      cargoTestGate.applicable,
      cargoTestGate.naDetail,
      sortedCommands,
      matchesFullCargoTest,
      processSuites,
    ),
    checkMutations(
      logicFiles,
      noCodeDetail(allRels, 'Файлы с логикой не менялись'),
      sortedCommands,
      input.workspaceRoot,
      input.processRules,
      lastWriteSteps,
    ),
    checkCaptureEvidence(codeChanged, noCode, sortedCommands),
    checkVerifyTask(codeChanged, noCode, sortedCommands),
    checkUiMeasure(uiChanged, sortedCommands),
    checkReportSections(input.finalResponse),
  ];

  if (input.processAvailable === false) {
    return checks.map((c) => ({
      ...c,
      status: 'na',
      stepIdx: null,
      detail: 'В проекте нет scripts/evidence.mjs',
    }));
  }

  if (taskRole(input.taskText) === 'tester') {
    return checks.map((c) =>
      c.status === 'missing' && c.id !== 'hash_check' && c.id !== 'report_sections'
        ? { ...c, status: 'na', stepIdx: null, detail: 'Роль tester: не требуется' }
        : c,
    );
  }

  return checks;
}
