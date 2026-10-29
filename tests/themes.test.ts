// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import {
  THEMES,
  TOKEN_KEYS,
  applyTheme,
  contrastRatio,
  cssVarName,
  resolveTheme,
} from '../src/theme/themes';

const SURFACES = ['bg', 'bgPanel', 'bgElevated'] as const;
const NAMES = ['light', 'dark'] as const;

describe('contrastRatio (WCAG 2.x)', () => {
  it('чёрный на белом = 21', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });
  it('одинаковые цвета = 1', () => {
    expect(contrastRatio('#336699', '#336699')).toBeCloseTo(1, 10);
  });
  it('не зависит от порядка аргументов', () => {
    expect(contrastRatio('#123456', '#fedcba')).toBeCloseTo(contrastRatio('#fedcba', '#123456'), 10);
  });
  it('известное значение: #777777 на белом ≈ 4.48', () => {
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.4778, 3);
  });
  it('известное значение: #ff0000 на белом ≈ 4.0', () => {
    expect(contrastRatio('#ff0000', '#ffffff')).toBeCloseTo(3.9985, 3);
  });
  it('известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов)', () => {
    expect(contrastRatio('#00ff00', '#000000')).toBeCloseTo(15.3, 1);
  });
  it('известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов)', () => {
    expect(contrastRatio('#0000ff', '#000000')).toBeCloseTo(2.444, 2);
  });
  it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304', () => {
    expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
  });
  it('регистр hex не важен', () => {
    expect(contrastRatio('#ABCDEF', '#000000')).toBeCloseTo(contrastRatio('#abcdef', '#000000'), 10);
  });
  it('некорректный цвет → ошибка (Fail Loudly)', () => {
    expect(() => contrastRatio('red', '#ffffff')).toThrow();
    expect(() => contrastRatio('#fff', '#ffffff')).toThrow();
    expect(() => contrastRatio('#ffffff', '#12345g')).toThrow();
    expect(() => contrastRatio('#ffffff', '')).toThrow();
  });
});

