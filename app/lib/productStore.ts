import { create } from 'zustand';
import type { Product } from './products';
import { products as staticProducts } from './products';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface ProductStore {
  products: Product[];
  status: Status;
  /** Fetch from the API. Always re-fetches to get fresh data. */
  fetchProducts: () => Promise<void>;
  getBySlug: (slug: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  status: 'idle',

  fetchProducts: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    try {
      const { api } = await import('./api');
      const apiProducts = await api.listProducts();

      const staticMap = new Map(staticProducts.map((p) => [p.slug, p]));

      const mapped: Product[] = apiProducts.map((ap, i) => {
        const fallback = staticMap.get(ap.slug);
        return {
          id: fallback?.id ?? i + 1,
          slug: ap.slug,
          name: ap.name || (fallback?.name ?? ''),
          tagline: ap.tagline || (fallback?.tagline ?? ''),
          description: ap.description || (fallback?.description ?? ''),
          longDescription: ap.long_description || (fallback?.longDescription ?? ''),
          highlights: ap.highlights?.length ? ap.highlights : (fallback?.highlights ?? []),
          nutritionNote: ap.nutrition_note || (fallback?.nutritionNote ?? ''),
          pricing: ap.pricing?.length ? ap.pricing : (fallback?.pricing ?? []),
          color: ap.color || (fallback?.color ?? '#1a5c28'),
          accent: ap.accent || (fallback?.accent ?? '#c87c2e'),
          image: ap.image || '',
          heroImage: ap.hero_image || '',
          stock: ap.stock,
          outOfStock: ap.stock === 0,
        };
      });

      set({ products: mapped.length ? mapped : staticProducts, status: 'success' });
    } catch {
      // API unreachable — keep whatever is already in the store or fall back to static
      const current = get().products;
      set({
        products: current.length ? current : staticProducts,
        status: 'error',
      });
    }
  },

  getBySlug: (slug) => get().products.find((p) => p.slug === slug),
}));
