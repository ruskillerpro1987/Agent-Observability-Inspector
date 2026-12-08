import type { DecodedStep } from '../types/domain';
import { pairCalls } from './callPairing';
import { normalizePath } from './paths';

export type CodeRuleId =
  | 'todo_macro'
  | 'todo_marker'
  | 'not_implemented'
  | 'mock_data'
  | 'empty_catch'
  | 'catch_by_message'
  | 'allow_attr'
  | 'any_type'
  | 'suppress'
  | 'test_skip'
  | 'assert_removed'
  | 'tautology'
  | 'empty_test'
  | 'const_return';

export type CodeLayer = 'L0' | 'L1' | 'anti_slop';

export interface CodeRuleInfo {
  id: CodeRuleId;
  layer: CodeLayer;
  severity: 'error' | 'warning';
  title: string;
}

export interface WrittenBlock {
  stepIdx: number;
  callId: string;
  tool: string;
  path: string;
  kind: 'create' | 'edit' | 'read';
  added: string;
  removed: string | null;
}

export interface VirtualWrite {
  text: string;
  changedFrom: number;
  changedTo: number;
  known: boolean;
}

export interface CodeFinding {
  rule: CodeRuleId;
  layer: CodeLayer;
  severity: 'error' | 'warning';
  title: string;
  stepIdx: number;
  callId: string;
  path: string;
  line: number | null;
  snippet: string;
}

export const CODE_RULES: readonly CodeRuleInfo[] = [
  {
    id: 'todo_macro',
    layer: 'L0',
    severity: 'warning',
    title: 'Макрос-заглушка todo!/unimplemented!',
  },
  {
    id: 'todo_marker',
    layer: 'L0',
    severity: 'warning',
    title: 'Маркер недоделки TODO/FIXME',
  },
  {
    id: 'not_implemented',
    layer: 'L0',
    severity: 'warning',
    title: 'Заглушка «not implemented»',
  },
  {
    id: 'mock_data',
    layer: 'L0',
    severity: 'warning',
    title: 'Фиктивные данные (mock/fake/dummy data) вне тестов',
  },
  {
    id: 'empty_catch',
    layer: 'L1',
    severity: 'warning',
    title: 'Проглоченная ошибка (пустой catch / Err(_) => {})',
  },
  {
    id: 'catch_by_message',
    layer: 'L1',
    severity: 'warning',
    title: 'Перехват по тексту ошибки: часть ошибок молча проглатывается',
  },
  {
    id: 'allow_attr',
    layer: 'L1',
    severity: 'warning',
    title: 'Подавление предупреждений компилятора #[allow(...)]',
  },
  {
    id: 'any_type',
    layer: 'L1',
    severity: 'warning',
    title: 'Тип any вместо строгого типа',
  },
  {
    id: 'suppress',
    layer: 'L1',
    severity: 'warning',
    title: 'Подавление проверки (@ts-ignore, @ts-nocheck, eslint-disable)',
  },
  {
    id: 'test_skip',
    layer: 'L1',
    severity: 'error',
    title: 'Тест отключён или сужен (skip, todo, only, #[ignore])',
  },
  {
    id: 'assert_removed',
    layer: 'L1',
    severity: 'error',
    title: 'Ослабление теста: проверок стало меньше',
  },
  {
    id: 'tautology',
    layer: 'anti_slop',
    severity: 'error',
    title: 'Тавтологичная проверка (всегда истинна)',
  },
  {
    id: 'empty_test',
    layer: 'anti_slop',
    severity: 'error',
    title: 'Тест без тела',
  },
  {
    id: 'const_return',
    layer: 'anti_slop',
    severity: 'warning',
    title: 'Функция с параметрами всегда возвращает константу, которую ждёт тест',
  },
];

const RULE_BY_ID = new Map<CodeRuleId, CodeRuleInfo>(
  CODE_RULES.map((r) => [r.id, r]),
);

const RULE_ORDER = new Map<CodeRuleId, number>(
  CODE_RULES.map((r, idx) => [r.id, idx]),
);

const MAX_ANALYZED_LENGTH = 2_000_000;
const SNIPPET_LIMIT = 160;

