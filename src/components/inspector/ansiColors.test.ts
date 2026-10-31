// Цвета ANSI для вывода терминала (шаг 2.4-B2b). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { THEMES, contrastRatio, type ThemeName } from '../../theme/themes';
import { ANSI_PALETTE, ansiColorToCss } from './ansiColors';

const THEMES_LIST: ThemeName[] = ['dark', 'light'];
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

describe('палитра 16 цветов', () => {
  it.each(THEMES_LIST)('C1: %s — ровно 16 разных цветов в формате #rrggbb', (t) => {
    const p = ANSI_PALETTE[t];
    expect(p).toHaveLength(16);
    p.forEach((c) => expect(c).toMatch(/^#[0-9a-f]{6}$/));
    expect(new Set(p).size).toBe(16);
  });
  it.each(THEMES_LIST)('C2: %s — каждый из 16 цветов читаем на фоне терминала (контраст не ниже 4.5)', (t) => {
    ANSI_PALETTE[t].forEach((c, i) => {
      expect(contrastRatio(c, THEMES[t].bg), `p${i} ${c}`).toBeGreaterThanOrEqual(4.5);
    });
  });
  it.each(THEMES_LIST)('C3: %s — цвета соответствуют названиям: красный краснее, зелёный зеленее, синий синее (обычные и яркие)', (t) => {
    const p = ANSI_PALETTE[t];
    for (const i of [1, 9]) { const [r, g, b] = rgb(p[i]); expect(r).toBeGreaterThan(g); expect(r).toBeGreaterThan(b); }
    for (const i of [2, 10]) { const [r, g, b] = rgb(p[i]); expect(g).toBeGreaterThan(r); expect(g).toBeGreaterThan(b); }
    for (const i of [4, 12]) { const [r, g, b] = rgb(p[i]); expect(b).toBeGreaterThan(r); expect(b).toBeGreaterThan(g); }
    for (const i of [3, 11]) { const [r, g, b] = rgb(p[i]); expect(r).toBeGreaterThan(b); expect(g).toBeGreaterThan(b); }
    for (const i of [5, 13]) { const [r, g, b] = rgb(p[i]); expect(r).toBeGreaterThan(g); expect(b).toBeGreaterThan(g); }
    for (const i of [6, 14]) { const [r, g, b] = rgb(p[i]); expect(g).toBeGreaterThan(r); expect(b).toBeGreaterThan(r); }
  });
  it('C4: серые (0, 7, 8, 15) действительно серые: каналы различаются не более чем на 24', () => {
    for (const t of THEMES_LIST) {
      for (const i of [0, 7, 8, 15]) {
        const [r, g, b] = rgb(ANSI_PALETTE[t][i]);
        expect(Math.max(r, g, b) - Math.min(r, g, b), `${t} p${i}`).toBeLessThanOrEqual(24);
      }
    }
  });
  it('C5: палитры тёмной и светлой тем отличаются (в светлой цвета темнее)', () => {
    expect(ANSI_PALETTE.dark).not.toEqual(ANSI_PALETTE.light);
    const sum = (h: string) => rgb(h).reduce((a, b) => a + b, 0);
    for (const i of [1, 2, 3, 4, 5, 6]) expect(sum(ANSI_PALETTE.light[i])).toBeLessThan(sum(ANSI_PALETTE.dark[i]));
  });
});

describe('ansiColorToCss', () => {
  it.each(THEMES_LIST)('C6: %s — p0…p15 берутся из палитры темы', (t) => {
    for (let i = 0; i < 16; i++) expect(ansiColorToCss(`p${i}`, t)).toBe(ANSI_PALETTE[t][i]);
  });
  it('C7: куб 6×6×6 (p16…p231) по формуле xterm: уровни 0, 95, 135, 175, 215, 255', () => {
    expect(ansiColorToCss('p16', 'dark')).toBe('#000000');
    expect(ansiColorToCss('p17', 'dark')).toBe('#00005f');
    expect(ansiColorToCss('p21', 'dark')).toBe('#0000ff');
    expect(ansiColorToCss('p22', 'dark')).toBe('#005f00');
    expect(ansiColorToCss('p46', 'dark')).toBe('#00ff00');
    expect(ansiColorToCss('p52', 'dark')).toBe('#5f0000');
    expect(ansiColorToCss('p196', 'dark')).toBe('#ff0000');
    expect(ansiColorToCss('p208', 'dark')).toBe('#ff8700');
    expect(ansiColorToCss('p231', 'dark')).toBe('#ffffff');
  });
  it('C8: градации серого (p232…p255): 8 + 10·(n − 232)', () => {
    expect(ansiColorToCss('p232', 'dark')).toBe('#080808');
    expect(ansiColorToCss('p244', 'dark')).toBe('#808080');
    expect(ansiColorToCss('p255', 'dark')).toBe('#eeeeee');
  });
  it('C9: куб и серые не зависят от темы', () => {
    for (const c of ['p16', 'p100', 'p231', 'p232', 'p255']) expect(ansiColorToCss(c, 'dark')).toBe(ansiColorToCss(c, 'light'));
  });
  it('C10: цвет #rrggbb (24 бита) возвращается как есть', () => {
    expect(ansiColorToCss('#12abEF', 'dark')).toBe('#12abEF');
    expect(ansiColorToCss('#000000', 'light')).toBe('#000000');
  });
  it('C11: неверные значения → null', () => {
    for (const bad of ['', 'p', 'p256', 'p999', 'p-1', 'px', 'P1', 'red', '#fff', '#12345', '#1234567', '#gggggg', ' p1', 'p1 ', 'p01x', 'p1.5'])
      expect(ansiColorToCss(bad, 'dark'), JSON.stringify(bad)).toBeNull();
  });
  it('C12: граничные индексы: p15/p16 и p231/p232, p255 — верные ветки', () => {
    expect(ansiColorToCss('p15', 'dark')).toBe(ANSI_PALETTE.dark[15]);
    expect(ansiColorToCss('p16', 'dark')).toBe('#000000');
    expect(ansiColorToCss('p231', 'dark')).toBe('#ffffff');
    expect(ansiColorToCss('p232', 'dark')).toBe('#080808');
    expect(ansiColorToCss('p255', 'dark')).toBe('#eeeeee');
  });
});
