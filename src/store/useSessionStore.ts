import { create } from 'zustand';
import {
  IpcCommandError,
  listAntigravitySessions,
  loadSessionDetails,
  openSessionDb,
} from '../services/ipcClient';
import type { SessionDetails, SessionList } from '../types/sessions';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export interface StoreError {
  message: string;
  code: string | null;
}

export interface OpenedFile {
  path: string;
  cascadeId: string;
}

/** Вкладка сессии в средней панели. */
export type SessionView = 'stream' | 'audit' | 'files' | 'subagents';

/** Куда открыть связанную сессию: шаг (или null) и вкладка. */
export interface SessionTarget {
  stepIdx: number | null;
  view: SessionView;
}

export interface SessionState {
  list: SessionList | null;
  listStatus: RequestStatus;
  listError: StoreError | null;
  listEpoch: number;
  selectedId: string | null;
  openedFile: OpenedFile | null;
  details: SessionDetails | null;
  detailsStatus: RequestStatus;
  detailsError: StoreError | null;
  requestEpoch: number;
  selectedStepIdx: number | null;
  openView: SessionView;

  loadSessions: (roots?: string[]) => Promise<void>;
  selectSession: (id: string, roots?: string[]) => Promise<void>;
  openDbFile: (path: string) => Promise<void>;
  openLinkedSession: (id: string, target: SessionTarget) => Promise<void>;
  selectStep: (idx: number | null) => void;
  clearSelection: () => void;
  reset: () => void;
}

function toStoreError(err: unknown): StoreError {
  if (err instanceof IpcCommandError) {
    return { message: err.message, code: err.code };
  }
  if (err instanceof Error) {
    return { message: err.message, code: null };
  }
  return { message: String(err), code: null };
}

/** Путь к базе сессии id в той же папке, что и база path (как Path::parent().join в Rust). */
export function siblingDbPath(path: string, id: string): string {
  const sepIdx = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\'));
  const dir = sepIdx === -1 ? '' : path.slice(0, sepIdx + 1);
  return `${dir}${id}.db`;
}

export const useSessionStore = create<SessionState>()((set, get) => ({
  list: null,
  listStatus: 'idle',
  listError: null,
  listEpoch: 0,
  selectedId: null,
  openedFile: null,
  details: null,
  detailsStatus: 'idle',
  detailsError: null,
  requestEpoch: 0,
  selectedStepIdx: null,
  openView: 'stream',

  loadSessions: async (roots?: string[]) => {
    const epoch = get().listEpoch + 1;
    set({
      listEpoch: epoch,
      listStatus: 'loading',
      listError: null,
    });
    try {
      const list = await listAntigravitySessions(roots);
      if (get().listEpoch !== epoch) {
        return;
      }
      set({
        list,
        listStatus: 'success',
        listError: null,
      });
    } catch (err: unknown) {
      if (get().listEpoch !== epoch) {
        return;
      }
      set({
        listStatus: 'error',
        listError: toStoreError(err),
      });
    }
  },

  selectSession: async (id: string, roots?: string[]) => {
    const epoch = get().requestEpoch + 1;
    set({
      requestEpoch: epoch,
      selectedId: id,
      openedFile: null,
      details: null,
      detailsStatus: 'loading',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });
    try {
      const details = await loadSessionDetails(id, roots);
      if (get().requestEpoch !== epoch) {
        return;
      }
      if (details.cascade_id !== id) {
        set({
          details: null,
          detailsStatus: 'error',
          detailsError: {
            message: `session response mismatch: requested ${id}, got ${details.cascade_id}`,
            code: 'response_mismatch',
          },
        });
        return;
      }
      set({
        details,
        detailsStatus: 'success',
        detailsError: null,
      });
    } catch (err: unknown) {
      if (get().requestEpoch !== epoch) {
        return;
      }
      set({
        details: null,
        detailsStatus: 'error',
        detailsError: toStoreError(err),
      });
    }
  },

  openDbFile: async (path: string) => {
    const epoch = get().requestEpoch + 1;
    set({
      requestEpoch: epoch,
      selectedId: null,
      openedFile: null,
      details: null,
      detailsStatus: 'loading',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });
    try {
      const details = await openSessionDb(path);
      if (get().requestEpoch !== epoch) {
        return;
      }
      set({
        selectedId: details.cascade_id,
        openedFile: { path, cascadeId: details.cascade_id },
        details,
        detailsStatus: 'success',
        detailsError: null,
      });
    } catch (err: unknown) {
      if (get().requestEpoch !== epoch) {
        return;
      }
      set({
        details: null,
        detailsStatus: 'error',
        detailsError: toStoreError(err),
      });
    }
  },

  openLinkedSession: async (id: string, target: SessionTarget) => {
    const { openedFile, details: currentDetails, requestEpoch } = get();
    const filePath =
      openedFile !== null &&
      currentDetails !== null &&
      openedFile.cascadeId === currentDetails.cascade_id
        ? siblingDbPath(openedFile.path, id)
        : null;
    const epoch = requestEpoch + 1;
    set({
      requestEpoch: epoch,
      selectedId: id,
      openedFile: null,
      details: null,
      detailsStatus: 'loading',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });
    try {
      const details =
        filePath !== null ? await openSessionDb(filePath) : await loadSessionDetails(id);
      if (get().requestEpoch !== epoch) {
        return;
      }
      if (details.cascade_id !== id) {
        set({
          details: null,
          detailsStatus: 'error',
          detailsError: {
            message: `session response mismatch: requested ${id}, got ${details.cascade_id}`,
            code: 'response_mismatch',
          },
        });
        return;
      }
      const selectedStepIdx =
        target.stepIdx !== null && details.steps.some((s) => s.idx === target.stepIdx)
          ? target.stepIdx
          : null;
      set({
        openedFile: filePath !== null ? { path: filePath, cascadeId: id } : null,
        details,
        detailsStatus: 'success',
        detailsError: null,
        selectedStepIdx,
        openView: target.view,
      });
    } catch (err: unknown) {
      if (get().requestEpoch !== epoch) {
        return;
      }
      set({
        details: null,
        detailsStatus: 'error',
        detailsError: toStoreError(err),
      });
    }
  },

  selectStep: (idx: number | null) => {
    if (idx === null) {
      set({ selectedStepIdx: null });
      return;
    }
    const details = get().details;
    if (!details) {
      return;
    }
    const exists = details.steps.some((s) => s.idx === idx);
    if (exists) {
      set({ selectedStepIdx: idx });
    }
  },

  clearSelection: () => {
    set({
      requestEpoch: get().requestEpoch + 1,
      selectedId: null,
      openedFile: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
      selectedStepIdx: null,
      openView: 'stream',
    });
  },

  reset: () => {
    set({
      list: null,
      listStatus: 'idle',
      listError: null,
      listEpoch: get().listEpoch + 1,
      selectedId: null,
      openedFile: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
      requestEpoch: get().requestEpoch + 1,
      selectedStepIdx: null,
      openView: 'stream',
    });
  },
}));
