import React, { useEffect, useMemo } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { SubagentTree } from './SubagentTree';

export function SessionSidebar(): React.JSX.Element {
  const list = useSessionStore((state) => state.list);
  const listStatus = useSessionStore((state) => state.listStatus);
  const listError = useSessionStore((state) => state.listError);
  const selectedId = useSessionStore((state) => state.selectedId);
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const loadSessions = useSessionStore((state) => state.loadSessions);
  const selectSession = useSessionStore((state) => state.selectSession);

  useEffect(() => {
    if (listStatus === 'idle') {
      void loadSessions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (id: string) => {
    if (id === selectedId) {
      return;
    }
    void selectSession(id);
  };

  const stepCounts = useMemo(() => {
    if (
      selectedId &&
      detailsStatus === 'success' &&
      details &&
      details.cascade_id === selectedId
    ) {
      return new Map<string, number>([[selectedId, details.step_count]]);
    }
    return undefined;
  }, [selectedId, detailsStatus, details]);

  return (
    <aside aria-label="Боковая панель сессий">
      <div>
        <h2>Сессии</h2>
        <button
          type="button"
          aria-label="Обновить список"
          disabled={listStatus === 'loading'}
          onClick={() => void loadSessions()}
        >
          Обновить список
        </button>
      </div>

      {listError && (
        <div role="alert">
          <p>
            {listError.message}
            {listError.code !== null && ` (${listError.code})`}
          </p>
          <button type="button" onClick={() => void loadSessions()}>
            Повторить
          </button>
        </div>
      )}

      {list === null && !listError && (
        <p role="status">Загрузка сессий…</p>
      )}

      {list !== null && list.sessions.length === 0 && (
        <p>Сессий не найдено</p>
      )}

      {list !== null && list.sessions.length > 0 && (
        <SubagentTree
          list={list}
          selectedId={selectedId}
          onSelect={handleSelect}
          stepCounts={stepCounts}
        />
      )}

      {list !== null && list.problems.length > 0 && (
        <details>
          <summary>Проблем при сканировании: {list.problems.length}</summary>
          <ul>
            {list.problems.map((p, idx) => (
              <li key={idx}>
                {p.path}: {p.message}
              </li>
            ))}
          </ul>
        </details>
      )}
    </aside>
  );
}
