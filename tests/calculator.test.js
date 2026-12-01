import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('加法測試（正數與負數）', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 1), -1);
  assert.equal(add(-5, -3), -8);
});

test('減法測試（正數與負數）', () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(-2, 3), -5);
  assert.equal(subtract(-5, -3), -2);
});

test('乘法測試（正數與負數）', () => {
  assert.equal(multiply(3, 4), 12);
  assert.equal(multiply(-3, 4), -12);
  assert.equal(multiply(-3, -4), 12);
});

test('除法測試（正數、負數與除以 0）', () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(-10, 2), -5);
  assert.throws(() => divide(10, 0), {
    message: 'Cannot divide by zero'
  });
});