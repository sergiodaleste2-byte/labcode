const assert = require('node:assert');
const { test } = require('node:test');
const { add, subtract, multiply, divide } = require('./calc');

test('add sums two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract finds the difference between two numbers', () => {
  assert.strictEqual(subtract(5, 3), 2);
});

test('multiply multiplies two numbers', () => {
  assert.strictEqual(multiply(4, 3), 12);
});

test('divide finds the quotient of two numbers', () => {
  assert.strictEqual(divide(6, 3), 2);
});

test('divide throws when dividing by zero', () => {
  assert.throws(() => divide(1, 0), /Division by zero is not allowed/);
});
