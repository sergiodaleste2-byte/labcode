const assert = require('node:assert');
const { test } = require('node:test');
const { add, subtract, multiply } = require('./calc');

test('add sums two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract finds the difference between two numbers', () => {
  assert.strictEqual(subtract(5, 3), 2);
});

test('multiply multiplies two numbers', () => {
  assert.strictEqual(multiply(4, 3), 12);
});
