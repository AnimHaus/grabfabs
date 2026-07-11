'use client';

import { useEffect } from 'react';
import { useProductStore } from '../lib/productStore';

/**
 * Placed inside RootLayout. Triggers a client-side API fetch on mount so the
 * Zustand store always has fresh product data from the backend.
 * Renders nothing — pure side-effect component.
 */
export default function ProductStoreInitializer() {
  const fetchProducts = useProductStore((s) => s.fetchProducts);

  useEffect(() => {
    fetchProducts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

