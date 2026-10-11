import './_guard.mjs';
import test from 'node:test';
import assert from 'node:assert';
import { multiply } from '../src/multiply.mjs';

test('AC-1: multiply(2, 3) = 6', () => {
  assert.equal(multiply(2, 3), 6);
});

test('AC-2: multiply(0, 5) = 0', () => {
  assert.equal(multiply(0, 5), 0);
});

test('AC-3: multiply(-2, 4) = -8', () => {
  assert.equal(multiply(-2, 4), -8);
});
