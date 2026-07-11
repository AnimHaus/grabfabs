'use client';

import { useEffect } from 'react';
import { useProductStore } from '../lib/productStore';
import type { Product } from '../lib/products';

/**
 * Placed inside RootLayout. Receives server-fetched products and hydrates
 * the Zustand store after mount so server and initial client renders are
 * identical (avoiding hydration mismatches).
 * Renders nothing — pure side-effect component.
 */
export default function ProductStoreInitializer({ products }: { products: Product[] }) {
  useEffect(() => {
    if (products.length) {
      useProductStore.setState({ products, status: 'success' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
