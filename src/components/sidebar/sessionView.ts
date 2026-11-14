// CONTRACT-STUB
import type { SessionList, SessionSummary } from '../../types/sessions';
import type { SessionTreeNode } from './sessionTree';

export type SessionSort = 'newest' | 'oldest' | 'title';
export const SESSION_SORTS: readonly SessionSort[] = ['newest', 'oldest', 'title'];
export const TITLE_MAX = 120;

export function sessionTitle(_s: SessionSummary): string {
  throw new Error('CONTRACT-STUB: sessionTitle');
}

export function sessionTime(_s: SessionSummary): number | null {
  throw new Error('CONTRACT-STUB: sessionTime');
}

export function sessionProject(_s: SessionSummary): string | null {
  throw new Error('CONTRACT-STUB: sessionProject');
}

export function formatSessionTime(_ms: number, _offsetMinutes: number): string {
  throw new Error('CONTRACT-STUB: formatSessionTime');
}

export function sessionMatches(_s: SessionSummary, _query: string): boolean {
  throw new Error('CONTRACT-STUB: sessionMatches');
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

export function buildSessionView(
  _list: SessionList,
  _opts: SessionViewOptions,
): SessionView {
  throw new Error('CONTRACT-STUB: buildSessionView');
}
