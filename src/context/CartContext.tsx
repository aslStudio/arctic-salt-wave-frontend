import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Product, ProductVariant } from '../types';

interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
}

interface CartValue {
  count: number;
  /** Увеличивается при каждом добавлении — триггер для анимации иконки. */
  pulse: number;
  add: (product: Product, variant: ProductVariant) => void;
}

const CartContext = createContext<CartValue | null>(null);

// В макете в корзине уже 2 товара — повторяем это моками.
const INITIAL: CartLine[] = [
  { productId: 'natural', variantId: 'natural-70', qty: 1 },
  { productId: 'juniper', variantId: 'juniper-70', qty: 1 },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(INITIAL);
  const [pulse, setPulse] = useState(0);

  const add = useCallback((product: Product, variant: ProductVariant) => {
    setLines((prev) => {
      const found = prev.find((l) => l.variantId === variant.id);
      if (found) return prev.map((l) => (l === found ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { productId: product.id, variantId: variant.id, qty: 1 }];
    });
    setPulse((p) => p + 1);
  }, []);

  const value = useMemo<CartValue>(
    () => ({ count: lines.reduce((s, l) => s + l.qty, 0), pulse, add }),
    [lines, pulse, add],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
