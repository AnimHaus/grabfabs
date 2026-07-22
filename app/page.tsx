import type { Metadata } from 'next';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import ValuesSection from './components/ValuesSection';
import AwakynnSection from './components/AwakynnSection';
import CTASection from './components/CTASection';

const SITE_URL = 'https://grabfabs.com';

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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'Grabfabs — Feel Good, On the Go Foods',
      description:
        'Smart nutrition without the junk. Muesli, peanut butter, energy bites, gluten-free bread and makhana for busy, health-conscious people.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#store` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'ItemList',
      name: 'Featured Grabfabs Products',
      url: `${SITE_URL}/products`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Grabfabs Muesli', url: `${SITE_URL}/products/muesli` },
        { '@type': 'ListItem', position: 2, name: 'Grabfabs Peanut Butter', url: `${SITE_URL}/products/peanut-butter` },
        { '@type': 'ListItem', position: 3, name: 'Grabfabs Energy Bites', url: `${SITE_URL}/products/bites` },
        { '@type': 'ListItem', position: 4, name: 'Grabfabs Gluten-Free Loaf', url: `${SITE_URL}/products/loaf` },
        { '@type': 'ListItem', position: 5, name: 'Grabfabs Makhana', url: `${SITE_URL}/products/makhana` },
      ],
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <ProductsSection />
      <MarqueeStrip variant="dark" />
      <AboutSection />
      <MarqueeStrip variant="light" />
      <ValuesSection />
      <AwakynnSection />
      <CTASection />
    </main>
  );
}
