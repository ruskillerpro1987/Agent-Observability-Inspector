import React from 'react';
import type { AuditPacket } from '../../analysis/audit';
import { VERDICT_ICONS, VERDICT_LABELS } from '../audit/verdictLabels';
import { Icon, type IconName } from '../shell/Icon';
import { summaryLine } from '../subagents/subagentsView';
import type { ReviewLoadState } from '../subagents/useOrchestratorReview';

export type BadgeTone = 'error' | 'warning' | 'ok';

/** Метка на вкладке вида сессии. */
export interface ViewBadge {
  icon: IconName;
  tone: BadgeTone;
  /** Число рядом со значком; null — только значок. */
  count: number | null;
  /** Подсказка кнопки вкладки. */
  title: string;
}

const VERDICT_TONES: Record<AuditPacket['verdict'], BadgeTone> = {
  clean: 'ok',
  warnings: 'warning',
  violations: 'error',
};

/** Метка «Аудита»: значок вердикта и число ошибок и предупреждений; null, пока проверки нет. */
export function auditBadge(packet: AuditPacket | null): ViewBadge | null {
  if (packet === null) {
    return null;
  }
  const total = packet.counts.errors + packet.counts.warnings;
  return {
    icon: VERDICT_ICONS[packet.verdict],
    tone: VERDICT_TONES[packet.verdict],
    count: total > 0 ? total : null,
    title: `Вердикт: ${VERDICT_LABELS[packet.verdict]} · ошибок ${packet.counts.errors} · предупреждений ${packet.counts.warnings}`,
  };
}

/** Метка «Сабов»: сколько сабов нужно посмотреть; null, пока сводка не загружена. */
export function subagentsBadge(state: ReviewLoadState): ViewBadge | null {
  if (state.status !== 'success') {
    return null;
  }
  const attention = state.review.summary.needs_attention;
  return {
    icon: attention > 0 ? 'warning' : 'pass',
    tone: attention > 0 ? 'warning' : 'ok',
    count: attention > 0 ? attention : null,
    title: summaryLine(state.review.summary),
  };
}

export function ViewBadgeMark({ badge }: { badge: ViewBadge | null }): React.JSX.Element | null {
  if (badge === null) {
    return null;
  }
  return (
    <span className="view-badge" data-tone={badge.tone} aria-hidden="true">
      <Icon name={badge.icon} />
      {badge.count !== null && badge.count}
    </span>
  );
}
