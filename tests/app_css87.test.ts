// Тесты верификатора шага 8.7: правки оформления по дизайн-разбору — App.css (ТЗ docs/tasks/step_8.7_tz.md §3).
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

const HIDE: [string, string][] = [
  ['position', 'absolute'],
  ['width', '1px'],
  ['height', '1px'],
  ['overflow', 'hidden'],
  ['clip-path', 'inset(50%)'],
  ['white-space', 'nowrap'],
];
const M879 = '@media (max-width: 879px)';
const M759 = '@media (max-width: 759px)';
const LEAF = '.sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row';
const CARD_HEAD = 'article.step-card > header';
const MARK_HOST = '.audit-row:has(> .audit-mark)';
const MARK = '.audit-mark';
const PASS = '.audit-row > .codicon-pass.aoi-icon';
const ERR = '.audit-row > .codicon-error.aoi-icon';
const WARN = '.audit-row > .codicon-question.aoi-icon, .audit-row > .codicon-warning.aoi-icon';
const HEAD_P = '.app-header > p';
const LABEL = '.header-btn__label';
const HEAD_ICON = ".header-controls .codicon[class*='codicon-'].aoi-icon";
const decl = (r: R, k: string): string | undefined => r.decls.find(([n]) => n === k)?.[1];
const idx = (sel: string, at: string | null = null): number => rules.indexOf(one(sel, at));

describe('App.css 8.7 — правки по дизайн-разбору', () => {
  it('F1 .sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr)), остальное как было; поле поиска на всю ширину', () => {
    expect(one('.sidebar-controls').decls).toEqual([
      ['display', 'grid'],
      ['grid-template-columns', 'repeat(auto-fit, minmax(122px, 1fr))'],
      ['gap', '6px'],
    ]);
    expect(one('.sidebar-controls input[type="search"]').decls).toEqual([['grid-column', '1 / -1']]);
  });

  it('F2 строка сессии без переключателя сдвинута на ширину переключателя + зазор (18 + 2 = 20 px), правило сразу перед .tree-row:hover', () => {
    expect(one(LEAF).decls).toEqual([['margin-left', '20px']]);
    expect(decl(one('.tree-toggle'), 'flex')).toBe('0 0 18px');
    expect(decl(one('.sidebar [role="treeitem"]'), 'gap')).toBe('2px');
    expect(idx('.tree-row:hover')).toBe(idx(LEAF) + 1);
    expect(idx(LEAF)).toBeGreaterThan(idx('.tree-row'));
    const withLeaf = rules.filter((r) => r.sel.includes(':not([aria-expanded])'));
    expect(withLeaf.map((r) => r.sel)).toEqual([LEAF]);
  });

  it('F3 заголовок карточки шага: своё правило сразу после .step-card — без фона и рамок шапки окна, только линия снизу', () => {
    expect(one(CARD_HEAD).decls).toEqual([
      ['margin-bottom', '6px'],
      ['padding', '0 0 6px'],
      ['border-bottom', '1px solid var(--aoi-border)'],
      ['background', 'transparent'],
    ]);
    expect(idx(CARD_HEAD)).toBe(idx('.step-card') + 1);
    // общее правило header и .step-card не меняются
    expect(one('header').decls).toEqual([
      ['padding', '12px 16px'],
      ['border-bottom', '1px solid var(--aoi-border)'],
      ['background', 'var(--aoi-bg-panel)'],
      ['flex', '0 0 auto'],
    ]);
    expect(one('.step-card').decls).toEqual([
      ['border-color', 'var(--aoi-border) !important'],
      ['background', 'var(--aoi-bg-elevated)'],
    ]);
    expect(rules.filter((r) => r.sel.includes('step-card')).map((r) => r.sel)).toEqual(['.step-card', CARD_HEAD]);
  });

  it('F4 «Файлы»: заголовок с путём — мелкий моноширинный приглушённый', () => {
    expect(one('.files-panel h3').decls).toEqual([
      ['margin', '8px 0 4px'],
      ['overflow-wrap', 'anywhere'],
      ['font-family', 'ui-monospace, Consolas, monospace'],
      ['font-size', '12px'],
      ['font-weight', '600'],
      ['color', 'var(--aoi-text-muted)'],
    ]);
  });

  it('F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row', () => {
    expect(one(MARK_HOST).decls).toEqual([['position', 'relative']]);
    expect(one(MARK).decls).toEqual(HIDE);
    expect(one(PASS).decls).toEqual([['color', 'var(--aoi-ok)']]);
    expect(one(ERR).decls).toEqual([['color', 'var(--aoi-error)']]);
    expect(one(WARN).decls).toEqual([['color', 'var(--aoi-cancelled)']]);
    const start = idx(MARK_HOST);
    expect(rules.slice(start, start + 6).map((r) => r.sel)).toEqual([MARK_HOST, MARK, PASS, ERR, WARN, 'button.audit-row']);
    expect(rules.filter((r) => r.sel.includes('audit-mark')).map((r) => r.sel)).toEqual([MARK_HOST, MARK]);
  });

  it('F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа', () => {
    const inside = rules.filter((r) => r.at === M879);
    expect(inside.map((r) => r.sel)).toEqual([HEAD_P, LABEL, HEAD_ICON]);
    expect(inside[0].decls).toEqual([['display', 'none']]);
    expect(inside[1].decls).toEqual(HIDE);
    expect(inside[2].decls).toEqual([['margin-right', '0']]);
    expect(rules.filter((r) => r.sel.includes('header-btn__label')).map((r) => r.at)).toEqual([M879]);
    expect(rules.filter((r) => r.sel === HEAD_P)).toHaveLength(1);
  });

  it('F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла', () => {
    expect(blocks.map((b) => b.at)).toEqual([
      '@container (max-width: 359px)',
      '@container (max-width: 214px)',
      M879,
      M759,
    ]);
    const top = rules.filter((r) => r.at === null);
    const lastTop = Math.max(...top.map((r) => r.pos));
    const b879 = blocks.find((b) => b.at === M879)!;
    const b759 = blocks.find((b) => b.at === M759)!;
    expect(b879.pos).toBeGreaterThan(lastTop);
    expect(b759.pos).toBeGreaterThan(b879.pos);
  });
});
