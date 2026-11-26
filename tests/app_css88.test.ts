// Тесты верификатора шага 8.8: этап А оформления — App.css (ТЗ docs/tasks/step_8.8_tz.md §3).
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface R { at: string | null; sel: string; decls: [string, string][]; pos: number }
function parse(src: string, at: string | null, base: number, out: R[]): R[] {
  let i = 0;
  while (i < src.length) {
    const open = src.indexOf('{', i);
    if (open === -1) break;
    const prelude = src.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < src.length && depth > 0) {
      if (src[j] === '{') depth++;
      else if (src[j] === '}') depth--;
      j++;
    }
    const body = src.slice(open + 1, j - 1);
    if (prelude.startsWith('@')) {
      parse(body, prelude.replace(/\s+/g, ' '), base + open + 1, out);
    } else {
      const decls: [string, string][] = [];
      for (const d of body.split(';')) {
        const k = d.indexOf(':');
        if (k > 0) decls.push([d.slice(0, k).trim(), d.slice(k + 1).trim().replace(/\s+/g, ' ')]);
      }
      out.push({ at, sel: prelude.split(',').map((x) => x.trim().replace(/\s+/g, ' ')).join(', '), decls, pos: base + open });
    }
    i = j;
  }
  return out;
}
const clean = css.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
const rules = parse(clean, null, 0, []);
const one = (sel: string, at: string | null = null): R => {
  const m = rules.filter((r) => r.sel === sel && r.at === at);
  expect(m, `${at ?? 'верх'}: ${sel}`).toHaveLength(1);
  return m[0];
};
const idx = (sel: string, at: string | null = null): number => rules.indexOf(one(sel, at));

const MONO = 'ui-monospace, Consolas, monospace';
const FILE_BTN = '.files-panel ul[aria-label="Файлы на шаге"] > li > button';
const TREE = '.sidebar [role="tree"]';
const TREE_SCROLL = '.sidebar > [role="tree"]';

describe('App.css 8.8 — этап А', () => {
  it('A1 :root: шрифт интерфейса и новый токен моноширинного шрифта (тот же набор шрифтов, что был)', () => {
    expect(one(':root').decls).toEqual([
      ['--aoi-font-ui', "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"],
      ['--aoi-font-mono', MONO],
    ]);
    expect(clean.split(MONO)).toHaveLength(2);
    expect(clean).not.toMatch(/Consolas[^;]*;[\s\S]*Consolas/);
  });

  it('A2 моноширинный шрифт — только через токен, ровно в шести правилах (пять прежних + строка ленты)', () => {
    const withMono = rules.filter((r) => r.decls.some(([k, v]) => k === 'font-family' && v.includes('mono')));
    expect(withMono.map((r) => [r.at, r.sel, r.decls.find(([k]) => k === 'font-family')![1]])).toEqual([
      [null, '.layout > section > dl > dd', 'var(--aoi-font-mono)'],
      [null, '.step-row__summary', 'var(--aoi-font-mono)'],
      [null, '.inspector-pre', 'var(--aoi-font-mono)'],
      [null, FILE_BTN, 'var(--aoi-font-mono)'],
      [null, '.files-panel h3', 'var(--aoi-font-mono)'],
      [null, '.diff-lines', 'var(--aoi-font-mono)'],
    ]);
  });

  it('A3 строка ленты: текст шага моноширинный 12px, остальное как было', () => {
    expect(one('.step-row__summary').decls).toEqual([
      ['flex', '1 1 auto'],
      ['min-width', '0'],
      ['color', 'var(--aoi-text-muted)'],
      ['font-family', 'var(--aoi-font-mono)'],
      ['font-size', '12px'],
    ]);
  });

  it('A4 строка состояния: спокойный фон панели, приглушённый текст, тонкая линия сверху; акцента нет', () => {
    expect(one('.status-bar').decls).toEqual([
      ['padding', '2px 12px'],
      ['border-top', '1px solid var(--aoi-border)'],
      ['font-size', '12px'],
      ['background', 'var(--aoi-bg-panel)'],
      ['color', 'var(--aoi-text-muted)'],
      ['flex', '0 0 auto'],
    ]);
  });

  it('A5 карточка шага в инспекторе: рамка и фон прозрачные (перекрывают inline-стиль), линия под заголовком осталась', () => {
    expect(one('.step-card').decls).toEqual([
      ['border-color', 'transparent !important'],
      ['background', 'transparent'],
    ]);
    expect(one('article.step-card > header').decls).toEqual([
      ['margin-bottom', '6px'],
      ['padding', '0 0 6px'],
      ['border-bottom', '1px solid var(--aoi-border)'],
      ['background', 'transparent'],
    ]);
    expect(idx('article.step-card > header')).toBe(idx('.step-card') + 1);
  });

  it('A6 боковая панель во всю высоту, прокручивается только дерево сессий; правило сразу после общего правила дерева', () => {
    expect(one('.sidebar').decls).toEqual([
      ['display', 'flex'],
      ['flex-direction', 'column'],
      ['gap', '8px'],
      ['box-sizing', 'border-box'],
      ['height', '100%'],
      ['padding', '10px 8px'],
    ]);
    expect(one(TREE).decls).toEqual([
      ['list-style', 'none'],
      ['margin', '0'],
      ['padding', '0'],
    ]);
    expect(one(TREE_SCROLL).decls).toEqual([
      ['flex', '0 1 auto'],
      ['min-height', '0'],
      ['overflow-y', 'auto'],
    ]);
    expect(idx(TREE_SCROLL)).toBe(idx(TREE) + 1);
    // панель сессий по-прежнему прокручивается целиком, если боковая панель выше неё (узкое окно, столбик)
    expect(one('.panel').decls).toContainEqual(['overflow', 'auto']);
  });

  it('A7 шапка: правил подзаголовка нет; у значков шапки нет отступа справа — по .app-header (с шага 8.9 при любой ширине)', () => {
    expect(rules.filter((r) => r.sel.includes('.app-header > p'))).toEqual([]);
    expect(rules.filter((r) => r.sel.includes('.header-controls .codicon'))).toEqual([]);
    expect(one(".app-header .codicon[class*='codicon-'].aoi-icon").decls).toEqual([['margin-right', '0']]);
    expect(one('.app-header').decls).toEqual([
      ['display', 'flex'],
      ['flex-wrap', 'wrap'],
      ['align-items', 'center'],
      ['gap', '6px 10px'],
      ['padding', '6px 12px'],
      ['user-select', 'none'],
      ['container-type', 'inline-size'], // шаг 8.14: шапка — контейнер для узкого окна
    ]);
    expect(decl(one('.header-controls'), 'margin-left')).toBe('auto');
  });
});

function decl(r: R, k: string): string | undefined {
  return r.decls.find(([n]) => n === k)?.[1];
}
