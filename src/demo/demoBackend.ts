// Демо-стенд AOI (шаг 8.0): ответы команд Rust по записанным данным (tests/fixtures/demo/aoi_demo.json).
// Подключается только в src/demo/demoMain.ts через mockIPC из @tauri-apps/api/mocks; в сборку программы не входит.
import type { ProjectRuleFiles } from '../analysis/autoRules';
import type { SessionDetails, SessionList, SubagentLinks } from '../types/sessions';
import type { FileSnapshot, GateSummary } from '../types/timetravel';
import type { SubagentLoad } from '../services/orchestratorReviewLoader';

export const DEMO_FORMAT = 'aoi-demo/1';

/** Точка изменения снимка «Файлы»: с шага from_idx файлы = предыдущие − removed + set, проверки = gates. */
export interface DemoSnapshotPoint {
  from_idx: number;
  gates: GateSummary;
  set: Record<string, FileSnapshot>;
  removed: string[];
}

export interface DemoSnapshots {
  step_count: number;
  first_idx: number;
  last_idx: number;
  points: DemoSnapshotPoint[];
}

export interface DemoRedactedStep {
  session: string;
  step_idx: number;
  path: string;
}

export interface DemoData {
  format: string;
  recorded: { date: string; app: string; note: string };
  dir: string;
  dialog_id: string;
  redaction: { marker: string; steps: DemoRedactedStep[] };
  list: SessionList;
  sessions: Record<string, SessionDetails>;
  snapshots: Record<string, DemoSnapshots>;
  /** Ответы read_project_rules по корню проекта (тексты правил скрыты, кроме шапки --- … ---). */
  project_rules: Record<string, ProjectRuleFiles>;
}

/** Ошибка команды в том виде, в каком её отдаёт Rust (IpcError). */
export interface DemoCommandError {
  code: string;
  message: string;
}

export type DemoHandler = (cmd: string, payload?: unknown) => unknown;

const VALID_SESSION_ID_RE = /^[A-Za-z0-9_-]{1,100}$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function throwCommandError(code: string, message: string): never {
  const err: DemoCommandError = { code, message };
  throw err;
}

/** Проверяет записанные данные и приводит их к DemoData; при ошибке — Error с текстом «демо: …». */
export function parseDemoData(raw: unknown): DemoData {
  if (!isPlainObject(raw)) {
    throw new Error('демо: данные не объект');
  }
  if (raw.format !== DEMO_FORMAT) {
    throw new Error(`демо: неизвестный формат данных ${String(raw.format)}`);
  }
  if (typeof raw.dir !== 'string' || raw.dir.length === 0) {
    throw new Error('демо: нет папки dir');
  }
  if (!isPlainObject(raw.sessions)) {
    throw new Error('демо: нет sessions');
  }
  if (!isPlainObject(raw.snapshots)) {
    throw new Error('демо: нет snapshots');
  }
  if (!isPlainObject(raw.list)) {
    throw new Error('демо: нет list');
  }
  if (!isPlainObject(raw.project_rules)) {
    throw new Error('демо: нет project_rules');
  }
  if (typeof raw.dialog_id !== 'string' || !hasOwn(raw.sessions, raw.dialog_id)) {
    throw new Error('демо: dialog_id не из sessions');
  }
  for (const id of Object.keys(raw.sessions)) {
    if (!hasOwn(raw.snapshots, id)) {
      throw new Error(`демо: нет снимков сессии ${id}`);
    }
  }
  return raw as unknown as DemoData;
}

