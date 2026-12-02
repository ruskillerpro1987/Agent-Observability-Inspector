import type { DecodedStep, FileReadRange, ToolResultInfo } from '../types/domain';
import type { Claim, CommandRecord } from './audit';
import { pairCalls } from './callPairing';

export interface LoadedItem {
  text: string;
  raw: string;
  hasExplicitRange: boolean;
  explicitRange: boolean;
  toString(): string;
  valueOf(): string;
  [Symbol.toPrimitive](hint?: string): string;
}

const LOADED_LINE_RE =
  /^[>\s*+-]*(?:\d+[.)]\s*)?(?:(?:\*{1,2}|_{1,2})?[Зз]агружено(?::(?:\*{1,2}|_{1,2})?|(?:\*{1,2}|_{1,2})?:))\s*(.*)$/;

const EXPLICIT_RANGE_RE = /\d+\s*[-–—]\s*\d+|\bстрок|\blines?\b|\bперв/iu;
const EXPLICIT_SECTION_RE = /§|раздел|(?:^|\s)п\.\s*\d|\bsections?\b/iu;
const FOLDER_GLOB_SUFFIX_RE = /[/\\]\*{1,2}$/;
const COMMIT_HASH_OR_RANGE_RE = /^[0-9a-f]{7,40}(?:\.{2,3}[0-9a-f]{7,40})?$/i;

function splitLoadedLine(line: string): string[] {
  const parts: string[] = [];
  let current = '';
  let parenDepth = 0;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '(' || ch === '[' || ch === '{') {
      parenDepth++;
      current += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      parenDepth = Math.max(0, parenDepth - 1);
      current += ch;
    } else if ((ch === ',' || ch === ';') && parenDepth === 0) {
      if (current.trim() !== '') {
        parts.push(current.trim());
      }
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim() !== '') {
    parts.push(current.trim());
  }
  return parts;
}

