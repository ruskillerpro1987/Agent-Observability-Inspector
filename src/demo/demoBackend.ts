// CONTRACT-STUB: шаг 8.0 — заготовка, реализует builder по docs/tasks/step_8.0_tz.md.
// Демо-стенд AOI (шаг 8.0): ответы команд Rust по записанным данным (tests/fixtures/demo/aoi_demo.json).
// Подключается только в src/demo/demoMain.ts через mockIPC из @tauri-apps/api/mocks; в сборку программы не входит.
import type { SessionDetails, SessionList } from '../types/sessions';
import type { FileSnapshot, GateSummary } from '../types/timetravel';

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
}

/** Ошибка команды в том виде, в каком её отдаёт Rust (IpcError). */
export interface DemoCommandError {
  code: string;
  message: string;
}

export type DemoHandler = (cmd: string, payload?: unknown) => unknown;

/** Проверяет записанные данные и приводит их к DemoData; при ошибке — Error с текстом «демо: …». */
export function parseDemoData(raw: unknown): DemoData {
  void raw;
  throw new Error('CONTRACT-STUB: parseDemoData не реализован (шаг 8.0)');
}

/** Обработчик команд для mockIPC. Помнит загруженную сессию, как кэш Rust (одна сессия). */
export function createDemoBackend(raw: unknown): DemoHandler {
  void raw;
  throw new Error('CONTRACT-STUB: createDemoBackend не реализован (шаг 8.0)');
}
