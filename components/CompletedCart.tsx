'use client';

import { useEffect } from 'react';
import { readCart, saveCart } from '@/lib/commerce/cart-storage';

export default function CompletedCart({ checkoutId }: { checkoutId: string }) {
  useEffect(() => {
    // Let the storefront's cart listener attach before clearing a paid cart.
    const timer = window.setTimeout(() => {
      try {
        const key = 'hume-cart-checkout:' + checkoutId;
        const snapshot = sessionStorage.getItem(key);
        if (snapshot && snapshot === JSON.stringify(readCart())) saveCart([]);
        sessionStorage.removeItem(key);
      } catch {
        // The browser can block access to local storage.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [checkoutId]);
  return null;
}
