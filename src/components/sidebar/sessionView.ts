import type { SessionList, SessionSummary } from '../../types/sessions';
import { buildSessionTree, type SessionTreeNode } from './sessionTree';

export type SessionSort = 'newest' | 'oldest' | 'title';
export const SESSION_SORTS: readonly SessionSort[] = ['newest', 'oldest', 'title'];
export const TITLE_MAX = 120;

export function sessionRawTitle(s: SessionSummary): string {
  const direct = s.info?.title.trim() ?? '';
  if (direct !== '') {
    return direct;
  }
  const preview = s.info?.preview;
  if (!preview) {
    return '';
  }
  for (const line of preview.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed !== '') {
      return trimmed;
    }
  }
  return '';
}

export function sessionTitle(s: SessionSummary): string {
  const raw = sessionRawTitle(s);
  return raw.length > TITLE_MAX ? `${raw.slice(0, TITLE_MAX)}…` : raw;
}

export function sessionTime(s: SessionSummary): number | null {
  if (s.info !== undefined && s.info !== null) {
    return s.info.last_modified_unix_ms;
  }
  return s.db_modified_unix_ms ?? null;
}

export function sessionProject(s: SessionSummary): string | null {
  const uris =
    s.info && s.info.workspace_uris.length > 0
      ? s.info.workspace_uris
      : s.subagent?.workspace_uris;
  if (!uris || uris.length === 0) {
    return null;
  }
  const trimmed = uris[0].replace(/\/+$/, '');
  const seg = trimmed.slice(trimmed.lastIndexOf('/') + 1);
  let name: string;
  try {
    name = decodeURIComponent(seg);
  } catch {
    name = seg;
  }
  return name === '' ? null : name;
}

export function formatSessionTime(ms: number, offsetMinutes: number): string {
  const d = new Date(ms + offsetMinutes * 60_000);
  const pad2 = (n: number) => String(n).padStart(2, '0');
  const day = pad2(d.getUTCDate());
  const month = pad2(d.getUTCMonth() + 1);
  const year = String(d.getUTCFullYear()).padStart(4, '0');
  const hours = pad2(d.getUTCHours());
  const minutes = pad2(d.getUTCMinutes());
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export function sessionMatches(s: SessionSummary, query: string): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return true;
  }
  const parts = [
    s.cascade_id,
    s.info?.title,
    s.info?.preview,
    s.info?.agent_name,
    sessionProject(s),
    s.subagent?.role,
    s.subagent?.type_name,
  ].filter((v): v is string => typeof v === 'string' && v.length > 0);
  const haystack = parts.join('\n').toLowerCase();
  return words.every((word) => haystack.includes(word));
}

export interface SessionViewOptions {
  query: string;
  sort: SessionSort;
  project: string | null;
}

export interface SessionView {
  roots: SessionTreeNode[];
  expandIds: ReadonlySet<string>;
  matched: number;
  total: number;
  projects: string[];
}

function countTreeNodes(nodes: readonly SessionTreeNode[]): number {
  let count = 0;
  for (const node of nodes) {
    count += 1 + countTreeNodes(node.children);
  }
  return count;
}

function compareCascadeId(a: SessionTreeNode, b: SessionTreeNode): number {
  if (a.session.cascade_id < b.session.cascade_id) return -1;
  if (a.session.cascade_id > b.session.cascade_id) return 1;
  return 0;
}

function compareRoots(sort: SessionSort): (a: SessionTreeNode, b: SessionTreeNode) => number {
  return (a, b) => {
    if (sort === 'title') {
      const aTitle = sessionTitle(a.session);
      const bTitle = sessionTitle(b.session);
      if (aTitle === '' && bTitle === '') return compareCascadeId(a, b);
      if (aTitle === '') return 1;
      if (bTitle === '') return -1;
      const cmp = aTitle.localeCompare(bTitle, 'ru');
      return cmp !== 0 ? cmp : compareCascadeId(a, b);
    }
    const aTime = sessionTime(a.session);
    const bTime = sessionTime(b.session);
    if (aTime === null && bTime === null) return compareCascadeId(a, b);
    if (aTime === null) return 1;
    if (bTime === null) return -1;
    if (aTime !== bTime) {
      return sort === 'newest' ? bTime - aTime : aTime - bTime;
    }
    return compareCascadeId(a, b);
  };
}

export function buildSessionView(
  list: SessionList,
  opts: SessionViewOptions,
): SessionView {
  const tree = buildSessionTree(list);
  const total = countTreeNodes(tree);

  const projectSet = new Set<string>();
  for (const root of tree) {
    const project = sessionProject(root.session);
    if (project !== null) {
      projectSet.add(project);
    }
  }
  const projects = [...projectSet].sort((a, b) => a.localeCompare(b, 'ru'));

  const projectFiltered =
    opts.project !== null
      ? tree.filter((root) => sessionProject(root.session) === opts.project)
      : tree;

  const hasQuery = opts.query.trim().length > 0;
  let matched = 0;
  const expandIds = new Set<string>();

  function filterNode(node: SessionTreeNode): SessionTreeNode | null {
    const nextChildren: SessionTreeNode[] = [];
    for (const child of node.children) {
      const kept = filterNode(child);
      if (kept !== null) {
        nextChildren.push(kept);
      }
    }
    const selfMatches = !hasQuery || sessionMatches(node.session, opts.query);
    if (!selfMatches && nextChildren.length === 0) {
      return null;
    }
    if (selfMatches) {
      matched += 1;
    }
    if (hasQuery && nextChildren.length > 0) {
      expandIds.add(node.session.cascade_id);
    }
    return {
      session: node.session,
      children: nextChildren,
      depth: node.depth,
    };
  }

  const roots: SessionTreeNode[] = [];
  for (const root of projectFiltered) {
    const kept = filterNode(root);
    if (kept !== null) {
      roots.push(kept);
    }
  }
  roots.sort(compareRoots(opts.sort));

  return {
    roots,
    expandIds,
    matched,
    total,
    projects,
  };
}
