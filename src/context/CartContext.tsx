"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { FLEET_DISCOUNT_TIERS, getDiscountTier, type FleetDiscountTier } from "@/data/pricing";

export interface CartEntry {
  slug: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: ProductItem;
  quantity: number;
  lineTotal: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalItems: number;
  subtotal: number;
  fleetTier: FleetDiscountTier;
  nextTier: FleetDiscountTier | null;
  itemsToNextTier: number;
  fleetDiscountAmount: number;
  totalAfterDiscount: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (slug: string, quantity?: number, openDrawer?: boolean) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "lifego_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Hydrate safely without synchronous setState-in-effect warnings
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            const valid = parsed.filter(
              (item): item is CartEntry =>
                typeof item === "object" &&
                item !== null &&
                typeof (item as CartEntry).slug === "string" &&
                typeof (item as CartEntry).quantity === "number" &&
                (item as CartEntry).quantity > 0 &&
                PRODUCTS.some((p) => p.slug === (item as CartEntry).slug)
            );
            setEntries(valid);
          }
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage errors
    }
  }, [entries, hydrated]);

  const addItem = useCallback((slug: string, quantity = 1, openDrawer = true) => {
    if (!PRODUCTS.some((p) => p.slug === slug)) return;
    const safeQty = Math.max(1, Math.min(500, Math.round(quantity)));
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.slug === slug);
      if (idx === -1) return [...prev, { slug, quantity: safeQty }];
      const next = [...prev];
      next[idx] = { ...next[idx], quantity: Math.min(500, next[idx].quantity + safeQty) };
      return next;
    });
    if (openDrawer) setDrawerOpen(true);
  }, []);

  const removeItem = useCallback((slug: string) => {
    setEntries((prev) => prev.filter((e) => e.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity <= 0) {
      setEntries((prev) => prev.filter((e) => e.slug !== slug));
      return;
    }
    const safeQty = Math.min(500, Math.round(quantity));
    setEntries((prev) =>
      prev.map((e) => (e.slug === slug ? { ...e, quantity: safeQty } : e))
    );
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
  }, []);

  const computed = useMemo(() => {
    const items: HydratedCartItem[] = entries
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.slug === entry.slug);
        if (!product) return null;
        return {
          product,
          quantity: entry.quantity,
          lineTotal: product.priceNumeric * entry.quantity,
        };
      })
      .filter((x): x is HydratedCartItem => x !== null);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const fleetTier = getDiscountTier(Math.max(1, totalItems));
    const currentIdx = FLEET_DISCOUNT_TIERS.findIndex((t) => t.id === fleetTier.id);
    const nextTier =
      currentIdx >= 0 && currentIdx < FLEET_DISCOUNT_TIERS.length - 1
        ? FLEET_DISCOUNT_TIERS[currentIdx + 1]
        : null;
    const itemsToNextTier = nextTier ? Math.max(0, nextTier.minVehicles - totalItems) : 0;
    const fleetDiscountAmount = Math.round(subtotal * fleetTier.discountRate);
    const totalAfterDiscount = Math.max(0, subtotal - fleetDiscountAmount);

    return {
      items,
      totalItems,
      subtotal,
      fleetTier,
      nextTier,
      itemsToNextTier,
      fleetDiscountAmount,
      totalAfterDiscount,
    };
  }, [entries]);

  return (
    <CartContext.Provider
      value={{
        ...computed,
        drawerOpen,
        setDrawerOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
