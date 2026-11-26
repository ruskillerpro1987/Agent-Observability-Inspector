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
  container: string | null;
  selectorKey: string;
  selectors: string[];
  declsList: CssDecl[];
  decls: Map<string, string>;
  order: number;
}

interface CssContainerBlock {
  condition: string;
  media: string | null;
  order: number;
  endOrder: number;
  rules: CssRule[];
}

interface CssMediaBlock {
  condition: string;
  container: string | null;
  order: number;
  endOrder: number;
  rules: CssRule[];
}

interface CssTopLevelBlock {
  kind: 'rule' | 'media' | 'container' | 'at-rule';
  label: string;
  order: number;
}

interface ParsedCss {
  rules: CssRule[];
  mediaBlocks: CssMediaBlock[];
  containerBlocks: CssContainerBlock[];
  topLevelBlocks: CssTopLevelBlock[];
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

function normalizeAtCondition(cond: string): string {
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
  const mediaBlocks: CssMediaBlock[] = [];
  const containerBlocks: CssContainerBlock[] = [];
  const topLevelBlocks: CssTopLevelBlock[] = [];
  let orderCounter = 0;

  const walk = (
    chunk: string,
    currentMedia: string | null,
    currentContainer: string | null,
    activeContainer: CssContainerBlock | null,
    activeMedia: CssMediaBlock | null,
    isTopLevel: boolean,
  ): void => {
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
      if (semicolon !== -1) {
        if (isTopLevel) {
          const stmt = collapseWsOutsideQuotes(chunk.slice(preludeStart, semicolon));
          topLevelBlocks.push({ kind: 'at-rule', label: stmt, order: orderCounter++ });
        }
        continue;
      }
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
          const cond = normalizeAtCondition(prelude.slice('@media'.length));
          const fullCond = currentMedia === null ? cond : `${currentMedia} and ${cond}`;
          const blockOrder = orderCounter++;
          const block: CssMediaBlock = {
            condition: fullCond,
            container: currentContainer,
            order: blockOrder,
            endOrder: blockOrder,
            rules: [],
          };
          mediaBlocks.push(block);
          if (isTopLevel) {
            topLevelBlocks.push({ kind: 'media', label: fullCond, order: blockOrder });
          }
          walk(body, fullCond, currentContainer, activeContainer, block, false);
          block.endOrder = orderCounter;
        } else if (/^@container\b/i.test(prelude)) {
          const cond = normalizeAtCondition(prelude.slice('@container'.length));
          const fullCond = currentContainer === null ? cond : `${currentContainer} and ${cond}`;
          const blockOrder = orderCounter++;
          const block: CssContainerBlock = {
            condition: fullCond,
            media: currentMedia,
            order: blockOrder,
            endOrder: blockOrder,
            rules: [],
          };
          containerBlocks.push(block);
          if (isTopLevel) {
            topLevelBlocks.push({ kind: 'container', label: fullCond, order: blockOrder });
          }
          walk(body, currentMedia, fullCond, block, activeMedia, false);
          block.endOrder = orderCounter;
        } else {
          const blockOrder = orderCounter++;
          if (isTopLevel) {
            topLevelBlocks.push({
              kind: 'at-rule',
              label: collapseWsOutsideQuotes(prelude),
              order: blockOrder,
            });
          }
        }
        continue;
      }

      const { selectorKey, selectors } = normalizeSelectorList(prelude);
      if (selectors.length > 0) {
        const { declsList, decls } = parseDeclarations(body);
        const order = orderCounter++;
        const rule: CssRule = {
          media: currentMedia,
          container: currentContainer,
          selectorKey,
          selectors,
          declsList,
          decls,
          order,
        };
        rules.push(rule);
        if (activeContainer !== null) {
          activeContainer.rules.push(rule);
        }
        if (activeMedia !== null) {
          activeMedia.rules.push(rule);
        }
        if (isTopLevel) {
          topLevelBlocks.push({ kind: 'rule', label: selectorKey, order });
        }
      }
    }
  };

  walk(clean, null, null, null, null, true);
  return { rules, mediaBlocks, containerBlocks, topLevelBlocks };
}

const cleanCss = stripComments(css);
const parsed = parseCss(css);

function getTopRule(selectorList: string): CssRule {
  const { selectorKey } = normalizeSelectorList(selectorList);
  const matches = parsed.rules.filter(
    (r) => r.media === null && r.container === null && r.selectorKey === selectorKey,
  );
  expect(
    matches,
    `Ожидалось ровно одно правило "${selectorKey}" на верхнем уровне`,
  ).toHaveLength(1);
  return matches[0];
}

