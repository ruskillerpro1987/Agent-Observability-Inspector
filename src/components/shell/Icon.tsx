import React from 'react';

// Значки Codicons (@vscode/codicons, CC BY 4.0 — см. docs/THIRD_PARTY_NOTICES.md).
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
  'chrome-minimize',
  'chrome-maximize',
  'chrome-restore',
  'chrome-close',
  'arrow-up',
  'arrow-down',
  'filter',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon({ name }: { name: IconName }): React.JSX.Element {
  return <span className={`codicon codicon-${name} aoi-icon`} aria-hidden="true" />;
}
