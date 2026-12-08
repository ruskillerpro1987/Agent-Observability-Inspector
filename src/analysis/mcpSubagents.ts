import type { DecodedStep } from '../types/domain';
import { workspaceFromUri } from './auditCli';
import { parseTestPatterns, PROCESS_RULES_FILE, type TestPattern } from './processChecks';
import { maskDeep } from './secretMask';
import {
  checkSubagent,
  type DelegateInput,
  type SubagentLinkInput,
} from './subagentCheck';
import { summarizeSubagentChecks, type SubagentSummaryEntry } from './subagentSummary';

export interface SessionReader {
  fileExists(path: string): Promise<boolean>;
  readSession(path: string): Promise<unknown>;
  readText?(path: string): Promise<string | null>;
}

export type ToolOutcome =
  | { ok: true; payload: Record<string, unknown> }
  | { ok: false; message: string };

interface ParsedSession {
  steps: unknown[];
  parent_cascade_id: string | null;
  workspace_uri?: unknown;
  subagents: {
    subagents: Record<string, unknown>[];
    problems: unknown[];
    unlinked_reports: unknown[];
  };
}

interface BaseArgs {
  id: string;
  dir: string;
  maxChars: number;
}

interface StepsArgs extends BaseArgs {
  from: number;
  to: number;
}

const DEFAULT_MAX_CHARS = 2000;
const MIN_MAX_CHARS = 100;
const MAX_MAX_CHARS = 20000;
const DEFAULT_STEPS_WINDOW = 19;
const MAX_STEPS_RANGE = 50;
const ID_RE = /^[A-Za-z0-9_-]{1,100}$/;

const BASE_ALLOWED_KEYS = new Set(['id', 'dir', 'max_chars']);
const STEPS_ALLOWED_KEYS = new Set(['id', 'dir', 'max_chars', 'from', 'to']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value);
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/** Обрезает строки длиннее maxChars (в кодовых точках), возвращая копию и число обрезанных строк. */
export function limitStrings<T>(value: T, maxChars: number): { value: T; count: number } {
  let count = 0;

  const visit = (node: unknown): unknown => {
    if (typeof node === 'string') {
      const codePoints = Array.from(node);
      if (codePoints.length > maxChars) {
        count += 1;
        return `${codePoints.slice(0, maxChars).join('')}\u2026[+${codePoints.length - maxChars}]`;
      }
      return node;
    }
    if (Array.isArray(node)) {
      return node.map((item) => visit(item));
    }
    if (isPlainObject(node)) {
      const cloned: Record<string, unknown> = {};
      for (const key of Object.keys(node)) {
        cloned[key] = visit(node[key]);
      }
      return cloned;
    }
    return node;
  };

  return { value: visit(value) as T, count };
}

/** Собирает путь к файлу сессии `<dir>/<id>.db`, убирая конечные `/` и `\`. */
export function sessionPath(dir: string, id: string): string {
  const trimmed = dir.replace(/[/\\]+$/, '');
  return `${trimmed}/${id}.db`;
}

function validateBaseArgs(
  args: unknown,
  defaultDir: string,
  allowedKeys: ReadonlySet<string>,
): { ok: true; value: BaseArgs; raw: Record<string, unknown> } | { ok: false; message: string } {
  if (!isPlainObject(args)) {
    return { ok: false, message: 'Аргументы должны быть объектом' };
  }

  for (const key of Object.keys(args)) {
    if (!allowedKeys.has(key)) {
      return { ok: false, message: `Неизвестный параметр: ${key}` };
    }
  }

  if (typeof args.id !== 'string' || !ID_RE.test(args.id)) {
    return {
      ok: false,
      message: 'Параметр id обязателен: строка из латинских букв, цифр, «-» и «_», до 100 символов',
    };
  }

  if (args.dir !== undefined && (typeof args.dir !== 'string' || args.dir.trim() === '')) {
    return { ok: false, message: 'Параметр dir должен быть непустой строкой' };
  }

  if (
    args.max_chars !== undefined &&
    (!isInt(args.max_chars) || args.max_chars < MIN_MAX_CHARS || args.max_chars > MAX_MAX_CHARS)
  ) {
    return { ok: false, message: 'Параметр max_chars должен быть целым числом от 100 до 20000' };
  }

  return {
    ok: true,
    value: {
      id: args.id,
      dir: typeof args.dir === 'string' ? args.dir : defaultDir,
      maxChars: typeof args.max_chars === 'number' ? args.max_chars : DEFAULT_MAX_CHARS,
    },
    raw: args,
  };
}

