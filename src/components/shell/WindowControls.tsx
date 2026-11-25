import React, { useCallback, useEffect, useRef, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { Icon } from './Icon';

// Своя строка заголовка: системную строку Windows убирает Rust (lib.rs, set_decorations(false)),
// окно двигают и сворачивают через команду window_control.

export type WindowAction = 'minimize' | 'toggle_maximize' | 'close' | 'start_drag' | 'state';

/** Окно Tauri: тот же признак, что у isTauri() из @tauri-apps/api/core (globalThis.isTauri). */
export function inTauriWindow(): boolean {
  return Boolean((globalThis as { isTauri?: unknown }).isTauri);
}

/** Действие с окном; ответ — развёрнуто ли окно после действия, null при ошибке (ошибка — в console.error). */
export async function windowControl(action: WindowAction): Promise<boolean | null> {
  try {
    return await invoke<boolean>('window_control', { action });
  } catch (err: unknown) {
    console.error('AOI: не удалось выполнить действие с окном', action, err);
    return null;
  }
}

const INTERACTIVE = 'button, select, input, textarea, label, a, [role="button"]';

function isDragTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest(INTERACTIVE) === null;
}

/**
 * Перетаскивание окна за пустое место шапки: нажатие левой кнопки + движение → start_drag;
 * двойной щелчок → toggle_maximize. Вне окна Tauri ничего не делает.
 */
export function useWindowDrag(): {
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onDoubleClick: (e: React.MouseEvent) => void;
} {
  const pending = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    pending.current = inTauriWindow() && e.button === 0 && e.detail === 1 && isDragTarget(e.target);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!pending.current) return;
    pending.current = false;
    if (e.buttons !== 1) return;
    void windowControl('start_drag');
  }, []);

  const onMouseUp = useCallback(() => {
    pending.current = false;
  }, []);

  const onDoubleClick = useCallback((e: React.MouseEvent) => {
    pending.current = false;
    if (!inTauriWindow() || e.button !== 0 || !isDragTarget(e.target)) return;
    void windowControl('toggle_maximize');
  }, []);

  return { onMouseDown, onMouseMove, onMouseUp, onDoubleClick };
}

/** Кнопки окна справа в шапке. Вне окна Tauri (демо-стенд, тесты без isTauri) не показываются. */
export function WindowControls(): React.JSX.Element | null {
  const tauri = inTauriWindow();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    if (!tauri) return;
    let alive = true;
    const refresh = () => {
      void windowControl('state').then((value) => {
        if (alive && value !== null) setMaximized(value);
      });
    };
    refresh();
    window.addEventListener('resize', refresh);
    return () => {
      alive = false;
      window.removeEventListener('resize', refresh);
    };
  }, [tauri]);

  if (!tauri) return null;

  const run = (action: WindowAction) => {
    void windowControl(action).then((value) => {
      if (value !== null) setMaximized(value);
    });
  };

  const maximizeLabel = maximized ? 'Восстановить окно' : 'Развернуть окно';

  return (
    <div className="window-controls">
      <button
        type="button"
        className="window-btn"
        aria-label="Свернуть окно"
        title="Свернуть окно"
        onClick={() => run('minimize')}
      >
        <Icon name="chrome-minimize" />
      </button>
      <button
        type="button"
        className="window-btn"
        aria-label={maximizeLabel}
        title={maximizeLabel}
        onClick={() => run('toggle_maximize')}
      >
        <Icon name={maximized ? 'chrome-restore' : 'chrome-maximize'} />
      </button>
      <button
        type="button"
        className="window-btn window-btn--close"
        aria-label="Закрыть окно"
        title="Закрыть окно"
        onClick={() => run('close')}
      >
        <Icon name="chrome-close" />
      </button>
    </div>
  );
}
