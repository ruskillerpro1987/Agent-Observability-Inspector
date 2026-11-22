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
    if (EXPLICIT_RANGE_RE.test(parenMatch[1])) {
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

export interface FileReadInfo {
  normPath: string;
  failed: boolean;
  range: FileReadRange | null;
}

export function collectReads(steps: readonly DecodedStep[]): FileReadInfo[] {
  const paired = pairCalls(steps);
  const fileReads: FileReadInfo[] = [];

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

    if (p.result && p.resultStep) {
      failed = isReadFailed(p.resultStep.status, p.result);
      if (!failed && p.result.file_range && p.result.file_range.total_lines > 0) {
        range = p.result.file_range;
      }
    }

    fileReads.push({
      normPath: normalizePathForMatching(rawPath),
      failed,
      range,
    });
  }

  return fileReads;
}

/** Правила, которые Antigravity в сессию не подставил (из блока <user_rules>). */
export interface NotInjectedRules {
  excluded: readonly string[];
  conditional: readonly string[];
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

  const fileReads = collectReads(steps);

  const readsByFile = new Map<
    string,
    {
      normPath: string;
      reads: FileReadInfo[];
      isReadSuccess: boolean;
      coverageInfo: CoverageResult | null;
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
    const matchingFiles = allReadFiles.filter((f) => matchFile(item.text, f.normPath));

    if (matchingFiles.length > 0) {
      const hasSuccess = matchingFiles.some((f) => f.isReadSuccess);
      if (hasSuccess) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'confirmed',
          detail: 'Файл открыт инструментом чтение',
        });

        if (!item.hasExplicitRange) {
          const coveredFiles = matchingFiles.filter(
            (f) => f.isReadSuccess && f.coverageInfo !== null,
          );
          if (
            coveredFiles.length > 0 &&
            coveredFiles.length === matchingFiles.filter((f) => f.isReadSuccess).length &&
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
        normAutoRules.some((rulePath) => matchFile(item.text, rulePath)) ||
        (hasGlobalGeminiAutoRule && /^user_global$/i.test(item.text));
      if (isAutoRule) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'unverified',
          detail: 'Файл правил подставляется в контекст автоматически',
        });
      } else if (isMentionedInCommands(item.text, commands)) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'unverified',
          detail: 'Файл упомянут в командах, чтения инструментом нет',
        });
      } else if (normExcludedRules.some((rulePath) => matchFile(item.text, rulePath))) {
        claims.push({
          kind: 'loaded_file',
          text: item.text,
          status: 'contradicted',
          detail: 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет',
        });
      } else if (normConditionalRules.some((rulePath) => matchFile(item.text, rulePath))) {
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
