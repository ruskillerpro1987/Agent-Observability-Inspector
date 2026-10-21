import { invoke } from '@tauri-apps/api/core';

export interface SystemStatus {
  app_version: string;
  session_count: number;
}

export interface IpcError {
  message: string;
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
