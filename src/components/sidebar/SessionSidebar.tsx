// CONTRACT-STUB
import React, { useEffect, useMemo, useState } from 'react';
import { IpcCommandError, pickSessionDbPath } from '../../services/ipcClient';
import { type StoreError, useSessionStore } from '../../store/useSessionStore';
import { SubagentTree } from './SubagentTree';

export function SessionSidebar(): React.JSX.Element {
  const list = useSessionStore((state) => state.list);
  const listStatus = useSessionStore((state) => state.listStatus);
  const listError = useSessionStore((state) => state.listError);
  const selectedId = useSessionStore((state) => state.selectedId);
  const openedFile = useSessionStore((state) => state.openedFile);
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const detailsError = useSessionStore((state) => state.detailsError);
  const loadSessions = useSessionStore((state) => state.loadSessions);
  const selectSession = useSessionStore((state) => state.selectSession);
  const openDbFile = useSessionStore((state) => state.openDbFile);
  const clearSelection = useSessionStore((state) => state.clearSelection);

  const [picking, setPicking] = useState(false);
  const [pickError, setPickError] = useState<StoreError | null>(null);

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

  const handleOpenDb = async () => {
    setPicking(true);
    setPickError(null);
    try {
      const path = await pickSessionDbPath();
      if (path !== null) {
        void openDbFile(path);
      }
    } catch (err: unknown) {
      const code = err instanceof IpcCommandError ? err.code : null;
      const message = err instanceof Error ? err.message : String(err);
      setPickError({ message, code });
    } finally {
      setPicking(false);
    }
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

  const openedFileName = openedFile
    ? openedFile.path.replace(/^.*[\\/]/, '')
    : null;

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
        <button
          type="button"
          aria-label="Открыть файл .db"
          disabled={picking}
          onClick={() => void handleOpenDb()}
        >
          Открыть .db…
        </button>
      </div>

      {pickError && (
        <div role="alert">
          <p>
            {pickError.message}
            {pickError.code !== null && ` (${pickError.code})`}
          </p>
        </div>
      )}

      {detailsError && (
        <div role="alert">
          <p>
            {detailsError.message}
            {detailsError.code !== null && ` (${detailsError.code})`}
          </p>
        </div>
      )}

      {openedFile && (
        <section aria-label="Открытый файл">
          <p>
            <span title={openedFile.path}>{openedFileName}</span>
          </p>
          <p>
            <span>{openedFile.cascadeId.slice(0, 8)}</span>
          </p>
          {detailsStatus === 'success' &&
            details !== null &&
            details.cascade_id === openedFile.cascadeId && (
              <p>
                <span>шагов: {details.step_count}</span>
              </p>
            )}
          <button
            type="button"
            aria-label="Закрыть файл"
            onClick={() => clearSelection()}
          >
            Закрыть файл
          </button>
        </section>
      )}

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
