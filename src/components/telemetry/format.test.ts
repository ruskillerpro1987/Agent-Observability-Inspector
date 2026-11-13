// Тесты форматирования счётчиков телеметрии (шаг 5.2-B, п.3 и п.4 ТЗ).
import '../../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { formatCount } from './format';

const NBSP = '\u00A0';

describe('formatCount', () => {
  it('F1: целые неотрицательные числа форматируются с разделителем U+00A0 без ASCII-пробелов и сокращений', () => {
    expect(formatCount(0)).toBe('0');
    expect(formatCount(7)).toBe('7');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(1000)).toBe(`1${NBSP}000`);
    expect(formatCount(1000000)).toBe(`1${NBSP}000${NBSP}000`);
    expect(formatCount(1122706)).toBe(`1${NBSP}122${NBSP}706`);
    expect(formatCount(106100)).toBe(`106${NBSP}100`);
    expect(formatCount(256000)).toBe(`256${NBSP}000`);

    const formatted = formatCount(1122706);
    expect(formatted).not.toContain(' ');
    expect(formatted.charCodeAt(1)).toBe(0x00a0);
    expect(formatted.charCodeAt(5)).toBe(0x00a0);
  });

  it('F2: дробные, отрицательные, NaN и бесконечность возвращаются через String(n) без изменений', () => {
    expect(formatCount(1.5)).toBe('1.5');
    expect(formatCount(1234.5)).toBe('1234.5');
    expect(formatCount(-1)).toBe('-1');
    expect(formatCount(-1000)).toBe('-1000');
    expect(formatCount(Number.NaN)).toBe('NaN');
    expect(formatCount(Number.POSITIVE_INFINITY)).toBe('Infinity');
    expect(formatCount(Number.NEGATIVE_INFINITY)).toBe('-Infinity');
  });
});
