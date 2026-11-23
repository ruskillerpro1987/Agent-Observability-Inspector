import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface CssDecl {
  prop: string;
  value: string;
}

interface CssRule {
  media: string | null;
  selectorKey: string;
  selectors: string[];
  declsList: CssDecl[];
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

function parseDeclarations(body: string): { declsList: CssDecl[]; decls: Map<string, string> } {
  const declsList: CssDecl[] = [];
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
    declsList.push({ prop, value });
    decls.set(prop, value);
  }
  return { declsList, decls };
}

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
        const { declsList, decls } = parseDeclarations(body);
        rules.push({
          media: currentMedia,
          selectorKey,
          selectors,
          declsList,
          decls,
          order: orderCounter++,
        });
      }
    }
  };

  walk(clean, null);
  return { rules, mediaBlocks };
}

const cleanCss = stripComments(css);
const parsed = parseCss(css);

function getTopRule(selectorList: string): CssRule {
  const { selectorKey } = normalizeSelectorList(selectorList);
  const matches = parsed.rules.filter(
    (r) => r.media === null && r.selectorKey === selectorKey,
  );
  expect(
    matches,
    `Ожидалось ровно одно правило "${selectorKey}" на верхнем уровне`,
  ).toHaveLength(1);
  return matches[0];
}

function lastDeclIndex(rule: CssRule, prop: string): number {
  const target = prop.toLowerCase();
  for (let i = rule.declsList.length - 1; i >= 0; i--) {
    if (rule.declsList[i].prop === target) {
      return i;
    }
  }
  return -1;
}

describe('App.css 8.3 — 4.6: плашка в ленте .step-row__problem (п.2.1)', () => {
  it('.step-row__problem: padding, border, border-radius, line-height и прежние flex/font-size', () => {
    const d = getTopRule('.step-row__problem').decls;
    expect(d.get('flex')).toBe('0 0 auto');
    expect(d.get('padding')).toBe('0 6px');
    expect(d.get('border')).toBe('1px solid currentColor');
    expect(d.get('border-radius')).toBe('8px');
    expect(d.get('font-size')).toBe('12px');
    expect(d.get('line-height')).toBe('16px');
  });

  it('цвета модификаторов .step-row__problem--error и --cancelled сохранены', () => {
    expect(getTopRule('.step-row__problem--error').decls.get('color')).toBe('var(--aoi-error)');
    expect(getTopRule('.step-row__problem--cancelled').decls.get('color')).toBe(
      'var(--aoi-cancelled)',
    );
  });
});

describe('App.css 8.3 — 4.6: плашка вердикта .audit-verdict (п.2.2)', () => {
  it('.audit-verdict: display: inline-block, padding, border, border-radius, font-weight', () => {
    const d = getTopRule('.audit-verdict').decls;
    expect(d.get('display')).toBe('inline-block');
    expect(d.get('padding')).toBe('2px 10px');
    expect(d.get('border')).toBe('1px solid currentColor');
    expect(d.get('border-radius')).toBe('10px');
    expect(d.get('font-weight')).toBe('600');
  });

  it('цвета .audit-verdict по data-verdict сохранены', () => {
    expect(getTopRule('.audit-verdict[data-verdict="clean"]').decls.get('color')).toBe(
      'var(--aoi-ok)',
    );
    expect(getTopRule('.audit-verdict[data-verdict="warnings"]').decls.get('color')).toBe(
      'var(--aoi-cancelled)',
    );
    expect(getTopRule('.audit-verdict[data-verdict="violations"]').decls.get('color')).toBe(
      'var(--aoi-error)',
    );
  });
});

