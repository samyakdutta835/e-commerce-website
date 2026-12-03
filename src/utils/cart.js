export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

export function getAvailableStock(product) {
  const stock = Number(product.stock);
  return Number.isFinite(stock) ? Math.max(0, Math.floor(stock)) : 99;
}

export function normaliseCart(items) {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && item.id != null && Number.isFinite(Number(item.price)) && Number(item.price) >= 0)
    .map((item) => {
      const stock = Number.isFinite(Number(item.stock)) ? Math.max(0, Math.floor(Number(item.stock))) : 99;
      return { ...item, quantity: Math.min(stock, Math.max(1, Math.floor(Number(item.quantity) || 1))) };
    })
    .filter((item) => item.quantity > 0);
}

export function calculateCartTotals(items) {
  const subtotal = items.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}
