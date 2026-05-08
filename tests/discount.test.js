const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculateDiscount } = require('../src/discount');

test('empty carts are not eligible', () => {
  assert.deepEqual(calculateDiscount({ items: [] }, { tier: 'vip' }), {
    eligible: false,
    amount: 0,
    reason: 'empty-cart',
  });
});

test('VIP customers receive a 10 percent discount', () => {
  assert.deepEqual(
    calculateDiscount({ items: [{ price: 50, quantity: 2 }] }, { tier: 'vip' }),
    {
      eligible: true,
      amount: 10,
      reason: 'discount-applied',
    },
  );
});

test('large non-VIP orders receive a 5 percent discount', () => {
  assert.deepEqual(
    calculateDiscount({ items: [{ price: 40, quantity: 3 }] }, { tier: 'standard' }),
    {
      eligible: true,
      amount: 6,
      reason: 'discount-applied',
    },
  );
});

test('small non-VIP orders are not eligible', () => {
  assert.deepEqual(
    calculateDiscount({ items: [{ price: 20, quantity: 2 }] }, { tier: 'standard' }),
    {
      eligible: false,
      amount: 0,
      reason: 'not-eligible',
    },
  );
});
