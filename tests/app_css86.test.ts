// Тесты верификатора шага 8.6: отступ вкладок инспектора в самом узком блоке @container — App.css (ТЗ docs/tasks/step_8.6_tz.md §3).
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');

interface R { at: string | null; sel: string; decls: [string, string][]; pos: number }
interface B { at: string; pos: number }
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
      blocks.push({ at: name, pos: base + open });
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

const C1 = '@container (max-width: 359px)';
const C2 = '@container (max-width: 214px)';
const HIDE: [string, string][] = [
  ['position', 'absolute'],
  ['width', '1px'],
  ['height', '1px'],
  ['overflow', 'hidden'],
  ['clip-path', 'inset(50%)'],
  ['white-space', 'nowrap'],
];
const L1 = '.inspector-tab[aria-selected="false"] > .inspector-tab__label';
const I1 = ".inspector-tab[aria-selected=\"false\"] > .codicon[class*='codicon-'].aoi-icon";
const L2 = '.inspector-tab > .inspector-tab__label';
const I2 = ".inspector-tab > .codicon[class*='codicon-'].aoi-icon";

const TAB = '.inspector-tab';
const PAD: [string, string][] = [['padding', '4px 6px']];

describe('App.css 8.6 — отступ вкладок при ширине строки ≤214px', () => {
  it('D1 блок (max-width: 214px): ровно три правила — .inspector-tab, подпись, значок — в этом порядке', () => {
    const inside = rules.filter((r) => r.at === C2);
    expect(inside.map((r) => r.sel)).toEqual([TAB, L2, I2]);
    expect(inside[0].decls).toEqual(PAD);
    expect(inside[1].decls).toEqual(HIDE);
    expect(inside[2].decls).toEqual([['margin-right', '0']]);
  });
  it('D2 правил .inspector-tab ровно два: верхнее (не меняется) и в блоке (max-width: 214px)', () => {
    expect(rules.filter((r) => r.sel === TAB).map((r) => r.at)).toEqual([null, C2]);
    expect(one(TAB).decls).toEqual([
      ['padding', '4px 8px'],
      ['border', 'none'],
      ['border-bottom', '2px solid transparent'],
      ['border-radius', '0'],
      ['background', 'transparent'],
      ['color', 'var(--aoi-text-muted)'],
      ['cursor', 'pointer'],
    ]);
  });
  it('D3 блок (max-width: 359px) и прочие @-блоки не меняются', () => {
    const cont = blocks.filter((b) => b.at.startsWith('@'));
    // Шаг 8.13: после блоков инспектора — два блока вкладок вида (их проверяет tests/app_css813.test.ts).
    // Шаг 8.14: первыми — два блока шапки (их проверяет tests/app_css814.test.ts).
    expect(cont.map((b) => b.at)).toEqual([
      '@container (max-width: 349px)',
      '@container (max-width: 274px)',
      C1,
      C2,
      C1,
      '@container (max-width: 299px)',
      '@media (max-width: 759px)',
    ]);
    expect(
      rules.filter((r) => r.at === C1 && r.sel.startsWith('.inspector-tab')).map((r) => r.sel),
    ).toEqual([L1, I1]);
  });
  it('D4 других правил с padding внутри @container нет (кроме вкладок вида 8.13)', () => {
    const inCont = rules.filter((r) => r.at?.startsWith('@container') && r.decls.some(([k]) => k.startsWith('padding')));
    expect(inCont.map((r) => r.sel)).toEqual([TAB, '.view-switch button']);
  });
});