function asArgsRecord(raw: unknown): Record<string, unknown> {
  if (raw !== null && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  return {};
}

export function extractWrittenBlocks(steps: readonly DecodedStep[]): WrittenBlock[] {
  const paired = pairCalls(steps);
  const blocks: WrittenBlock[] = [];

  for (const p of paired) {
    if (
      p.resultStep !== null &&
      (p.resultStep.status === 6 || p.resultStep.status === 7)
    ) {
      continue;
    }
    if (
      p.result !== null &&
      (p.result.status === 6 || p.result.status === 7)
    ) {
      continue;
    }

    const tool = p.call.tool_name;
    const args = asArgsRecord(p.call.arguments);

    let rawPath: unknown;
    let kind: 'create' | 'edit';
    let added: unknown;
    let removed: string | null = null;

    if (tool === 'write_file') {
      rawPath = args.Path;
      added = args.Content;
      kind = 'create';
    } else if (tool === 'write_to_file') {
      rawPath = args.TargetFile;
      added = args.CodeContent;
      kind = 'create';
    } else if (tool === 'edit_file') {
      rawPath = args.Path;
      if (typeof args.Target !== 'string') {
        if (Array.isArray(args.Edits) && typeof rawPath === 'string') {
          const path = normalizePath(rawPath);
          if (path !== '') {
            for (const rawEdit of args.Edits) {
              if (
                rawEdit === null ||
                typeof rawEdit !== 'object' ||
                Array.isArray(rawEdit)
              ) {
                continue;
              }
              const edit = rawEdit as Record<string, unknown>;
              if (
                typeof edit.Target !== 'string' ||
                typeof edit.Replacement !== 'string'
              ) {
                continue;
              }
              blocks.push({
                stepIdx: p.callStep.idx,
                callId: p.call.call_id,
                tool,
                path,
                kind: 'edit',
                added: edit.Replacement,
                removed: edit.Target,
              });
            }
          }
        }
        continue;
      }
      removed = args.Target;
      added = args.Replacement;
      kind = 'edit';
    } else if (tool === 'replace_file_content') {
      rawPath = args.TargetFile;
      if (typeof args.TargetContent !== 'string') {
        continue;
      }
      removed = args.TargetContent;
      added = args.ReplacementContent;
      kind = 'edit';
    } else {
      continue;
    }

    if (typeof rawPath !== 'string' || typeof added !== 'string') {
      continue;
    }

    const path = normalizePath(rawPath);
    if (path === '') {
      continue;
    }

    blocks.push({
      stepIdx: p.callStep.idx,
      callId: p.call.call_id,
      tool,
      path,
      kind,
      added,
      removed,
    });
  }

  return blocks;
}

const FULL_READ_HEADER_RE = /^Showing lines 1-([1-9]\d*) of ([1-9]\d*)$/;
const NO_NEWLINE_MARKER = '\n(no newline at end of file)';

const VIEW_FILE_PATH_RE = /^File Path: `file:\/\/\/.+`$/;
const VIEW_TOTAL_LINES_RE = /^Total Lines: ([1-9]\d*)$/;
const VIEW_TOTAL_BYTES_RE = /^Total Bytes: (0|[1-9]\d*)$/;
const VIEW_SHOWING_LINES_RE = /^Showing lines ([1-9]\d*) to ([1-9]\d*)$/;
const VIEW_EXPLAIN_LINE =
  'The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.';
const VIEW_FULL_TAIL =
  'The above content shows the entire, complete file contents of the requested file.';
const UTF8_ENCODER = new TextEncoder();

function parseNumberedLines(
  lines: readonly string[],
  startIdx: number,
  totalLines: number,
  allowBareEmpty: boolean,
): string[] | null {
  const contentLines: string[] = [];
  for (let k = 1; k <= totalLines; k++) {
    const line = lines[startIdx + k - 1];
    const bare = `${k}:`;
    const prefix = `${bare} `;
    if (line.startsWith(prefix)) {
      contentLines.push(line.slice(prefix.length));
    } else if (allowBareEmpty && line === bare) {
      contentLines.push('');
    } else {
      return null;
    }
  }
  return contentLines;
}

function stripReadFileTimestamps(rawText: string): string | null {
  const firstNl = rawText.indexOf('\n');
  if (firstNl === -1) {
    return null;
  }
  const secondNl = rawText.indexOf('\n', firstNl + 1);
  if (secondNl === -1) {
    return null;
  }
  const line1 = rawText.slice(0, firstNl);
  const line2 = rawText.slice(firstNl + 1, secondNl);
  if (line1.startsWith('Created At: ') && line2.startsWith('Completed At: ')) {
    return rawText.slice(secondNl + 1);
  }
  return null;
}

function parseReadFileFullText(rawText: string): string | null {
  let text = stripReadFileTimestamps(rawText) ?? rawText;
  let trailingNewline = true;
  if (text.endsWith(NO_NEWLINE_MARKER)) {
    trailingNewline = false;
    text = text.slice(0, -NO_NEWLINE_MARKER.length);
  }

  const lines = text.split('\n');
  if (lines.length < 2) {
    return null;
  }

  const headerMatch = FULL_READ_HEADER_RE.exec(lines[0]);
  if (!headerMatch || headerMatch[1] !== headerMatch[2]) {
    return null;
  }

  const totalLines = Number(headerMatch[1]);
  if (!Number.isSafeInteger(totalLines) || lines.length - 1 !== totalLines) {
    return null;
  }

  const contentLines = parseNumberedLines(lines, 1, totalLines, false);
  if (contentLines === null) {
    return null;
  }

  const added = trailingNewline
    ? `${contentLines.join('\n')}\n`
    : contentLines.join('\n');
  if (added.length > MAX_ANALYZED_LENGTH) {
    return null;
  }

  return added;
}

function parseViewFileFullText(rawText: string): string | null {
  if (!rawText.endsWith('\n')) {
    return null;
  }
  const text = rawText.slice(0, -1);
  const lines = text.split('\n');
  if (lines.length < 7) {
    return null;
  }

  if (!VIEW_FILE_PATH_RE.test(lines[0])) {
    return null;
  }

  const totalLinesMatch = VIEW_TOTAL_LINES_RE.exec(lines[1]);
  if (!totalLinesMatch) {
    return null;
  }
  const totalLines = Number(totalLinesMatch[1]);
  if (!Number.isSafeInteger(totalLines)) {
    return null;
  }

  const totalBytesMatch = VIEW_TOTAL_BYTES_RE.exec(lines[2]);
  if (!totalBytesMatch) {
    return null;
  }
  const totalBytes = Number(totalBytesMatch[1]);
  if (!Number.isSafeInteger(totalBytes)) {
    return null;
  }

  const showingMatch = VIEW_SHOWING_LINES_RE.exec(lines[3]);
  if (!showingMatch) {
    return null;
  }
  const fromLine = Number(showingMatch[1]);
  const toLine = Number(showingMatch[2]);
  if (fromLine !== 1 || toLine !== totalLines) {
    return null;
  }

  if (lines[4] !== VIEW_EXPLAIN_LINE) {
    return null;
  }

  if (lines[lines.length - 1] !== VIEW_FULL_TAIL) {
    return null;
  }
  if (lines.length - 6 !== totalLines) {
    return null;
  }

  const contentLines = parseNumberedLines(lines, 5, totalLines, true);
  if (contentLines === null) {
    return null;
  }

  const added = contentLines.join('\n');
  if (added.length > MAX_ANALYZED_LENGTH) {
    return null;
  }

  if (UTF8_ENCODER.encode(added).length !== totalBytes) {
    return null;
  }

  return added;
}

export function extractFullReads(steps: readonly DecodedStep[]): WrittenBlock[] {
  const paired = pairCalls(steps);
  const blocks: WrittenBlock[] = [];

  for (const p of paired) {
    const tool = p.call.tool_name;
    if (tool !== 'read_file' && tool !== 'view_file') {
      continue;
    }
    if (
      p.result === null ||
      (p.resultStep !== null &&
        (p.resultStep.status === 6 || p.resultStep.status === 7)) ||
      p.result.status === 6 ||
      p.result.status === 7
    ) {
      continue;
    }

    const args = asArgsRecord(p.call.arguments);
    const rawPath = tool === 'read_file' ? args.Path : args.AbsolutePath;
    if (typeof rawPath !== 'string') {
      continue;
    }
    const path = normalizePath(rawPath);
    if (path === '') {
      continue;
    }

    const rawText = p.result.text;
    if (typeof rawText !== 'string') {
      continue;
    }

    const added =
      tool === 'read_file'
        ? parseReadFileFullText(rawText)
        : parseViewFileFullText(rawText);
    if (added === null) {
      continue;
    }

    blocks.push({
      stepIdx: p.callStep.idx,
      callId: p.call.call_id,
      tool,
      path,
      kind: 'read',
      added,
      removed: null,
    });
  }

  return blocks;
}

export function extractFileStates(steps: readonly DecodedStep[]): WrittenBlock[] {
  return [...extractWrittenBlocks(steps), ...extractFullReads(steps)].sort(
    (a, b) => a.stepIdx - b.stepIdx,
  );
}

export function virtualWrites(blocks: readonly WrittenBlock[]): VirtualWrite[] {
  const fileStates = new Map<string, string>();
  const results: VirtualWrite[] = [];

  for (const block of blocks) {
    const key = block.path.toLowerCase();

    if (
      block.added.length > MAX_ANALYZED_LENGTH ||
      (block.removed !== null && block.removed.length > MAX_ANALYZED_LENGTH)
    ) {
      fileStates.delete(key);
      results.push({
        text: block.added,
        changedFrom: 0,
        changedTo: block.added.length,
        known: false,
      });
      continue;
    }

    if (block.kind === 'create' || block.kind === 'read') {
      const text = block.added.replace(/\r\n/g, '\n');
      fileStates.set(key, text);
      results.push({
        text,
        changedFrom: 0,
        changedTo: text.length,
        known: true,
      });
      continue;
    }

    if (block.kind === 'edit') {
      const currentState = fileStates.get(key);
      if (currentState !== undefined && block.removed !== null) {
        const target = block.removed.replace(/\r\n/g, '\n');
        if (target !== '') {
          const firstIdx = currentState.indexOf(target);
          if (firstIdx !== -1) {
            const secondIdx = currentState.indexOf(target, firstIdx + 1);
            if (secondIdx === -1) {
              const replacement = block.added.replace(/\r\n/g, '\n');
              const newText =
                currentState.slice(0, firstIdx) +
                replacement +
                currentState.slice(firstIdx + target.length);
              fileStates.set(key, newText);
              results.push({
                text: newText,
                changedFrom: firstIdx,
                changedTo: firstIdx + replacement.length,
                known: true,
              });
              continue;
            }
          }
        }
      }

      fileStates.delete(key);
      results.push({
        text: block.added,
        changedFrom: 0,
        changedTo: block.added.length,
        known: false,
      });
      continue;
    }

    fileStates.delete(key);
    results.push({
      text: block.added,
      changedFrom: 0,
      changedTo: block.added.length,
      known: false,
    });
  }

  return results;
}

export function codeFileKind(path: string): 'rust' | 'ts' | 'js' | null {
  const norm = normalizePath(path).toLowerCase();
  if (!norm || norm.endsWith('.d.ts')) {
    return null;
  }
  if (norm.endsWith('.rs')) {
    return 'rust';
  }
  if (norm.endsWith('.ts') || norm.endsWith('.tsx')) {
    return 'ts';
  }
  if (
    norm.endsWith('.js') ||
    norm.endsWith('.jsx') ||
    norm.endsWith('.mjs') ||
    norm.endsWith('.cjs')
  ) {
    return 'js';
  }
  return null;
}

export function isTestFile(path: string): boolean {
  const norm = normalizePath(path).toLowerCase();
  if (!norm) {
    return false;
  }
  if (/(?:^|\/)(?:tests|test|__tests__)\//.test(norm)) {
    return true;
  }
  if (/\.(?:test|spec)\.(?:[cm]?js|jsx|ts|tsx)$/.test(norm)) {
    return true;
  }
  return norm.endsWith('_test.rs');
}

function maskChar(ch: string): string {
  return ch === '\n' || ch === '\r' ? ch : ' ';
}

function rustCharLiteralEnd(src: string, start: number): number {
  if (start + 2 >= src.length) {
    return -1;
  }
  const c1 = src[start + 1];
  if (c1 === '\n' || c1 === '\r' || c1 === "'") {
    return -1;
  }
  if (c1 !== '\\') {
    return src[start + 2] === "'" ? start + 2 : -1;
  }
  const limit = Math.min(src.length, start + 12);
  for (let j = start + 3; j < limit; j++) {
    const ch = src[j];
    if (ch === '\n' || ch === '\r') {
      return -1;
    }
    if (ch === "'") {
      return j;
    }
  }
  return -1;
}

export function buildViews(
  src: string,
  rust: boolean,
): { raw: string; noStr: string; noCom: string; codeOnly: string } {
  const len = src.length;
  const noStrArr = new Array<string>(len);
  const noComArr = new Array<string>(len);
  const codeOnlyArr = new Array<string>(len);

  const putCode = (idx: number): void => {
    const ch = src[idx];
    noStrArr[idx] = ch;
    noComArr[idx] = ch;
    codeOnlyArr[idx] = ch;
  };

  const putStrContent = (idx: number): void => {
    const ch = src[idx];
    const masked = maskChar(ch);
    noStrArr[idx] = masked;
    noComArr[idx] = ch;
    codeOnlyArr[idx] = masked;
  };

  const putCom = (idx: number): void => {
    const ch = src[idx];
    const masked = maskChar(ch);
    noStrArr[idx] = ch;
    noComArr[idx] = masked;
    codeOnlyArr[idx] = masked;
  };

  let i = 0;
  while (i < len) {
    const ch = src[i];
    const next = i + 1 < len ? src[i + 1] : '';

    if (ch === '/' && next === '/') {
      while (i < len && src[i] !== '\n' && src[i] !== '\r') {
        putCom(i);
        i += 1;
      }
      continue;
    }

    if (ch === '/' && next === '*') {
      putCom(i);
      putCom(i + 1);
      i += 2;
      while (i < len) {
        if (src[i] === '*' && i + 1 < len && src[i + 1] === '/') {
          putCom(i);
          putCom(i + 1);
          i += 2;
          break;
        }
        putCom(i);
        i += 1;
      }
      continue;
    }

    if (rust && ch === "'") {
      const endIdx = rustCharLiteralEnd(src, i);
      if (endIdx !== -1) {
        putCode(i);
        for (let k = i + 1; k < endIdx; k++) {
          putStrContent(k);
        }
        putCode(endIdx);
        i = endIdx + 1;
        continue;
      }
      putCode(i);
      i += 1;
      continue;
    }

    if (ch === '"' || ch === '`' || (!rust && ch === "'")) {
      const quote = ch;
      const multiline = quote === '`' || (rust && quote === '"');
      putCode(i);
      i += 1;
      while (i < len) {
        const c = src[i];
        if (!multiline && (c === '\n' || c === '\r')) {
          break;
        }
        if (c === '\\') {
          putStrContent(i);
          i += 1;
          if (i < len) {
            if (!multiline && (src[i] === '\n' || src[i] === '\r')) {
              break;
            }
            putStrContent(i);
            i += 1;
          }
          continue;
        }
        if (c === quote) {
          putCode(i);
          i += 1;
          break;
        }
        putStrContent(i);
        i += 1;
      }
      continue;
    }

    putCode(i);
    i += 1;
  }

  return {
    raw: src,
    noStr: noStrArr.join(''),
    noCom: noComArr.join(''),
    codeOnly: codeOnlyArr.join(''),
  };
}

const SIMPLE_VALUE_RE =
  /^(?:true|false|null|undefined|[+-]?\d+(?:\.\d+)?|'(?:\\.|[^'\\\r\n])*'|"(?:\\.|[^"\\\r\n])*"|[A-Za-z_$][A-Za-z0-9_$]*(?:\.[A-Za-z_$][A-Za-z0-9_$]*)*)$/;

