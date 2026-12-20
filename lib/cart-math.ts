import type { CartItem, CartTotals } from "@/types/cart";

export const DELIVERY_FEE = 40;
export const FREE_DELIVERY_THRESHOLD = 499;
export const TAX_RATE = 0.05;

export function getCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + deliveryFee + tax;

  return { itemCount, subtotal, deliveryFee, tax, total };
}

export function createLineId() {
  return `line_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
