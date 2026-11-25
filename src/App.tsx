import React, { useEffect } from 'react';
import { SessionPane } from './components/session/SessionPane';
import { SessionSidebar } from './components/sidebar/SessionSidebar';
import { StepInspector } from './components/inspector/StepInspector';
import { Icon } from './components/shell/Icon';
import { ResizeHandle } from './components/shell/ResizeHandle';
import { statusBarText } from './components/shell/format';
import {
  LEFT_MAX,
  LEFT_MIN,
  RIGHT_MAX,
  RIGHT_MIN,
  useLayoutStore,
} from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';
import { useThemeEffect } from './theme/useThemeEffect';
import type { ThemePreference } from './theme/themes';
import '@vscode/codicons/dist/codicon.css';
import './App.css';

export function App(): React.JSX.Element {
  useThemeEffect();

  const theme = useLayoutStore((s) => s.theme);
  const setTheme = useLayoutStore((s) => s.setTheme);
  const leftCollapsed = useLayoutStore((s) => s.leftCollapsed);
  const rightCollapsed = useLayoutStore((s) => s.rightCollapsed);
  const leftWidth = useLayoutStore((s) => s.leftWidth);
  const rightWidth = useLayoutStore((s) => s.rightWidth);
  const toggleLeft = useLayoutStore((s) => s.toggleLeft);
  const toggleRight = useLayoutStore((s) => s.toggleRight);
  const setLeftWidth = useLayoutStore((s) => s.setLeftWidth);
  const setRightWidth = useLayoutStore((s) => s.setRightWidth);

  const detailsStatus = useSessionStore((s) => s.detailsStatus);
  const details = useSessionStore((s) => s.details);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName ? target.tagName.toLowerCase() : '';
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (e.altKey) {
        return;
      }

      if (!e.ctrlKey && !e.metaKey) {
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        if (e.shiftKey) {
          useLayoutStore.getState().toggleRight();
        } else {
          useLayoutStore.getState().toggleLeft();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const statusText = statusBarText({ detailsStatus, details });

  return (
    <main className="container">
      <header className="app-header">
        <h1>Agent Observability Inspector</h1>
        <p>Pure Antigravity Edition</p>
        <div className="header-controls">
          <button
            type="button"
            aria-label={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
            aria-expanded={!leftCollapsed}
            aria-controls="left-panel"
            onClick={toggleLeft}
            title={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
          >
            <Icon name="layout-sidebar-left" />
            <span className="header-btn__label">
              {leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
            </span>
          </button>
          <button
            type="button"
            aria-label={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            aria-expanded={!rightCollapsed}
            aria-controls="right-panel"
            onClick={toggleRight}
            title={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
          >
            <Icon name="layout-sidebar-right" />
            <span className="header-btn__label">
              {rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            </span>
          </button>
          <label>
            Тема
            <select
              aria-label="Тема"
              value={theme}
              onChange={(e) => setTheme(e.target.value as ThemePreference)}
            >
              <option value="system">Системная</option>
              <option value="light">Светлая</option>
              <option value="dark">Тёмная</option>
            </select>
          </label>
        </div>
      </header>
      <div className="layout">
        <div
          data-panel="left"
          id="left-panel"
          className="panel"
          hidden={leftCollapsed}
          style={{ width: `${leftWidth}px` }}
        >
          <SessionSidebar />
        </div>
        {!leftCollapsed && (
          <ResizeHandle
            side="left"
            label="Изменить ширину панели сессий"
            value={leftWidth}
            min={LEFT_MIN}
            max={LEFT_MAX}
            onChange={setLeftWidth}
          />
        )}
        <SessionPane />
        {!rightCollapsed && (
          <ResizeHandle
            side="right"
            label="Изменить ширину инспектора"
            value={rightWidth}
            min={RIGHT_MIN}
            max={RIGHT_MAX}
            onChange={setRightWidth}
          />
        )}
        <aside
          data-panel="right"
          id="right-panel"
          className="panel"
          aria-label="Инспектор"
          hidden={rightCollapsed}
          style={{ width: `${rightWidth}px` }}
        >
          <h2>Инспектор</h2>
          <StepInspector />
        </aside>
      </div>
      <footer className="status-bar" aria-label="Строка состояния">
        {statusText}
      </footer>
    </main>
  );
}

export default App;
