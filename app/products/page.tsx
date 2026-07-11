import type { Metadata } from 'next';
import { products } from '../lib/products';
import TransitionLink from '../components/TransitionLink';
import ProductsPageContent from './ProductsPageContent';

const SITE_URL = 'https://grabfabs.in';

export const metadata: Metadata = {
  title: 'Shop Feel Good Foods',
  description:
    'Shop Grabfabs\'s full range of Feel Good foods — premium muesli, natural peanut butter, no-bake energy bites, gluten-free bread, and roasted makhana. Clean ingredients, zero compromise.',
  keywords: [
    'buy muesli India',
    'buy healthy snacks Kolkata',
    'natural peanut butter buy online',
    'energy bites buy India',
    'gluten-free bread online India',
    'makhana snacks online',
    'healthy snack shop India',
    'healthy snack shop Kolkata',
    'Grabfabs products',
    'clean food India',
    'no junk snacks India',
    'healthy food West Bengal',
  ],
  alternates: { canonical: `${SITE_URL}/products` },
  openGraph: {
    title: 'Shop Feel Good Foods – Grabfabs',
    description: 'Premium muesli, natural peanut butter, energy bites, gluten-free bread and makhana. Clean ingredients — no junk.',
    url: `${SITE_URL}/products`,
    images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: 'Grabfabs Products' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shop Feel Good Foods – Grabfabs',
    description: 'Clean muesli, peanut butter, energy bites, gluten-free bread and makhana. No junk.',
    images: [`${SITE_URL}/og.jpg`],
  },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Grabfabs Products",
      url: `${SITE_URL}/products`,
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/products/${p.slug}`,
      })),
    },
  ],
};

export default function ProductsPage() {
  return (
    <main className="bg-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      {/* Page hero */}
      <section className="pt-36 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <h1
          className="text-green leading-[1] mb-6"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(4.5rem, 13vw, 11rem)' }}
        >
          FEEL GOOD
          <br />
          <span style={{ WebkitTextStroke: '2px #0d3314', color: 'transparent' }}>
            PRODUCTS
          </span>
        </h1>
        <p
          className="text-dark/55 max-w-lg leading-relaxed text-lg"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          Every product is designed to keep you fueled, satisfied, and free from junk — without
          making eating well feel like a chore.
        </p>
      </section>

      <ProductsPageContent />

      <div className="py-20 text-center px-6">
        <p
          className="text-green/15 select-none"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.5rem, 8vw, 7rem)', lineHeight: 1 }}
        >
          GOODNESS · GRABBED · FABULOUS
        </p>
      </div>
    </main>
  );
}
