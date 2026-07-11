import { create } from 'zustand';
import type { Product } from './products';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface ProductStore {
  products: Product[];
  status: Status;
  /** Hydrate the store with pre-fetched data (called by the server-side initializer). */
  hydrate: (products: Product[]) => void;
  /** Fetch from the API if not already loaded. */
  fetchProducts: () => Promise<void>;
  getBySlug: (slug: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  status: 'idle',

  hydrate: (products) => set({ products, status: 'success' }),

  fetchProducts: async () => {
    const { status } = get();
    if (status === 'loading' || status === 'success') return;
    set({ status: 'loading' });
    try {
      const { fetchProductsWithImages } = await import('./products');
      const products = await fetchProductsWithImages();
      set({ products, status: 'success' });
    } catch {
      set({ status: 'error' });
    }
  },

  getBySlug: (slug) => get().products.find((p) => p.slug === slug),
}));
