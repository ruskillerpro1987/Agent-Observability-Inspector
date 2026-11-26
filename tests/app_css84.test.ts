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
      .replace(/\[\s+/g, '[')
      .replace(/\s+\]/g, ']')
      .replace(/\s*([*|^$~]?=)\s*/g, '$1')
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

const SEL_BASE = ".codicon[class*='codicon-'].aoi-icon";
const SEL_PROBLEM = ".step-row__problem > .codicon[class*='codicon-'].aoi-icon";
const SEL_EMPTY = ".empty-state > .codicon[class*='codicon-'].aoi-icon";
const SEL_SUB_OK = '.subagent-card > summary > .aoi-icon';
const SEL_SUB_ATTN = '.subagent-card[data-attention="true"] > summary > .aoi-icon';

describe('App.css 8.4 — 5.8: блок значков Codicons (п.3.1)', () => {
  it('общее правило значка .codicon[class*=\'codicon-\'].aoi-icon: ровно 3 свойства в точном порядке', () => {
    expect(getTopRule(SEL_BASE).declsList).toEqual([
      { prop: 'font-size', value: '14px' },
      { prop: 'vertical-align', value: '-3px' },
      { prop: 'margin-right', value: '5px' },
    ]);
  });

  it('значок плашки .step-row__problem > .codicon[class*=\'codicon-\'].aoi-icon: ровно 3 свойства в точном порядке', () => {
    expect(getTopRule(SEL_PROBLEM).declsList).toEqual([
      { prop: 'font-size', value: '12px' },
      { prop: 'vertical-align', value: '-2px' },
      { prop: 'margin-right', value: '3px' },
    ]);
  });

  it('значок пустого состояния .empty-state > .codicon[class*=\'codicon-\'].aoi-icon: ровно 4 свойства в точном порядке', () => {
    expect(getTopRule(SEL_EMPTY).declsList).toEqual([
      { prop: 'display', value: 'block' },
      { prop: 'margin', value: '0 auto 10px' },
      { prop: 'font-size', value: '36px' },
      { prop: 'opacity', value: '0.6' },
    ]);
  });

  it('значки карточек сабов: ровно color с токенами --aoi-ok и --aoi-cancelled', () => {
    expect(getTopRule(SEL_SUB_OK).declsList).toEqual([
      { prop: 'color', value: 'var(--aoi-ok)' },
    ]);
    expect(getTopRule(SEL_SUB_ATTN).declsList).toEqual([
      { prop: 'color', value: 'var(--aoi-cancelled)' },
    ]);
  });

  it('порядок правил блока значков и расположение перед @media (max-width: 759px)', () => {
    const base = getTopRule(SEL_BASE);
    const problem = getTopRule(SEL_PROBLEM);
    const empty = getTopRule(SEL_EMPTY);
    const subOk = getTopRule(SEL_SUB_OK);
    const subAttn = getTopRule(SEL_SUB_ATTN);

    const media759 = parsed.mediaBlocks.find((m) => m.condition === '(max-width: 759px)');
    expect(media759, 'ожидался блок @media (max-width: 759px)').toBeDefined();

    expect(base.order).toBeLessThan(problem.order);
    expect(base.order).toBeLessThan(empty.order);
    expect(problem.order).toBeLessThan(empty.order);
    expect(empty.order).toBeLessThan(subOk.order);
    expect(subOk.order).toBeLessThan(subAttn.order);
    expect(subAttn.order).toBeLessThan(media759!.order);
  });
});

describe('App.css 8.4 — 5.8: боковая панель (п.3.2)', () => {
  it('.sidebar-head h2: точный порядок свойств начиная с flex-basis: 100%, а .sidebar-head сохраняет flex-wrap: wrap', () => {
    expect(getTopRule('.sidebar-head h2').declsList).toEqual([
      { prop: 'flex-basis', value: '100%' },
      { prop: 'margin', value: '0 auto 0 0' },
      { prop: 'font-size', value: '11px' },
      { prop: 'letter-spacing', value: '0.06em' },
      { prop: 'text-transform', value: 'uppercase' },
      { prop: 'color', value: 'var(--aoi-text-muted)' },
    ]);

    const head = getTopRule('.sidebar-head').decls;
    expect(head.get('display')).toBe('flex');
    expect(head.get('flex-wrap')).toBe('wrap');
    expect(head.get('align-items')).toBe('center');
    expect(head.get('gap')).toBe('6px');
  });
});

describe('App.css 8.4 — 5.8: целостность файла', () => {
  it('правил с aoi-icon ровно 10 (8.7: +3 цвета значков отметок, +1 значок кнопок шапки в @media (max-width: 879px); 8.13: +1 значок метки вкладки), правил с codicon без aoi-icon нет', () => {
    const withAoiIcon = parsed.rules.filter((r) => r.selectorKey.includes('aoi-icon'));
    expect(withAoiIcon).toHaveLength(10);

    const codiconWithoutAoi = parsed.rules.filter(
      (r) => r.selectorKey.includes('codicon') && !r.selectorKey.includes('aoi-icon'),
    );
    expect(codiconWithoutAoi).toEqual([]);
  });

  it('ровно 4 вхождения color-mix( и нет двух правил с одинаковым списком селекторов на одном уровне', () => {
    const matches = cleanCss.match(/color-mix\(/gi) ?? [];
    expect(matches).toHaveLength(4);

    const byLevel = new Map<string, string[]>();
    for (const r of parsed.rules) {
      const level = r.media ?? '<top>';
      const list = byLevel.get(level) ?? [];
      list.push(r.selectorKey);
      byLevel.set(level, list);
    }

    expect((byLevel.get('<top>') ?? []).length).toBeGreaterThan(20);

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
