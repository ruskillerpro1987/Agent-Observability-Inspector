import { describe, it, expect } from 'vitest';
import { parseAnsi, stripAnsi } from '../src/components/inspector/ansi';

const ESC = '\x1b';
const plain = { fg: null, bg: null, bold: false, italic: false, underline: false };

describe('parseAnsi: базовое', () => {
  it('пустая строка → пустой массив', () => {
    expect(parseAnsi('')).toEqual([]);
  });
  it('текст без escape → один спан со стилем по умолчанию', () => {
    expect(parseAnsi('hello\nworld')).toEqual([{ text: 'hello\nworld', ...plain }]);
  });
  it('\\r и \\t сохраняются как есть', () => {
    expect(parseAnsi('a\r\nb\tc')).toEqual([{ text: 'a\r\nb\tc', ...plain }]);
  });
  it('юникод (кириллица, эмодзи) не портится', () => {
    expect(parseAnsi('Привет 👋')).toEqual([{ text: 'Привет 👋', ...plain }]);
  });
});

describe('parseAnsi: цвета SGR', () => {
  it('30–37 → fg p0..p7', () => {
    expect(parseAnsi(`${ESC}[31mred${ESC}[0m`)).toEqual([{ text: 'red', ...plain, fg: 'p1' }]);
    expect(parseAnsi(`${ESC}[30mx`)[0].fg).toBe('p0');
    expect(parseAnsi(`${ESC}[37mx`)[0].fg).toBe('p7');
  });
  it('90–97 → fg p8..p15', () => {
    expect(parseAnsi(`${ESC}[90mx`)[0].fg).toBe('p8');
    expect(parseAnsi(`${ESC}[97mx`)[0].fg).toBe('p15');
  });
  it('40–47 → bg p0..p7, 100–107 → bg p8..p15', () => {
    expect(parseAnsi(`${ESC}[42mx`)[0].bg).toBe('p2');
    expect(parseAnsi(`${ESC}[47mx`)[0].bg).toBe('p7');
    expect(parseAnsi(`${ESC}[100mx`)[0].bg).toBe('p8');
    expect(parseAnsi(`${ESC}[107mx`)[0].bg).toBe('p15');
  });
  it('границы диапазонов: 38/48/29/98/108 — не цвета 30–37/40–47', () => {
    expect(parseAnsi(`${ESC}[29mx`)[0]).toEqual({ text: 'x', ...plain });
    expect(parseAnsi(`${ESC}[98mx`)[0]).toEqual({ text: 'x', ...plain });
    expect(parseAnsi(`${ESC}[108mx`)[0]).toEqual({ text: 'x', ...plain });
  });
  it('39 сбрасывает только fg, 49 только bg', () => {
    const s = parseAnsi(`${ESC}[31;44ma${ESC}[39mb${ESC}[49mc`);
    expect(s).toEqual([
      { text: 'a', ...plain, fg: 'p1', bg: 'p4' },
      { text: 'b', ...plain, bg: 'p4' },
      { text: 'c', ...plain },
    ]);
  });
  it('256 цветов: 38;5;n и 48;5;n', () => {
    expect(parseAnsi(`${ESC}[38;5;208mx`)[0].fg).toBe('p208');
    expect(parseAnsi(`${ESC}[48;5;0mx`)[0].bg).toBe('p0');
    expect(parseAnsi(`${ESC}[38;5;255mx`)[0].fg).toBe('p255');
  });
  it('256 цветов: значение > 255 игнорируется, текст сохраняется', () => {
    expect(parseAnsi(`${ESC}[38;5;256mx`)).toEqual([{ text: 'x', ...plain }]);
  });
  it('truecolor: 38;2;r;g;b и 48;2;r;g;b → #rrggbb с нулевым паддингом', () => {
    expect(parseAnsi(`${ESC}[38;2;255;128;0mx`)[0].fg).toBe('#ff8000');
    expect(parseAnsi(`${ESC}[48;2;1;2;3mx`)[0].bg).toBe('#010203');
  });
  it('truecolor: канал > 255 → цвет не меняется', () => {
    expect(parseAnsi(`${ESC}[38;2;300;0;0mx`)[0].fg).toBeNull();
  });
  it('расширенный цвет внутри списка не съедает соседние параметры', () => {
    const s = parseAnsi(`${ESC}[1;38;5;9;4mx`)[0];
    expect(s).toEqual({ text: 'x', ...plain, bold: true, fg: 'p9', underline: true });
    const t = parseAnsi(`${ESC}[38;2;1;2;3;1mx`)[0];
    expect(t).toEqual({ text: 'x', ...plain, fg: '#010203', bold: true });
  });
  it('усечённый truecolor (38;2;1;2) не задаёт цвет, текст цел', () => {
    expect(parseAnsi(`${ESC}[38;2;1;2mx`)).toEqual([{ text: 'x', ...plain }]);
  });
  it('оборванный 38;5 (без номера) не падает', () => {
    expect(() => parseAnsi(`${ESC}[38;5mx`)).not.toThrow();
    expect(stripAnsi(`${ESC}[38;5mx`)).toBe('x');
  });
});

