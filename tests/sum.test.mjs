import './_guard.mjs';
import test from 'node:test';
import assert from 'node:assert';
import { sum } from '../src/sum.mjs';

test('sum', () => assert.equal(sum(2, 3), 5));
