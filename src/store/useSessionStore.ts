import { create } from 'zustand';
import {
  IpcCommandError,
  listAntigravitySessions,
  loadSessionDetails,
} from '../services/ipcClient';
import type { SessionDetails, SessionList } from '../types/sessions';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export interface StoreError {
  message: string;
  code: string | null;
}

export interface SessionState {
  list: SessionList | null;
  listStatus: RequestStatus;
  listError: StoreError | null;
  listEpoch: number;
  selectedId: string | null;
  details: SessionDetails | null;
  detailsStatus: RequestStatus;
  detailsError: StoreError | null;
  requestEpoch: number;

  loadSessions: (roots?: string[]) => Promise<void>;
  selectSession: (id: string, roots?: string[]) => Promise<void>;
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

export const useSessionStore = create<SessionState>()((set, get) => ({
  list: null,
  listStatus: 'idle',
  listError: null,
  listEpoch: 0,
  selectedId: null,
  details: null,
  detailsStatus: 'idle',
  detailsError: null,
  requestEpoch: 0,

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
      details: null,
      detailsStatus: 'loading',
      detailsError: null,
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

  clearSelection: () => {
    set({
      requestEpoch: get().requestEpoch + 1,
      selectedId: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
    });
  },

  reset: () => {
    set({
      list: null,
      listStatus: 'idle',
      listError: null,
      listEpoch: get().listEpoch + 1,
      selectedId: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
      requestEpoch: get().requestEpoch + 1,
    });
  },
}));