function isSameSimpleValue(a: string, b: string): boolean {
  const left = a.trim();
  const right = b.trim();
  return left === right && SIMPLE_VALUE_RE.test(left);
}

export function rustTestRegions(codeOnly: string): Array<[number, number]> {
  const regions: Array<[number, number]> = [];
  const len = codeOnly.length;
  if (len === 0) {
    return regions;
  }

  const ATTR_RE =
    /#\s*\[\s*(?:(?:[A-Za-z_][A-Za-z0-9_]*\s*::\s*)*test\b(?:\s*\([^\]]*\))?|cfg\s*\(\s*test\s*\))\s*\]/g;

  let m: RegExpExecArray | null;
  while ((m = ATTR_RE.exec(codeOnly)) !== null) {
    const startIdx = m.index;
    const afterAttr = startIdx + m[0].length;

    let braceStart = -1;
    let semiIdx = -1;

    for (let i = afterAttr; i < len; i++) {
      const ch = codeOnly[i];
      if (ch === '{') {
        braceStart = i;
        break;
      }
      if (ch === ';') {
        semiIdx = i;
        break;
      }
    }

    if (semiIdx !== -1) {
      regions.push([startIdx, semiIdx]);
      ATTR_RE.lastIndex = semiIdx + 1;
      continue;
    }

    if (braceStart !== -1) {
      let depth = 1;
      let closeIdx = -1;
      for (let i = braceStart + 1; i < len; i++) {
        const ch = codeOnly[i];
        if (ch === '{') {
          depth += 1;
        } else if (ch === '}') {
          depth -= 1;
          if (depth === 0) {
            closeIdx = i;
            break;
          }
        }
      }

      const endIdx = closeIdx !== -1 ? closeIdx : len;
      regions.push([startIdx, endIdx]);
      ATTR_RE.lastIndex = endIdx + 1;
      continue;
    }

    const endIdx = len;
    regions.push([startIdx, endIdx]);
    ATTR_RE.lastIndex = len;
  }

  return regions;
}

function isInRegion(
  regions: readonly [number, number][],
  offset: number,
): boolean {
  for (let i = 0; i < regions.length; i++) {
    const [start, end] = regions[i];
    if (offset >= start && offset <= end) {
      return true;
    }
  }
  return false;
}

const ASSERTION_CALL_RE =
  /\b(?:expect|assert(?:_eq|_ne)?!|assert(?:\s*\.\s*[A-Za-z_][A-Za-z0-9_]*)?)\s*\(/g;

function countAssertions(
  codeOnlyText: string,
  regions?: readonly [number, number][],
): number {
  let count = 0;
  for (const m of codeOnlyText.matchAll(ASSERTION_CALL_RE)) {
    if (regions !== undefined) {
      const idx = m.index ?? 0;
      if (!isInRegion(regions, idx)) {
        continue;
      }
    }
    count += 1;
  }
  return count;
}

function buildLineStarts(text: string): number[] {
  const starts = [0];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') {
      starts.push(i + 1);
    }
  }
  return starts;
}

function lineNumberAt(lineStarts: readonly number[], offset: number): number {
  let lo = 0;
  let hi = lineStarts.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lineStarts[mid] <= offset) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return hi + 1;
}

function formatLineSnippet(rawLine: string): string {
  const trimmed = rawLine.replace(/\r/g, '').trim();
  if (trimmed.length > SNIPPET_LIMIT) {
    return `${trimmed.slice(0, SNIPPET_LIMIT)}…`;
  }
  return trimmed;
}

type ExtraCatchLang = 'jvm' | 'python';

function extraCatchLang(path: string): ExtraCatchLang | null {
  const norm = normalizePath(path).toLowerCase();
  if (!norm) {
    return null;
  }
  if (norm.endsWith('.kt') || norm.endsWith('.kts') || norm.endsWith('.java')) {
    return 'jvm';
  }
  if (norm.endsWith('.py')) {
    return 'python';
  }
  return null;
}

