// Тесты верификатора шага 8.11: порядок «Аудита» — App.css (ТЗ docs/tasks/step_8.11_tz.md §3).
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

const ANCHOR = '.audit-panel ul';
const NEW = ['.audit-quiet > summary, .audit-empty', '.audit-quiet > summary'];

describe('App.css 8.11 — «Без замечаний» и «Пусто»', () => {
  it('Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цветом (токен темы)', () => {
    expect(one(NEW[0]).decls).toEqual([['color', 'var(--aoi-text-muted)']]);
  });

  it('Q2 summary «Без замечаний» — указатель и отступ строки аудита', () => {
    expect(one(NEW[1]).decls).toEqual([
      ['cursor', 'pointer'],
      ['padding', '2px 4px'],
    ]);
  });

  it('Q3 два правила подряд на верхнем уровне сразу после .audit-panel ul; других правил audit-quiet и audit-empty нет', () => {
    const start = idx(ANCHOR);
    NEW.forEach((sel, k) => expect(idx(sel), sel).toBe(start + 1 + k));
    expect(rules.filter((r) => /audit-quiet|audit-empty/.test(r.sel)).map((r) => r.sel)).toEqual(NEW);
  });
});
