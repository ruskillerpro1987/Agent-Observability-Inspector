// CONTRACT-STUB: шаг 8.4 — заготовка контракта значков; реализацию пишет builder по docs/tasks/step_8.4_tz.md (Приложение Б).
import React from 'react';

export const ICON_NAMES = [
  'layout-sidebar-left',
  'layout-sidebar-right',
  'refresh',
  'folder-opened',
  'chevron-up',
  'chevron-down',
  'list-flat',
  'checklist',
  'files',
  'type-hierarchy-sub',
  'info',
  'lightbulb',
  'tools',
  'output',
  'account',
  'sparkle',
  'mail',
  'question',
  'error',
  'circle-slash',
  'warning',
  'pass',
  'copy',
  'json',
  'inbox',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon(_props: { name: IconName }): React.JSX.Element {
  throw new Error('CONTRACT-STUB: Icon не реализован (шаг 8.4)');
}
