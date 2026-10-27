import type { SessionList, SessionSummary } from '../../types/sessions';

export interface SessionTreeNode {
  session: SessionSummary;
  children: SessionTreeNode[];
  depth: number;
}

export function buildSessionTree(list: SessionList): SessionTreeNode[] {
  const sessionMap = new Map<string, SessionSummary>();
  for (const s of list.sessions) {
    sessionMap.set(s.cascade_id, s);
  }

  const visited = new Set<string>();

  function buildNode(session: SessionSummary, depth: number): SessionTreeNode {
    visited.add(session.cascade_id);
    const children: SessionTreeNode[] = [];
    for (const childId of session.child_ids) {
      if (visited.has(childId)) {
        continue;
      }
      const childSession = sessionMap.get(childId);
      if (!childSession) {
        continue;
      }
      children.push(buildNode(childSession, depth + 1));
    }
    return {
      session,
      children,
      depth,
    };
  }

  const roots: SessionTreeNode[] = [];
  for (const rootId of list.root_ids) {
    if (visited.has(rootId)) {
      continue;
    }
    const session = sessionMap.get(rootId);
    if (!session) {
      continue;
    }
    roots.push(buildNode(session, 0));
  }

  return roots;
}

export function ancestorIds(list: SessionList, id: string | null | undefined): string[] {
  if (!id) {
    return [];
  }

  const sessionMap = new Map<string, SessionSummary>();
  for (const s of list.sessions) {
    sessionMap.set(s.cascade_id, s);
  }

  const result: string[] = [];
  const visited = new Set<string>();
  visited.add(id);

  let current = sessionMap.get(id);
  while (current && current.parent_cascade_id) {
    const parentId = current.parent_cascade_id;
    if (visited.has(parentId)) {
      break;
    }
    const parentSession = sessionMap.get(parentId);
    if (!parentSession) {
      break;
    }
    visited.add(parentId);
    result.push(parentId);
    current = parentSession;
  }

  return result;
}
