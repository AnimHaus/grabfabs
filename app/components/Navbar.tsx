'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../lib/cartContext';
import TransitionLink from './TransitionLink';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-cream transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <TransitionLink href="/" className="flex items-center group">
          <Image
            src="https://cdn.grabfabs.com/logo.png"
            alt="Grabfabs"
            width={160}
            height={160}
            priority
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-14' : 'h-24 sm:h-32'
            }`}
          />
          </TransitionLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5">
          <TransitionLink
            href="/orders/track"
            className="text-dark/60 hover:text-green transition-colors text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Track Order
          </TransitionLink>
          {/* Cart icon */}
          <TransitionLink
            href="/cart"
            className="relative text-dark/70 hover:text-green transition-colors"
            aria-label="Cart"
          >
            <FontAwesomeIcon icon={faCartShopping} className="w-5 h-5" />
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-amber text-cream text-[9px] font-black flex items-center justify-center"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </TransitionLink>
          <TransitionLink
            href="/products"
            className="bg-logo text-cream text-sm font-heading font-bold tracking-widest uppercase px-6 py-2.5 rounded-full hover:bg-logo-hover transition-colors"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Grab Now
          </TransitionLink>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-4">
          <TransitionLink href="/cart" aria-label="Cart" className="relative text-dark/70 hover:text-green transition-colors">
            <FontAwesomeIcon icon={faCartShopping} className="w-5 h-5" />
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-amber text-cream text-[9px] font-black flex items-center justify-center"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </TransitionLink>
          <TransitionLink
            href="/products"
            className="bg-logo text-cream text-xs font-heading font-bold tracking-widest uppercase px-5 py-2 rounded-full hover:bg-logo-hover transition-colors"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Grab Now
          </TransitionLink>
        </div>
      </div>
    </nav>
  );
}