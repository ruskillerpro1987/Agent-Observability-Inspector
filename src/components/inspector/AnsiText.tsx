import React from 'react';
import { useResolvedTheme } from '../../theme/useResolvedTheme';
import { parseAnsi, type AnsiSpan } from './ansi';
import { ansiColorToCss } from './ansiColors';

export function truncateSpans(spans: AnsiSpan[], limit: number): AnsiSpan[] {
  if (limit <= 0) {
    return [];
  }

  const result: AnsiSpan[] = [];
  let remaining = limit;

  for (const span of spans) {
    if (remaining <= 0) {
      break;
    }
    if (span.text.length <= remaining) {
      result.push(span);
      remaining -= span.text.length;
    } else {
      result.push({
        ...span,
        text: span.text.slice(0, remaining),
      });
      break;
    }
  }

  return result;
}

export function AnsiText({ text, limit }: { text: string; limit?: number }): React.JSX.Element {
  const theme = useResolvedTheme();
  let spans = parseAnsi(text);
  if (limit !== undefined) {
    spans = truncateSpans(spans, limit);
  }

  return (
    <>
      {spans.map((span, i) => {
        const style: React.CSSProperties = {};
        let hasStyle = false;

        if (span.fg !== null) {
          const color = ansiColorToCss(span.fg, theme);
          if (color !== null) {
            style.color = color;
            hasStyle = true;
          }
        }

        if (span.bg !== null) {
          const bg = ansiColorToCss(span.bg, theme);
          if (bg !== null) {
            style.backgroundColor = bg;
            hasStyle = true;
          }
        }

        if (span.bold) {
          style.fontWeight = 700;
          hasStyle = true;
        }

        if (span.italic) {
          style.fontStyle = 'italic';
          hasStyle = true;
        }

        if (span.underline) {
          style.textDecoration = 'underline';
          hasStyle = true;
        }

        return (
          <span key={i} style={hasStyle ? style : undefined}>
            {span.text}
          </span>
        );
      })}
    </>
  );
}
