// CONTRACT-STUB: шаг 8.9 — заготовка своей строки заголовка; реализацию пишет builder по docs/tasks/step_8.9_tz.md (Приложение Г).
import React from 'react';

export type WindowAction = 'minimize' | 'toggle_maximize' | 'close' | 'start_drag' | 'state';

export function inTauriWindow(): boolean {
  throw new Error('CONTRACT-STUB: inTauriWindow не реализован (шаг 8.9)');
}

export async function windowControl(_action: WindowAction): Promise<boolean | null> {
  throw new Error('CONTRACT-STUB: windowControl не реализован (шаг 8.9)');
}

export function useWindowDrag(): {
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onDoubleClick: (e: React.MouseEvent) => void;
} {
  throw new Error('CONTRACT-STUB: useWindowDrag не реализован (шаг 8.9)');
}

export function WindowControls(): React.JSX.Element | null {
  throw new Error('CONTRACT-STUB: WindowControls не реализован (шаг 8.9)');
}
