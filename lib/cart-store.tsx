"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { createLineId, getCartTotals } from "@/lib/cart-math";
import type { CartItem, CartTotals } from "@/types/cart";

const STORAGE_KEY = "roll-republic.cart.v1";

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  hydrated: boolean;
  addItem: (item: Omit<CartItem, "lineId" | "quantity"> & { quantity?: number }) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const listeners = new Set<() => void>();
const emptyCart: CartItem[] = [];
let memoryItems: CartItem[] | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getClientItems() {
  if (!memoryItems) memoryItems = readStoredCart();
  return memoryItems;
}

function writeItems(next: CartItem[]) {
  memoryItems = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getClientItems, () => emptyCart);
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const addItem = useCallback(
    (item: Omit<CartItem, "lineId" | "quantity"> & { quantity?: number }) => {
      const current = getClientItems();
      const quantity = item.quantity ?? 1;
      const match = current.find(
        (existing) =>
          existing.productId &&
          existing.productId === item.productId &&
          JSON.stringify(existing.customizations ?? []) ===
            JSON.stringify(item.customizations ?? []),
      );

      if (match) {
        writeItems(
          current.map((existing) =>
            existing.lineId === match.lineId
              ? { ...existing, quantity: existing.quantity + quantity }
              : existing,
          ),
        );
        return;
      }

      writeItems([
        ...current,
        {
          ...item,
          lineId: createLineId(),
          quantity,
        },
      ]);
    },
    [],
  );

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    writeItems(
      getClientItems()
        .map((item) => (item.lineId === lineId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((lineId: string) => {
    writeItems(getClientItems().filter((item) => item.lineId !== lineId));
  }, []);

  const clearCart = useCallback(() => writeItems([]), []);

  const totals = useMemo(() => getCartTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      totals,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, totals, hydrated, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