describe('parseAnsi: атрибуты', () => {
  it('1 bold, 3 italic, 4 underline', () => {
    expect(parseAnsi(`${ESC}[1mx`)[0]).toEqual({ text: 'x', ...plain, bold: true });
    expect(parseAnsi(`${ESC}[3mx`)[0]).toEqual({ text: 'x', ...plain, italic: true });
    expect(parseAnsi(`${ESC}[4mx`)[0]).toEqual({ text: 'x', ...plain, underline: true });
  });
  it('22/23/24 выключают bold/italic/underline по отдельности', () => {
    const s = parseAnsi(`${ESC}[1;3;4ma${ESC}[22mb${ESC}[23mc${ESC}[24md`);
    expect(s).toEqual([
      { text: 'a', ...plain, bold: true, italic: true, underline: true },
      { text: 'b', ...plain, italic: true, underline: true },
      { text: 'c', ...plain, underline: true },
      { text: 'd', ...plain },
    ]);
  });
  it('0 сбрасывает всё; пустой параметр (ESC[m и ESC[;m) = 0', () => {
    for (const rst of [`${ESC}[0m`, `${ESC}[m`, `${ESC}[;m`]) {
      const s = parseAnsi(`${ESC}[1;31;42ma${rst}b`);
      expect(s[1]).toEqual({ text: 'b', ...plain });
    }
  });
  it('неизвестные SGR-коды (5, 7, 9, 53) игнорируются без потери текста', () => {
    expect(parseAnsi(`${ESC}[5;7;9mx`)).toEqual([{ text: 'x', ...plain }]);
  });
  it('сброс посреди списка: 1;0;31 → только красный', () => {
    expect(parseAnsi(`${ESC}[1;0;31mx`)[0]).toEqual({ text: 'x', ...plain, fg: 'p1' });
  });
});

describe('parseAnsi: структура спанов', () => {
  it('соседние спаны с одинаковым стилем склеиваются', () => {
    expect(parseAnsi(`${ESC}[31ma${ESC}[31mb`)).toEqual([{ text: 'ab', ...plain, fg: 'p1' }]);
    expect(parseAnsi(`a${ESC}[0mb`)).toEqual([{ text: 'ab', ...plain }]);
  });
  it('пустые спаны не создаются (две SGR подряд)', () => {
    expect(parseAnsi(`${ESC}[31m${ESC}[1m${ESC}[0m`)).toEqual([]);
    expect(parseAnsi(`${ESC}[31m${ESC}[32mx`)).toEqual([{ text: 'x', ...plain, fg: 'p2' }]);
  });
  it('стиль переносится на следующий текст; спаны разных стилей не склеиваются', () => {
    const s = parseAnsi(`a${ESC}[1mb${ESC}[0mc`);
    expect(s.map((x) => [x.text, x.bold])).toEqual([['a', false], ['b', true], ['c', false]]);
  });
  it('стиль не мутирует уже выданные спаны', () => {
    const s = parseAnsi(`${ESC}[31ma${ESC}[32mb`);
    expect(s[0].fg).toBe('p1');
    expect(s[1].fg).toBe('p2');
  });
  it('перевод строки внутри цветного фрагмента остаётся в спане', () => {
    expect(parseAnsi(`${ESC}[32ma\nb${ESC}[0m`)).toEqual([{ text: 'a\nb', ...plain, fg: 'p2' }]);
  });
});

