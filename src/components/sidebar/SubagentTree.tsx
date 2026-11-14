// CONTRACT-STUB
import React, { useEffect, useRef, useState } from 'react';
import type { SessionList } from '../../types/sessions';
import { formatBytes } from './formatBytes';
import { ancestorIds, buildSessionTree, type SessionTreeNode } from './sessionTree';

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

  const tree = buildSessionTree(list);

  const visibleNodes: SessionTreeNode[] = [];
  function collectVisible(nodes: SessionTreeNode[]): void {
    for (const node of nodes) {
      visibleNodes.push(node);
      if (node.children.length > 0 && expandedIds.has(node.session.cascade_id)) {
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
        const id = node.session.cascade_id;
        const hasChildren = node.children.length > 0;
        const isExpanded = hasChildren && expandedIds.has(id);
        const isSelected = id === selectedId;
        const stepCount = stepCounts?.get(id);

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
              onClick={() => onSelect(id)}
            >
              <span>{id.slice(0, 8)}</span>
              {node.session.subagent && (
                <span>
                  {' '}{node.session.subagent.role} · {node.session.subagent.type_name}{' '}
                  {formatSubagentState(node.session.subagent.state)}
                </span>
              )}
              {!node.session.has_database && (
                <>
                  {' '}
                  <span>нет БД</span>
                </>
              )}
              {node.session.parent_missing && (
                <>
                  {' '}
                  <span>родитель не найден</span>
                </>
              )}
              {node.session.db_size_bytes !== null && (
                <>
                  {' '}
                  <span>{formatBytes(node.session.db_size_bytes)}</span>
                </>
              )}
              {stepCount !== undefined && (
                <>
                  {' '}
                  <span>шагов: {stepCount}</span>
                </>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
