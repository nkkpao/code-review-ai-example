function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

function getSubtotal(cart) {
  if (!cart || !Array.isArray(cart.items)) {
    return 0;
  }

  return cart.items.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return sum + price * quantity;
  }, 0);
}

function calculateDiscount(cart, customer = {}) {
  const subtotal = getSubtotal(cart);

  if (subtotal <= 0) {
    return {
      eligible: false,
      amount: 0,
      reason: 'empty-cart',
    };
  }

  const rate = customer.tier === 'vip' ? 0.1 : subtotal >= 100 ? 0.05 : 0;
  const amount = roundMoney(Math.min(subtotal, subtotal * rate));

  return {
    eligible: amount > 0,
    amount,
    reason: amount > 0 ? 'discount-applied' : 'not-eligible',
  };
}

module.exports = {
  calculateDiscount,
};