describe('parseAnsi: не-SGR последовательности вырезаются', () => {
  it('CSI с другим final-байтом (K, H, J, A, ?25l) удаляются', () => {
    expect(stripAnsi(`a${ESC}[2Kb${ESC}[1;1Hc${ESC}[2Jd${ESC}[3Ae${ESC}[?25lf`)).toBe('abcdef');
  });
  it('не-SGR CSI не сбрасывает и не меняет стиль', () => {
    const s = parseAnsi(`${ESC}[31ma${ESC}[2Kb`);
    expect(s).toEqual([{ text: 'ab', ...plain, fg: 'p1' }]);
  });
  it('CSI с приватным префиксом и final m не считается SGR', () => {
    expect(parseAnsi(`${ESC}[?1mx`)).toEqual([{ text: 'x', ...plain }]);
  });
  it('CSI с приватным префиксом и final m не меняет стиль и в смеси с цифрами', () => {
    expect(parseAnsi(`${ESC}[?1;31mx`)).toEqual([{ text: 'x', ...plain }]);
  });
  it('OSC с BEL (заголовок окна) удаляется', () => {
    expect(stripAnsi(`a${ESC}]0;my title\x07b`)).toBe('ab');
  });
  it('OSC с ST (ESC \\) удаляется, гиперссылки OSC 8 не оставляют мусора', () => {
    expect(stripAnsi(`${ESC}]8;;http://x${ESC}\\link${ESC}]8;;${ESC}\\`)).toBe('link');
  });
  it('двухсимвольный escape (ESC c, ESC M) удаляется вместе с символом', () => {
    expect(stripAnsi(`a${ESC}cb${ESC}Mc`)).toBe('abc');
  });
  it('оборванные последовательности в конце не попадают в текст', () => {
    expect(stripAnsi(`ok${ESC}`)).toBe('ok');
    expect(stripAnsi(`ok${ESC}[`)).toBe('ok');
    expect(stripAnsi(`ok${ESC}[31`)).toBe('ok');
    expect(stripAnsi(`ok${ESC}]0;title`)).toBe('ok');
  });
  it('битая CSI (управляющий символ внутри) не съедает остаток вывода', () => {
    expect(stripAnsi(`a${ESC}[1\nb`)).toBe('a\nb');
    expect(stripAnsi(`a${ESC}[31\tb${ESC}[0mc`)).toBe('a\tbc');
    expect(parseAnsi(`${ESC}[1\nplain`)).toEqual([{ text: '\nplain', ...plain }]);
  });
  it('битая CSI с не-ASCII символом внутри тоже не съедает остаток', () => {
    expect(stripAnsi(`a${ESC}[1Жb`)).toBe('aЖb');
  });
  it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет', () => {
    expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
    expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
  });
  it('ESC посреди текста не ломает последующий текст', () => {
    expect(stripAnsi(`a${ESC}[31mb${ESC}[0mc`)).toBe('abc');
  });
});

describe('stripAnsi', () => {
  it('равен конкатенации текстов спанов', () => {
    const raw = `${ESC}[1;31merror${ESC}[0m: ${ESC}[4mfile.rs${ESC}[0m\n`;
    expect(stripAnsi(raw)).toBe('error: file.rs\n');
  });
  it('на тексте без escape возвращает вход как есть', () => {
    expect(stripAnsi('plain\n  text')).toBe('plain\n  text');
  });
});

describe('parseAnsi: реалистичный вывод', () => {
  it('cargo-подобный вывод', () => {
    const raw = `${ESC}[1m${ESC}[32m   Compiling${ESC}[0m foo v0.1.0\n${ESC}[1m${ESC}[31merror${ESC}[0m${ESC}[1m: boom${ESC}[0m\n`;
    expect(parseAnsi(raw)).toEqual([
      { text: '   Compiling', ...plain, bold: true, fg: 'p2' },
      { text: ' foo v0.1.0\n', ...plain },
      { text: 'error', ...plain, bold: true, fg: 'p1' },
      { text: ': boom', ...plain, bold: true },
      { text: '\n', ...plain },
    ]);
  });
  it('большой вход (200k символов) обрабатывается быстро (< 1 c) и без потери текста', () => {
    const chunk = `${ESC}[31mabcdefghij${ESC}[0m\n`;
    const raw = chunk.repeat(10000);
    const t = Date.now();
    const out = stripAnsi(raw);
    expect(Date.now() - t).toBeLessThan(1000);
    expect(out.length).toBe(11 * 10000);
  });
});
