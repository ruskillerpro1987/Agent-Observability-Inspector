// Блок кнопок копирования на странице «Аудит»: правило .audit-actions в App.css. Написано верификатором; агент не имеет права менять.
import './_guard.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');
const rule = (selector: string): string => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = new RegExp(`(?:^|[}\\s])${esc}\\s*\\{([^}]*)\\}`, 'm').exec(css);
  return m ? m[1] : '';
};

describe('App.css: .audit-actions', () => {
  const r = rule('.audit-actions');
  it('D1: правило существует', () => {
    expect(r).not.toBe('');
  });
  it('D2: ряд в одну линию: flex, выравнивание по центру, перенос при нехватке места', () => {
    expect(r).toMatch(/display\s*:\s*flex/);
    expect(r).toMatch(/align-items\s*:\s*center/);
    expect(r).toMatch(/flex-wrap\s*:\s*wrap/);
  });
  it('D3: зазор между кнопками от 4 до 12 px', () => {
    const g = /gap\s*:\s*(\d+)px/.exec(r);
    expect(g).not.toBeNull();
    expect(Number(g![1])).toBeGreaterThanOrEqual(4);
    expect(Number(g![1])).toBeLessThanOrEqual(12);
  });
  it('D4: вертикальный отступ от соседних блоков (margin вида «N 0») от 4 до 16 px', () => {
    const m = /margin\s*:\s*(\d+)px(?:\s+0)?\s*(?:;|$)/.exec(r.trim());
    expect(m).not.toBeNull();
    expect(Number(m![1])).toBeGreaterThanOrEqual(4);
    expect(Number(m![1])).toBeLessThanOrEqual(16);
  });
  it('D5: без цветовых литералов в самом правиле', () => {
    expect(r).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\(/i);
  });
});
