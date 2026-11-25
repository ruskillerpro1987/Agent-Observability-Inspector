import React from 'react';
import { Icon, type IconName } from '../shell/Icon';

const MARK_ICONS: Record<string, IconName> = {
  '✔': 'pass',
  '✘': 'error',
  '?': 'question',
};

/**
 * Строка проверки с отметкой в начале («✔ », «✘ », «? »): отметка рисуется значком Codicons,
 * сам символ остаётся в тексте строки (скрыт визуально) — для чтения с экрана и копирования.
 * Отметка «✘» у строки с тоном warning рисуется значком предупреждения.
 */
export function MarkedText({ text, tone }: { text: string; tone?: string | null }): React.JSX.Element {
  const mark = text[1] === ' ' ? text[0] : '';
  const icon = MARK_ICONS[mark];
  if (icon === undefined) {
    return <>{text}</>;
  }
  return (
    <>
      <Icon name={mark === '✘' && tone === 'warning' ? 'warning' : icon} />
      <span className="audit-mark">{`${mark} `}</span>
      {text.slice(2)}
    </>
  );
}
