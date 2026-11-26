// Тесты верификатора шага 8.10: строка проблемных шагов — App.css (ТЗ docs/tasks/step_8.10_tz.md §3).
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

const ANCHOR = '.view-switch button:hover';
const NAV = [
  '.problem-nav',
  '.problem-nav__count--error',
  '.problem-nav__count--cancelled',
  '.problem-nav__actions',
  '.problem-nav__pos',
  '.problem-nav button',
  '.problem-nav__filter[aria-pressed="true"]',
];

describe('App.css 8.10 — строка проблемных шагов', () => {
  it('P1 .problem-nav: строка с переносом, мелкий приглушённый текст, отступ снизу', () => {
    expect(one('.problem-nav').decls).toEqual([
      ['display', 'flex'],
      ['flex-wrap', 'wrap'],
      ['align-items', 'center'],
      ['gap', '4px 12px'],
      ['margin', '0 0 6px'],
      ['font-size', '12px'],
      ['color', 'var(--aoi-text-muted)'],
    ]);
  });

  it('P2 счёт: ошибки цветом ошибки, отменённые — цветом отмены (токены темы)', () => {
    expect(one('.problem-nav__count--error').decls).toEqual([['color', 'var(--aoi-error)']]);
    expect(one('.problem-nav__count--cancelled').decls).toEqual([['color', 'var(--aoi-cancelled)']]);
  });

  it('P3 блок кнопок прижат вправо; позиция с отступом справа', () => {
    expect(one('.problem-nav__actions').decls).toEqual([
      ['display', 'flex'],
      ['align-items', 'center'],
      ['gap', '4px'],
      ['margin-left', 'auto'],
    ]);
    expect(one('.problem-nav__pos').decls).toEqual([['margin-right', '4px']]);
  });

  it('P4 кнопки строки компактные; нажатая «Только проблемы» — рамка акцента и приподнятый фон', () => {
    expect(one('.problem-nav button').decls).toEqual([
      ['padding', '1px 6px'],
      ['font-size', '12px'],
    ]);
    expect(one('.problem-nav__filter[aria-pressed="true"]').decls).toEqual([
      ['border-color', 'var(--aoi-accent)'],
      ['background', 'var(--aoi-bg-elevated)'],
      ['color', 'var(--aoi-text)'],
    ]);
  });

  it('P5 семь правил подряд на верхнем уровне сразу после .view-switch button:hover; других правил problem-nav нет', () => {
    const start = idx(ANCHOR);
    NAV.forEach((sel, k) => expect(idx(sel), sel).toBe(start + 1 + k));
    expect(rules.filter((r) => r.sel.includes('problem-nav')).map((r) => r.sel)).toEqual(NAV);
  });
});