/** Обработчик команд для mockIPC. Помнит загруженную сессию, как кэш Rust (одна сессия). */
export function createDemoBackend(raw: unknown): DemoHandler {
  const data = parseDemoData(raw);
  let loadedId: string | null = null;
  const dbPrefix = `${data.dir}\\`;

  const hasSession = (id: string): boolean =>
    hasOwn(data.sessions as unknown as Record<string, unknown>, id);

  const rejectRoots = (args: Record<string, unknown>): void => {
    if (args.roots !== undefined && args.roots !== null) {
      throwCommandError('demo_roots', 'демо: свои папки сессий не поддерживаются');
    }
  };

  return (cmd: string, payload?: unknown): unknown => {
    const args: Record<string, unknown> = isPlainObject(payload) ? payload : {};

    switch (cmd) {
      case 'list_antigravity_sessions': {
        rejectRoots(args);
        return data.list;
      }

      case 'load_session_details': {
        rejectRoots(args);
        const sessionId = args.sessionId;
        if (typeof sessionId === 'string' && hasSession(sessionId)) {
          loadedId = sessionId;
          return data.sessions[sessionId];
        }
        throwCommandError(
          'session_not_found',
          `session not found: ${typeof sessionId === 'string' ? sessionId : String(sessionId ?? '')}`,
        );
      }

      case 'open_session_db': {
        const filePath = args.path;
        if (
          typeof filePath === 'string' &&
          filePath.startsWith(dbPrefix) &&
          filePath.endsWith('.db')
        ) {
          const id = filePath.slice(dbPrefix.length, filePath.length - 3);
          if (hasSession(id)) {
            loadedId = id;
            return data.sessions[id];
          }
        }
        throwCommandError(
          'file_not_found',
          `database file not found: ${typeof filePath === 'string' ? filePath : String(filePath ?? '')}`,
        );
      }

      case 'load_subagent_sessions': {
        const nearDb = args.nearDb;
        const nearDbMode = typeof nearDb === 'string' && nearDb.trim().length > 0;
        let folderMatches = true;
        if (nearDbMode) {
          const sepIdx = Math.max(nearDb.lastIndexOf('\\'), nearDb.lastIndexOf('/'));
          folderMatches = sepIdx >= 0 && nearDb.slice(0, sepIdx) === data.dir;
        } else {
          rejectRoots(args);
        }

        const ids = Array.isArray(args.ids) ? args.ids : [];
        return ids.map((rawId): SubagentLoad => {
          const id = String(rawId);
          if (!VALID_SESSION_ID_RE.test(id)) {
            return {
              id,
              status: 'error',
              session: null,
              error: { code: 'invalid_id', message: `invalid session id: ${id}` },
            };
          }
          if (!folderMatches || !hasSession(id)) {
            return { id, status: 'not_found', session: null, error: null };
          }
          const details = data.sessions[id];
          const srcSubagents = details.subagents;
          const subagents: SubagentLinks = srcSubagents
            ? {
                subagents: srcSubagents.subagents.map((link) => ({ ...link, child: null })),
                problems: srcSubagents.problems,
                unlinked_reports: srcSubagents.unlinked_reports,
              }
            : { subagents: [], problems: [], unlinked_reports: [] };
          return {
            id,
            status: 'ok',
            session: {
              cascade_id: id,
              steps: details.steps,
              subagents,
            },
            error: null,
          };
        });
      }

      case 'get_timetravel_snapshot': {
        const cascadeId =
          typeof args.cascadeId === 'string' ? args.cascadeId : String(args.cascadeId ?? '');
        if (loadedId === null) {
          throwCommandError(
            'session_not_loaded',
            `no session is currently loaded in cache (requested '${cascadeId}')`,
          );
        }
        if (loadedId !== cascadeId) {
          throwCommandError(
            'session_not_loaded',
            `cached session is '${loadedId}', requested '${cascadeId}'`,
          );
        }
        const snaps = data.snapshots[loadedId];
        const stepIdx = args.stepIdx;
        if (
          typeof stepIdx !== 'number' ||
          !Number.isInteger(stepIdx) ||
          stepIdx < snaps.first_idx ||
          stepIdx > snaps.last_idx
        ) {
          throwCommandError(
            'out_of_range',
            `step_idx ${String(stepIdx)} is out of range [${snaps.first_idx}..=${snaps.last_idx}]`,
          );
        }

        const files: Record<string, FileSnapshot> = {};
        let gates: GateSummary = { typecheck: null, build: null, tests: null, cargo_test: null };
        for (const point of snaps.points) {
          if (point.from_idx > stepIdx) {
            break;
          }
          for (const removedPath of point.removed) {
            delete files[removedPath];
          }
          for (const [filePath, fileSnap] of Object.entries(point.set)) {
            files[filePath] = fileSnap;
          }
          gates = point.gates;
        }

        return {
          cascade_id: loadedId,
          step_count: snaps.step_count,
          first_idx: snaps.first_idx,
          last_idx: snaps.last_idx,
          snapshot: {
            step_idx: stepIdx,
            files,
            gates,
          },
        };
      }

      case 'read_project_rules': {
        const root = args.root;
        if (typeof root === 'string' && hasOwn(data.project_rules, root)) {
          return data.project_rules[root];
        }
        throwCommandError(
          'demo_rules',
          `демо: правила проекта для «${typeof root === 'string' ? root : String(root ?? '')}» не записаны`,
        );
      }

      case 'read_commit_files': {
        const hashes = args.hashes;
        if (!Array.isArray(hashes) || !hashes.every((h) => typeof h === 'string')) {
          throwCommandError('demo_commits', 'демо: hashes должен быть массивом строк');
        }
        return hashes.map(() => null);
      }

      case 'plugin:dialog|open': {
        return `${dbPrefix}${data.dialog_id}.db`;
      }

      default: {
        throw `Command ${cmd} not found`;
      }
    }
  };
}
