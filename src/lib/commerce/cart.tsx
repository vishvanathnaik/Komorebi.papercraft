"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";

export type CartLine = {
  key: string; // productId:variantId
  productId: string;
  slug: string;
  variantId: string;
  name: { de: string; en: string };
  variantLabel: { de: string; en: string };
  priceCents: number;
  quantity: number;
  shopifyVariantId?: string | null;
  sample: boolean;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  add: (line: Omit<CartLine, "key" | "quantity">, qty?: number) => void;
  setQuantity: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  ready: boolean;
};

const STORAGE_KEY = "kp-cart-v1"; // strictly necessary storage (user-requested function)
const MAX_QTY = 20;
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* corrupted storage is ignored */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (lines.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage may be unavailable (private mode) – cart still works in memory */
    }
  }, [lines, ready]);

  const add = useCallback<CartContextValue["add"]>((line, qty = 1) => {
    const key = `${line.productId}:${line.variantId}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) return prev.map((l) => (l.key === key ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + qty) } : l));
      return [...prev, { ...line, key, quantity: Math.min(MAX_QTY, qty) }];
    });
    track({
      name: "add_to_cart",
      params: { item_id: line.productId, item_name: line.name.de, item_variant: line.variantId, value: (line.priceCents * qty) / 100, quantity: qty, currency: "EUR" },
    });
    setDrawerOpen(true);
  }, []);

  const setQuantity = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, quantity: Math.min(MAX_QTY, qty) } : l)),
    );
  }, []);
  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotalCents: lines.reduce((s, l) => s + l.priceCents * l.quantity, 0),
      add,
      setQuantity,
      remove,
      clear,
      drawerOpen,
      setDrawerOpen,
      ready,
    }),
    [lines, add, setQuantity, remove, clear, drawerOpen, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
