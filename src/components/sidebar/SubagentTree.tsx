import React, { useEffect, useRef, useState } from 'react';
import type { SessionList } from '../../types/sessions';
import { formatBytes } from './formatBytes';
import { ancestorIds, buildSessionTree, type SessionTreeNode } from './sessionTree';
import {
  formatSessionTime,
  sessionProject,
  sessionRawTitle,
  sessionTime,
  sessionTitle,
} from './sessionView';

export interface SubagentTreeProps {
  list: SessionList;
  selectedId: string | null;
  onSelect: (id: string) => void;
  stepCounts?: ReadonlyMap<string, number>;
  nodes?: SessionTreeNode[];
  forceExpanded?: ReadonlySet<string>;
}

function formatSubagentState(state: string): string {
  if (state === 'active' || state === 'alive') {
    return 'активен';
  }
  if (state === 'killed') {
    return 'остановлен';
  }
  if (state === 'unknown') {
    return 'неизвестно';
  }
  return state;
}

export function SubagentTree({
  list,
  selectedId,
  onSelect,
  stepCounts,
  nodes,
  forceExpanded,
}: SubagentTreeProps): React.JSX.Element {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    return new Set(ancestorIds(list, selectedId));
  });

  const listRef = useRef(list);
  listRef.current = list;

  useEffect(() => {
    if (selectedId) {
      const ancestors = ancestorIds(listRef.current, selectedId);
      if (ancestors.length > 0) {
        setExpandedIds((prev) => {
          let changed = false;
          const next = new Set(prev);
          for (const id of ancestors) {
            if (!next.has(id)) {
              next.add(id);
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      }
    }
  }, [selectedId]);

  const tree = nodes ?? buildSessionTree(list);
  const isNodeExpanded = (id: string): boolean =>
    expandedIds.has(id) || (forceExpanded?.has(id) ?? false);

  const visibleNodes: SessionTreeNode[] = [];
  function collectVisible(items: SessionTreeNode[]): void {
    for (const node of items) {
      visibleNodes.push(node);
      if (node.children.length > 0 && isNodeExpanded(node.session.cascade_id)) {
        collectVisible(node.children);
      }
    }
  }
  collectVisible(tree);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <ul role="tree" aria-label="Дерево сессий">
      {visibleNodes.map((node) => {
        const s = node.session;
        const id = s.cascade_id;
        const hasChildren = node.children.length > 0;
        const isExpanded = hasChildren && isNodeExpanded(id);
        const isSelected = id === selectedId;
        const title = sessionTitle(s);
        const rawTitle = sessionRawTitle(s);
        const time = sessionTime(s);
        const project = sessionProject(s);
        const stepCount = stepCounts?.get(id) ?? s.info?.step_count;

        const metaParts: string[] = [];
        if (time !== null) {
          metaParts.push(formatSessionTime(time, -new Date(time).getTimezoneOffset()));
        }
        if (project !== null) {
          metaParts.push(project);
        }
        if (stepCount !== undefined) {
          metaParts.push(`шагов: ${stepCount}`);
        }
        if (s.db_size_bytes !== null) {
          metaParts.push(formatBytes(s.db_size_bytes));
        }
        metaParts.push(id.slice(0, 8));

        return (
          <li
            key={id}
            role="treeitem"
            aria-level={node.depth + 1}
            aria-selected={isSelected ? 'true' : 'false'}
            aria-expanded={hasChildren ? (isExpanded ? 'true' : 'false') : undefined}
            style={{ marginLeft: `${node.depth * 16}px` }}
          >
            {hasChildren && (
              <button
                type="button"
                className="tree-toggle"
                aria-label={isExpanded ? 'Свернуть' : 'Развернуть'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(id);
                }}
              >
                {isExpanded ? '▾' : '▸'}
              </button>
            )}
            <button
              type="button"
              className="tree-row"
              title={rawTitle !== '' ? `${rawTitle}\n${id}` : id}
              onClick={() => onSelect(id)}
            >
              <span className="session-title">{title !== '' ? title : 'Без названия'}</span>
              <span className="session-meta">{metaParts.join(' · ')}</span>
              {s.subagent && (
                <span>
                  {' '}
                  {s.subagent.role} · {s.subagent.type_name}{' '}
                  {formatSubagentState(s.subagent.state)}
                </span>
              )}
              {!s.has_database && (
                <>
                  {' '}
                  <span>нет БД</span>
                </>
              )}
              {s.parent_missing && (
                <>
                  {' '}
                  <span>родитель не найден</span>
                </>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
