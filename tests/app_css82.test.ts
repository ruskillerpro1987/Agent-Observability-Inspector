import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface CssRule {
  media: string | null;
  selectorKey: string;
  selectors: string[];
  decls: Map<string, string>;
  order: number;
}

interface ParsedCss {
  rules: CssRule[];
  mediaBlocks: Array<{ condition: string; order: number }>;
}

function stripComments(source: string): string {
  let out = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quote !== null) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += source[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end === -1) break;
      i = end + 1;
      continue;
    }
    out += ch;
  }
  return out;
}

function collapseWsOutsideQuotes(text: string): string {
  let out = '';
  let quote: '"' | "'" | null = null;
  let pendingSpace = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote !== null) {
      out += ch;
      if (ch === '\\' && i + 1 < text.length) {
        out += text[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      if (pendingSpace && out.length > 0) {
        out += ' ';
      }
      pendingSpace = false;
      quote = ch;
      out += ch;
      continue;
    }
    if (/\s/.test(ch)) {
      pendingSpace = true;
      continue;
    }
    if (pendingSpace && out.length > 0) {
      out += ' ';
    }
    pendingSpace = false;
    out += ch;
  }
  return out.trim();
}

function normalizeSelector(sel: string): string {
  const collapsed = collapseWsOutsideQuotes(sel);
  let out = '';
  let quote: '"' | "'" | null = null;
  let buf = '';
  const flushBuf = () => {
    if (buf.length === 0) return;
    out += buf
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/\(\s*>\s*/g, '(> ')
      .replace(/(?<!\()\s*>\s*/g, ' > ');
    buf = '';
  };
  for (let i = 0; i < collapsed.length; i++) {
    const ch = collapsed[i];
    if (quote !== null) {
      out += ch;
      if (ch === '\\' && i + 1 < collapsed.length) {
        out += collapsed[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      flushBuf();
      quote = ch;
      out += ch;
      continue;
    }
    buf += ch;
  }
  flushBuf();
  return out.trim();
}

function splitTopLevel(text: string, sep: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let quote: '"' | "'" | null = null;
  let parenDepth = 0;
  let bracketDepth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote !== null) {
      cur += ch;
      if (ch === '\\' && i + 1 < text.length) {
        cur += text[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    if (ch === sep && parenDepth === 0 && bracketDepth === 0) {
      parts.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts;
}

function normalizeSelectorList(list: string): { selectorKey: string; selectors: string[] } {
  const selectors = splitTopLevel(list, ',')
    .map((s) => normalizeSelector(s))
    .filter((s) => s.length > 0);
  return { selectorKey: selectors.join(', '), selectors };
}

function normalizeMediaCondition(cond: string): string {
  return collapseWsOutsideQuotes(cond)
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\s*:\s*/g, ': ');
}

function parseDeclarations(body: string): Map<string, string> {
  const decls = new Map<string, string>();
  for (const raw of splitTopLevel(body, ';')) {
    const trimmed = raw.trim();
    if (trimmed === '') continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const prop = trimmed.slice(0, colon).trim().toLowerCase();
    const value = collapseWsOutsideQuotes(trimmed.slice(colon + 1)).replace(
      /\s*!\s*important$/i,
      ' !important',
    );
    decls.set(prop, value);
  }
  return decls;
}

/** Parses top-level style rules and rules nested inside @media blocks. */
function parseCss(source: string): ParsedCss {
  const clean = stripComments(source);
  const rules: CssRule[] = [];
  const mediaBlocks: Array<{ condition: string; order: number }> = [];
  let orderCounter = 0;

  const walk = (chunk: string, currentMedia: string | null): void => {
    let i = 0;
    const n = chunk.length;

    const skipQuoted = (q: string) => {
      i++;
      while (i < n) {
        if (chunk[i] === '\\' && i + 1 < n) {
          i += 2;
          continue;
        }
        if (chunk[i] === q) {
          i++;
          break;
        }
        i++;
      }
    };

    while (i < n) {
      while (i < n && /\s/.test(chunk[i])) i++;
      if (i >= n) break;

      const preludeStart = i;
      let openBrace = -1;
      let semicolon = -1;
      while (i < n) {
        const ch = chunk[i];
        if (ch === '"' || ch === "'") {
          skipQuoted(ch);
          continue;
        }
        if (ch === '{') {
          openBrace = i;
          i++;
          break;
        }
        if (ch === ';' && chunk[preludeStart] === '@') {
          semicolon = i;
          i++;
          break;
        }
        i++;
      }
      if (semicolon !== -1) continue;
      if (openBrace === -1) break;

      const prelude = chunk.slice(preludeStart, openBrace).trim();
      const bodyStart = i;
      let depth = 1;
      while (i < n && depth > 0) {
        const ch = chunk[i];
        if (ch === '"' || ch === "'") {
          skipQuoted(ch);
          continue;
        }
        if (ch === '{') depth++;
        else if (ch === '}') depth--;
        i++;
      }
      const body = chunk.slice(bodyStart, i - 1);

      if (prelude.startsWith('@')) {
        if (/^@media\b/i.test(prelude)) {
          const cond = normalizeMediaCondition(prelude.slice(6));
          const fullCond = currentMedia === null ? cond : `${currentMedia} and ${cond}`;
          const blockOrder = orderCounter++;
          mediaBlocks.push({ condition: fullCond, order: blockOrder });
          walk(body, fullCond);
        }
        continue;
      }

      const { selectorKey, selectors } = normalizeSelectorList(prelude);
      if (selectors.length > 0) {
        rules.push({
          media: currentMedia,
          selectorKey,
          selectors,
          decls: parseDeclarations(body),
          order: orderCounter++,
        });
      }
    }
  };

  walk(clean, null);
  return { rules, mediaBlocks };
}

const parsed = parseCss(css);
const NARROW_MEDIA = '(max-width: 759px)';

function getRule(selectorList: string, media: string | null = null): CssRule {
  const { selectorKey } = normalizeSelectorList(selectorList);
  const normMedia = media === null ? null : normalizeMediaCondition(media);
  const matches = parsed.rules.filter(
    (r) => r.media === normMedia && r.selectorKey === selectorKey,
  );
  const scopeLabel = normMedia === null ? 'верхнем уровне' : `@media ${normMedia}`;
  expect(
    matches,
    `Ожидалось ровно одно правило "${selectorKey}" на уровне: ${scopeLabel}`,
  ).toHaveLength(1);
  return matches[0];
}

describe('App.css 8.2 — 4.7: средняя колонка и боковые панели (п.2.1)', () => {
  it('.layout > section: position: relative, flex: 1 1 0%, min-width: 360px и сохранённые свойства колонки', () => {
    const d = getRule('.layout > section').decls;
    expect(d.get('position')).toBe('relative');
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-direction')).toBe('column');
    expect(d.get('box-sizing')).toBe('border-box');
    expect(d.get('flex')).toBe('1 1 0%');
    expect(d.get('min-width')).toBe('360px');
    expect(d.get('min-height')).toBe('0');
    expect(d.get('overflow')).toBe('hidden');
    expect(d.get('padding')).toBe('12px 16px');
  });

  it('.panel по-прежнему имеет flex: 0 0 auto', () => {
    const d = getRule('.panel').decls;
    expect(d.get('flex')).toBe('0 0 auto');
    expect(d.get('background')).toBe('var(--aoi-bg-panel)');
    expect(d.get('overflow')).toBe('auto');
    expect(d.get('box-sizing')).toBe('border-box');
  });

  it('.layout > .panel следует после .panel и задаёт flex-shrink: 1 и min-width: 160px', () => {
    const panel = getRule('.panel');
    const layoutPanel = getRule('.layout > .panel');
    expect(layoutPanel.order).toBeGreaterThan(panel.order);
    expect(layoutPanel.decls.get('flex-shrink')).toBe('1');
    expect(layoutPanel.decls.get('min-width')).toBe('160px');
  });
});

describe('App.css 8.2 — 4.7: кнопка сведений сессии (п.2.2)', () => {
  it('.session-info-toggle: position: absolute, top: 12px, right: 16px, padding: 1px 8px, font-size: 11px', () => {
    const d = getRule('.session-info-toggle').decls;
    expect(d.get('position')).toBe('absolute');
    expect(d.get('top')).toBe('12px');
    expect(d.get('right')).toBe('16px');
    expect(d.get('padding')).toBe('1px 8px');
    expect(d.get('font-size')).toBe('11px');
  });
});

describe('App.css 8.2 — 4.7: боковая панель на узком окне (п.2.3)', () => {
  it('.sidebar-head: flex-wrap: wrap при сохранении остальных свойств', () => {
    const d = getRule('.sidebar-head').decls;
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-wrap')).toBe('wrap');
    expect(d.get('align-items')).toBe('center');
    expect(d.get('gap')).toBe('6px');
  });

  it('.sidebar-controls select: min-width: 0', () => {
    const d = getRule('.sidebar-controls select').decls;
    expect(d.get('min-width')).toBe('0');
  });

  it('.sidebar > section[aria-label="Открытый файл"] и > p: колонка с переносом длинного пути', () => {
    const sec = getRule('.sidebar > section[aria-label="Открытый файл"]').decls;
    expect(sec.get('display')).toBe('flex');
    expect(sec.get('flex-direction')).toBe('column');
    expect(sec.get('align-items')).toBe('flex-start');
    expect(sec.get('gap')).toBe('2px');
    expect(sec.get('font-size')).toBe('12px');

    const p = getRule('.sidebar > section[aria-label="Открытый файл"] > p').decls;
    expect(p.get('margin')).toBe('0');
    expect(p.get('max-width')).toBe('100%');
    expect(p.get('overflow-wrap')).toBe('anywhere');
  });
});

describe('App.css 8.2 — 4.7: настройки аудита (п.2.4)', () => {
  it('.audit-settings: отступы, рамка, скругление и фон панели', () => {
    const d = getRule('.audit-settings').decls;
    expect(d.get('margin')).toBe('8px 0 12px');
    expect(d.get('padding')).toBe('6px 10px');
    expect(d.get('border')).toBe('1px solid var(--aoi-border)');
    expect(d.get('border-radius')).toBe('4px');
    expect(d.get('background')).toBe('var(--aoi-bg-panel)');
  });

  it('.audit-settings > summary, [open] > summary и > .audit-form', () => {
    const sum = getRule('.audit-settings > summary').decls;
    expect(sum.get('font-size')).toBe('12px');
    expect(sum.get('color')).toBe('var(--aoi-text-muted)');

    const openSum = getRule('.audit-settings[open] > summary').decls;
    expect(openSum.get('margin-bottom')).toBe('8px');

    const form = getRule('.audit-settings > .audit-form').decls;
    expect(form.get('margin-bottom')).toBe('0');
  });
});

describe('App.css 8.2 — 4.7: закреплённая панель кнопок «Файлов» (п.2.5)', () => {
  it('.files-toolbar: position: sticky, top: 0, z-index: 1, flex с переносом, нижняя граница и фон --aoi-bg', () => {
    const d = getRule('.files-toolbar').decls;
    expect(d.get('position')).toBe('sticky');
    expect(d.get('top')).toBe('0');
    expect(d.get('z-index')).toBe('1');
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-wrap')).toBe('wrap');
    expect(d.get('align-items')).toBe('center');
    expect(d.get('gap')).toBe('4px 12px');
    expect(d.get('margin-bottom')).toBe('8px');
    expect(d.get('padding-bottom')).toBe('6px');
    expect(d.get('border-bottom')).toBe('1px solid var(--aoi-border)');
    expect(d.get('background')).toBe('var(--aoi-bg)');
  });

  it('.files-toolbar > .timetravel-bar и > [role="radiogroup"] убирают нижний отступ', () => {
    const bar = getRule('.files-toolbar > .timetravel-bar').decls;
    expect(bar.get('flex')).toBe('1 1 100%');
    expect(bar.get('margin-bottom')).toBe('0');

    const radio = getRule('.files-toolbar > [role="radiogroup"]').decls;
    expect(radio.get('margin-bottom')).toBe('0');
  });
});

describe('App.css 8.2 — 4.8: узкое окно @media (max-width: 759px) (п.2.6)', () => {
  it('в файле ровно два @media-блока — (max-width: 879px) из 8.7 и (max-width: 759px) последним, оба после всех правил верхнего уровня; правила с условием лежат только в них', () => {
    const HEADER_MEDIA = '(max-width: 879px)';
    expect(parsed.mediaBlocks.map((b) => b.condition)).toEqual([HEADER_MEDIA, NARROW_MEDIA]);

    const mediaRules = parsed.rules.filter((r) => r.media !== null);
    expect(mediaRules.filter((r) => r.media === NARROW_MEDIA).length).toBeGreaterThan(0);
    for (const r of mediaRules) {
      expect([HEADER_MEDIA, NARROW_MEDIA]).toContain(r.media);
    }

    const topRules = parsed.rules.filter((r) => r.media === null);
    const maxTopOrder = Math.max(...topRules.map((r) => r.order));
    expect(parsed.mediaBlocks[0].order).toBeGreaterThan(maxTopOrder);
    expect(parsed.mediaBlocks[1].order).toBeGreaterThan(parsed.mediaBlocks[0].order);
  });

  it('@media .layout: flex-direction: column и overflow-y: auto (отдельно от верхнего уровня)', () => {
    const narrow = getRule('.layout', NARROW_MEDIA).decls;
    expect(narrow.get('flex-direction')).toBe('column');
    expect(narrow.get('overflow-y')).toBe('auto');

    const top = getRule('.layout').decls;
    expect(top.get('display')).toBe('flex');
    expect(top.get('flex-direction')).toBeUndefined();
  });

  it('@media .layout > .panel: flex: 0 0 auto, width: auto !important, min-width: 0, max-height: 45%', () => {
    const d = getRule('.layout > .panel', NARROW_MEDIA).decls;
    expect(d.get('flex')).toBe('0 0 auto');
    expect(d.get('width')).toBe('auto !important');
    expect(d.get('min-width')).toBe('0');
    expect(d.get('max-height')).toBe('45%');
  });

  it('@media [data-panel="left"] и [data-panel="right"]: горизонтальные границы вместо боковых', () => {
    const left = getRule('[data-panel="left"]', NARROW_MEDIA).decls;
    expect(left.get('border-right')).toBe('none');
    expect(left.get('border-bottom')).toBe('1px solid var(--aoi-border)');

    const right = getRule('[data-panel="right"]', NARROW_MEDIA).decls;
    expect(right.get('border-left')).toBe('none');
    expect(right.get('border-top')).toBe('1px solid var(--aoi-border)');
  });

  it('@media .resize-handle: display: none (верхнеуровневая ручка не скрыта)', () => {
    const narrow = getRule('.resize-handle', NARROW_MEDIA).decls;
    expect(narrow.get('display')).toBe('none');

    const top = getRule('.resize-handle').decls;
    expect(top.get('display')).toBeUndefined();
  });

  it('@media .layout > section: flex: 0 0 auto, min-width: 0, height: 85%, min-height: 320px', () => {
    const d = getRule('.layout > section', NARROW_MEDIA).decls;
    expect(d.get('flex')).toBe('0 0 auto');
    expect(d.get('min-width')).toBe('0');
    expect(d.get('height')).toBe('85%');
    expect(d.get('min-height')).toBe('320px');
  });
});

describe('App.css 8.2 — 4.9: уникальность правил на каждом уровне', () => {
  it('нет двух правил с одинаковым списком селекторов на верхнем уровне и отдельно внутри @media', () => {
    const byLevel = new Map<string, string[]>();
    for (const r of parsed.rules) {
      const level = r.media ?? '<top>';
      const list = byLevel.get(level) ?? [];
      list.push(r.selectorKey);
      byLevel.set(level, list);
    }

    const topSelectors = byLevel.get('<top>') ?? [];
    expect(topSelectors.length).toBeGreaterThan(20);

    const duplicates: string[] = [];
    for (const [level, list] of byLevel) {
      const seen = new Set<string>();
      for (const key of list) {
        if (seen.has(key)) {
          duplicates.push(`${level}: ${key}`);
        } else {
          seen.add(key);
        }
      }
    }
    expect(duplicates).toEqual([]);
  });
});
