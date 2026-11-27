import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
import type { CommitFilesEntry, ProjectRuleFiles } from '../analysis/autoRules';
import type { SessionDetails, SessionList } from '../types/sessions';
import { parseTimeTravelSnapshot, type TimeTravelSnapshot } from '../types/timetravel';
import type { SubagentLoad } from './orchestratorReviewLoader';

export interface SystemStatus {
  app_version: string;
  session_count: number;
}

export interface IpcError {
  message: string;
}

export class IpcCommandError extends Error {
  override readonly name = 'IpcCommandError';
  readonly code: string | null;

  constructor(message: string, code: string | null = null) {
    super(message);
    this.code = code;
  }
}

function normalizeIpcError(err: unknown): IpcCommandError {
  if (err instanceof IpcCommandError) {
    return err;
  }
  if (typeof err === 'string') {
    return new IpcCommandError(err, null);
  }
  if (err instanceof Error) {
    return new IpcCommandError(err.message, null);
  }
  if (err !== null && typeof err === 'object') {
    if ('message' in err && typeof (err as { message: unknown }).message === 'string') {
      const code =
        'code' in err && typeof (err as { code: unknown }).code === 'string'
          ? (err as { code: string }).code
          : null;
      return new IpcCommandError((err as { message: string }).message, code);
    }
    try {
      return new IpcCommandError(JSON.stringify(err), null);
    } catch {
      return new IpcCommandError(String(err), null);
    }
  }
  return new IpcCommandError(String(err), null);
}

export async function getSystemStatus(): Promise<SystemStatus> {
  try {
    return await invoke<SystemStatus>('get_system_status');
  } catch (err: unknown) {
    if (typeof err === 'string') {
      throw new Error(err);
    }
    if (
      err !== null &&
      typeof err === 'object' &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    ) {
      throw new Error((err as { message: string }).message);
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error(String(err));
  }
}

export async function listAntigravitySessions(roots?: string[]): Promise<SessionList> {
  try {
    return await invoke<SessionList>('list_antigravity_sessions', { roots: roots ?? null });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function loadSessionDetails(
  sessionId: string,
  roots?: string[],
): Promise<SessionDetails> {
  try {
    return await invoke<SessionDetails>('load_session_details', {
      sessionId,
      roots: roots ?? null,
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function openSessionDb(path: string): Promise<SessionDetails> {
  try {
    return await invoke<SessionDetails>('open_session_db', { path });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

/** Базы сабов для экрана «Проверка оркестратора» (команда load_subagent_sessions). */
export async function loadSubagentSessions(
  ids: string[],
  source: { roots?: string[]; nearDb?: string | null } = {},
): Promise<SubagentLoad[]> {
  try {
    return await invoke<SubagentLoad[]>('load_subagent_sessions', {
      ids,
      roots: source.roots ?? null,
      nearDb: source.nearDb ?? null,
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

/** Файлы правил проекта и домашней папки для проверки, как у aoi_audit (команда read_project_rules). */
export async function loadProjectRules(root: string): Promise<ProjectRuleFiles> {
  try {
    return await invoke<ProjectRuleFiles>('read_project_rules', { root });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

/** Коммиты сессии по хешам для проверки процесса (команда read_commit_files). */
export async function loadCommitFiles(
  root: string,
  hashes: readonly string[],
): Promise<(CommitFilesEntry | null)[]> {
  try {
    return await invoke<(CommitFilesEntry | null)[]>('read_commit_files', {
      root,
      hashes: [...hashes],
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function pickSessionDbPath(): Promise<string | null> {
  try {
    return await open({
      multiple: false,
      directory: false,
      filters: [{ name: 'Antigravity DB', extensions: ['db'] }],
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function getTimeTravelSnapshot(
  cascadeId: string,
  stepIdx: number,
): Promise<TimeTravelSnapshot> {
  let raw: unknown;
  try {
    raw = await invoke<unknown>('get_timetravel_snapshot', { cascadeId, stepIdx });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
  const parsed = parseTimeTravelSnapshot(raw);
  if (parsed.cascade_id !== cascadeId) {
    throw new IpcCommandError(
      `Mismatched cascade_id in get_timetravel_snapshot response: expected ${JSON.stringify(cascadeId)}, got ${JSON.stringify(parsed.cascade_id)}`,
      'bad_response',
    );
  }
  if (parsed.snapshot.step_idx !== stepIdx) {
    throw new IpcCommandError(
      `Mismatched snapshot.step_idx in get_timetravel_snapshot response: expected ${stepIdx}, got ${parsed.snapshot.step_idx}`,
      'bad_response',
    );
  }
  return parsed;
}
