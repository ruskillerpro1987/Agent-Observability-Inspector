import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');
const rule = (selector: string): string => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = new RegExp(`(?:^|[}\\s])${esc}\\s*\\{([^}]*)\\}`, 'm').exec(css);
  return m ? m[1] : '';
};

describe('App.css: цвета только из токенов', () => {
  it('нет цветовых литералов (#hex, rgb(), rgba(), hsl(), hsla())', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).not.toMatch(/\b(?:rgba?|hsla?)\s*\(/i);
  });
  it('все var(--aoi-*) ссылаются на существующие токены', () => {
    const allowed = new Set([
      'bg', 'bg-panel', 'bg-elevated', 'border', 'text', 'text-muted', 'accent', 'accent-text',
      'ok', 'error', 'cancelled', 'focus', 'font-ui',
    ]);
    const used = [...css.matchAll(/var\(--aoi-([a-z-]+)\)/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThanOrEqual(8);
    for (const u of used) expect(allowed.has(u), `--aoi-${u}`).toBe(true);
  });
  it('body: фон и цвет текста из токенов', () => {
    const body = rule('body');
    expect(body).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg\)/);
    expect(body).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-text\)/);
  });
  it('панели используют фон панели, рамки — токен border', () => {
    expect(rule('.panel')).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-panel\)/);
    expect(css).toMatch(/border[^;{}]*var\(--aoi-border\)/);
  });
  it('карточка шага: рамка из токена перекрывает inline-значение (!important), фон — elevated', () => {
    const card = rule('.step-card');
    expect(card).toMatch(/border-color\s*:\s*var\(--aoi-border\)\s*!important/);
    expect(card).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-elevated\)/);
  });
  it('видимый фокус: :focus-visible использует токен focus', () => {
    expect(rule(':focus-visible')).toMatch(/outline[^;]*var\(--aoi-focus\)/);
  });
  it('статус-бар: акцентный фон и текст на нём', () => {
    const sb = rule('.status-bar');
    expect(sb).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-accent\)/);
    expect(sb).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-accent-text\)/);
  });
  it('раскладка: .layout — flex, центральная секция сжимается (min-width: 0), панели не сжимаются', () => {
    expect(rule('.layout')).toMatch(/display\s*:\s*flex/);
    expect(css).toMatch(/\.layout\s*>\s*section\s*\{[^}]*min-width\s*:\s*0/);
    expect(rule('.panel')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
  });
  it('ручка изменения ширины: курсор col-resize', () => {
    expect(rule('.resize-handle')).toMatch(/cursor\s*:\s*col-resize/);
  });
});
