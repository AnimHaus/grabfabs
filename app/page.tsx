import type { Metadata } from 'next';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import ValuesSection from './components/ValuesSection';
import AwakynnSection from './components/AwakynnSection';
import CTASection from './components/CTASection';
import { fetchProductsWithImages } from './lib/products';

const SITE_URL = 'https://grabfabs.in';

export const metadata: Metadata = {
  title: 'Grabfabs — Feel Good, On the Go Foods',
  description:
    'Grabfabs delivers Feel Good, On the Go foods for hustlers. Muesli, peanut butter, energy bites, gluten-free bread, and makhana — smart nutrition without the junk, designed for busy, health-conscious people.',
  keywords: [
    'healthy snacks India',
    'healthy food Kolkata',
    'healthy snacks Kolkata',
    'healthy food West Bengal',
    'feel good food',
    'on the go healthy food',
    'muesli India',
    'natural peanut butter India',
    'energy bites India',
    'gluten-free bread India',
    'makhana snacks',
    'healthy food delivery India',
    'Grabfabs',
    'clean eating India',
    'fitness nutrition India',
  ],
  authors: [{ name: 'Grabfabs', url: SITE_URL }],
  creator: 'Grabfabs',
  publisher: 'Grabfabs',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Grabfabs',
    title: 'Grabfabs — Feel Good, On the Go Foods',
    description: 'Smart nutrition without the junk. Muesli, peanut butter, energy bites, gluten-free bread and makhana — for busy, health-conscious hustlers.',
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: 'Grabfabs – Feel Good, On the Go Foods' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grabfabs — Feel Good, On the Go Foods',
    description: 'Smart nutrition without the junk — muesli, peanut butter, energy bites, gluten-free bread and makhana.',
    images: [`${SITE_URL}/og.jpg`],
  },
};

export default async function Home() {
  const productList = await fetchProductsWithImages();
  return (
    <main>
      <Hero />
      <ProductsSection products={productList} />
      <MarqueeStrip variant="dark" />
      <AboutSection />
      <MarqueeStrip variant="light" />
      <ValuesSection />
      <AwakynnSection />
      <CTASection />
    </main>
  );
}