describe('App.css 8.3 — 4.6: строка аудита и тона (п.2.3)', () => {
  it('.audit-row: border-left: 3px solid transparent стоит строго после border: none, прежние свойства на месте', () => {
    const r = getTopRule('.audit-row');
    const d = r.decls;
    expect(d.get('display')).toBe('block');
    expect(d.get('width')).toBe('100%');
    expect(d.get('box-sizing')).toBe('border-box');
    expect(d.get('text-align')).toBe('left');
    expect(d.get('overflow-wrap')).toBe('anywhere');
    expect(d.get('font')).toBe('inherit');
    expect(d.get('color')).toBe('var(--aoi-text)');
    expect(d.get('background')).toBe('transparent');
    expect(d.get('border')).toBe('none');
    expect(d.get('border-left')).toBe('3px solid transparent');
    expect(d.get('padding')).toBe('2px 4px');

    const borderIdx = lastDeclIndex(r, 'border');
    const borderLeftIdx = lastDeclIndex(r, 'border-left');
    expect(borderIdx).toBeGreaterThanOrEqual(0);
    expect(borderLeftIdx).toBeGreaterThan(borderIdx);
  });

  it('.audit-row[data-tone="error"|"warning"|"ok"|"na"]: точные цвета полосы и отсутствие border-left-color у na', () => {
    expect(getTopRule('.audit-row[data-tone="error"]').decls.get('border-left-color')).toBe(
      'var(--aoi-error)',
    );
    expect(getTopRule('.audit-row[data-tone="warning"]').decls.get('border-left-color')).toBe(
      'var(--aoi-cancelled)',
    );
    expect(getTopRule('.audit-row[data-tone="ok"]').decls.get('border-left-color')).toBe(
      'var(--aoi-ok)',
    );

    const na = getTopRule('.audit-row[data-tone="na"]').decls;
    expect(na.get('color')).toBe('var(--aoi-text-muted)');
    expect(na.has('border-left-color')).toBe(false);
    expect(na.has('border-left')).toBe(false);
  });
});

describe('App.css 8.3 — 4.6: статус шага .step-status (п.2.4)', () => {
  it('.step-status[data-tone="error"] и [data-tone="cancelled"]: цвет и font-weight: 600', () => {
    const err = getTopRule('.step-status[data-tone="error"]').decls;
    expect(err.get('color')).toBe('var(--aoi-error)');
    expect(err.get('font-weight')).toBe('600');

    const cancelled = getTopRule('.step-status[data-tone="cancelled"]').decls;
    expect(cancelled.get('color')).toBe('var(--aoi-cancelled)');
    expect(cancelled.get('font-weight')).toBe('600');
  });
});

describe('App.css 8.3 — 4.6: пустые состояния .empty-state (п.2.5)', () => {
  it('.empty-state, .layout > section > .empty-state и [data-panel="right"] > .empty-state', () => {
    expect(getTopRule('.empty-state').decls.get('color')).toBe('var(--aoi-text-muted)');

    const sectionEmpty = getTopRule('.layout > section > .empty-state').decls;
    expect(sectionEmpty.get('margin')).toBe('auto');
    expect(sectionEmpty.get('max-width')).toBe('280px');
    expect(sectionEmpty.get('text-align')).toBe('center');

    const rightEmpty = getTopRule('[data-panel="right"] > .empty-state').decls;
    expect(rightEmpty.get('margin')).toBe('32px 0 0');
    expect(rightEmpty.get('text-align')).toBe('center');
  });
});

describe('App.css 8.3 — 4.6: вкладка «Файлы» (п.2.6)', () => {
  const FILE_BTN = '.files-panel ul[aria-label="Файлы на шаге"] > li > button';

  it('.files-panel h3: overflow-wrap: anywhere', () => {
    expect(getTopRule('.files-panel h3').decls.get('overflow-wrap')).toBe('anywhere');
  });

  it('кнопка файла сохраняет прежние свойства (min-width, overflow, nowrap, ellipsis, рамка, фон, выравнивание, шрифт)', () => {
    const d = getTopRule(FILE_BTN).decls;
    expect(d.get('min-width')).toBe('0');
    expect(d.get('overflow')).toBe('hidden');
    expect(d.get('white-space')).toBe('nowrap');
    expect(d.get('text-overflow')).toBe('ellipsis');
    expect(d.get('border-color')).toBe('transparent');
    expect(d.get('background')).toBe('transparent');
    expect(d.get('text-align')).toBe('left');
    expect(d.get('font-family')).toBe('ui-monospace, Consolas, monospace');
  });

  it('кнопка файла задаёт direction: rtl, а ::before — content ровно "\\200E"', () => {
    expect(getTopRule(FILE_BTN).decls.get('direction')).toBe('rtl');
    expect(getTopRule(`${FILE_BTN}::before`).decls.get('content')).toBe('"\\200E"');
  });
});

describe('App.css 8.3 — 4.7: целостность файла', () => {
  it('в App.css ровно 4 вхождения color-mix(', () => {
    const matches = cleanCss.match(/color-mix\(/gi) ?? [];
    expect(matches).toHaveLength(4);
  });

  it('нет двух правил с одинаковым списком селекторов на одном уровне', () => {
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
