import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  THEMES,
  TOKEN_KEYS,
  contrastRatio,
  cssVarName,
  type ThemeName,
  type TokenKey,
} from '../src/theme/themes';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface CssRule {
  selectorKey: string;
  selectors: string[];
  decls: Map<string, string>;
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
  // Normalize whitespace around '>' and parentheses outside quoted strings.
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

function parseDeclarations(body: string): Map<string, string> {
  const decls = new Map<string, string>();
  for (const raw of splitTopLevel(body, ';')) {
    const trimmed = raw.trim();
    if (trimmed === '') continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const prop = trimmed.slice(0, colon).trim().toLowerCase();
    const value = collapseWsOutsideQuotes(trimmed.slice(colon + 1));
    decls.set(prop, value);
  }
  return decls;
}

/** Parses top-level style rules (skipping @-blocks). */
function parseTopLevelRules(source: string): CssRule[] {
  const clean = stripComments(source);
  const rules: CssRule[] = [];
  let i = 0;
  const n = clean.length;

  const skipQuoted = (q: string) => {
    i++;
    while (i < n) {
      if (clean[i] === '\\' && i + 1 < n) {
        i += 2;
        continue;
      }
      if (clean[i] === q) {
        i++;
        break;
      }
      i++;
    }
  };

  while (i < n) {
    while (i < n && /\s/.test(clean[i])) i++;
    if (i >= n) break;

    const preludeStart = i;
    let openBrace = -1;
    let semicolon = -1;
    while (i < n) {
      const ch = clean[i];
      if (ch === '"' || ch === "'") {
        skipQuoted(ch);
        continue;
      }
      if (ch === '{') {
        openBrace = i;
        i++;
        break;
      }
      if (ch === ';' && clean[preludeStart] === '@') {
        semicolon = i;
        i++;
        break;
      }
      i++;
    }
    if (semicolon !== -1) continue;
    if (openBrace === -1) break;

    const prelude = clean.slice(preludeStart, openBrace).trim();
    const bodyStart = i;
    let depth = 1;
    while (i < n && depth > 0) {
      const ch = clean[i];
      if (ch === '"' || ch === "'") {
        skipQuoted(ch);
        continue;
      }
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      i++;
    }
    const body = clean.slice(bodyStart, i - 1);
    if (prelude.startsWith('@')) continue;

    const { selectorKey, selectors } = normalizeSelectorList(prelude);
    if (selectors.length > 0) {
      rules.push({ selectorKey, selectors, decls: parseDeclarations(body) });
    }
  }
  return rules;
}

const rules = parseTopLevelRules(css);

function getRule(selectorList: string): Map<string, string> {
  const { selectorKey } = normalizeSelectorList(selectorList);
  const matches = rules.filter((r) => r.selectorKey === selectorKey);
  expect(matches, `Ожидалось ровно одно правило с селектором "${selectorKey}"`).toHaveLength(1);
  return matches[0].decls;
}

function hasSelectorAnywhere(selector: string): boolean {
  const norm = normalizeSelector(selector);
  return rules.some((r) => r.selectors.includes(norm));
}

const VAR_TO_TOKEN = new Map<string, TokenKey>(TOKEN_KEYS.map((k) => [cssVarName(k), k]));

interface ColorMixSpec {
  raw: string;
  tokenA: TokenKey;
  percent: number;
  tokenB: TokenKey;
}

function extractColorMixes(source: string): ColorMixSpec[] {
  const clean = stripComments(source);
  const rawMatches = [...clean.matchAll(/color-mix\((?:[^()]|\([^()]*\))*\)/g)].map((m) => m[0]);
  return rawMatches.map((raw) => {
    const m =
      /^color-mix\(\s*in\s+srgb\s*,\s*var\((--aoi-[a-z-]+)\)\s+(\d+(?:\.\d+)?)%\s*,\s*var\((--aoi-[a-z-]+)\)\s*\)$/.exec(
        raw,
      );
    if (!m) {
      throw new Error(`Неподдерживаемый формат color-mix: ${raw}`);
    }
    const tokenA = VAR_TO_TOKEN.get(m[1]);
    const tokenB = VAR_TO_TOKEN.get(m[3]);
    if (!tokenA || !tokenB) {
      throw new Error(`Неизвестный токен в color-mix: ${raw}`);
    }
    return {
      raw,
      tokenA,
      percent: Number(m[2]),
      tokenB,
    };
  });
}

/** Смешивание двух #rrggbb цветов в sRGB по значениям 0..1 до линеаризации. */
function mixSrgbHex(hexA: string, percent: number, hexB: string): string {
  const weight = percent / 100;
  const mixChannel = (offset: number): string => {
    const a = parseInt(hexA.slice(offset, offset + 2), 16) / 255;
    const b = parseInt(hexB.slice(offset, offset + 2), 16) / 255;
    const mixed = a * weight + b * (1 - weight);
    const byte = Math.max(0, Math.min(255, Math.round(mixed * 255)));
    return byte.toString(16).padStart(2, '0');
  };
  return `#${mixChannel(1)}${mixChannel(3)}${mixChannel(5)}`;
}

interface ContrastFailure {
  mix: string;
  theme: ThemeName;
  check: 'textMuted' | 'text' | 'surfaceVsBg';
  ratio: number;
  min: number;
}

function evaluateColorMixContrasts(source: string): {
  mixes: ColorMixSpec[];
  failures: ContrastFailure[];
} {
  const mixes = extractColorMixes(source);
  const failures: ContrastFailure[] = [];
  for (const spec of mixes) {
    for (const themeName of ['dark', 'light'] as const) {
      const theme = THEMES[themeName];
      const surface = mixSrgbHex(theme[spec.tokenA], spec.percent, theme[spec.tokenB]);
      const mutedRatio = contrastRatio(theme.textMuted, surface);
      if (mutedRatio < 4.5) {
        failures.push({
          mix: spec.raw,
          theme: themeName,
          check: 'textMuted',
          ratio: mutedRatio,
          min: 4.5,
        });
      }
      const textRatio = contrastRatio(theme.text, surface);
      if (textRatio < 7) {
        failures.push({
          mix: spec.raw,
          theme: themeName,
          check: 'text',
          ratio: textRatio,
          min: 7,
        });
      }
      const bgRatio = contrastRatio(surface, theme[spec.tokenB]);
      if (bgRatio < 1.15) {
        failures.push({
          mix: spec.raw,
          theme: themeName,
          check: 'surfaceVsBg',
          ratio: bgRatio,
          min: 1.15,
        });
      }
    }
  }
  return { mixes, failures };
}

describe('App.css 8.1 — 4.2: общие элементы управления (п.2.1)', () => {
  it('button, input, select, textarea: font: inherit, font-size: 12px, color: var(--aoi-text)', () => {
    const d = getRule('button, input, select, textarea');
    expect(d.get('font')).toBe('inherit');
    expect(d.get('font-size')).toBe('12px');
    expect(d.get('color')).toBe('var(--aoi-text)');
  });

  it('button: padding 3px 10px, рамка --aoi-border, скругление 4px, фон --aoi-bg-elevated, cursor: pointer', () => {
    const d = getRule('button');
    expect(d.get('padding')).toBe('3px 10px');
    expect(d.get('border')).toBe('1px solid var(--aoi-border)');
    expect(d.get('border-radius')).toBe('4px');
    expect(d.get('background')).toBe('var(--aoi-bg-elevated)');
    expect(d.get('cursor')).toBe('pointer');
  });

  it('наведение и отключённая кнопка заданы через :where(...)', () => {
    const hover = getRule('button:where(:hover:not(:disabled))');
    expect(hover.get('border-color')).toBe('var(--aoi-accent)');

    const disabled = getRule('button:where(:disabled)');
    expect(disabled.get('opacity')).toBe('0.5');
    expect(disabled.get('cursor')).toBe('default');
  });

  it('в файле нет селекторов, начинающихся с button:hover или button:disabled', () => {
    const forbidden = rules
      .flatMap((r) => r.selectors)
      .filter((s) => s.startsWith('button:hover') || s.startsWith('button:disabled'));
    expect(forbidden).toEqual([]);
  });

  it('поля ввода input[type="text"], input[type="search"], select, textarea оформлены из токенов', () => {
    const d = getRule('input[type="text"], input[type="search"], select, textarea');
    expect(d.get('padding')).toBe('3px 6px');
    expect(d.get('border')).toBe('1px solid var(--aoi-border)');
    expect(d.get('border-radius')).toBe('4px');
    expect(d.get('background')).toBe('var(--aoi-bg)');
  });

  it('галочки, переключатели и ползунок используют accent-color: var(--aoi-accent)', () => {
    const d = getRule('input[type="checkbox"], input[type="radio"], input[type="range"]');
    expect(d.get('accent-color')).toBe('var(--aoi-accent)');
  });

  it('правила .header-controls button и .header-controls select удалены', () => {
    expect(hasSelectorAnywhere('.header-controls button')).toBe(false);
    expect(hasSelectorAnywhere('.header-controls select')).toBe(false);
  });
});

describe('App.css 8.1 — 4.3: шапка окна (п.2.2)', () => {
  it('.app-header: одна строка flex с переносом, выравниванием по центру и padding: 6px 12px', () => {
    const d = getRule('.app-header');
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-wrap')).toBe('wrap');
    expect(d.get('align-items')).toBe('center');
    expect(d.get('gap')).toBe('6px 10px');
    expect(d.get('padding')).toBe('6px 12px');
  });

  it('header h1 и header p: без отступов, h1 13px', () => {
    const h1 = getRule('header h1');
    expect(h1.get('margin')).toBe('0');
    expect(h1.get('font-size')).toBe('13px');
    expect(h1.get('line-height')).toBe('20px');

    const p = getRule('header p');
    expect(p.get('margin')).toBe('0');
    expect(p.get('font-size')).toBe('12px');
    expect(p.get('color')).toBe('var(--aoi-text-muted)');
  });

  it('.header-controls: прижаты вправо (margin-left: auto) с переносом (flex-wrap: wrap)', () => {
    const d = getRule('.header-controls');
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-wrap')).toBe('wrap');
    expect(d.get('align-items')).toBe('center');
    expect(d.get('gap')).toBe('6px');
    expect(d.get('margin-left')).toBe('auto');
  });

  it('общее правило header сохранилось с flex: 0 0 auto', () => {
    const d = getRule('header');
    expect(d.get('flex')).toBe('0 0 auto');
    expect(d.get('border-bottom')).toBe('1px solid var(--aoi-border)');
    expect(d.get('background')).toBe('var(--aoi-bg-panel)');
  });
});

describe('App.css 8.1 — 4.4: боковая панель (п.2.3)', () => {
  it('.sidebar — flex-колонка с зазором и внутренними отступами', () => {
    const d = getRule('.sidebar');
    expect(d.get('display')).toBe('flex');
    expect(d.get('flex-direction')).toBe('column');
    expect(d.get('gap')).toBe('8px');
    expect(d.get('padding')).toBe('10px 8px');
  });

  it('.sidebar-head и .sidebar-head h2: заголовок 11px прописными приглушённым цветом', () => {
    const head = getRule('.sidebar-head');
    expect(head.get('display')).toBe('flex');
    expect(head.get('align-items')).toBe('center');

    const h2 = getRule('.sidebar-head h2');
    expect(h2.get('text-transform')).toBe('uppercase');
    expect(h2.get('font-size')).toBe('11px');
    expect(h2.get('color')).toBe('var(--aoi-text-muted)');
  });

  it('.sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr)) (8.7), поле поиска занимает всю ширину (grid-column: 1 / -1)', () => {
    const ctrl = getRule('.sidebar-controls');
    expect(ctrl.get('display')).toBe('grid');
    expect(ctrl.get('grid-template-columns')).toBe('repeat(auto-fit, minmax(122px, 1fr))');
    expect(ctrl.get('gap')).toBe('6px');

    const search = getRule('.sidebar-controls input[type="search"]');
    expect(search.get('grid-column')).toBe('1 / -1');
  });

  it('.sidebar [role="tree"]: список без маркеров и отступов', () => {
    const tree = getRule('.sidebar [role="tree"]');
    expect(tree.get('list-style')).toBe('none');
    expect(tree.get('margin')).toBe('0');
    expect(tree.get('padding')).toBe('0');
  });

  it('.tree-row и .tree-row:hover: прозрачная строка по левому краю, при наведении --aoi-bg-elevated', () => {
    const row = getRule('.tree-row');
    expect(row.get('flex')).toBe('1 1 auto');
    expect(row.get('min-width')).toBe('0');
    expect(row.get('border')).toBe('none');
    expect(row.get('background')).toBe('transparent');
    expect(row.get('text-align')).toBe('left');
    expect(row.get('color')).toBe('var(--aoi-text-muted)');

    const hover = getRule('.tree-row:hover');
    expect(hover.get('background')).toBe('var(--aoi-bg-elevated)');

    const toggle = getRule('.tree-toggle');
    expect(toggle.get('border')).toBe('none');
    expect(toggle.get('background')).toBe('transparent');
  });

  it('.session-title, .session-meta: в одну строку с многоточием; .session-title 13px цветом --aoi-text', () => {
    const both = getRule('.session-title, .session-meta');
    expect(both.get('display')).toBe('block');
    expect(both.get('white-space')).toBe('nowrap');
    expect(both.get('overflow')).toBe('hidden');
    expect(both.get('text-overflow')).toBe('ellipsis');

    const title = getRule('.session-title');
    expect(title.get('font-size')).toBe('13px');
    expect(title.get('color')).toBe('var(--aoi-text)');
  });

  it('выбранная сессия в дереве: подложка color-mix 18% с bg-panel и линия inset 2px 0 0 --aoi-accent', () => {
    const sel = getRule('[role="treeitem"][aria-selected="true"] > .tree-row');
    expect(sel.get('background')).toBe(
      'color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg-panel))',
    );
    expect(sel.get('box-shadow')).toBe('inset 2px 0 0 var(--aoi-accent)');
  });
});

describe('App.css 8.1 — 4.5: шапка сессии (п.2.4)', () => {
  it('.layout > section > dl: колонки max-content minmax(0, 1fr) и font-size: 12px', () => {
    const dl = getRule('.layout > section > dl');
    expect(dl.get('display')).toBe('grid');
    expect(dl.get('grid-template-columns')).toBe('max-content minmax(0, 1fr)');
    expect(dl.get('font-size')).toBe('12px');
  });

  it('.layout > section > dl > dt и dd: подписи приглушённые, значения моноширинные в одну строку с многоточием', () => {
    const dt = getRule('.layout > section > dl > dt');
    expect(dt.get('color')).toBe('var(--aoi-text-muted)');

    const dd = getRule('.layout > section > dl > dd');
    expect(dd.get('margin')).toBe('0');
    expect(dd.get('white-space')).toBe('nowrap');
    expect(dd.get('overflow')).toBe('hidden');
    expect(dd.get('text-overflow')).toBe('ellipsis');
    expect(dd.get('font-family')).toBe('ui-monospace, Consolas, monospace');
    expect(dd.get('font-family')).toContain('monospace');
  });

  it('.telemetry-header: компактнее и шрифт 12px', () => {
    const tel = getRule('.telemetry-header');
    expect(tel.get('font-size')).toBe('12px');
    expect(tel.get('padding')).toBe('6px 10px');
    expect(tel.get('margin')).toBe('0 0 8px');
    expect(tel.get('gap')).toBe('2px');
  });
});

describe('App.css 8.1 — 4.6: вкладки сессии (п.2.5)', () => {
  it('.view-switch: нижняя граница из токена --aoi-border', () => {
    const sw = getRule('.view-switch');
    expect(sw.get('display')).toBe('flex');
    expect(sw.get('gap')).toBe('2px');
    expect(sw.get('border-bottom')).toBe('1px solid var(--aoi-border)');
  });

  it('.view-switch button: прозрачная вкладка без рамки, 2px прозрачная линия снизу, приглушённый текст', () => {
    const btn = getRule('.view-switch button');
    expect(btn.get('border')).toBe('none');
    expect(btn.get('border-bottom')).toBe('2px solid transparent');
    expect(btn.get('border-radius')).toBe('0');
    expect(btn.get('background')).toBe('transparent');
    expect(btn.get('color')).toBe('var(--aoi-text-muted)');
    expect(btn.get('cursor')).toBe('pointer');
  });

  it('.view-switch button[aria-pressed="true"]: акцентная линия снизу, основной цвет текста, без font-weight', () => {
    const active = getRule('.view-switch button[aria-pressed="true"]');
    expect(active.get('border-bottom-color')).toBe('var(--aoi-accent)');
    expect(active.get('color')).toBe('var(--aoi-text)');
    expect(active.has('font-weight')).toBe(false);
  });
});

describe('App.css 8.1 — 4.7: лента шагов (п.2.6)', () => {
  it('.step-row--selected, .step-row--selected:hover: подложка color-mix 18% с bg и линия inset 3px 0 0 --aoi-accent', () => {
    const sel = getRule('.step-row--selected, .step-row--selected:hover');
    expect(sel.get('background')).toBe('color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg))');
    expect(sel.get('box-shadow')).toBe('inset 3px 0 0 var(--aoi-accent)');
  });

  it('.step-row:hover подсвечивает фон и не задаёт border-color', () => {
    const hover = getRule('.step-row:hover');
    expect(hover.get('background')).toBe('var(--aoi-bg-elevated)');
    expect(hover.has('border-color')).toBe(false);
    expect(hover.has('border')).toBe(false);
  });
});

describe('App.css 8.1 — 4.8: вкладка «Файлы» (п.2.8)', () => {
  it('прокрутка вкладки «Файлы»: .layout > section > .files-panel имеет flex: 1 1 0%, min-height: 0, overflow: auto', () => {
    const panel = getRule('.layout > section > .files-panel');
    expect(panel.get('flex')).toBe('1 1 0%');
    expect(panel.get('min-height')).toBe('0');
    expect(panel.get('overflow')).toBe('auto');
  });

  it('.timetravel-bar: flex в строку с переносом', () => {
    const bar = getRule('.timetravel-bar');
    expect(bar.get('display')).toBe('flex');
    expect(bar.get('flex-wrap')).toBe('wrap');
    expect(bar.get('align-items')).toBe('center');
  });

  it('.files-panel ul: списки без маркеров', () => {
    const ul = getRule('.files-panel ul');
    expect(ul.get('list-style')).toBe('none');
    expect(ul.get('padding')).toBe('0');
  });

  it('кнопка файла в «Файлы на шаге»: одна строка с многоточием, прозрачная, моноширинный шрифт', () => {
    const btn = getRule('.files-panel ul[aria-label="Файлы на шаге"] > li > button');
    expect(btn.get('min-width')).toBe('0');
    expect(btn.get('overflow')).toBe('hidden');
    expect(btn.get('white-space')).toBe('nowrap');
    expect(btn.get('text-overflow')).toBe('ellipsis');
    expect(btn.get('border-color')).toBe('transparent');
    expect(btn.get('background')).toBe('transparent');
    expect(btn.get('text-align')).toBe('left');
    expect(btn.get('font-family')).toBe('ui-monospace, Consolas, monospace');
    expect(btn.get('font-family')).toContain('monospace');
  });

  it('.diff-lines: моноширинный шрифт и white-space: pre-wrap', () => {
    const diff = getRule('.diff-lines');
    expect(diff.get('font-family')).toBe('ui-monospace, Consolas, monospace');
    expect(diff.get('font-family')).toContain('monospace');
    expect(diff.get('white-space')).toBe('pre-wrap');
    expect(diff.get('overflow-wrap')).toBe('anywhere');
  });

  it('подсветка строк диффа add (ok 16%) и del (error 16%) через color-mix с bg', () => {
    const add = getRule('.diff-lines > div[data-kind="add"]');
    expect(add.get('background')).toBe('color-mix(in srgb, var(--aoi-ok) 16%, var(--aoi-bg))');

    const del = getRule('.diff-lines > div[data-kind="del"]');
    expect(del.get('background')).toBe('color-mix(in srgb, var(--aoi-error) 16%, var(--aoi-bg))');
  });
});

describe('App.css 8.1 — 4.9: инспектор, аудит, сабы и строка состояния (п.2.7, 2.9, 2.10)', () => {
  it('[data-panel="right"] > h2: прописными 11px приглушённым цветом', () => {
    const h2 = getRule('[data-panel="right"] > h2');
    expect(h2.get('text-transform')).toBe('uppercase');
    expect(h2.get('font-size')).toBe('11px');
    expect(h2.get('color')).toBe('var(--aoi-text-muted)');

    const right = getRule('[data-panel="right"]');
    expect(right.get('padding')).toBe('10px 12px');
  });

  it('.resize-handle: прозрачная в покое, --aoi-focus при наведении и фокусе', () => {
    const handle = getRule('.resize-handle');
    expect(handle.get('background')).toBe('transparent');

    const active = getRule('.resize-handle:hover, .resize-handle:focus-visible');
    expect(active.get('background')).toBe('var(--aoi-focus)');
  });

  it('.audit-row наследует шрифт (font: inherit)', () => {
    const row = getRule('.audit-row');
    expect(row.get('font')).toBe('inherit');
  });

  it('.audit-form: подпись с галочкой в строку (flex-direction: row), textarea с min-height и resize: vertical', () => {
    const form = getRule('.audit-form');
    expect(form.get('font-size')).toBe('12px');

    const checkboxLabel = getRule('.audit-form label:has(> input[type="checkbox"])');
    expect(checkboxLabel.get('flex-direction')).toBe('row');
    expect(checkboxLabel.get('align-items')).toBe('center');
    expect(checkboxLabel.get('color')).toBe('var(--aoi-text)');

    const textarea = getRule('.audit-form textarea');
    expect(textarea.get('min-height')).toBe('44px');
    expect(textarea.get('resize')).toBe('vertical');
  });

  it('.audit-panel h3, .subagents-panel h3: font-size: 13px', () => {
    const h3 = getRule('.audit-panel h3, .subagents-panel h3');
    expect(h3.get('font-size')).toBe('13px');
    expect(h3.get('margin')).toBe('12px 0 6px');
  });

  it('.status-bar: без верхней рамки border-top и с компактными отступами', () => {
    const sb = getRule('.status-bar');
    expect(sb.has('border-top')).toBe(false);
    expect(sb.get('padding')).toBe('2px 12px');
  });
});

describe('App.css 8.1 — 4.10: контраст подложек color-mix в обеих темах', () => {
  it('в App.css ровно 4 color-mix(in srgb, ...), и все проходят пороги контраста (4.5 / 7 / 1.15) в тёмной и светлой темах', () => {
    const { mixes, failures } = evaluateColorMixContrasts(css);
    expect(mixes).toHaveLength(4);
    expect(failures).toEqual([]);
  });

  it('расчёт контраста ломается от смены процента (18% → 30% роняет textMuted в светлой теме ниже 4.5; 18% → 1% роняет видимость ниже 1.15)', () => {
    const validSample = `
      .a { background: color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg-panel)); }
      .b { background: color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg)); }
      .c { background: color-mix(in srgb, var(--aoi-ok) 16%, var(--aoi-bg)); }
      .d { background: color-mix(in srgb, var(--aoi-error) 16%, var(--aoi-bg)); }
    `;
    const base = evaluateColorMixContrasts(validSample);
    expect(base.mixes).toHaveLength(4);
    expect(base.failures).toEqual([]);

    const stronger = evaluateColorMixContrasts(validSample.replace('18%, var(--aoi-bg))', '30%, var(--aoi-bg))'));
    expect(
      stronger.failures.some(
        (f) => f.theme === 'light' && f.check === 'textMuted' && f.ratio < 4.5,
      ),
    ).toBe(true);

    const weaker = evaluateColorMixContrasts(validSample.replace('18%, var(--aoi-bg))', '1%, var(--aoi-bg))'));
    expect(
      weaker.failures.some((f) => f.check === 'surfaceVsBg' && f.ratio < 1.15),
    ).toBe(true);
  });
});

describe('App.css 8.1 — 4.11: порядок и уникальность правил', () => {
  it('в App.css нет двух верхнеуровневых правил с одинаковым списком селекторов', () => {
    expect(rules.length).toBeGreaterThan(20);
    const seen = new Set<string>();
    const duplicates: string[] = [];
    for (const r of rules) {
      if (seen.has(r.selectorKey)) {
        duplicates.push(r.selectorKey);
      } else {
        seen.add(r.selectorKey);
      }
    }
    expect(duplicates).toEqual([]);
  });
});
