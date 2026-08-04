'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useProductStore } from '../lib/productStore';
import QuickAdd from '../components/QuickAdd';
import TransitionLink from '../components/TransitionLink';

export default function ProductsPageContent() {
  const storeProducts = useProductStore((s) => s.products);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const products = mounted ? storeProducts : [];

  if (!products.length) {
    return (
      <div className="divide-y divide-green/10">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh] animate-pulse">
            <div className="bg-green/10 min-h-[55vw] md:min-h-0" />
            <div className="bg-green/5 px-10 py-14 md:px-16 md:py-20 flex flex-col gap-4">
              <div className="h-4 w-24 rounded bg-green/10" />
              <div className="h-12 w-3/4 rounded bg-green/10" />
              <div className="h-4 w-full rounded bg-green/10" />
              <div className="h-4 w-2/3 rounded bg-green/10" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-green/10">
      {products.map((product, i) => {
        const isEven = i % 2 === 0;
        return (
          <div
            key={product.slug}
            className={`grid grid-cols-1 md:grid-cols-2 min-h-[70vh] ${
              isEven ? '' : 'md:[&>*:first-child]:order-2'
            }`}
          >
            {/* Image panel */}
            <TransitionLink href={`/products/${product.slug}`} className="block group relative overflow-hidden min-h-[55vw] md:min-h-0">
              {product.heroImage ? (
                <Image
                  src={product.heroImage.split('?')[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  priority={i === 0}
                />
              ) : (
                <div className="absolute inset-0" style={{ background: product.color }} />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              <span
                className="absolute top-6 left-6 text-white/30 select-none"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(5rem, 12vw, 9rem)', lineHeight: 1 }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </TransitionLink>

            {/* Info panel */}
            <div
              className="flex flex-col justify-center px-10 py-14 md:px-16 md:py-20"
              style={{ background: product.color }}
            >
              <span
                className="inline-block text-[10px] tracking-[0.3em] uppercase font-black px-3 py-1.5 rounded-full mb-8 self-start"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: product.accent, color: '#fafaf7' }}
              >
                {product.tagline}
              </span>

              <TransitionLink href={`/products/${product.slug}`} className="group/name block mb-6">
                <h2
                  className="text-cream leading-[0.9] group-hover/name:opacity-80 transition-opacity"
                  style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}
                >
                  {product.name}
                </h2>
              </TransitionLink>

              <p
                className="text-cream/70 leading-relaxed mb-8 max-w-md"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '1rem' }}
              >
                {product.description}
              </p>

              <ul className="flex flex-wrap gap-2 mb-10">
                {product.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-[11px] tracking-widest uppercase font-bold px-3 py-1 rounded-full border border-cream/20 text-cream/80"
                    style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
                  >
                    {h}
                  </li>
                ))}
              </ul>

              {product.outOfStock ? (
                <span
                  className="inline-block self-start text-[11px] tracking-[0.25em] uppercase font-black px-4 py-2 rounded-full"
                  style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: 'rgba(255,255,255,0.15)', color: '#fafaf7' }}
                >
                  Out of Stock
                </span>
              ) : (
                <>
                  {typeof product.stock === 'number' && product.stock <= 10 && product.stock > 0 && (
                    <span
                      className="inline-flex items-center gap-1.5 self-start text-[10px] tracking-[0.2em] uppercase font-black px-3 py-1.5 rounded-full mb-4"
                      style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: '#dc2626', color: '#fff' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                      Only {product.stock} left
                    </span>
                  )}
                  <QuickAdd product={product} />
                </>
              )}

              <TransitionLink
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-2 text-cream/50 hover:text-cream text-xs tracking-[0.2em] uppercase font-bold mt-6 transition-colors group/link"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
              >
                View Full Details
                <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </TransitionLink>
            </div>
          </div>
        );
      })}
    </div>
  );
}
