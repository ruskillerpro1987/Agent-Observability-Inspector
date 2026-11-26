import type { AuditPacket } from '../../analysis/audit';
import type { IconName } from '../shell/Icon';

/** Подпись вердикта проверки сессии — общая для «Аудита» и метки на вкладке. */
export const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

/** Значок вердикта проверки сессии. */
export const VERDICT_ICONS: Record<AuditPacket['verdict'], IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
};
