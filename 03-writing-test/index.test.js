import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum adds two positive numbers correctly', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum adds negative numbers correctly', () => {
  assert.strictEqual(sum(-1, -1), -2);
});

test('sum adds positive and negative numbers correctly', () => {
  assert.strictEqual(sum(5, -3), 2);
});

test('sum adds zero correctly', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
});
