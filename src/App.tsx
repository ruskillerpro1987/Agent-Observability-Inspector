import React, { useEffect, useState } from 'react';
import { getSystemStatus, SystemStatus } from './services/ipcClient';

export const APP_CONTAINER_TAG = 'main';

export function LoadingState(): React.JSX.Element {
  return <div role="status">Загрузка…</div>;
}

export function EmptyState(): React.JSX.Element {
  return <div>Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.</div>;
}

export function ErrorBanner({ message }: { message: string }): React.JSX.Element {
  return <div role="alert">Ошибка бэкенда: {message}</div>;
}

type AppState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'success'; status: SystemStatus };

export function App(): React.JSX.Element {
  const [state, setState] = useState<AppState>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    getSystemStatus()
      .then((status) => {
        if (active) {
          setState({ kind: 'success', status });
        }
      })
      .catch((err: unknown) => {
        if (active) {
          const message = err instanceof Error ? err.message : String(err);
          setState({ kind: 'error', message });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="container">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      {state.kind === 'loading' && <LoadingState />}
      {state.kind === 'error' && <ErrorBanner message={state.message} />}
      {state.kind === 'success' && state.status.session_count === 0 && <EmptyState />}
      {state.kind === 'success' && state.status.session_count > 0 && (
        <div>Сессий обнаружено: {state.status.session_count}</div>
      )}
    </main>
  );
}

export default App;