const VISUALLY_HIDDEN_DECLS: CssDecl[] = [
  { prop: 'position', value: 'absolute' },
  { prop: 'width', value: '1px' },
  { prop: 'height', value: '1px' },
  { prop: 'overflow', value: 'hidden' },
  { prop: 'clip-path', value: 'inset(50%)' },
  { prop: 'white-space', value: 'nowrap' },
];

const SEL_TAB_UNSEL_LABEL = '.inspector-tab[aria-selected="false"] > .inspector-tab__label';
const SEL_TAB_UNSEL_ICON =
  '.inspector-tab[aria-selected="false"] > .codicon[class*=\'codicon-\'].aoi-icon';
const SEL_TAB_ALL_LABEL = '.inspector-tab > .inspector-tab__label';
const SEL_TAB_ALL_ICON = '.inspector-tab > .codicon[class*=\'codicon-\'].aoi-icon';
const SEL_BASE_ICON = ".codicon[class*='codicon-'].aoi-icon";

/** Блоки @container вкладок инспектора (шаг 8.13 добавил блоки вкладок вида — их проверяет tests/app_css813.test.ts). */
const inspectorContainerBlocks = parsed.containerBlocks.filter((b) =>
  b.rules.every((r) => r.selectorKey.includes('inspector-tab')),
);

describe('App.css 8.5 — 4.1: .inspector-tabs и блоки @container (п.2.1, п.2.2)', () => {
  it('.inspector-tabs на верхнем уровне — одно правило, ровно 6 свойств п.2.1 в точном порядке', () => {
    const rule = getTopRule('.inspector-tabs');
    const allTabsRules = parsed.rules.filter((r) => r.selectorKey === '.inspector-tabs');
    expect(allTabsRules).toHaveLength(1);

    expect(rule.declsList).toEqual([
      { prop: 'display', value: 'flex' },
      { prop: 'flex-wrap', value: 'wrap' },
      { prop: 'gap', value: '2px' },
      { prop: 'margin-bottom', value: '8px' },
      { prop: 'border-bottom', value: '1px solid var(--aoi-border)' },
      { prop: 'container-type', value: 'inline-size' },
    ]);
  });

  it('@container-блоков инспектора ровно два: (max-width: 359px) и (max-width: 214px), оба после .inspector-tab:hover и до .inspector-pre', () => {
    expect(parsed.containerBlocks).toHaveLength(6); // шаг 8.13: +2 блока вкладок вида; шаг 8.14: +2 блока шапки
    expect(inspectorContainerBlocks).toHaveLength(2);
    expect(inspectorContainerBlocks.map((b) => b.media)).toEqual([null, null]);
    expect(inspectorContainerBlocks.map((b) => b.condition)).toEqual([
      '(max-width: 359px)',
      '(max-width: 214px)',
    ]);

    const hover = getTopRule('.inspector-tab:hover');
    const pre = getTopRule('.inspector-pre');
    const [block359, block214] = inspectorContainerBlocks;

    expect(hover.order).toBeLessThan(block359.order);
    expect(block359.endOrder).toBeLessThanOrEqual(block214.order);
    expect(block214.endOrder).toBeLessThanOrEqual(pre.order);
  });

  it('@container (max-width: 359px): ровно два правила п.2.2 с точными селекторами и порядком свойств', () => {
    const blocks = inspectorContainerBlocks.filter(
      (b) => b.media === null && b.condition === '(max-width: 359px)',
    );
    expect(blocks).toHaveLength(1);

    const [block] = blocks;
    expect(block.rules).toHaveLength(2);
    expect(block.rules[0].selectorKey).toBe(SEL_TAB_UNSEL_LABEL);
    expect(block.rules[0].declsList).toEqual(VISUALLY_HIDDEN_DECLS);
    expect(block.rules[1].selectorKey).toBe(SEL_TAB_UNSEL_ICON);
    expect(block.rules[1].declsList).toEqual([{ prop: 'margin-right', value: '0' }]);
    expect(block.rules[0].order).toBeLessThan(block.rules[1].order);
  });

  it('@container (max-width: 214px): ровно два правила п.2.2 с точными селекторами и порядком свойств', () => {
    const blocks = inspectorContainerBlocks.filter(
      (b) => b.media === null && b.condition === '(max-width: 214px)',
    );
    expect(blocks).toHaveLength(1);

    const [block] = blocks;
    // Шаг 8.6: в этом блоке есть ещё правило .inspector-tab (отступ) — его проверяет tests/app_css86.test.ts.
    const labelIconRules = block.rules.filter((r) => r.selectorKey !== '.inspector-tab');
    expect(labelIconRules).toHaveLength(2);
    expect(labelIconRules[0].selectorKey).toBe(SEL_TAB_ALL_LABEL);
    expect(labelIconRules[0].declsList).toEqual(VISUALLY_HIDDEN_DECLS);
    expect(labelIconRules[1].selectorKey).toBe(SEL_TAB_ALL_ICON);
    expect(labelIconRules[1].declsList).toEqual([{ prop: 'margin-right', value: '0' }]);
    expect(labelIconRules[0].order).toBeLessThan(labelIconRules[1].order);
  });

  it('правил с inspector-tab__label ровно 2, оба внутри @container, без display и visibility', () => {
    const labelRules = parsed.rules.filter((r) => r.selectorKey.includes('inspector-tab__label'));
    expect(labelRules).toHaveLength(2);

    for (const rule of labelRules) {
      expect(rule.container).not.toBeNull();
      expect(rule.media).toBeNull();
      expect(rule.declsList.some((d) => d.prop === 'display')).toBe(false);
      expect(rule.declsList.some((d) => d.prop === 'visibility')).toBe(false);
      expect(rule.decls.has('display')).toBe(false);
      expect(rule.decls.has('visibility')).toBe(false);
    }
  });
});

