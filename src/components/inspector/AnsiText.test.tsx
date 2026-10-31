// @vitest-environment jsdom
// Раскраска вывода терминала (шаг 2.4-B2b). Написаны верификатором; агент не имеет права их менять.
import '../../../tests/_guard.mjs';
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLayoutStore } from '../../store/useLayoutStore';
import { stripAnsi, parseAnsi } from './ansi';
import { ansiColorToCss } from './ansiColors';
import { AnsiText, truncateSpans } from './AnsiText';

const ESC = '\u001b';
const spans = (c: HTMLElement) => Array.from(c.querySelectorAll('span')) as HTMLElement[];
const theme = (t: 'dark' | 'light') => {
  window.matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as never;
  useLayoutStore.getState().setTheme(t);
};

beforeEach(() => {
  window.localStorage.clear();
  useLayoutStore.getState().reset();
  theme('dark');
});
afterEach(cleanup);

describe('AnsiText: текст', () => {
  it.each([
    ['обычный', 'привет\nмир'],
    ['цветной', `${ESC}[31mкрасный${ESC}[0m и ${ESC}[1;32mзелёный${ESC}[0m`],
    ['с мусорной последовательностью', `a${ESC}[999;zb${ESC}[31mc`],
    ['пустой', ''],
    ['только коды', `${ESC}[31m${ESC}[0m`],
  ])('A1: %s — видимый текст равен stripAnsi (ничего не потеряно, кодов нет)', (_n, input) => {
    const { container } = render(<AnsiText text={input} />);
    expect(container.textContent).toBe(stripAnsi(input));
    expect(container.textContent).not.toContain(ESC);
  });
  it('A2: переносы строк и пробелы сохраняются', () => {
    const { container } = render(<AnsiText text={'a\n  b\t\n\nc'} />);
    expect(container.textContent).toBe('a\n  b\t\n\nc');
  });
  it('A3: текст вставляется как текст, а не как разметка (безопасно)', () => {
    const { container } = render(<AnsiText text={'<b>x</b> <script>alert(1)</script>'} />);
    expect(container.querySelector('b, script')).toBeNull();
    expect(container.textContent).toBe('<b>x</b> <script>alert(1)</script>');
  });
});

describe('AnsiText: стили', () => {
  it('A4: обычный текст — без цвета и без оформления (нет inline-стиля)', () => {
    const { container } = render(<AnsiText text="просто" />);
    expect(spans(container)).toHaveLength(1);
    expect(spans(container)[0].getAttribute('style')).toBeNull();
  });
  it('A5: красный (31) в тёмной теме — цвет p1 тёмной палитры; в светлой — светлой', () => {
    theme('dark');
    const d = render(<AnsiText text={`${ESC}[31mx`} />);
    expect(spans(d.container)[0].style.color).toBe(hexToRgb(ansiColorToCss('p1', 'dark')!));
    d.unmount();
    theme('light');
    const l = render(<AnsiText text={`${ESC}[31mx`} />);
    expect(spans(l.container)[0].style.color).toBe(hexToRgb(ansiColorToCss('p1', 'light')!));
  });
  it('A6: смена темы перекрашивает уже показанный текст', () => {
    const { container } = render(<AnsiText text={`${ESC}[32mx`} />);
    const dark = spans(container)[0].style.color;
    act(() => useLayoutStore.getState().setTheme('light'));
    const light = spans(container)[0].style.color;
    expect(dark).toBe(hexToRgb(ansiColorToCss('p2', 'dark')!));
    expect(light).toBe(hexToRgb(ansiColorToCss('p2', 'light')!));
    expect(dark).not.toBe(light);
  });
  it('A7: фон (41) → backgroundColor из палитры; цвет текста при этом не задан', () => {
    const { container } = render(<AnsiText text={`${ESC}[41mx`} />);
    const s = spans(container)[0];
    expect(s.style.backgroundColor).toBe(hexToRgb(ansiColorToCss('p1', 'dark')!));
    expect(s.style.color).toBe('');
  });
  it('A8: цвет 256 (38;5;208) и 24 бита (38;2;18;171;239) применяются как есть', () => {
    const { container } = render(<AnsiText text={`${ESC}[38;5;208ma${ESC}[38;2;18;171;239mb`} />);
    const [a, b] = spans(container);
    expect(a.style.color).toBe('rgb(255, 135, 0)');
    expect(b.style.color).toBe('rgb(18, 171, 239)');
  });
  it('A9: жирный → font-weight 700, курсив → italic, подчёркивание → underline', () => {
    const { container } = render(<AnsiText text={`${ESC}[1mA${ESC}[0m${ESC}[3mB${ESC}[0m${ESC}[4mC`} />);
    const [a, b, c] = spans(container);
    expect(a.style.fontWeight).toBe('700');
    expect(b.style.fontStyle).toBe('italic');
    expect(c.style.textDecoration).toContain('underline');
    expect(b.style.fontWeight).toBe('');
    expect(a.style.fontStyle).toBe('');
  });
  it('A10: сброс (0) снимает всё: следующий отрезок без inline-стиля', () => {
    const { container } = render(<AnsiText text={`${ESC}[1;31;4mA${ESC}[0mB`} />);
    const [a, b] = spans(container);
    expect(a.style.color).not.toBe('');
    expect(b.getAttribute('style')).toBeNull();
  });
  it('A11: число отрезков совпадает с parseAnsi (соседние одинаковые не дробятся)', () => {
    const t = `a${ESC}[31mb${ESC}[31mc${ESC}[0md`;
    const { container } = render(<AnsiText text={t} />);
    expect(spans(container)).toHaveLength(parseAnsi(t).length);
  });
});

describe('AnsiText: предел', () => {
  it('A13: limit обрезает видимый текст (без кодов) до N символов, посреди отрезка тоже', () => {
    const { container } = render(<AnsiText text={`${ESC}[31m${'a'.repeat(7)}${ESC}[0m${'b'.repeat(7)}`} limit={10} />);
    expect(container.textContent).toBe('a'.repeat(7) + 'b'.repeat(3));
  });
  it('A14: без limit — весь текст', () => {
    const { container } = render(<AnsiText text={'x'.repeat(5000)} />);
    expect(container.textContent).toHaveLength(5000);
  });
  it('A15: limit ровно по длине — без обрезки; limit 0 — пусто', () => {
    expect(render(<AnsiText text="abc" limit={3} />).container.textContent).toBe('abc');
    cleanup();
    expect(render(<AnsiText text="abc" limit={0} />).container.textContent).toBe('');
  });
  it('A16: truncateSpans не меняет исходные отрезки и сохраняет их стиль у обрезанного', () => {
    const src = parseAnsi(`${ESC}[1;31mabcdef${ESC}[0mxyz`);
    const before = JSON.stringify(src);
    const cut = truncateSpans(src, 4);
    expect(JSON.stringify(src)).toBe(before);
    expect(cut).toHaveLength(1);
    expect(cut[0].text).toBe('abcd');
    expect(cut[0].bold).toBe(true);
    expect(cut[0].fg).toBe('p1');
  });
  it('A17: truncateSpans: отрезки целиком до предела сохраняются без копирования', () => {
    const src = parseAnsi(`${ESC}[31mab${ESC}[32mcd${ESC}[33mef`);
    const cut = truncateSpans(src, 4);
    expect(cut.map((s) => s.text)).toEqual(['ab', 'cd']);
    expect(cut[0]).toBe(src[0]);
    expect(cut[1]).toBe(src[1]);
    expect(truncateSpans(src, 100)).toHaveLength(3);
  });
});

function hexToRgb(h: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}
