import './_guard.mjs';
import { test, expect } from 'vitest';
import { multiply } from '../src/multiply.mjs';

test('AC-1: multiply(2, 3) = 6', () => {
  expect(multiply(2, 3)).toBe(6);
});

test('AC-2: multiply(0, 5) = 0', () => {
  expect(multiply(0, 5)).toBe(0);
});

test('AC-3: multiply(-2, 4) = -8', () => {
  expect(multiply(-2, 4)).toBe(-8);
});
