import React, { useEffect, useMemo, useState } from 'react';
import { IpcCommandError, pickSessionDbPath } from '../../services/ipcClient';
import { type StoreError, useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { SubagentTree } from './SubagentTree';
import { buildSessionView, type SessionSort } from './sessionView';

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
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SessionSort>('newest');
  const [project, setProject] = useState('');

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

  const view = useMemo(() => {
    if (list === null) {
      return null;
    }
    return buildSessionView(list, {
      query,
      sort,
      project: project === '' ? null : project,
    });
  }, [list, query, sort, project]);

  const openedFileName = openedFile
    ? openedFile.path.replace(/^.*[\\/]/, '')
    : null;

  const hasFilter = query.trim() !== '' || project !== '';

  return (
    <aside className="sidebar" aria-label="Боковая панель сессий">
      <div className="sidebar-head">
        <h2>Сессии</h2>
        <button
          type="button"
          aria-label="Обновить список"
          disabled={listStatus === 'loading'}
          onClick={() => void loadSessions()}
        >
          <Icon name="refresh" />
          Обновить список
        </button>
        <button
          type="button"
          aria-label="Открыть файл .db"
          disabled={picking}
          onClick={() => void handleOpenDb()}
        >
          <Icon name="folder-opened" />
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

      {list !== null && list.sessions.length > 0 && view !== null && (
        <>
          <div className="sidebar-controls">
            <input
              type="search"
              aria-label="Поиск сессий"
              placeholder="Поиск: название, проект, id"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              aria-label="Сортировка"
              value={sort}
              onChange={(e) => setSort(e.target.value as SessionSort)}
            >
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="title">По названию</option>
            </select>
            <select
              aria-label="Проект"
              value={project}
              onChange={(e) => setProject(e.target.value)}
            >
              <option value="">Все проекты</option>
              {view.projects.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {hasFilter && (
            <p role="status">{`Найдено: ${view.matched} из ${view.total}`}</p>
          )}

          {view.roots.length === 0 ? (
            <p>Ничего не найдено</p>
          ) : (
            <SubagentTree
              list={list}
              nodes={view.roots}
              forceExpanded={view.expandIds}
              selectedId={selectedId}
              onSelect={handleSelect}
              stepCounts={stepCounts}
            />
          )}
        </>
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