function cleanLoadedItem(rawItem: string): { text: string; hasExplicitRange: boolean } | null {
  let s = rawItem.trim();
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  s = s.replace(/`/g, '');
  s = s.replace(/[.,;:\s]+$/, '');

  let hasExplicitRange = false;
  const parenMatch = s.match(/\(([^)]+)\)/);
  if (parenMatch) {
    if (EXPLICIT_RANGE_RE.test(parenMatch[1]) || EXPLICIT_SECTION_RE.test(parenMatch[1])) {
      hasExplicitRange = true;
    }
    s = s.replace(/\s*\([^)]*\)/g, '');
  }

  s = s.replace(/[.,;:\s]+$/, '').trim();

  const ruleMatch = s.match(/^rule\[([^\]]+)\]$/i);
  if (ruleMatch) {
    s = ruleMatch[1];
  }

  if (!s) {
    return null;
  }
  if (/^(?:нет|ничего|none|null|nil)$/i.test(s)) {
    return null;
  }
  if (/^[-–—]+$/.test(s)) {
    return null;
  }
  if (/\s/.test(s)) {
    return null;
  }
  if (COMMIT_HASH_OR_RANGE_RE.test(s)) {
    return null;
  }

  return { text: s, hasExplicitRange };
}

function expandLoadedBraceItem(text: string): string[] {
  const openIdx = text.indexOf('{');
  if (openIdx === -1) {
    return [text];
  }
  const closeIdx = text.indexOf('}');
  if (
    closeIdx === -1 ||
    closeIdx < openIdx ||
    text.indexOf('{', openIdx + 1) !== -1 ||
    text.indexOf('}', closeIdx + 1) !== -1
  ) {
    return [text];
  }

  const inner = text.slice(openIdx + 1, closeIdx);
  if (!inner.includes(',')) {
    return [text];
  }

  const prefix = text.slice(0, openIdx);
  const suffix = text.slice(closeIdx + 1);
  const variants = inner.split(',').filter((v) => v !== '');
  if (variants.length === 0) {
    return [text];
  }

  return variants.map((v) => `${prefix}${v}${suffix}`);
}

export function parseLoadedItems(text: string | null | undefined): LoadedItem[] {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const withoutCode = text.replace(/```[\s\S]*?```/g, '');
  let matchedLine: string | null = null;

  for (const rawLine of withoutCode.split(/\r?\n/)) {
    const m = rawLine.match(LOADED_LINE_RE);
    if (m) {
      matchedLine = m[1];
      break;
    }
  }

  if (matchedLine === null) {
    return [];
  }

  const rawParts = splitLoadedLine(matchedLine);
  const seen = new Set<string>();
  const items: LoadedItem[] = [];

  for (const rawPart of rawParts) {
    const cleaned = cleanLoadedItem(rawPart);
    if (!cleaned) {
      continue;
    }
    for (const itemText of expandLoadedBraceItem(cleaned.text)) {
      const key = itemText.toLowerCase();
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);

      items.push({
        text: itemText,
        raw: rawPart,
        hasExplicitRange: cleaned.hasExplicitRange,
        explicitRange: cleaned.hasExplicitRange,
        toString() {
          return this.text;
        },
        valueOf() {
          return this.text;
        },
        [Symbol.toPrimitive]() {
          return this.text;
        },
      });
    }
  }

  return items;
}

export function normalizePathForMatching(raw: string): string {
  let s = raw.replace(/\\/g, '/');
  s = s.replace(/^file:\/\/\/?/i, '');
  s = s.replace(/^\/([a-zA-Z]:)/, '$1');
  s = s.replace(/^\.\//, '');
  return s.toLowerCase();
}

export function matchFile(claimedItemText: string, normalizedFilePath: string): boolean {
  const item = normalizePathForMatching(claimedItemText);
  const file = normalizedFilePath;

  if (item.startsWith('~/')) {
    const rest = item.slice(2);
    if (!rest) {
      return false;
    }
    const homeMatch = file.match(/^[a-z]:\/users\/[^/]+\/(.+)$/);
    if (!homeMatch) {
      return false;
    }
    const tail = homeMatch[1];
    return tail === rest || tail.startsWith(rest + '/');
  }

  if (item.includes('/')) {
    return (
      file === item ||
      file.startsWith(item + '/') ||
      file.endsWith('/' + item) ||
      file.includes('/' + item + '/')
    );
  }

  const fileBasename = file.split('/').pop() || '';
  const hasExtension = /\.[a-z0-9_-]+$/i.test(item);

  if (hasExtension) {
    const itemBasename = item.split('/').pop() || '';
    return fileBasename === itemBasename;
  }

  const fileSegments = file.split('/').filter(Boolean);
  const fileBasenameWithoutExt = fileBasename.replace(/\.[^.]+$/, '');

  return fileSegments.includes(item) || fileBasenameWithoutExt === item;
}

export function isReadFailed(stepStatus: number, result: ToolResultInfo | null): boolean {
  if (!result) {
    return false;
  }
  if (stepStatus === 7 || result.status === 7) {
    return true;
  }
  const text = result.text ?? '';
  if (text.length < 300 && /does not exist|no such file|not found/i.test(text)) {
    return true;
  }
  return false;
}

export interface CoverageResult {
  coveredLines: number;
  totalLines: number;
  percent: number;
  coverage: number;
}

export function computeCoverage(ranges: (FileReadRange | null)[]): CoverageResult | null {
  const validRanges = ranges.filter((r): r is FileReadRange => r !== null && r.total_lines > 0);
  if (validRanges.length === 0) {
    return null;
  }

  const totalLines = Math.max(...validRanges.map((r) => r.total_lines));
  if (totalLines <= 0) {
    return null;
  }

  const intervals = validRanges
    .map((r) => ({ start: r.start_line, end: r.end_line }))
    .sort((a, b) => a.start - b.start);

  const merged: { start: number; end: number }[] = [];
  for (const iv of intervals) {
    if (merged.length === 0) {
      merged.push({ ...iv });
    } else {
      const prev = merged[merged.length - 1];
      if (iv.start <= prev.end + 1) {
        prev.end = Math.max(prev.end, iv.end);
      } else {
        merged.push({ ...iv });
      }
    }
  }

  let coveredLines = 0;
  for (const m of merged) {
    coveredLines += Math.max(0, m.end - m.start + 1);
  }

  const coverage = coveredLines / totalLines;
  const percent = Math.round(coverage * 100);

  return {
    coveredLines,
    totalLines,
    percent,
    coverage,
  };
}

export function isMentionedInCommands(
  itemText: string,
  commands: readonly CommandRecord[],
): boolean {
  const normItem = normalizePathForMatching(itemText);
  const itemBasename = normItem.split('/').pop() || '';
  for (const cmd of commands) {
    const normCmd = cmd.commandLine.replace(/\\/g, '/').toLowerCase();
    if (normCmd.includes(normItem)) {
      return true;
    }
    if (itemBasename && normCmd.includes(itemBasename)) {
      return true;
    }
  }
  return false;
}

const SHOWING_LINES_RE = /^Showing lines ([1-9]\d*)-([1-9]\d*) of ([1-9]\d*)$/;
const PARTIAL_READ_RE =
  /^Partial read \(lines ([1-9]\d*)-([1-9]\d*) of ([1-9]\d*)\)\. Showing bytes (\d+)-(\d+) of (\d+) in this line range/;

interface ByteChunk {
  start: number;
  end: number;
  total: number;
}

interface ParsedReadCoverage {
  startLine: number;
  endLine: number;
  totalLines: number;
  byteChunk: ByteChunk | null;
}

type FileCompleteness = { complete: true } | { complete: false; detail: string };

function parseReadCoverage(toolName: string, result: ToolResultInfo | null): ParsedReadCoverage | null {
  if (!result) {
    return null;
  }
  if (result.file_range && result.file_range.total_lines > 0) {
    return {
      startLine: result.file_range.start_line,
      endLine: result.file_range.end_line,
      totalLines: result.file_range.total_lines,
      byteChunk: null,
    };
  }
  if (toolName !== 'read_file') {
    return null;
  }

  const text = result.text ?? '';
  const lines = text.split('\n');
  const hasTimestampPrefix =
    lines.length > 2 &&
    lines[0].startsWith('Created At: ') &&
    lines[1].startsWith('Completed At: ');
  const header = hasTimestampPrefix ? lines[2] : lines[0];

  const showingMatch = header.match(SHOWING_LINES_RE);
  if (showingMatch) {
    return {
      startLine: Number(showingMatch[1]),
      endLine: Number(showingMatch[2]),
      totalLines: Number(showingMatch[3]),
      byteChunk: null,
    };
  }

  const partialMatch = header.match(PARTIAL_READ_RE);
  if (partialMatch) {
    return {
      startLine: Number(partialMatch[1]),
      endLine: Number(partialMatch[2]),
      totalLines: Number(partialMatch[3]),
      byteChunk: {
        start: Number(partialMatch[4]),
        end: Number(partialMatch[5]),
        total: Number(partialMatch[6]),
      },
    };
  }

  return null;
}

function evaluateFileReadCompleteness(reads: readonly ReadEntry[]): FileCompleteness | null {
  const okReads = reads.filter((r) => !r.failed);
  if (okReads.length === 0 || okReads.some((r) => r.parsedCoverage === null)) {
    return null;
  }

  const groupsByTotal = new Map<number, { totalLines: number; items: ParsedReadCoverage[] }>();
  for (const r of okReads) {
    const cov = r.parsedCoverage!;
    const groupKey = cov.totalLines;
    let group = groupsByTotal.get(groupKey);
    if (!group) {
      group = { totalLines: cov.totalLines, items: [] };
      groupsByTotal.set(groupKey, group);
    }
    group.items.push(cov);
  }

  interface IncompleteByteGroup {
    startLine: number;
    endLine: number;
    reached: number;
    totalBytes: number;
  }

  interface GroupSummary {
    totalLines: number;
    coveredLines: number;
    merged: { start: number; end: number }[];
    incomplete: IncompleteByteGroup[];
  }

  const summaries: GroupSummary[] = [];

  for (const group of groupsByTotal.values()) {
    const { totalLines, items } = group;
    const credited: { start: number; end: number }[] = [];
    const byteGroups = new Map<
      string,
      {
        startLine: number;
        endLine: number;
        totalBytes: number;
        chunks: { start: number; end: number }[];
      }
    >();

    for (const cov of items) {
      if (cov.byteChunk === null) {
        credited.push({ start: cov.startLine, end: cov.endLine });
      } else {
        const key = `${cov.startLine}:${cov.endLine}:${cov.byteChunk.total}`;
        let bg = byteGroups.get(key);
        if (!bg) {
          bg = {
            startLine: cov.startLine,
            endLine: cov.endLine,
            totalBytes: cov.byteChunk.total,
            chunks: [],
          };
          byteGroups.set(key, bg);
        }
        bg.chunks.push({ start: cov.byteChunk.start, end: cov.byteChunk.end });
      }
    }

    const incomplete: IncompleteByteGroup[] = [];
    for (const bg of byteGroups.values()) {
      const sortedChunks = [...bg.chunks].sort((a, b) => a.start - b.start);
      let reached = 0;
      for (const ch of sortedChunks) {
        if (ch.start <= reached + 1) {
          reached = Math.max(reached, ch.end);
        }
      }
      if (reached >= bg.totalBytes - 1) {
        credited.push({ start: bg.startLine, end: bg.endLine });
      } else {
        incomplete.push({
          startLine: bg.startLine,
          endLine: bg.endLine,
          reached,
          totalBytes: bg.totalBytes,
        });
      }
    }

    const clamped = credited
      .map((iv) => ({
        start: Math.max(1, iv.start),
        end: Math.min(totalLines, iv.end),
      }))
      .filter((iv) => iv.start <= iv.end)
      .sort((a, b) => a.start - b.start);

    const merged: { start: number; end: number }[] = [];
    for (const iv of clamped) {
      if (merged.length === 0) {
        merged.push({ ...iv });
      } else {
        const prev = merged[merged.length - 1];
        if (iv.start <= prev.end + 1) {
          prev.end = Math.max(prev.end, iv.end);
        } else {
          merged.push({ ...iv });
        }
      }
    }

    let coveredLines = 0;
    for (const iv of merged) {
      coveredLines += iv.end - iv.start + 1;
    }

    if (coveredLines >= totalLines) {
      return { complete: true };
    }

    summaries.push({ totalLines, coveredLines, merged, incomplete });
  }

  let best = summaries[0];
  for (let i = 1; i < summaries.length; i++) {
    const g = summaries[i];
    if (
      g.coveredLines > best.coveredLines ||
      (g.coveredLines === best.coveredLines && g.totalLines > best.totalLines)
    ) {
      best = g;
    }
  }

  const parts: string[] = [];
  if (best.merged.length > 0) {
    const formatted = best.merged
      .map((iv) => (iv.start === iv.end ? `${iv.start}` : `${iv.start}\u2013${iv.end}`))
      .join(', ');
    parts.push(`прочитаны строки ${formatted}`);
  }
  if (best.incomplete.length > 0) {
    let topIncomplete = best.incomplete[0];
    for (let i = 1; i < best.incomplete.length; i++) {
      if (best.incomplete[i].totalBytes > topIncomplete.totalBytes) {
        topIncomplete = best.incomplete[i];
      }
    }
    parts.push(
      `строки ${topIncomplete.startLine}\u2013${topIncomplete.endLine} показаны не полностью (${topIncomplete.reached} из ${topIncomplete.totalBytes} байт)`,
    );
  }

  return {
    complete: false,
    detail: `Файл прочитан не целиком (в файле ${best.totalLines} строк): ${parts.join('; ')}`,
  };
}

export interface FileReadInfo {
  normPath: string;
  failed: boolean;
  range: FileReadRange | null;
}

interface ReadEntry extends FileReadInfo {
  parsedCoverage: ParsedReadCoverage | null;
}

function collectReadEntries(steps: readonly DecodedStep[]): ReadEntry[] {
  const paired = pairCalls(steps);
  const fileReads: ReadEntry[] = [];

  for (const p of paired) {
    if (p.call.tool_name !== 'read_file' && p.call.tool_name !== 'view_file') {
      continue;
    }
    const args = (p.call.arguments ?? {}) as Record<string, unknown>;
    const rawPath = (args.Path ??
      args.AbsolutePath ??
      args.path ??
      args.targetFile ??
      args.TargetFile) as string | undefined;
    if (typeof rawPath !== 'string' || rawPath.trim() === '') {
      continue;
    }

    let failed = false;
    let range: FileReadRange | null = null;
    let parsedCoverage: ParsedReadCoverage | null = null;

    if (p.result && p.resultStep) {
      failed = isReadFailed(p.resultStep.status, p.result);
      if (!failed) {
        if (p.result.file_range && p.result.file_range.total_lines > 0) {
          range = p.result.file_range;
        }
        parsedCoverage = parseReadCoverage(p.call.tool_name, p.result);
      }
    }

    fileReads.push({
      normPath: normalizePathForMatching(rawPath),
      failed,
      range,
      parsedCoverage,
    });
  }

  return fileReads;
}

export function collectReads(steps: readonly DecodedStep[]): FileReadInfo[] {
  return collectReadEntries(steps).map(({ normPath, failed, range }) => ({
    normPath,
    failed,
    range,
  }));
}

/** Правила, которые Antigravity в сессию не подставил (из блока <user_rules>). */
export interface NotInjectedRules {
  excluded: readonly string[];
  conditional: readonly string[];
}

function matchTargetForLoadedItem(itemText: string): string {
  const stripped = itemText.replace(FOLDER_GLOB_SUFFIX_RE, '');
  return stripped !== '' ? stripped : itemText;
}

export function extractLoadedClaims(
  finalResponse: string | null | undefined,
  steps: readonly DecodedStep[],
  commands: readonly CommandRecord[],
  autoLoadedRules: readonly string[] = [],
  notInjectedRules: NotInjectedRules = { excluded: [], conditional: [] },
): Claim[] {
  if (!finalResponse || typeof finalResponse !== 'string' || finalResponse.trim() === '') {
    return [];
  }

  const items = parseLoadedItems(finalResponse);
  if (items.length === 0) {
    return [];
  }

  const fileReads = collectReadEntries(steps);

  const readsByFile = new Map<
    string,
    {
      normPath: string;
      reads: ReadEntry[];
      isReadSuccess: boolean;
      coverageInfo: CoverageResult | null;
      completeness: FileCompleteness | null;
    }
  >();

  for (const r of fileReads) {
    let entry = readsByFile.get(r.normPath);
    if (!entry) {
      entry = {
        normPath: r.normPath,
        reads: [],
        isReadSuccess: false,
        coverageInfo: null,
        completeness: null,
      };
      readsByFile.set(r.normPath, entry);
    }
    entry.reads.push(r);
    if (!r.failed) {
      entry.isReadSuccess = true;
    }
  }

  for (const entry of readsByFile.values()) {
    if (entry.isReadSuccess) {
      const ranges = entry.reads.filter((r) => !r.failed).map((r) => r.range);
      entry.coverageInfo = computeCoverage(ranges);
      entry.completeness = evaluateFileReadCompleteness(entry.reads);
    }
  }

  const allReadFiles = Array.from(readsByFile.values());
  const normAutoRules = autoLoadedRules
    .map((p) => normalizePathForMatching(p))
    .filter((p) => p !== '');
  const normExcludedRules = notInjectedRules.excluded
    .map((p) => normalizePathForMatching(p))
    .filter((p) => p !== '');
  const normConditionalRules = notInjectedRules.conditional
    .map((p) => normalizePathForMatching(p))
    .filter((p) => p !== '');
  const hasGlobalGeminiAutoRule = normAutoRules.some((rulePath) =>
    rulePath.endsWith('/.gemini/gemini.md'),
  );
  const claims: Claim[] = [];

  for (const item of items) {
    const matchTarget = matchTargetForLoadedItem(item.text);
    const matchingFiles = allReadFiles.filter((f) => matchFile(matchTarget, f.normPath));

    if (matchingFiles.length > 0) {
      const succeededFiles = matchingFiles.filter((f) => f.isReadSuccess);
      if (succeededFiles.length > 0) {
        const isAutoRule = normAutoRules.some((rulePath) => matchFile(matchTarget, rulePath));
        const allPartial =
          !item.hasExplicitRange &&
          !isAutoRule &&
          succeededFiles.every((f) => f.completeness !== null && !f.completeness.complete);
        const firstPartial = allPartial
          ? succeededFiles.find((f) => f.completeness !== null && !f.completeness.complete)
          : undefined;

        if (firstPartial && firstPartial.completeness && !firstPartial.completeness.complete) {
          claims.push({
            kind: 'loaded_file',
            text: item.text,
            status: 'unverified',
            detail: firstPartial.completeness.detail,
          });
        } else {
          claims.push({
            kind: 'loaded_file',
            text: item.text,
            status: 'confirmed',
            detail: 'Файл открыт инструментом чтение',
          });
        }

        if (!item.hasExplicitRange) {
          const coveredFiles = succeededFiles.filter((f) => f.coverageInfo !== null);
          if (
            coveredFiles.length > 0 &&
            coveredFiles.length === succeededFiles.length &&
            coveredFiles.every((f) => f.coverageInfo!.coverage < 0.5)
          ) {
            const best = coveredFiles.reduce((a, b) =>
              b.coverageInfo!.coverage > a.coverageInfo!.coverage ? b : a,
            );
            claims.push({
              kind: 'read_depth',
              text: item.text,
              status: 'contradicted',
              detail: `Файл прочитан не полностью: ${best.coverageInfo!.coveredLines} из ${best.coverageInfo!.totalLines} строк (${best.coverageInfo!.percent}%)`,
            });
          }
        }
      } else {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'contradicted',
          detail: 'Чтение завершилось ошибкой',
        });
      }
    } else {
      const isAutoRule =
        normAutoRules.some((rulePath) => matchFile(matchTarget, rulePath)) ||
        (hasGlobalGeminiAutoRule && /^user_global$/i.test(item.text));
      if (isAutoRule) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'unverified',
          detail: 'Файл правил подставляется в контекст автоматически',
        });
      } else if (isMentionedInCommands(matchTarget, commands)) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'unverified',
          detail: 'Файл упомянут в командах, чтения инструментом нет',
        });
      } else if (normExcludedRules.some((rulePath) => matchFile(matchTarget, rulePath))) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'contradicted',
          detail: 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет',
        });
      } else if (normConditionalRules.some((rulePath) => matchFile(matchTarget, rulePath))) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'contradicted',
          detail: 'Условное правило: в сессии было только его описание, чтения нет',
        });
      } else {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'contradicted',
          detail: 'В сессии нет чтения этого файла',
        });
      }
    }
  }

  return claims;
}
