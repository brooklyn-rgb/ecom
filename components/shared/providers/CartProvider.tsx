'use client';

import { ReactNode, useEffect, useState } from 'react';

interface CartProviderProps {
  children: ReactNode;
}

/**
 * CartProvider handles hydration mismatch prevention for Zustand/Localstorage
 * and provides a clean mount point for cart-related side effects.
 */
export function CartProvider({ children }: CartProviderProps) {
  // 1. Prevent hydration mismatch (Server vs Client content disagreement)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 2. Cart-related side effects for 2025
  useEffect(() => {
    const syncCart = async () => {
      try {
        // Implementation for server-side cart syncing could go here
      } catch (error) {
        console.error('Failed to sync cart:', error);
      }
    };
    
    if (mounted) {
      syncCart();
    }
  }, [mounted]);

  // 3. Render strategy
  if (!mounted) {
    // Return a hidden version or a loader to maintain layout structure during hydration
    return (
      <div style={{ visibility: 'hidden', height: '100vh' }}>
        {children}
      </div>
    );
  }

  return <>{children}</>;
}

// Also provide a default export to satisfy different import styles
export default CartProvider;