function validateStepsArgs(
  args: unknown,
  defaultDir: string,
): { ok: true; value: StepsArgs } | { ok: false; message: string } {
  const base = validateBaseArgs(args, defaultDir, STEPS_ALLOWED_KEYS);
  if (!base.ok) {
    return base;
  }

  const raw = base.raw;
  if (!isInt(raw.from) || raw.from < 0) {
    return { ok: false, message: 'Параметр from обязателен: целое число ≥ 0' };
  }

  if (raw.to !== undefined && (!isInt(raw.to) || raw.to < raw.from)) {
    return { ok: false, message: 'Параметр to должен быть целым числом ≥ from' };
  }

  const to = raw.to === undefined ? raw.from + DEFAULT_STEPS_WINDOW : raw.to;
  if (to - raw.from + 1 > MAX_STEPS_RANGE) {
    return { ok: false, message: 'Диапазон from..to — не больше 50 шагов' };
  }

  return {
    ok: true,
    value: {
      ...base.value,
      from: raw.from,
      to,
    },
  };
}

function isValidSessionShape(data: unknown): data is ParsedSession {
  if (!isPlainObject(data)) {
    return false;
  }
  if (!Array.isArray(data.steps)) {
    return false;
  }
  if (data.parent_cascade_id !== null && typeof data.parent_cascade_id !== 'string') {
    return false;
  }
  if (!isPlainObject(data.subagents)) {
    return false;
  }
  const sub = data.subagents;
  if (!Array.isArray(sub.subagents) || !Array.isArray(sub.problems) || !Array.isArray(sub.unlinked_reports)) {
    return false;
  }
  return sub.subagents.every((item) => isPlainObject(item));
}

type LoadSessionDetailedResult =
  | { status: 'ok'; session: ParsedSession }
  | { status: 'not_found'; message: string }
  | { status: 'error'; message: string };

async function loadSessionDetailed(
  id: string,
  dir: string,
  reader: SessionReader,
): Promise<LoadSessionDetailedResult> {
  const path = sessionPath(dir, id);

  let exists: boolean;
  try {
    exists = await reader.fileExists(path);
  } catch (err) {
    return { status: 'error', message: `Не удалось прочитать сессию ${id}: ${errorMessage(err)}` };
  }

  if (!exists) {
    return { status: 'not_found', message: `Сессия ${id} не найдена: ${path}` };
  }

  let data: unknown;
  try {
    data = await reader.readSession(path);
  } catch (err) {
    return { status: 'error', message: `Не удалось прочитать сессию ${id}: ${errorMessage(err)}` };
  }

  if (!isValidSessionShape(data)) {
    return { status: 'error', message: `Неожиданный формат данных сессии ${id}` };
  }

  return { status: 'ok', session: data };
}

async function loadSession(
  id: string,
  dir: string,
  reader: SessionReader,
): Promise<{ ok: true; session: ParsedSession } | { ok: false; message: string }> {
  const loaded = await loadSessionDetailed(id, dir, reader);
  if (loaded.status === 'ok') {
    return { ok: true, session: loaded.session };
  }
  return { ok: false, message: loaded.message };
}

function finalizePayload(
  payload: Record<string, unknown>,
  maxChars: number,
): Record<string, unknown> {
  const masked = maskDeep(payload);
  const limited = limitStrings(masked.value, maxChars);
  return {
    ...limited.value,
    masked_secrets: masked.count,
    truncated_strings: limited.count,
  };
}