describe('resolveTheme', () => {
  it('явный выбор не зависит от системы', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('light', false)).toBe('light');
    expect(resolveTheme('dark', true)).toBe('dark');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
  it('system следует за системой', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
});

describe('cssVarName', () => {
  it('kebab-case с префиксом --aoi-', () => {
    expect(cssVarName('bg')).toBe('--aoi-bg');
    expect(cssVarName('bgPanel')).toBe('--aoi-bg-panel');
    expect(cssVarName('bgElevated')).toBe('--aoi-bg-elevated');
    expect(cssVarName('textMuted')).toBe('--aoi-text-muted');
    expect(cssVarName('accentText')).toBe('--aoi-accent-text');
  });
  it('имена переменных уникальны', () => {
    const names = TOKEN_KEYS.map(cssVarName);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe('токены тем', () => {
  it('набор ключей ровно такой', () => {
    expect([...TOKEN_KEYS]).toEqual([
      'bg', 'bgPanel', 'bgElevated', 'border', 'text', 'textMuted',
      'accent', 'accentText', 'ok', 'error', 'cancelled', 'focus',
    ]);
    for (const n of NAMES) {
      expect(Object.keys(THEMES[n]).sort()).toEqual([...TOKEN_KEYS].sort());
    }
  });
  it('все значения — #rrggbb строчными', () => {
    for (const n of NAMES) for (const k of TOKEN_KEYS) {
      expect(THEMES[n][k], `${n}.${k}`).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
  it('тёмная тема темнее светлой, без чистого чёрного', () => {
    expect(contrastRatio(THEMES.dark.bg, '#000000')).toBeLessThan(contrastRatio(THEMES.light.bg, '#000000'));
    expect(contrastRatio(THEMES.dark.bg, '#000000')).toBeLessThan(2);
    expect(contrastRatio(THEMES.light.bg, '#ffffff')).toBeLessThan(2);
    expect(THEMES.dark.bg).not.toBe('#000000');
  });
  it('поверхности внутри темы различимы (3 разных значения)', () => {
    for (const n of NAMES) {
      const t = THEMES[n];
      expect(new Set([t.bg, t.bgPanel, t.bgElevated]).size).toBe(3);
    }
  });
  it('граница видна на поверхностях (контраст ≥ 1.2)', () => {
    for (const n of NAMES) for (const s of SURFACES) {
      expect(contrastRatio(THEMES[n].border, THEMES[n][s]), `${n}.border/${s}`).toBeGreaterThanOrEqual(1.2);
    }
  });
  it('основной текст: контраст ≥ 7 на всех поверхностях', () => {
    for (const n of NAMES) for (const s of SURFACES) {
      expect(contrastRatio(THEMES[n].text, THEMES[n][s]), `${n}.text/${s}`).toBeGreaterThanOrEqual(7);
    }
  });
  it('второстепенный текст: контраст ≥ 4.5, но мягче основного', () => {
    for (const n of NAMES) for (const s of SURFACES) {
      const muted = contrastRatio(THEMES[n].textMuted, THEMES[n][s]);
      expect(muted, `${n}.textMuted/${s}`).toBeGreaterThanOrEqual(4.5);
      expect(muted).toBeLessThan(contrastRatio(THEMES[n].text, THEMES[n][s]));
    }
  });
  it('текст на акцентной заливке: ≥ 4.5', () => {
    for (const n of NAMES) {
      expect(contrastRatio(THEMES[n].accentText, THEMES[n].accent), n).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('цвета статусов читаемы как текст: ≥ 4.5 на всех поверхностях', () => {
    for (const n of NAMES) for (const k of ['ok', 'error', 'cancelled'] as const) for (const s of SURFACES) {
      expect(contrastRatio(THEMES[n][k], THEMES[n][s]), `${n}.${k}/${s}`).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('кольцо фокуса: ≥ 3 на всех поверхностях', () => {
    for (const n of NAMES) for (const s of SURFACES) {
      expect(contrastRatio(THEMES[n].focus, THEMES[n][s]), `${n}.focus/${s}`).toBeGreaterThanOrEqual(3);
    }
  });
  it('статусы ok / error / cancelled различаются между собой в каждой теме', () => {
    for (const n of NAMES) {
      const t = THEMES[n];
      expect(new Set([t.ok, t.error, t.cancelled]).size).toBe(3);
    }
  });
  it('темы различаются: bg, bgPanel, text, border не совпадают', () => {
    for (const k of ['bg', 'bgPanel', 'bgElevated', 'text', 'textMuted', 'border'] as const) {
      expect(THEMES.light[k], k).not.toBe(THEMES.dark[k]);
    }
  });
});

describe('applyTheme', () => {
  it('ставит data-theme и все 12 переменных, значения = токены', () => {
    const el = document.createElement('div');
    applyTheme(el, 'dark');
    expect(el.dataset.theme).toBe('dark');
    for (const k of TOKEN_KEYS) {
      expect(el.style.getPropertyValue(cssVarName(k)), k).toBe(THEMES.dark[k]);
    }
  });
  it('color-scheme совпадает с темой', () => {
    const el = document.createElement('div');
    applyTheme(el, 'dark');
    expect(el.style.getPropertyValue('color-scheme')).toBe('dark');
    applyTheme(el, 'light');
    expect(el.style.getPropertyValue('color-scheme')).toBe('light');
  });
  it('повторное применение полностью заменяет значения', () => {
    const el = document.createElement('div');
    applyTheme(el, 'dark');
    applyTheme(el, 'light');
    expect(el.dataset.theme).toBe('light');
    for (const k of TOKEN_KEYS) {
      expect(el.style.getPropertyValue(cssVarName(k)), k).toBe(THEMES.light[k]);
    }
  });
  it('не трогает чужие inline-стили', () => {
    const el = document.createElement('div');
    el.style.setProperty('padding', '7px');
    applyTheme(el, 'light');
    expect(el.style.getPropertyValue('padding')).toBe('7px');
  });
  it('работает на documentElement', () => {
    applyTheme(document.documentElement, 'dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.style.getPropertyValue('--aoi-bg')).toBe(THEMES.dark.bg);
  });
});
