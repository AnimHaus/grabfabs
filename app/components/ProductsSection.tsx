'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import TransitionLink from './TransitionLink';
import { products } from '../lib/products';
import { useProductStore } from '../lib/productStore';
import { useCart } from '../lib/cartContext';
import useReveal from './useReveal';
import WordReveal from './WordReveal';
import ScrollFlipSticker from './ScrollFlipSticker';
import type { Product, Sku } from '../lib/products';

function QuickAdd({ product, light = false }: { product: Product; light?: boolean }) {
  const { items, addItem, updateQuantity, removeItem } = useCart();
  const [selectedSku, setSelectedSku] = useState<Sku | null>(product.pricing[0] ?? null);

  // Sync selectedSku when pricing loads from the store after mount
  useEffect(() => {
    if (product.pricing.length && !selectedSku) {
      setSelectedSku(product.pricing[0]);
    }
  }, [product.pricing, selectedSku]);

  const cartItem = selectedSku
    ? items.find((i) => i.product.id === product.id && i.sku.label === selectedSku.label)
    : undefined;
  const qty = cartItem?.quantity ?? 0;

  function stop(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
  }

  function handleAdd(e: React.MouseEvent) {
    stop(e);
    if (!selectedSku) return;
    addItem(product, selectedSku, 1);
  }

  function handleIncrease(e: React.MouseEvent) {
    stop(e);
    if (!selectedSku) return;
    updateQuantity(product.id, selectedSku.label, qty + 1);
  }

  function handleDecrease(e: React.MouseEvent) {
    stop(e);
    if (!selectedSku) return;
    if (qty <= 1) {
      removeItem(product.id, selectedSku.label);
    } else {
      updateQuantity(product.id, selectedSku.label, qty - 1);
    }
  }

  const border = light ? 'border-cream/20' : 'border-cream/20';
  const text = 'text-cream';

  return (
    <div className="flex flex-col gap-3" onClick={stop}>
      {/* SKU selector */}
      {product.pricing.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {product.pricing.map((sku) => (
            <button
              key={sku.label}
              onClick={(e) => { stop(e); setSelectedSku(sku); }}
              className={`flex flex-col px-3 py-2 rounded-xl border-2 transition-all ${
                selectedSku?.label === sku.label
                  ? 'border-amber bg-amber/15'
                  : `${border} hover:border-cream/40`
              }`}
            >
              <span className={`${text}/50 text-[9px] tracking-widest uppercase`} style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}>
                {sku.label}
              </span>
              <span className={`${text} font-black leading-none`} style={{ fontFamily: 'var(--font-anton)', fontSize: '1.1rem' }}>
                ₹{sku.price}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Single SKU price */}
      {product.pricing.length === 1 && (
        <div>
          <span className={`${text}/45 text-[9px] tracking-widest uppercase block`} style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}>
            {product.pricing[0].label}
          </span>
          <span className={`${text} font-black leading-none`} style={{ fontFamily: 'var(--font-anton)', fontSize: '1.5rem' }}>
            ₹{product.pricing[0].price}
          </span>
        </div>
      )}

      {/* Add to Cart button or quantity counter */}
      {qty === 0 ? (
        <button
          onClick={handleAdd}
          className="flex items-center cursor-pointer justify-center gap-2 font-bold tracking-widest uppercase text-[10px] px-4 py-2.5 rounded-full transition-all duration-300 bg-cream text-green hover:bg-cream/90 hover:scale-102"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          <FontAwesomeIcon icon={faCartShopping} className="w-3 h-3" />
          Add to Cart
        </button>
      ) : (
        <div className={`flex items-center gap-2 border ${border} rounded-full px-3 py-2 self-start`}>
          <button
            onClick={handleDecrease}
            className={`${text}/60 hover:${text} transition-colors cursor-pointer w-4 h-4 flex items-center justify-center`}
          >
            <FontAwesomeIcon icon={faMinus} className="w-2 h-2" />
          </button>
          <span className={`${text} font-bold w-4 text-center text-xs`} style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}>
            {qty}
          </span>
          <button
            onClick={handleIncrease}
            className={`${text}/60 hover:${text} transition-colors cursor-pointer w-4 h-4 flex items-center justify-center`}
          >
            <FontAwesomeIcon icon={faPlus} className="w-2 h-2" />
          </button>
        </div>
      )}
    </div>
  );
}

