'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartSummary, PublicUser } from '@/lib/types';

interface AppContextValue {
  cart: CartSummary;
  cartLoading: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<boolean>;
  updateCartQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  user: PublicUser | null;
  authLoading: boolean;
  refreshUser: () => Promise<void>;
  setUser: (user: PublicUser | null) => void;
  logout: () => Promise<void>;
}

const EMPTY_CART: CartSummary = {
  items: [],
  itemCount: 0,
  subtotalCents: 0,
  shippingCents: 0,
  taxCents: 0,
  totalCents: 0,
  freeShippingRemainingCents: 10000,
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartSummary>(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [user, setUser] = useState<PublicUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch('/api/cart', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as CartSummary;
        setCart(data);
      }
    } finally {
      setCartLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { user: PublicUser | null };
        setUser(data.user);
      }
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCart();
    void refreshUser();
  }, [refreshCart, refreshUser]);

  const addToCart = useCallback(async (productId: string, quantity = 1) => {
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as CartSummary;
    setCart(data);
    setIsCartOpen(true);
    return true;
  }, []);

  const updateCartQuantity = useCallback(async (productId: string, quantity: number) => {
    const res = await fetch('/api/cart', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    if (res.ok) {
      const data = (await res.json()) as CartSummary;
      setCart(data);
    }
  }, []);

  const clearCart = useCallback(async () => {
    const res = await fetch('/api/cart', { method: 'DELETE' });
    if (res.ok) {
      const data = (await res.json()) as CartSummary;
      setCart(data);
    }
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const value = useMemo<AppContextValue>(
    () => ({
      cart,
      cartLoading,
      isCartOpen,
      openCart,
      closeCart,
      refreshCart,
      addToCart,
      updateCartQuantity,
      clearCart,
      user,
      authLoading,
      refreshUser,
      setUser,
      logout,
    }),
    [
      cart,
      cartLoading,
      isCartOpen,
      openCart,
      closeCart,
      refreshCart,
      addToCart,
      updateCartQuantity,
      clearCart,
      user,
      authLoading,
      refreshUser,
      logout,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProviders');
  }
  return ctx;
}
