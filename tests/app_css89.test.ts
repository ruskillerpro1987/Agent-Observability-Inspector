// Тесты верификатора шага 8.9: своя строка заголовка — App.css (ТЗ docs/tasks/step_8.9_tz.md §3).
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

const HEAD_ICON = ".app-header .codicon[class*='codicon-'].aoi-icon";
const WIN = '.window-controls';
const BTN = '.window-btn';
const HOVER = 'button.window-btn:where(:hover:not(:disabled))';
const CLOSE = 'button.window-btn--close:where(:hover:not(:disabled))';

describe('App.css 8.9 — своя строка заголовка', () => {
  it('C1 .app-header: прежние свойства и user-select: none (перетаскивание не выделяет текст); шаг 8.14: container-type последним', () => {
    expect(one('.app-header').decls).toEqual([
      ['display', 'flex'],
      ['flex-wrap', 'wrap'],
      ['align-items', 'center'],
      ['gap', '6px 10px'],
      ['padding', '6px 12px'],
      ['user-select', 'none'],
      ['container-type', 'inline-size'],
    ]);
    expect(rules.filter((r) => r.decls.some(([k]) => k === 'user-select')).map((r) => r.sel)).toEqual(['.app-header', '.resize-handle']);
  });

  it('C2 .window-controls: в строку, во всю высоту шапки, отступы шапки сняты (кнопки у правого края и от верха до линии)', () => {
    expect(one(WIN).decls).toEqual([
      ['display', 'flex'],
      ['align-self', 'stretch'],
      ['margin', '-6px -12px -6px 0'],
    ]);
  });

  it('C3 .window-btn: ширина 46px, без отступов, рамки, скругления и фона; цвет текста — токен', () => {
    expect(one(BTN).decls).toEqual([
      ['width', '46px'],
      ['min-height', '0'],
      ['padding', '0'],
      ['border', 'none'],
      ['border-radius', '0'],
      ['background', 'transparent'],
      ['color', 'var(--aoi-text)'],
    ]);
  });

  it('C4 наведение: кнопки окна — фон --aoi-bg-elevated; «Закрыть» — фон --aoi-error, значок цветом --aoi-bg', () => {
    expect(one(HOVER).decls).toEqual([['background', 'var(--aoi-bg-elevated)']]);
    expect(one(CLOSE).decls).toEqual([
      ['background', 'var(--aoi-error)'],
      ['color', 'var(--aoi-bg)'],
    ]);
  });

  it('C5 порядок: .header-controls, значки шапки, .window-controls, .window-btn, наведение, «Закрыть», .header-controls label — подряд', () => {
    const start = idx('.header-controls');
    expect(rules.slice(start, start + 7).map((r) => r.sel)).toEqual([
      '.header-controls',
      HEAD_ICON,
      WIN,
      BTN,
      HOVER,
      CLOSE,
      '.header-controls label',
    ]);
    expect(one(HEAD_ICON).decls).toEqual([['margin-right', '0']]);
  });

  it('C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни блока @media (max-width: 879px); правил с window- на верхнем уровне ровно четыре (шаг 8.14: ещё два в @container шапки)', () => {
    expect(clean).not.toContain('header-btn__label');
    expect(clean).not.toContain('879px');
    const win = rules.filter((r) => r.sel.includes('window-'));
    expect(win.filter((r) => r.at === null).map((r) => r.sel)).toEqual([WIN, BTN, HOVER, CLOSE]);
    expect(win.filter((r) => r.at !== null).map((r) => `${r.at} ${r.sel}`)).toEqual([
      `@container (max-width: 349px) ${BTN}`,
      `@container (max-width: 274px) ${WIN}`,
    ]);
  });
});
