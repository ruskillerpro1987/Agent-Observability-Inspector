// Тесты верификатора шага 8.13: метки на вкладках вида и узкая полоса вкладок — App.css (ТЗ docs/tasks/step_8.13_tz.md §1 А, §3).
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

const ICON = ".codicon[class*='codicon-'].aoi-icon";
const C359 = '@container (max-width: 359px)';
const C299 = '@container (max-width: 299px)';
const HIDE: [string, string][] = [
  ['position', 'absolute'],
  ['width', '1px'],
  ['height', '1px'],
  ['overflow', 'hidden'],
  ['clip-path', 'inset(50%)'],
  ['white-space', 'nowrap'],
];
const BADGE_SELS = [
  '.view-badge',
  `.view-badge > ${ICON}`,
  '.view-badge[data-tone="error"]',
  '.view-badge[data-tone="warning"]',
  '.view-badge[data-tone="ok"]',
];

describe('App.css 8.13: метки и полоса вкладок вида', () => {
  it('V1 .view-switch — контейнер по ширине (container-type последним), прочие свойства прежние', () => {
    expect(one('.view-switch').decls).toEqual([
      ['display', 'flex'],
      ['gap', '2px'],
      ['margin', '0 0 8px'],
      ['border-bottom', '1px solid var(--aoi-border)'],
      ['container-type', 'inline-size'],
    ]);
  });

  it('V2 .view-switch button — подпись не переносится (white-space: nowrap вторым), прочие свойства прежние', () => {
    expect(one('.view-switch button').decls).toEqual([
      ['padding', '5px 12px'],
      ['white-space', 'nowrap'],
      ['border', 'none'],
      ['border-bottom', '2px solid transparent'],
      ['border-radius', '0'],
      ['background', 'transparent'],
      ['color', 'var(--aoi-text-muted)'],
      ['cursor', 'pointer'],
    ]);
  });

  it('V3 пять правил метки по порядку с точными свойствами; цвета только токенами', () => {
    expect(one('.view-badge').decls).toEqual([
      ['margin-left', '6px'],
      ['font-size', '12px'],
      ['font-variant-numeric', 'tabular-nums'],
    ]);
    expect(one(`.view-badge > ${ICON}`).decls).toEqual([
      ['font-size', '12px'],
      ['vertical-align', '-2px'],
      ['margin-right', '2px'],
    ]);
    expect(one('.view-badge[data-tone="error"]').decls).toEqual([['color', 'var(--aoi-error)']]);
    expect(one('.view-badge[data-tone="warning"]').decls).toEqual([['color', 'var(--aoi-cancelled)']]);
    expect(one('.view-badge[data-tone="ok"]').decls).toEqual([['color', 'var(--aoi-ok)']]);
    expect(rules.filter((r) => r.sel.includes('view-badge')).map((r) => r.sel)).toEqual(BADGE_SELS);
  });

  it('V4 правила метки подряд сразу после .problem-nav__filter[aria-pressed="true"], затем два блока @container, затем .layout > section > .audit-panel', () => {
    const top = rules.filter((r) => r.at === null).sort((a, b) => a.pos - b.pos);
    const at = top.findIndex((r) => r.sel === '.problem-nav__filter[aria-pressed="true"]');
    expect(at).toBeGreaterThan(-1);
    expect(top.slice(at + 1, at + 6).map((r) => r.sel)).toEqual(BADGE_SELS);
    expect(top[at + 6].sel).toBe('.layout > section > .audit-panel');
    const lastBadge = top[at + 5].pos;
    const next = top[at + 6].pos;
    const between = blocks.filter((b) => b.pos > lastBadge && b.pos < next);
    expect(between.map((b) => b.at)).toEqual([C359, C299]);
    expect(between[0].end).toBeLessThan(between[1].pos);
  });

  it('V5 @container (max-width: 359px) у вкладок вида — одно правило: отступ 5px 6px', () => {
    const lastBadge = one('.view-badge[data-tone="ok"]').pos;
    const inBlock = rules.filter((r) => r.at === C359 && r.pos > lastBadge);
    expect(inBlock.map((r) => [r.sel, r.decls])).toEqual([['.view-switch button', [['padding', '5px 6px']]]]);
  });

  it('V6 @container (max-width: 299px): у невыбранных вкладок подпись скрыта визуально (не display/visibility), у значка нет отступа справа', () => {
    const inBlock = rules.filter((r) => r.at === C299);
    expect(inBlock.map((r) => r.sel)).toEqual([
      '.view-switch button[aria-pressed="false"] > .view-switch__label',
      `.view-switch button[aria-pressed="false"] > ${ICON}`,
    ]);
    expect(inBlock[0].decls).toEqual(HIDE);
    expect(inBlock[1].decls).toEqual([['margin-right', '0']]);
  });

  it('V7 других правил с view-switch__label и view-badge нет; блоков (max-width: 299px) один', () => {
    expect(rules.filter((r) => r.sel.includes('view-switch__label')).map((r) => r.at)).toEqual([C299]);
    expect(blocks.filter((b) => b.at === C299)).toHaveLength(1);
    expect(rules.filter((r) => r.sel.includes('.view-switch')).map((r) => `${r.at ?? 'верх'} ${r.sel}`)).toEqual([
      'верх .view-switch',
      'верх .view-switch button',
      'верх .view-switch button[aria-pressed="true"]',
      'верх .view-switch button:hover',
      `${C359} .view-switch button`,
      `${C299} .view-switch button[aria-pressed="false"] > .view-switch__label`,
      `${C299} .view-switch button[aria-pressed="false"] > ${ICON}`,
    ]);
  });
});
