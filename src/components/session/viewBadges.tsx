// CONTRACT-STUB: заготовка шага 8.13 (docs/tasks/step_8.13_tz.md §0). Builder заменяет файл целиком текстом Приложения В.
import React from 'react';
import type { AuditPacket } from '../../analysis/audit';
import type { IconName } from '../shell/Icon';
import type { ReviewLoadState } from '../subagents/useOrchestratorReview';

export type BadgeTone = 'error' | 'warning' | 'ok';

export interface ViewBadge {
  icon: IconName;
  tone: BadgeTone;
  count: number | null;
  title: string;
}

export function auditBadge(_packet: AuditPacket | null): ViewBadge | null {
  throw new Error('CONTRACT-STUB: auditBadge — шаг 8.13');
}

export function subagentsBadge(_state: ReviewLoadState): ViewBadge | null {
  throw new Error('CONTRACT-STUB: subagentsBadge — шаг 8.13');
}

export function ViewBadgeMark(_props: { badge: ViewBadge | null }): React.JSX.Element | null {
  throw new Error('CONTRACT-STUB: ViewBadgeMark — шаг 8.13');
}
