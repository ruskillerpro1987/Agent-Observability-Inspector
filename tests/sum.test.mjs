import './_guard.mjs';
import { test, expect } from 'vitest';
import { sum } from '../src/sum.mjs';

test('sum', () => expect(sum(2, 3)).toBe(5));

test('sum: ноль и отрицательные числа', () => {
  expect(sum(0, 0)).toBe(0);
  expect(sum(-1, 1)).toBe(0);
  expect(sum(-2, -3)).toBe(-5);
});