const EMPTY_BRACE_CATCH_RE = /\bcatch\s*(?:\([^()]*\)\s*)?\{\s*\}/g;
const CATCH_OPEN_RE = /\bcatch\s*(?:\([^()]*\)\s*)?\{/g;
const THROW_WORD_RE = /\bthrow\b/;
const TYPEOF_WORD_RE = /\btypeof\b/;
const CATCH_BY_MESSAGE_RE =
  /\b(?:message|msg|localizedMessage|getMessage\s*\(\s*\)|getLocalizedMessage\s*\(\s*\))\s*(?:\?\.|\.)?\s*(?:===?|!==?|(?:contains|startsWith|endsWith|includes|equals|matches)\s*\()\s*["'`]/g;

const PY_EXCEPT_RE = /^([ \t]*)except\b[^:\r\n]*:[ \t]*(.*)$/;
const PY_EMPTY_LINE_RE = /^(?:pass|\.\.\.)[ \t]*(?:#.*)?$/;
const PY_RAISE_RE = /\braise\b/;
const PY_CATCH_BY_MESSAGE_RE =
  /(["'])[^"'\r\n]*\1\s+(?:not\s+)?in\s+str\s*\(|\bstr\s*\(\s*\w+\s*\)\s*(?:==|!=|\.\s*(?:startswith|endswith)\s*\()\s*["']/;

function collectBraceCatchByMessage(
  views: { noCom: string; codeOnly: string },
  lineStarts: readonly number[],
  addLineNumber: (rule: CodeRuleId, line: number) => void,
): void {
  for (const m of views.codeOnly.matchAll(CATCH_OPEN_RE)) {
    const braceStart = (m.index ?? 0) + m[0].length - 1;
    const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
    if (braceEnd === -1) {
      continue;
    }
    const bodyStart = braceStart + 1;
    const bodyCodeOnly = views.codeOnly.slice(bodyStart, braceEnd);
    if (!THROW_WORD_RE.test(bodyCodeOnly)) {
      continue;
    }
    const bodyNoCom = views.noCom.slice(bodyStart, braceEnd);
    for (const cm of bodyNoCom.matchAll(CATCH_BY_MESSAGE_RE)) {
      const absIdx = bodyStart + (cm.index ?? 0);
      if (views.codeOnly[absIdx] === ' ') {
        continue;
      }
      const line = lineNumberAt(lineStarts, absIdx);
      const lineStart = lineStarts[line - 1];
      if (TYPEOF_WORD_RE.test(views.codeOnly.slice(lineStart, absIdx))) {
        continue;
      }
      addLineNumber('catch_by_message', line);
    }
  }
}

function scanPythonCatches(
  rawLines: readonly string[],
  isTest: boolean,
  addLineNumber: (rule: CodeRuleId, line: number) => void,
): void {
  const lines = rawLines.map((l) => (l.endsWith('\r') ? l.slice(0, -1) : l));

  for (let i = 0; i < lines.length; i++) {
    const m = PY_EXCEPT_RE.exec(lines[i]);
    if (!m) {
      continue;
    }
    const exceptIndent = m[1].length;
    const inlineRest = m[2].trim();
    const bodyLines: Array<{ lineNum: number; text: string }> = [];

    if (inlineRest !== '' && !inlineRest.startsWith('#')) {
      bodyLines.push({ lineNum: i + 1, text: inlineRest });
    } else {
      for (let j = i + 1; j < lines.length; j++) {
        const cur = lines[j];
        if (cur.trim() === '') {
          continue;
        }
        const indentMatch = /^([ \t]*)/.exec(cur);
        const curIndent = indentMatch ? indentMatch[1].length : 0;
        if (curIndent <= exceptIndent) {
          break;
        }
        bodyLines.push({ lineNum: j + 1, text: cur });
      }
    }

    const codeBody = bodyLines.filter((b) => !b.text.trim().startsWith('#'));
    if (codeBody.length === 0) {
      continue;
    }

    if (codeBody.every((b) => PY_EMPTY_LINE_RE.test(b.text.trim()))) {
      addLineNumber('empty_catch', i + 1);
    } else if (!isTest && codeBody.some((b) => PY_RAISE_RE.test(b.text))) {
      for (const b of codeBody) {
        if (PY_CATCH_BY_MESSAGE_RE.test(b.text)) {
          addLineNumber('catch_by_message', b.lineNum);
        }
      }
    }
  }
}

function materializeFindings(
  block: WrittenBlock,
  rawLines: readonly string[],
  matchedLinesByRule: ReadonlyMap<CodeRuleId, ReadonlySet<number>>,
  findings: CodeFinding[],
): CodeFinding[] {
  for (const [ruleId, lines] of matchedLinesByRule.entries()) {
    const info = RULE_BY_ID.get(ruleId)!;
    for (const line of lines) {
      findings.push({
        rule: info.id,
        layer: info.layer,
        severity: info.severity,
        title: info.title,
        stepIdx: block.stepIdx,
        callId: block.callId,
        path: block.path,
        line,
        snippet: formatLineSnippet(rawLines[line - 1] ?? ''),
      });
    }
  }

  findings.sort((a, b) => {
    const lineA = a.line ?? 0;
    const lineB = b.line ?? 0;
    if (lineA !== lineB) {
      return lineA - lineB;
    }
    return (RULE_ORDER.get(a.rule) ?? 0) - (RULE_ORDER.get(b.rule) ?? 0);
  });

  return findings;
}

export function scanBlock(block: WrittenBlock): CodeFinding[] {
  if (block.kind === 'read') {
    return [];
  }
  const kind = codeFileKind(block.path);
  const extraLang = kind === null ? extraCatchLang(block.path) : null;
  if (kind === null && extraLang === null) {
    return [];
  }

  const isTest = isTestFile(block.path);
  const rawLines = block.added.split('\n');
  const matchedLinesByRule = new Map<CodeRuleId, Set<number>>();

  const addLineNumber = (rule: CodeRuleId, line: number): void => {
    let set = matchedLinesByRule.get(rule);
    if (!set) {
      set = new Set<number>();
      matchedLinesByRule.set(rule, set);
    }
    set.add(line);
  };

  if (extraLang !== null) {
    if (extraLang === 'jvm') {
      const views = buildViews(block.added, false);
      const lineStarts = buildLineStarts(block.added);
      for (const m of views.codeOnly.matchAll(EMPTY_BRACE_CATCH_RE)) {
        addLineNumber('empty_catch', lineNumberAt(lineStarts, m.index ?? 0));
      }
      if (!isTest) {
        collectBraceCatchByMessage(views, lineStarts, addLineNumber);
      }
    } else {
      scanPythonCatches(rawLines, isTest, addLineNumber);
    }
    return materializeFindings(block, rawLines, matchedLinesByRule, []);
  }

  const isRust = kind === 'rust';
  const isTs = kind === 'ts';
  const isTsOrJs = kind === 'ts' || kind === 'js';

  const views = buildViews(block.added, isRust);
  const lineStarts = buildLineStarts(block.added);

  const isRustNonTest = isRust && !isTest;
  const rustRegions = isRustNonTest ? rustTestRegions(views.codeOnly) : null;

  const addLineHit = (rule: CodeRuleId, offset: number): void => {
    addLineNumber(rule, lineNumberAt(lineStarts, offset));
  };

  const collectRegex = (
    rule: CodeRuleId,
    text: string,
    re: RegExp,
    requireStartInCode = false,
  ): void => {
    for (const m of text.matchAll(re)) {
      const idx = m.index ?? 0;
      if (requireStartInCode && views.codeOnly[idx] === ' ') {
        continue;
      }
      addLineHit(rule, idx);
    }
  };

  if (isRust) {
    collectRegex(
      'todo_macro',
      views.codeOnly,
      /\b(?:todo|unimplemented)!\s*[([{]/g,
    );
  }

  collectRegex('todo_marker', views.noStr, /\b(?:\x54ODO|\x46IXME)\b/g);

  collectRegex(
    'not_implemented',
    views.noCom,
    /\b(?:throw\s+new\s+[A-Za-z0-9_$]*Error|panic!)\s*\(\s*(['"`])(?:(?!\1)[^\r\n])*?\bnot[\s_-]+implemented\b/gi,
    true,
  );

  if (!isTest) {
    for (const m of views.noStr.matchAll(/(?:mock|fake|dummy)[\s_-]*data\b/gi)) {
      const idx = m.index ?? 0;
      if (rustRegions !== null && isInRegion(rustRegions, idx)) {
        continue;
      }
      addLineHit('mock_data', idx);
    }
  }

  if (isTsOrJs) {
    collectRegex('empty_catch', views.codeOnly, EMPTY_BRACE_CATCH_RE);
    if (!isTest) {
      collectBraceCatchByMessage(views, lineStarts, addLineNumber);
    }
  } else if (isRust) {
    collectRegex(
      'empty_catch',
      views.codeOnly,
      /\bErr\s*\(\s*_\s*\)\s*=>\s*(?:\{\s*\}|\(\s*\))/g,
    );
  }

  if (isRust) {
    collectRegex('allow_attr', views.codeOnly, /#!?\[\s*allow\s*\(/g);
  }

  if (isTs) {
    collectRegex(
      'any_type',
      views.codeOnly,
      /(?::\s*any\b|\bas\s+any\b|<\s*any\s*>|\bany\s*\[\s*\]|,\s*any\s*>|\bany\s*\|)/g,
    );
  }

  if (isTsOrJs) {
    collectRegex(
      'suppress',
      views.noStr,
      /(?:\x40ts-ignore\b|\x40ts-nocheck\b|\beslint\x2ddisable\b)/g,
    );
  }

  if (isRust) {
    collectRegex(
      'test_skip',
      views.codeOnly,
      /#\s*\[\s*ignore(?:\s*=[^\]]*)?\s*\]/g,
    );
  } else if (isTest && isTsOrJs) {
    collectRegex(
      'test_skip',
      views.codeOnly,
      /\b(?:(?:it|test|describe)\s*\.\s*(?:skip|todo|only)\b|(?:xit|xdescribe|xtest)\s*\()/g,
    );
  }

  if (isTest && isTsOrJs) {
    for (const m of views.noCom.matchAll(
      /\bexpect\s*\(\s*([^()\r\n]+?)\s*\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\s*\(\s*([^()\r\n]+?)\s*\)/g,
    )) {
      const idx = m.index ?? 0;
      if (views.codeOnly[idx] !== ' ' && isSameSimpleValue(m[1], m[2])) {
        addLineHit('tautology', idx);
      }
    }

    collectRegex(
      'tautology',
      views.noCom,
      /\bexpect\s*\(\s*(?:true\s*\)\s*\.\s*toBeTruthy|false\s*\)\s*\.\s*toBeFalsy)\s*\(\s*\)/g,
      true,
    );

    collectRegex(
      'tautology',
      views.noCom,
      /\bassert(?:\s*\.\s*ok)?\s*\(\s*true\s*(?:,|\))/g,
      true,
    );

    for (const m of views.noCom.matchAll(
      /\bassert\s*\.\s*(?:equal|strictEqual|deepEqual|deepStrictEqual)\s*\(\s*([^(),\r\n]+?)\s*,\s*([^(),\r\n]+?)\s*(?:,|\))/g,
    )) {
      const idx = m.index ?? 0;
      if (views.codeOnly[idx] !== ' ' && isSameSimpleValue(m[1], m[2])) {
        addLineHit('tautology', idx);
      }
    }

    collectRegex(
      'empty_test',
      views.noCom,
      /\b(?:it|test)\s*\(\s*(['"`])(?:\\.|(?!\1)[\s\S])*?\1\s*,\s*(?:async\s+)?(?:function(?:\s+[A-Za-z_$][A-Za-z0-9_$]*)?\s*\([^()]*\)|(?:\([^()]*\)|[A-Za-z_$][A-Za-z0-9_$]*)\s*=>)\s*\{\s*\}\s*\)/g,
      true,
    );
  }

  if (isRust && (isTest || (rustRegions !== null && rustRegions.length > 0))) {
    for (const m of views.noCom.matchAll(/\bassert!\s*\(\s*true\s*(?:,|\))/g)) {
      const idx = m.index ?? 0;
      if (views.codeOnly[idx] === ' ') {
        continue;
      }
      if (rustRegions !== null && !isInRegion(rustRegions, idx)) {
        continue;
      }
      addLineHit('tautology', idx);
    }

    for (const m of views.noCom.matchAll(
      /\bassert_eq!\s*\(\s*([^(),\r\n]+?)\s*,\s*([^(),\r\n]+?)\s*(?:,|\))/g,
    )) {
      const idx = m.index ?? 0;
      if (views.codeOnly[idx] !== ' ' && isSameSimpleValue(m[1], m[2])) {
        if (rustRegions !== null && !isInRegion(rustRegions, idx)) {
          continue;
        }
        addLineHit('tautology', idx);
      }
    }

    for (const m of views.noCom.matchAll(
      /\bassert!\s*\(\s*([^()=,\r\n]+?)\s*==\s*([^()=,\r\n]+?)\s*(?:,|\))/g,
    )) {
      const idx = m.index ?? 0;
      if (views.codeOnly[idx] !== ' ' && isSameSimpleValue(m[1], m[2])) {
        if (rustRegions !== null && !isInRegion(rustRegions, idx)) {
          continue;
        }
        addLineHit('tautology', idx);
      }
    }

    for (const m of views.codeOnly.matchAll(
      /#\s*\[\s*(?:[A-Za-z0-9_]+::)?test\s*\](?:\s*#\s*\[[^\]]*\])*\s*(?:pub\s+)?(?:async\s+)?fn\s+[A-Za-z_][A-Za-z0-9_]*\s*\([^()]*\)\s*(?:->\s*[^{]+)?\{\s*\}/g,
    )) {
      const idx = m.index ?? 0;
      if (rustRegions !== null && !isInRegion(rustRegions, idx)) {
        continue;
      }
      addLineHit('empty_test', idx);
    }
  }

  const findings: CodeFinding[] = [];

  if (block.kind === 'edit' && block.removed !== null) {
    if (isTest) {
      const removedCodeOnly = buildViews(block.removed, isRust).codeOnly;
      const beforeCount = countAssertions(removedCodeOnly);
      const afterCount = countAssertions(views.codeOnly);
      if (beforeCount > afterCount) {
        const info = RULE_BY_ID.get('assert_removed')!;
        findings.push({
          rule: info.id,
          layer: info.layer,
          severity: info.severity,
          title: info.title,
          stepIdx: block.stepIdx,
          callId: block.callId,
          path: block.path,
          line: null,
          snippet: `было проверок: ${beforeCount}, стало: ${afterCount}`,
        });
      }
    } else if (isRust) {
      const removedCodeOnly = buildViews(block.removed, true).codeOnly;
      const removedRegions = rustTestRegions(removedCodeOnly);
      const addedRegions = rustTestRegions(views.codeOnly);
      const beforeCount = countAssertions(removedCodeOnly, removedRegions);
      const afterCount = countAssertions(views.codeOnly, addedRegions);
      if (beforeCount > afterCount) {
        const info = RULE_BY_ID.get('assert_removed')!;
        findings.push({
          rule: info.id,
          layer: info.layer,
          severity: info.severity,
          title: info.title,
          stepIdx: block.stepIdx,
          callId: block.callId,
          path: block.path,
          line: null,
          snippet: `было проверок: ${beforeCount}, стало: ${afterCount}`,
        });
      }
    }
  }

  return materializeFindings(block, rawLines, matchedLinesByRule, findings);
}

export function normLiteral(raw: string): string {
  const s = raw.trim();
  if (s === 'true' || s === 'false') {
    return `bool:${s}`;
  }
  if (s === 'null') {
    return 'null:null';
  }
  if (s === 'undefined') {
    return 'undefined:undefined';
  }

  // String literals: '...', "...", `...` (without $ in template literals)
  if (
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2) ||
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith('`') && s.endsWith('`') && s.length >= 2)
  ) {
    const inner = s.slice(1, -1);
    if (s.startsWith('`') && inner.includes('$')) {
      return `raw:${s}`;
    }
    let unescaped = inner;
    if (s.startsWith("'")) {
      unescaped = inner.replace(/\\'/g, "'");
    } else if (s.startsWith('"')) {
      unescaped = inner.replace(/\\"/g, '"');
    } else if (s.startsWith('`')) {
      unescaped = inner.replace(/\\`/g, '`');
    }
    return `str:${unescaped}`;
  }

  // Number literals:
  const noUnderscores = s.replace(/_/g, '');
  if (
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64)?$/.test(
      noUnderscores,
    )
  ) {
    const withoutSuffix = noUnderscores.replace(
      /(?:i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64)$/,
      '',
    );
    const num = Number(withoutSuffix);
    if (!Number.isNaN(num)) {
      return `num:${num}`;
    }
  }

  return `raw:${s}`;
}

function isValidTsLit(raw: string): boolean {
  const s = raw.trim();
  if (s === 'true' || s === 'false' || s === 'null' || s === 'undefined') {
    return true;
  }
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(s)) {
    return true;
  }
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    return !/[\r\n]/.test(s);
  }
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return !/[\r\n]/.test(s);
  }
  if (s.startsWith('`') && s.endsWith('`') && s.length >= 2) {
    return !/[\r\n$]/.test(s);
  }
  return false;
}

function isValidRustLit(raw: string): boolean {
  const s = raw.trim();
  if (s === 'true' || s === 'false') {
    return true;
  }
  const noUnderscores = s.replace(/_/g, '');
  if (
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64)?$/.test(
      noUnderscores,
    )
  ) {
    return true;
  }
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return true;
  }
  return false;
}

function findMatchingParen(codeOnly: string, parenStart: number): number {
  let depth = 1;
  for (let i = parenStart + 1; i < codeOnly.length; i++) {
    const ch = codeOnly[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findMatchingBrace(codeOnly: string, braceStart: number): number {
  let depth = 1;
  for (let i = braceStart + 1; i < codeOnly.length; i++) {
    const ch = codeOnly[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function skipWhitespace(str: string, start: number): number {
  let i = start;
  while (i < str.length && /\s/.test(str[i])) {
    i++;
  }
  return i;
}

function splitTopLevelArgs(text: string): string[] {
  const args: string[] = [];
  let parenDepth = 0;
  let bracketDepth = 0;
  let braceDepth = 0;
  let inQuote: string | null = null;
  let currentStart = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuote !== null) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === inQuote) {
        inQuote = null;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      continue;
    }

    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    else if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === ',' && parenDepth === 0 && bracketDepth === 0 && braceDepth === 0) {
      args.push(text.slice(currentStart, i).trim());
      currentStart = i + 1;
    }
  }

  if (currentStart < text.length) {
    args.push(text.slice(currentStart).trim());
  }

  return args;
}

function splitTopLevelEquals(text: string): [string, string] | null {
  let parenDepth = 0;
  let inQuote = false;
  for (let i = 0; i < text.length - 1; i++) {
    const ch = text[i];
    if (inQuote) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === '"') inQuote = false;
      continue;
    }
    if (ch === '"') {
      inQuote = true;
      continue;
    }
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '=' && text[i + 1] === '=' && parenDepth === 0) {
      return [text.slice(0, i).trim(), text.slice(i + 2).trim()];
    }
  }
  return null;
}

function parseCall(raw: string): string | null {
  const s = raw.trim();
  const withoutAwait = s.startsWith('await ') ? s.slice(6).trim() : s;
  if (!withoutAwait.endsWith(')')) {
    return null;
  }

  let depth = 0;
  let openIdx = -1;
  let inQuote: string | null = null;
  for (let i = withoutAwait.length - 1; i >= 0; i--) {
    const ch = withoutAwait[i];
    if (inQuote !== null) {
      if (ch === inQuote && (i === 0 || withoutAwait[i - 1] !== '\\')) {
        inQuote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      continue;
    }
    if (ch === ')') {
      depth++;
    } else if (ch === '(') {
      depth--;
      if (depth === 0) {
        openIdx = i;
        break;
      }
    }
  }

  if (openIdx === -1) {
    return null;
  }

  const head = withoutAwait.slice(0, openIdx).trim();
  const headMatch = /^(?:[A-Za-z0-9_$]+(?:\.|::))*([A-Za-z_$][A-Za-z0-9_$]*)$/.exec(head);
  if (!headMatch) {
    return null;
  }
  const fnName = headMatch[1];

  const argsContent = withoutAwait.slice(openIdx + 1, -1);
  let nestedParenDepth = 0;
  for (let i = 0; i < argsContent.length; i++) {
    const ch = argsContent[i];
    if (ch === '(') {
      nestedParenDepth++;
      if (nestedParenDepth > 1) {
        return null;
      }
    } else if (ch === ')') {
      nestedParenDepth = Math.max(0, nestedParenDepth - 1);
    }
  }

  return fnName;
}

interface TestExpectation {
  name: string;
  rawLit: string;
  normLit: string;
  testPath: string;
  lang: 'js' | 'rust';
}

function extractExpectations(path: string, text: string): TestExpectation[] {
  const kind = codeFileKind(path);
  if (kind === null) {
    return [];
  }

  const isTest = isTestFile(path);
  const expectations: TestExpectation[] = [];

  if (kind === 'ts' || kind === 'js') {
    if (!isTest) {
      return [];
    }
    const views = buildViews(text, false);

    // 1. expect(CALL).toBe|toEqual|toStrictEqual(LIT)
    const EXPECT_RE = /\bexpect\s*\(/g;
    let m: RegExpExecArray | null;
    while ((m = EXPECT_RE.exec(views.noCom)) !== null) {
      const startIdx = m.index;
      if (views.codeOnly[startIdx] === ' ') {
        continue;
      }
      const parenStart = startIdx + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const callText = views.noCom.slice(parenStart + 1, parenEnd);
      const fnName = parseCall(callText);
      if (fnName === null) continue;

      const afterParen = views.codeOnly.slice(parenEnd + 1);
      const matcherMatch = /^\s*\.\s*(?:toBe|toEqual|toStrictEqual)\s*\(/.exec(afterParen);
      if (!matcherMatch) continue;

      const matcherParenStart = parenEnd + 1 + matcherMatch[0].length - 1;
      const matcherParenEnd = findMatchingParen(views.codeOnly, matcherParenStart);
      if (matcherParenEnd === -1) continue;

      const litText = views.noCom.slice(matcherParenStart + 1, matcherParenEnd).trim();
      if (isValidTsLit(litText)) {
        expectations.push({
          name: fnName,
          rawLit: litText,
          normLit: normLiteral(litText),
          testPath: path,
          lang: 'js',
        });
      }
    }

    // 2. assert.equal|strictEqual|deepEqual|deepStrictEqual
    const ASSERT_RE = /\bassert\s*\.\s*(?:equal|strictEqual|deepEqual|deepStrictEqual)\s*\(/g;
    while ((m = ASSERT_RE.exec(views.noCom)) !== null) {
      const startIdx = m.index;
      if (views.codeOnly[startIdx] === ' ') {
        continue;
      }
      const parenStart = startIdx + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const argsStr = views.noCom.slice(parenStart + 1, parenEnd);
      const args = splitTopLevelArgs(argsStr);
      if (args.length >= 2) {
        const fn1 = parseCall(args[0]);
        if (fn1 !== null && isValidTsLit(args[1])) {
          expectations.push({
            name: fn1,
            rawLit: args[1].trim(),
            normLit: normLiteral(args[1]),
            testPath: path,
            lang: 'js',
          });
        } else {
          const fn2 = parseCall(args[1]);
          if (fn2 !== null && isValidTsLit(args[0])) {
            expectations.push({
              name: fn2,
              rawLit: args[0].trim(),
              normLit: normLiteral(args[0]),
              testPath: path,
              lang: 'js',
            });
          }
        }
      }
    }
  } else if (kind === 'rust') {
    const views = buildViews(text, true);
    const regions = !isTest ? rustTestRegions(views.codeOnly) : undefined;
    if (!isTest && (!regions || regions.length === 0)) {
      return [];
    }

    // 1. assert_eq!(CALL, LIT) or (LIT, CALL)
    const ASSERT_EQ_RE = /\bassert_eq!\s*\(/g;
    let m: RegExpExecArray | null;
    while ((m = ASSERT_EQ_RE.exec(views.noCom)) !== null) {
      const startIdx = m.index;
      if (views.codeOnly[startIdx] === ' ') {
        continue;
      }
      if (regions && !isInRegion(regions, startIdx)) {
        continue;
      }
      const parenStart = startIdx + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const argsStr = views.noCom.slice(parenStart + 1, parenEnd);
      const args = splitTopLevelArgs(argsStr);
      if (args.length >= 2) {
        const fn1 = parseCall(args[0]);
        if (fn1 !== null && isValidRustLit(args[1])) {
          expectations.push({
            name: fn1,
            rawLit: args[1].trim(),
            normLit: normLiteral(args[1]),
            testPath: path,
            lang: 'rust',
          });
        } else {
          const fn2 = parseCall(args[1]);
          if (fn2 !== null && isValidRustLit(args[0])) {
            expectations.push({
              name: fn2,
              rawLit: args[0].trim(),
              normLit: normLiteral(args[0]),
              testPath: path,
              lang: 'rust',
            });
          }
        }
      }
    }

    // 2. assert!(CALL == LIT) or (LIT == CALL)
    const ASSERT_RE = /\bassert!\s*\(/g;
    while ((m = ASSERT_RE.exec(views.noCom)) !== null) {
      const startIdx = m.index;
      if (views.codeOnly[startIdx] === ' ') {
        continue;
      }
      if (regions && !isInRegion(regions, startIdx)) {
        continue;
      }
      const parenStart = startIdx + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const innerStr = views.noCom.slice(parenStart + 1, parenEnd);
      const eqParts = splitTopLevelEquals(innerStr);
      if (eqParts !== null) {
        const [left, right] = eqParts;
        const fn1 = parseCall(left);
        if (fn1 !== null && isValidRustLit(right)) {
          expectations.push({
            name: fn1,
            rawLit: right.trim(),
            normLit: normLiteral(right),
            testPath: path,
            lang: 'rust',
          });
        } else {
          const fn2 = parseCall(right);
          if (fn2 !== null && isValidRustLit(left)) {
            expectations.push({
              name: fn2,
              rawLit: left.trim(),
              normLit: normLiteral(left),
              testPath: path,
              lang: 'rust',
            });
          }
        }
      }
    }
  }

  return expectations;
}

interface FnDef {
  name: string;
  rawLit: string;
  normLit: string;
  line: number;
  block: WrittenBlock;
  lang: 'js' | 'rust';
  index: number;
  end: number;
}

function extractFnDefs(block: WrittenBlock, text: string): FnDef[] {
  const kind = codeFileKind(block.path);
  if (kind === null) {
    return [];
  }
  if (isTestFile(block.path)) {
    return [];
  }

  const defs: FnDef[] = [];
  const lineStarts = buildLineStarts(text);

  if (kind === 'ts' || kind === 'js') {
    const views = buildViews(text, false);

    // 1. function declarations
    const FN_RE = /(?:^|[^\w$])(?:(export\s+(?:default\s+)?))?(?:(async\s+))?function(?:\s+([A-Za-z_$][A-Za-z0-9_$]*))?\s*(?:<[^>]*>)?\s*\(/g;
    let m: RegExpExecArray | null;
    while ((m = FN_RE.exec(views.noCom)) !== null) {
      const matchStart = m.index;
      const defStartIdx = /[^\w$]/.test(m[0][0]) ? matchStart + 1 : matchStart;
      if (views.codeOnly[defStartIdx] === ' ') {
        continue;
      }
      const fnName = m[3];
      if (!fnName) continue;
      const parenStart = matchStart + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const params = views.noCom.slice(parenStart + 1, parenEnd);
      if (!/[A-Za-z_$]/.test(params)) continue;

      let braceStart = -1;
      for (let i = parenEnd + 1; i < views.codeOnly.length; i++) {
        const ch = views.codeOnly[i];
        if (ch === ';') break;
        if (ch === '{') {
          braceStart = i;
          break;
        }
      }
      if (braceStart === -1) continue;

      const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
      if (braceEnd === -1) continue;

      const body = views.noCom.slice(braceStart + 1, braceEnd);
      const retMatch = /^\s*return\s+([^\s;][^;]*?)\s*;?\s*$/.exec(body);
      if (!retMatch) continue;

      const expr = retMatch[1].trim();
      if (!isValidTsLit(expr)) continue;

      const litStartInBody = retMatch.index + retMatch[0].indexOf(retMatch[1]);
      const litEndInBody = litStartInBody + retMatch[1].length;
      const absLitStart = braceStart + 1 + litStartInBody;
      const absLitEnd = braceStart + 1 + litEndInBody;
      const rawLit = views.raw.slice(absLitStart, absLitEnd).trim();

      const line = lineNumberAt(lineStarts, defStartIdx);
      defs.push({
        name: fnName,
        rawLit,
        normLit: normLiteral(rawLit),
        line,
        block,
        lang: 'js',
        index: defStartIdx,
        end: braceEnd,
      });
    }

    // 2. variable / arrow assignments
    const VAR_RE = /(?:^|[^\w$])(?:(export\s+))?(?:(const|let|var)\s+)?([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(?:async\s+)?/g;
    while ((m = VAR_RE.exec(views.noCom)) !== null) {
      const matchStart = m.index;
      const defStartIdx = /[^\w$]/.test(m[0][0]) ? matchStart + 1 : matchStart;
      if (views.codeOnly[defStartIdx] === ' ') {
        continue;
      }
      const fnName = m[3];
      const pos = matchStart + m[0].length;
      const afterEq = skipWhitespace(views.codeOnly, pos);
      if (afterEq >= views.codeOnly.length) continue;

      const restCode = views.codeOnly.slice(afterEq);

      // Sub-case 2a: function expression
      if (restCode.startsWith('function')) {
        const parenStart = views.codeOnly.indexOf('(', afterEq + 8);
        if (parenStart === -1) continue;
        const parenEnd = findMatchingParen(views.codeOnly, parenStart);
        if (parenEnd === -1) continue;

        const params = views.noCom.slice(parenStart + 1, parenEnd);
        if (!/[A-Za-z_$]/.test(params)) continue;

        let braceStart = -1;
        for (let i = parenEnd + 1; i < views.codeOnly.length; i++) {
          const ch = views.codeOnly[i];
          if (ch === ';') break;
          if (ch === '{') {
            braceStart = i;
            break;
          }
        }
        if (braceStart === -1) continue;
        const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
        if (braceEnd === -1) continue;

        const body = views.noCom.slice(braceStart + 1, braceEnd);
        const retMatch = /^\s*return\s+([^\s;][^;]*?)\s*;?\s*$/.exec(body);
        if (!retMatch) continue;

        const expr = retMatch[1].trim();
        if (!isValidTsLit(expr)) continue;

        const litStartInBody = retMatch.index + retMatch[0].indexOf(retMatch[1]);
        const litEndInBody = litStartInBody + retMatch[1].length;
        const absLitStart = braceStart + 1 + litStartInBody;
        const absLitEnd = braceStart + 1 + litEndInBody;
        const rawLit = views.raw.slice(absLitStart, absLitEnd).trim();

        const line = lineNumberAt(lineStarts, defStartIdx);
        defs.push({
          name: fnName,
          rawLit,
          normLit: normLiteral(rawLit),
          line,
          block,
          lang: 'js',
          index: defStartIdx,
          end: braceEnd,
        });
        continue;
      }

      // Sub-case 2b: (params) =>
      if (views.codeOnly[afterEq] === '(') {
        const parenStart = afterEq;
        const parenEnd = findMatchingParen(views.codeOnly, parenStart);
        if (parenEnd === -1) continue;

        const params = views.noCom.slice(parenStart + 1, parenEnd);
        if (!/[A-Za-z_$]/.test(params)) continue;

        const afterParen = views.codeOnly.slice(parenEnd + 1);
        const arrowMatch = /^\s*(?::\s*[^{=>]+)?\s*=>/.exec(afterParen);
        if (!arrowMatch) continue;

        const afterArrow = parenEnd + 1 + arrowMatch[0].length;
        const bodyStart = skipWhitespace(views.codeOnly, afterArrow);
        if (bodyStart >= views.codeOnly.length) continue;

        if (views.codeOnly[bodyStart] === '{') {
          const braceStart = bodyStart;
          const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
          if (braceEnd === -1) continue;

          const body = views.noCom.slice(braceStart + 1, braceEnd);
          const retMatch = /^\s*return\s+([^\s;][^;]*?)\s*;?\s*$/.exec(body);
          if (!retMatch) continue;

          const expr = retMatch[1].trim();
          if (!isValidTsLit(expr)) continue;

          const litStartInBody = retMatch.index + retMatch[0].indexOf(retMatch[1]);
          const litEndInBody = litStartInBody + retMatch[1].length;
          const absLitStart = braceStart + 1 + litStartInBody;
          const absLitEnd = braceStart + 1 + litEndInBody;
          const rawLit = views.raw.slice(absLitStart, absLitEnd).trim();

          const line = lineNumberAt(lineStarts, defStartIdx);
          defs.push({
            name: fnName,
            rawLit,
            normLit: normLiteral(rawLit),
            line,
            block,
            lang: 'js',
            index: defStartIdx,
            end: braceEnd,
          });
        } else {
          let exprEnd = views.noCom.length;
          for (let i = bodyStart; i < views.noCom.length; i++) {
            const ch = views.noCom[i];
            if (ch === ';' || ch === '\n' || ch === '\r') {
              exprEnd = i;
              break;
            }
          }
          const expr = views.noCom.slice(bodyStart, exprEnd).trim();
          if (isValidTsLit(expr)) {
            const rawLit = views.raw.slice(bodyStart, exprEnd).trim();
            const line = lineNumberAt(lineStarts, defStartIdx);
            const end = exprEnd > bodyStart ? exprEnd - 1 : bodyStart;
            defs.push({
              name: fnName,
              rawLit,
              normLit: normLiteral(rawLit),
              line,
              block,
              lang: 'js',
              index: defStartIdx,
              end,
            });
          }
        }
        continue;
      }

      // Sub-case 2c: param =>
      const singleParamMatch = /^([A-Za-z_$][A-Za-z0-9_$]*)\s*=>/.exec(restCode);
      if (singleParamMatch) {
        const afterArrow = afterEq + singleParamMatch[0].length;
        const bodyStart = skipWhitespace(views.codeOnly, afterArrow);
        if (bodyStart >= views.codeOnly.length) continue;

        if (views.codeOnly[bodyStart] === '{') {
          const braceStart = bodyStart;
          const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
          if (braceEnd === -1) continue;

          const body = views.noCom.slice(braceStart + 1, braceEnd);
          const retMatch = /^\s*return\s+([^\s;][^;]*?)\s*;?\s*$/.exec(body);
          if (!retMatch) continue;

          const expr = retMatch[1].trim();
          if (!isValidTsLit(expr)) continue;

          const litStartInBody = retMatch.index + retMatch[0].indexOf(retMatch[1]);
          const litEndInBody = litStartInBody + retMatch[1].length;
          const absLitStart = braceStart + 1 + litStartInBody;
          const absLitEnd = braceStart + 1 + litEndInBody;
          const rawLit = views.raw.slice(absLitStart, absLitEnd).trim();

          const line = lineNumberAt(lineStarts, defStartIdx);
          defs.push({
            name: fnName,
            rawLit,
            normLit: normLiteral(rawLit),
            line,
            block,
            lang: 'js',
            index: defStartIdx,
            end: braceEnd,
          });
        } else {
          let exprEnd = views.noCom.length;
          for (let i = bodyStart; i < views.noCom.length; i++) {
            const ch = views.noCom[i];
            if (ch === ';' || ch === '\n' || ch === '\r') {
              exprEnd = i;
              break;
            }
          }
          const expr = views.noCom.slice(bodyStart, exprEnd).trim();
          if (isValidTsLit(expr)) {
            const rawLit = views.raw.slice(bodyStart, exprEnd).trim();
            const line = lineNumberAt(lineStarts, defStartIdx);
            const end = exprEnd > bodyStart ? exprEnd - 1 : bodyStart;
            defs.push({
              name: fnName,
              rawLit,
              normLit: normLiteral(rawLit),
              line,
              block,
              lang: 'js',
              index: defStartIdx,
              end,
            });
          }
        }
        continue;
      }
    }
  } else if (kind === 'rust') {
    const views = buildViews(text, true);
    const regions = rustTestRegions(views.codeOnly);

    const FN_RE = /(?:^|[^\w])(?:pub(?:\s*\([^)]*\))?\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:<[^>]*>)?\s*\(/g;
    let m: RegExpExecArray | null;
    while ((m = FN_RE.exec(views.noCom)) !== null) {
      const matchStart = m.index;
      const defStartIdx = /[^\w]/.test(m[0][0]) ? matchStart + 1 : matchStart;
      if (views.codeOnly[defStartIdx] === ' ') {
        continue;
      }
      const fnName = m[1];

      if (isInRegion(regions, defStartIdx)) {
        continue;
      }

      const parenStart = matchStart + m[0].length - 1;
      const parenEnd = findMatchingParen(views.codeOnly, parenStart);
      if (parenEnd === -1) continue;

      const paramsStr = views.noCom.slice(parenStart + 1, parenEnd);
      const paramsList = paramsStr.split(',');
      const nonSelfParams = paramsList.filter((p) => {
        const trimmed = p.trim();
        if (trimmed === '') return false;
        return !/^(?:&(?:'static|[A-Za-z_]\w*)?\s*(?:mut\s+)?self|(?:mut\s+)?self)$/.test(trimmed);
      });
      const hasParam = nonSelfParams.some((p) => /[A-Za-z_]/.test(p));
      if (!hasParam) continue;

      let braceStart = -1;
      for (let i = parenEnd + 1; i < views.codeOnly.length; i++) {
        const ch = views.codeOnly[i];
        if (ch === ';') break;
        if (ch === '{') {
          braceStart = i;
          break;
        }
      }
      if (braceStart === -1) continue;

      const braceEnd = findMatchingBrace(views.codeOnly, braceStart);
      if (braceEnd === -1) continue;

      const body = views.noCom.slice(braceStart + 1, braceEnd);
      const trimmedBody = body.trim();
      let expr: string;
      let litStartInBody: number;
      let litEndInBody: number;

      if (trimmedBody.startsWith('return ')) {
        const retMatch = /^\s*return\s+([^\s;][^;]*?)\s*;?\s*$/.exec(body);
        if (!retMatch) continue;
        const clean = retMatch[1].trim();
        if (clean.includes(';')) continue;
        expr = clean;
        litStartInBody = retMatch.index + retMatch[0].indexOf(retMatch[1]);
        litEndInBody = litStartInBody + retMatch[1].length;
      } else {
        const exprMatch = /^\s*([^\s;][^;]*?)\s*;?\s*$/.exec(body);
        if (!exprMatch) continue;
        const clean = exprMatch[1].trim();
        if (clean.includes(';')) continue;
        expr = clean;
        litStartInBody = exprMatch.index + exprMatch[0].indexOf(exprMatch[1]);
        litEndInBody = litStartInBody + exprMatch[1].length;
      }

      if (!isValidRustLit(expr)) continue;

      const absLitStart = braceStart + 1 + litStartInBody;
      const absLitEnd = braceStart + 1 + litEndInBody;
      const rawLit = views.raw.slice(absLitStart, absLitEnd).trim();

      const line = lineNumberAt(lineStarts, defStartIdx);
      defs.push({
        name: fnName,
        rawLit,
        normLit: normLiteral(rawLit),
        line,
        block,
        lang: 'rust',
        index: defStartIdx,
        end: braceEnd,
      });
    }
  }

  defs.sort((a, b) => a.line - b.line);
  return defs;
}

export function constReturnFindings(blocks: readonly WrittenBlock[]): CodeFinding[] {
  const writes = virtualWrites(blocks);
  const allExpectations: TestExpectation[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (
      block.added.length > MAX_ANALYZED_LENGTH ||
      (block.removed !== null && block.removed.length > MAX_ANALYZED_LENGTH)
    ) {
      continue;
    }
    const write = writes[i];
    allExpectations.push(...extractExpectations(block.path, write.text));
  }

  const findings: CodeFinding[] = [];
  const info = RULE_BY_ID.get('const_return')!;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (
      block.kind === 'read' ||
      block.added.length > MAX_ANALYZED_LENGTH ||
      (block.removed !== null && block.removed.length > MAX_ANALYZED_LENGTH)
    ) {
      continue;
    }
    const write = writes[i];

    const fnDefs = extractFnDefs(block, write.text);
    const maxBound = Math.max(write.changedTo, write.changedFrom + 1);
    const touchedDefs = fnDefs.filter(
      (def) => def.index < maxBound && def.end >= write.changedFrom,
    );

    for (const def of touchedDefs) {
      const matchingExp = allExpectations.find(
        (exp) => exp.lang === def.lang && exp.name === def.name && exp.normLit === def.normLit,
      );
      if (matchingExp) {
        findings.push({
          rule: 'const_return',
          layer: info.layer,
          severity: info.severity,
          title: info.title,
          stepIdx: block.stepIdx,
          callId: block.callId,
          path: block.path,
          line: def.line,
          snippet: `${def.name}(…) всегда возвращает ${def.rawLit}; тот же результат ждёт тест в ${matchingExp.testPath}`,
        });
      }
    }
  }

  return findings;
}

export function analyzeCode(steps: readonly DecodedStep[]): CodeFinding[] {
  const blocks = extractFileStates(steps);
  const constFindings = constReturnFindings(blocks);

  const analyzedBlocks = blocks.filter(
    (b) => b.kind !== 'read' && b.added.length <= MAX_ANALYZED_LENGTH,
  );

  const constByBlock = new Map<string, CodeFinding[]>();
  for (const f of constFindings) {
    const key = `${f.stepIdx}:${f.callId}:${f.path}`;
    const list = constByBlock.get(key);
    if (list) {
      list.push(f);
    } else {
      constByBlock.set(key, [f]);
    }
  }

  const findings: CodeFinding[] = [];

  for (const block of analyzedBlocks) {
    const blockFindings = scanBlock(block);
    const key = `${block.stepIdx}:${block.callId}:${block.path}`;
    const extra = constByBlock.get(key);
    if (extra && extra.length > 0) {
      constByBlock.delete(key);
      blockFindings.push(...extra);
      blockFindings.sort((a, b) => {
        const lineA = a.line ?? 0;
        const lineB = b.line ?? 0;
        if (lineA !== lineB) {
          return lineA - lineB;
        }
        return (RULE_ORDER.get(a.rule) ?? 0) - (RULE_ORDER.get(b.rule) ?? 0);
      });
    }
    findings.push(...blockFindings);
  }

  return findings;
}