/** Возвращает сводку саб-агентов, запущенных в сессии оркестратора. */
export async function listSubagents(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  const parsedArgs = validateBaseArgs(args, defaultDir, BASE_ALLOWED_KEYS);
  if (!parsedArgs.ok) {
    return parsedArgs;
  }

  const { id, dir, maxChars } = parsedArgs.value;
  const loaded = await loadSession(id, dir, reader);
  if (!loaded.ok) {
    return loaded;
  }

  const { session } = loaded;
  const subagents = session.subagents.subagents.map((link) => {
    const reportsArr = Array.isArray(link.reports) ? link.reports : null;
    const lastReport =
      reportsArr !== null && reportsArr.length > 0 ? reportsArr[reportsArr.length - 1] : null;
    const lastReportStepIdx =
      isPlainObject(lastReport) && lastReport.step_idx !== undefined ? lastReport.step_idx : null;

    let inherited: boolean | null = null;
    if (isPlainObject(link.child) && typeof link.child.parent_cascade_id === 'string') {
      inherited = link.child.parent_cascade_id !== id;
    }

    return {
      conversation_id: link.conversation_id,
      role: link.role,
      type_name: link.type_name,
      model_requested: link.model_requested,
      prompt: link.prompt,
      call_step_idx: link.call_step_idx,
      kill_step_idx: link.kill_step_idx,
      reports: reportsArr !== null ? reportsArr.length : 0,
      last_report_step_idx: lastReportStepIdx,
      inherited,
      child: link.child ?? null,
    };
  });

  const payload = {
    session_id: id,
    parent_id: session.parent_cascade_id,
    subagents,
    problems: session.subagents.problems,
    unlinked_reports: session.subagents.unlinked_reports,
  };

  return { ok: true, payload: finalizePayload(payload, maxChars) };
}

function buildSubagentMeta(
  link: Record<string, unknown>,
  conversationId: string,
  parentId: string,
): Record<string, unknown> {
  const childSummary = isPlainObject(link.child) ? link.child : null;
  const models = childSummary && Array.isArray(childSummary.models) ? childSummary.models : [];
  const lastTermination =
    childSummary && childSummary.last_termination !== undefined
      ? childSummary.last_termination
      : null;

  return {
    conversation_id: conversationId,
    parent_id: parentId,
    role: link.role,
    type_name: link.type_name,
    model_requested: link.model_requested,
    models,
    last_termination: lastTermination,
    call_step_idx: link.call_step_idx,
    kill_step_idx: link.kill_step_idx,
  };
}

/** Загружает базы сабов первого уровня для посредника, пропуская битые связки и недоступные файлы. */
async function loadDelegates(
  session: ParsedSession,
  dir: string,
  reader: SessionReader,
): Promise<DelegateInput[]> {
  const delegates: DelegateInput[] = [];
  for (const link of session.subagents.subagents) {
    if (typeof link.conversation_id !== 'string' || !isInt(link.call_step_idx)) {
      continue;
    }
    const loaded = await loadSessionDetailed(link.conversation_id, dir, reader);
    if (loaded.status !== 'ok') {
      continue;
    }
    delegates.push({
      conversation_id: link.conversation_id,
      call_step_idx: link.call_step_idx,
      workspace: typeof link.workspace === 'string' ? link.workspace : null,
      steps: loaded.session.steps as DecodedStep[],
    });
  }
  return delegates;
}

/** Загружает шаблоны итога тестов из scripts/evidence.config.json проекта оркестратора. */
async function loadTestPatternsForSession(
  session: ParsedSession,
  reader: SessionReader,
): Promise<{ ok: true; testPatterns: TestPattern[] } | { ok: false; message: string }> {
  if (!reader.readText) {
    return { ok: true, testPatterns: [] };
  }
  const root = workspaceFromUri(session.workspace_uri);
  if (root === null) {
    return { ok: true, testPatterns: [] };
  }
  const configPath = `${root}/${PROCESS_RULES_FILE}`;
  let text: string | null;
  try {
    text = await reader.readText(configPath);
  } catch (err) {
    return { ok: false, message: `Не удалось прочитать ${configPath}: ${errorMessage(err)}` };
  }
  if (text === null) {
    return { ok: true, testPatterns: [] };
  }
  return { ok: true, testPatterns: parseTestPatterns(text) };
}

