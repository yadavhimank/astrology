"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "./types";
import { GEMS, RUDS } from "./data";

interface CartContextValue {
  items: CartItem[];
  addToCart: (type: "gem" | "rud", index: number) => void;
  changeQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  cartCount: () => number;
  cartSubtotal: () => number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toast: string;
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("dd_cart");
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  // Persist on every change, skip the initial empty render
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    localStorage.setItem("dd_cart", JSON.stringify(items));
  }, [items]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 2200);
  }, []);

  const addToCart = useCallback(
    (type: "gem" | "rud", index: number) => {
      const source = type === "gem" ? GEMS : RUDS;
      const product = source[index];
      const id = `${type}-${index}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.id === id);
        if (existing) {
          return prev.map((i) =>
            i.id === id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [
          ...prev,
          {
            id,
            name: product.name,
            planet: product.planet,
            price: product.price,
            color: product.color,
            type,
            qty: 1,
          },
        ];
      });

      showToast(`${product.name} added to cart`);
      setDrawerOpen(true);
    },
    [showToast]
  );

  const changeQty = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback(
    (id: string) => setItems((prev) => prev.filter((i) => i.id !== id)),
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const cartCount = useCallback(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items]
  );

  const cartSubtotal = useCallback(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        changeQty,
        removeItem,
        clearCart,
        cartCount,
        cartSubtotal,
        drawerOpen,
        openDrawer,
        closeDrawer,
        toast,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