describe('App.css 8.5 — 4.1: неизменяемые правила и целостность файла', () => {
  it('.inspector-tab не меняется: ровно 7 свойств в точном порядке', () => {
    expect(getTopRule('.inspector-tab').declsList).toEqual([
      { prop: 'padding', value: '4px 8px' },
      { prop: 'border', value: 'none' },
      { prop: 'border-bottom', value: '2px solid transparent' },
      { prop: 'border-radius', value: '0' },
      { prop: 'background', value: 'transparent' },
      { prop: 'color', value: 'var(--aoi-text-muted)' },
      { prop: 'cursor', value: 'pointer' },
    ]);
  });

  it('общее правило значка 8.4 не меняется: ровно 3 свойства в точном порядке', () => {
    expect(getTopRule(SEL_BASE_ICON).declsList).toEqual([
      { prop: 'font-size', value: '14px' },
      { prop: 'vertical-align', value: '-3px' },
      { prop: 'margin-right', value: '5px' },
    ]);
  });

  it('целостность: 4 color-mix(, единственный @media (max-width: 759px) последним блоком файла (879px убран в 8.9), 13 правил с aoi-icon (8.13: +2)', () => {
    const colorMixMatches = cleanCss.match(/color-mix\(/gi) ?? [];
    expect(colorMixMatches).toHaveLength(4);

    expect(parsed.mediaBlocks.map((b) => b.condition)).toEqual(['(max-width: 759px)']);
    expect(parsed.mediaBlocks[0].container).toBeNull();

    expect(parsed.topLevelBlocks.length).toBeGreaterThan(20);
    const lastBlock = parsed.topLevelBlocks[parsed.topLevelBlocks.length - 1];
    expect(lastBlock).toEqual({
      kind: 'media',
      label: '(max-width: 759px)',
      order: parsed.mediaBlocks[0].order,
    });

    const withAoiIcon = parsed.rules.filter((r) => r.selectorKey.includes('aoi-icon'));
    expect(withAoiIcon).toHaveLength(13);

    const codiconWithoutAoi = parsed.rules.filter(
      (r) => r.selectorKey.includes('codicon') && !r.selectorKey.includes('aoi-icon'),
    );
    expect(codiconWithoutAoi).toEqual([]);

    const byScope = new Map<string, string[]>();
    for (const r of parsed.rules) {
      const scope = `${r.media ?? '<top>'}|${r.container ?? '<none>'}`;
      const list = byScope.get(scope) ?? [];
      list.push(r.selectorKey);
      byScope.set(scope, list);
    }
    const duplicates: string[] = [];
    for (const [scope, list] of byScope) {
      const seen = new Set<string>();
      for (const key of list) {
        if (seen.has(key)) {
          duplicates.push(`${scope}: ${key}`);
        } else {
          seen.add(key);
        }
      }
    }
    expect(duplicates).toEqual([]);
  });
});
