export function calculateOrder(prices: number[], taxRate: number) {
  const subtotal = prices.reduce((sum, p) => sum + Math.round(p * 100), 0);
  const tax = Math.round((subtotal * taxRate) / 100);
  const format = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  return {
    subtotal: format(subtotal),
    tax: format(tax),
    total: format(subtotal + tax),
  };
}