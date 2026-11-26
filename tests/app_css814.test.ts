// Тесты верификатора шага 8.14: шапка окна в узком окне — App.css (ТЗ docs/tasks/step_8.14_tz.md §1 А, §3; шаг 8.15: кнопки окна 32px, второй порог 274px — docs/tasks/step_8.15_tz.md).
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface R { at: string | null; sel: string; decls: [string, string][]; pos: number }
interface B { at: string; pos: number; end: number }
const blocks: B[] = [];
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
      const name = prelude.replace(/\s+/g, ' ');
      blocks.push({ at: name, pos: base + open, end: base + j });
      parse(body, name, base + open + 1, out);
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

const C349 = '@container (max-width: 349px)';
const C274 = '@container (max-width: 274px)';
const HIDE: [string, string][] = [
  ['position', 'absolute'],
  ['width', '1px'],
  ['height', '1px'],
  ['overflow', 'hidden'],
  ['clip-path', 'inset(50%)'],
  ['white-space', 'nowrap'],
];

describe('App.css 8.14: шапка окна в узком окне', () => {
  it('H1 .app-header — контейнер по ширине (container-type последним), прочие свойства прежние', () => {
    expect(one('.app-header').decls).toEqual([
      ['display', 'flex'],
      ['flex-wrap', 'wrap'],
      ['align-items', 'center'],
      ['gap', '6px 10px'],
      ['padding', '6px 12px'],
      ['user-select', 'none'],
      ['container-type', 'inline-size'],
    ]);
    expect(rules.filter((r) => r.decls.some(([k]) => k.startsWith('container'))).map((r) => r.sel)).toEqual([
      '.app-header',
      '.inspector-tabs',
      '.view-switch',
    ]);
  });

  it('H2 два блока @container шапки сразу после .header-controls label, до .layout: сначала (max-width: 349px), потом (max-width: 274px)', () => {
    const top = rules.filter((r) => r.at === null).sort((a, b) => a.pos - b.pos);
    const at = top.findIndex((r) => r.sel === '.header-controls label');
    expect(at).toBeGreaterThan(-1);
    expect(top[at + 1].sel).toBe('.layout');
    const between = blocks.filter((b) => b.pos > top[at].pos && b.pos < top[at + 1].pos);
    expect(between.map((b) => b.at)).toEqual([C349, C274]);
    expect(between[0].end).toBeLessThan(between[1].pos);
    expect(blocks.filter((b) => b.at === C349)).toHaveLength(1);
    expect(blocks.filter((b) => b.at === C274)).toHaveLength(1);
  });

  it('H3 @container (max-width: 349px): у подписи «Тема» нет промежутка, подпись скрыта визуально, кнопки окна 32px', () => {
    expect(rules.filter((r) => r.at === C349).map((r) => [r.sel, r.decls])).toEqual([
      ['.header-controls label', [['gap', '0']]],
      ['.header-controls__label', HIDE],
      ['.window-btn', [['width', '32px']]],
    ]);
  });

  it('H4 @container (max-width: 274px): «инспектор + тема» отдельной строкой справа после кнопок окна, кнопки окна прижаты вправо', () => {
    expect(rules.filter((r) => r.at === C274).map((r) => [r.sel, r.decls])).toEqual([
      ['.header-controls', [['order', '1'], ['flex-basis', '100%'], ['justify-content', 'flex-end']]],
      ['.window-controls', [['margin-left', 'auto']]],
    ]);
  });

  it('H5 правило .header-controls__label одно и только в блоке 349px (скрыта визуально — без display и visibility)', () => {
    const lbl = rules.filter((r) => r.sel.includes('header-controls__label'));
    expect(lbl.map((r) => `${r.at} ${r.sel}`)).toEqual([`${C349} .header-controls__label`]);
    expect(lbl[0].decls.some(([k]) => k === 'display' || k === 'visibility')).toBe(false);
    expect(clean).not.toMatch(/header-controls__label[^{]*:(hover|focus)/);
  });

  it('H6 прежние правила шапки верхнего уровня не меняются', () => {
    expect(one('.header-controls').decls).toEqual([
      ['display', 'flex'],
      ['flex-wrap', 'wrap'],
      ['align-items', 'center'],
      ['gap', '6px'],
      ['margin-left', 'auto'],
    ]);
    expect(one('.window-controls').decls).toEqual([
      ['display', 'flex'],
      ['align-self', 'stretch'],
      ['margin', '-6px -12px -6px 0'],
    ]);
    expect(one('.window-btn').decls).toEqual([
      ['width', '46px'],
      ['min-height', '0'],
      ['padding', '0'],
      ['border', 'none'],
      ['border-radius', '0'],
      ['background', 'transparent'],
      ['color', 'var(--aoi-text)'],
    ]);
    expect(one('.header-controls label').decls).toEqual([
      ['display', 'flex'],
      ['align-items', 'center'],
      ['gap', '6px'],
      ['font-size', '12px'],
      ['color', 'var(--aoi-text-muted)'],
    ]);
    expect(rules.filter((r) => /header-controls|window-|app-header/.test(r.sel)).map((r) => `${r.at ?? 'верх'} ${r.sel}`)).toEqual([
      'верх .app-header',
      'верх .header-controls',
      "верх .app-header .codicon[class*='codicon-'].aoi-icon",
      'верх .window-controls',
      'верх .window-btn',
      'верх button.window-btn:where(:hover:not(:disabled))',
      'верх button.window-btn--close:where(:hover:not(:disabled))',
      'верх .header-controls label',
      `${C349} .header-controls label`,
      `${C349} .header-controls__label`,
      `${C349} .window-btn`,
      `${C274} .header-controls`,
      `${C274} .window-controls`,
    ]);
  });
});