// Featured card — wide, image-dominant (first product)
function FeaturedCard({ product }: { product: (typeof products)[0] }) {
  const ref = useReveal();
  const hasImage = !!product.heroImage;
  return (
    <div ref={ref} className="reveal flex flex-col md:col-span-2">
      <TransitionLink href={`/products/${product.slug}`} className="block ">
        <div
          className="group relative rounded-3xl overflow-hidden cursor-pointer"
          style={{ minHeight: '520px' }}
        >
          {/* Full-bleed image or placeholder */}
          {hasImage ? (
            <Image
              src={product.heroImage.split('?')[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          ) : (
            <div className="absolute inset-0" style={{ background: product.color }} />
          )}
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, ${product.color}f0 0%, ${product.color}99 40%, transparent 75%)`,
            }}
            />
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
            <span
              className="inline-block self-start text-[10px] tracking-[0.3em] uppercase font-black px-3 py-1.5 rounded-full mb-5"
              style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: product.accent, color: '#fafaf7' }}
              >
              {product.tagline}
            </span>
            <div>
              <h3
                className="text-cream leading-[0.9] mb-3"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
              >
                {product.name}
              </h3>
            </div>
            <p
              className="text-cream/70 text-sm leading-relaxed max-w-md mb-5"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              {product.description}
            </p>
            {product.outOfStock ? (
              <span
                className="inline-block self-start text-[11px] tracking-[0.25em] uppercase font-black px-4 py-2 rounded-full"
                style={{ fontFamily: 'var(--font-syne)', background: 'rgba(255,255,255,0.15)', color: '#fafaf7', fontWeight: 700 }}
              >
                Out of Stock
              </span>
            ) : (
              <>
                {typeof product.stock === 'number' && product.stock <= 10 && product.stock > 0 && (
                  <span
                    className="inline-flex items-center gap-1.5 self-start text-[10px] tracking-[0.2em] uppercase font-black px-3 py-1.5 rounded-full mb-3"
                    style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: '#dc2626', color: '#fff' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                    Only {product.stock} left
                  </span>
                )}
                <QuickAdd product={product} />
              </>
            )}
          </div>
        </div>
      </TransitionLink>
    </div>
  );
}

// Standard card — tall portrait, image top half
function ProductCard({ product, index, wide, tall }: { product: (typeof products)[0]; index: number; wide?: boolean; tall?: boolean }) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const ref = useReveal(`reveal-delay-${(index % 3) + 1}`);
  const hasImage = !!product.heroImage;
  return (
    <div ref={ref} className={`reveal${wide ? ' md:col-span-2' : ''} flex flex-col`}>
      <div
        className="group relative rounded-3xl overflow-hidden flex flex-col h-full"
        style={{ background: product.color, minHeight: tall ? '520px' : '480px' }}
      >
      {/* Bold image — top 55% */}
      <TransitionLink href={`/products/${product.slug}`} className="block relative overflow-hidden" style={{ height: '55%', minHeight: '260px' }}>
        {hasImage ? (
          <>
            <Image
              src={product.heroImage.split('?')[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ transform: 'scale(1.02)' }}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
            {/* Bottom fade into card color */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24"
              style={{ background: `linear-gradient(to top, ${product.color}, transparent)` }}
            />
          </>
        ) : (
          <div className="absolute inset-0" style={{ background: product.color }} />
        )}
        {/* Tagline chip — top left */}
        <span
          className="absolute top-4 left-4 text-[9px] tracking-[0.28em] uppercase font-black px-3 py-1.5 rounded-full"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: product.accent, color: '#fafaf7' }}
        >
          {product.tagline}
        </span>
      </TransitionLink>

      {/* Info — bottom */}
      <div className="flex flex-col flex-1 p-7">
        <TransitionLink href={`/products/${product.slug}`} className="block mb-2">
          <h3
            className="text-cream leading-tight hover:opacity-80 transition-opacity"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 2.8vw, 2rem)' }}
          >
            {product.name}
          </h3>
        </TransitionLink>
        <p
          className="text-cream/60 text-xs leading-relaxed mb-5 flex-1"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          {product.description}
        </p>
        {product.outOfStock ? (
          <span
            className="inline-block self-start text-[11px] tracking-[0.25em] uppercase font-black px-4 py-2 rounded-full"
            style={{ fontFamily: 'var(--font-syne)', background: 'rgba(255,255,255,0.15)', color: '#fafaf7', fontWeight: 700 }}
          >
            Out of Stock
          </span>
        ) : (
          <>
            {typeof product.stock === 'number' && product.stock <= 10 && product.stock > 0 && (
              <span
                className="inline-flex items-center gap-1.5 self-start text-[10px] tracking-[0.2em] uppercase font-black px-3 py-1.5 rounded-full mb-3"
                style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, background: '#dc2626', color: '#fff' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                Only {product.stock} left
              </span>
            )}
            <QuickAdd product={product} />
          </>
        )}
      </div>
      </div>
    </div>
  );
}


export default function ProductsSection() {
  const storeProducts = useProductStore((s) => s.products);
  const subRef = useReveal('reveal-delay-2');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Use store data only after mount to avoid SSR/hydration mismatch.
  // Server + initial client render both use the static fallback (no images).
  const productList = (mounted && storeProducts.length) ? storeProducts : products;
  const [featured, ...rest] = productList;

  return (
    <section id="products" className="py-28 md:py-36 bg-cream relative overflow-hidden">
      {/* Sticker — muesli, flips in from top-right on X axis */}
      <ScrollFlipSticker
        src="https://cdn.grabfabs.com/sticker_museli.png"
        alt="museli sticker"
        size={240}
        position={{ top: '8%', right: '7.5rem' }}
        rotate={8}
        offset={['start end', 'center 60%']}
        className="hidden md:block"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-16">
            <h2
              className="font-display text-green leading-[0.9] flex-shrink-0"
              style={{
                fontFamily: 'var(--font-anton)',
                fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
              }}
            >
              <WordReveal text="FEEL GOOD" />
              <br />
              <WordReveal text="PRODUCTS" className="text-dark" delay={0.16} />
            </h2>
            <p
              className="text-dark/55 max-w-sm leading-relaxed pb-2"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Every product is designed to keep you fueled, satisfied, and free from junk —
              introduced from global markets, crafted for the Indian hustler.
            </p>
          </div>
        </div>

        {/* Grid: featured wide card + 6 portrait cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <FeaturedCard product={featured} />
          {rest.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              tall={i === 0}
              wide={i === rest.length - 1}
            />
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <TransitionLink
            href="/products"
            className="inline-flex items-center gap-3 bg-logo text-cream font-black tracking-[0.15em] uppercase text-sm px-10 py-4 rounded-full hover:bg-logo-hover transition-colors duration-300 group"
            style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
          >
            View All Products
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
