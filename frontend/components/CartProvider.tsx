"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem, Product } from "@/lib/types";

type CartContextType = {
  items: CartItem[];
  add: (productId: number) => void;
  remove: (productId: number) => void;
  changeQty: (productId: number, quantity: number) => void;
  count: number;
  getTotal: (products: Product[]) => number;
  clear: () => void;
  setItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "seafood_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = (productId: number) =>
    setItems((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (found) return prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { productId, quantity: 1 }];
    });

  const remove = (productId: number) => setItems((prev) => prev.filter((i) => i.productId !== productId));

  const changeQty = (productId: number, quantity: number) =>
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i))
    );

  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((acc, i) => acc + i.quantity, 0), [items]);

  const getTotal = (products: Product[]) =>
    items.reduce((acc, item) => {
      const p = products.find((p) => p.id === item.productId);
      return acc + (p ? Number(p.price) * item.quantity : 0);
    }, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, changeQty, count, getTotal, clear, setItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