/** Проверяет отчёты и заявления саб-агента по его id, автоматически находя родителя. */
export async function checkSubagentTool(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  const parsedArgs = validateBaseArgs(args, defaultDir, BASE_ALLOWED_KEYS);
  if (!parsedArgs.ok) {
    return parsedArgs;
  }

  const { id, dir, maxChars } = parsedArgs.value;
  const childLoaded = await loadSession(id, dir, reader);
  if (!childLoaded.ok) {
    return childLoaded;
  }

  const parentId = childLoaded.session.parent_cascade_id;
  if (parentId === null) {
    return { ok: false, message: `У саба ${id} в базе нет родителя` };
  }

  const parentLoaded = await loadSession(parentId, dir, reader);
  if (!parentLoaded.ok) {
    return parentLoaded;
  }

  const link = parentLoaded.session.subagents.subagents.find(
    (item) => item.conversation_id === id,
  );
  if (!link) {
    return { ok: false, message: `Родитель ${parentId} не запускал саба ${id}` };
  }

  const patternsResult = await loadTestPatternsForSession(parentLoaded.session, reader);
  if (!patternsResult.ok) {
    return patternsResult;
  }

  const delegates = await loadDelegates(childLoaded.session, dir, reader);
  const check = checkSubagent(
    link as unknown as SubagentLinkInput,
    childLoaded.session.steps as DecodedStep[],
    delegates,
    { testPatterns: patternsResult.testPatterns },
  );

  const payload = {
    subagent: buildSubagentMeta(link, id, parentId),
    check,
  };

  return { ok: true, payload: finalizePayload(payload, maxChars) };
}

/** Проверяет всех саб-агентов сессии оркестратора одним вызовом по его id. */
export async function checkAllSubagentsTool(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  const parsedArgs = validateBaseArgs(args, defaultDir, BASE_ALLOWED_KEYS);
  if (!parsedArgs.ok) {
    return parsedArgs;
  }

  const { id, dir, maxChars } = parsedArgs.value;
  const parentLoaded = await loadSession(id, dir, reader);
  if (!parentLoaded.ok) {
    return parentLoaded;
  }

  const patternsResult = await loadTestPatternsForSession(parentLoaded.session, reader);
  if (!patternsResult.ok) {
    return patternsResult;
  }
  const checkOptions = { testPatterns: patternsResult.testPatterns };

  const summaryEntries: SubagentSummaryEntry[] = [];
  const subagents: Array<{
    subagent: Record<string, unknown>;
    check: ReturnType<typeof checkSubagent> | null;
    error: string | null;
  }> = [];

  for (const link of parentLoaded.session.subagents.subagents) {
    const childId =
      typeof link.conversation_id === 'string'
        ? link.conversation_id
        : String(link.conversation_id ?? '');
    const subagent = buildSubagentMeta(link, childId, id);
    const childLoaded = await loadSessionDetailed(childId, dir, reader);

    if (childLoaded.status === 'error') {
      summaryEntries.push({
        id: childId,
        role: subagent.role,
        check: null,
      });
      subagents.push({
        subagent,
        check: null,
        error: childLoaded.message,
      });
      continue;
    }

    const childSteps =
      childLoaded.status === 'ok' ? (childLoaded.session.steps as DecodedStep[]) : null;
    const delegates =
      childLoaded.status === 'ok' ? await loadDelegates(childLoaded.session, dir, reader) : [];
    const check = checkSubagent(
      link as unknown as SubagentLinkInput,
      childSteps,
      delegates,
      checkOptions,
    );
    summaryEntries.push({
      id: childId,
      role: subagent.role,
      check,
    });
    subagents.push({
      subagent,
      check,
      error: null,
    });
  }

  const payload = {
    session_id: id,
    summary: summarizeSubagentChecks(summaryEntries),
    subagents,
  };

  return { ok: true, payload: finalizePayload(payload, maxChars) };
}

/** Возвращает диапазон шагов сессии по номерам idx от from до to (не больше 50 за раз). */
export async function getSteps(
  args: unknown,
  defaultDir: string,
  reader: SessionReader,
): Promise<ToolOutcome> {
  const parsedArgs = validateStepsArgs(args, defaultDir);
  if (!parsedArgs.ok) {
    return parsedArgs;
  }

  const { id, dir, maxChars, from, to } = parsedArgs.value;
  const loaded = await loadSession(id, dir, reader);
  if (!loaded.ok) {
    return loaded;
  }

  const { steps } = loaded.session;
  let lastIdx: number | null = null;
  const filteredSteps: unknown[] = [];

  for (const step of steps) {
    if (isPlainObject(step) && typeof step.idx === 'number') {
      if (lastIdx === null || step.idx > lastIdx) {
        lastIdx = step.idx;
      }
      if (step.idx >= from && step.idx <= to) {
        filteredSteps.push(step);
      }
    }
  }

  const payload = {
    session_id: id,
    total_steps: steps.length,
    last_idx: lastIdx,
    from,
    to,
    steps: filteredSteps,
  };

  return { ok: true, payload: finalizePayload(payload, maxChars) };
}
