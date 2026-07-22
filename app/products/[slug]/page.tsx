import type { Metadata } from 'next';
import { products, getProductBySlug } from '../../lib/products';
import ProductDetailContent from './ProductDetailContent';

const SITE_URL = 'https://grabfabs.com';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const url = `${SITE_URL}/products/${slug}`;
  const ogImage = `${SITE_URL}/og.jpg`;
  return {
    title: `${product.name} — Feel Good Food | Grabfabs`,
    description: product.description,
    keywords: [
      product.name,
      `${product.name.toLowerCase()} India`,
      `${product.name.toLowerCase()} Kolkata`,
      `buy ${product.name.toLowerCase()} online India`,
      'healthy snacks India',
      'buy healthy food online India',
      'clean food Kolkata',
      'feel good food',
      'Grabfabs',
    ],
    authors: [{ name: 'Grabfabs', url: SITE_URL }],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} — Grabfabs`,
      description: product.description,
      url,
      siteName: 'Grabfabs',
      images: [{ url: ogImage, width: 1200, height: 630, alt: product.name }],
      type: 'website',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@grabfabs',
      creator: '@grabfabs',
      title: `${product.name} — Grabfabs`,
      description: product.description,
      images: [ogImage],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const url = `${SITE_URL}/products/${slug}`;

  const jsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
              { '@type': 'ListItem', position: 3, name: product.name, item: url },
            ],
          },
          {
            '@type': 'Product',
            '@id': `${url}/#product`,
            name: product.name,
            description: product.longDescription || product.description,
            url,
            image: product.heroImage || `${SITE_URL}/og.jpg`,
            brand: {
              '@type': 'Brand',
              name: 'Grabfabs',
              url: SITE_URL,
            },
            sku: product.slug,
            offers: product.pricing.length > 0
              ? product.pricing.map((sku) => ({
                  '@type': 'Offer',
                  name: sku.label,
                  price: sku.price,
                  priceCurrency: 'INR',
                  availability: product.outOfStock
                    ? 'https://schema.org/OutOfStock'
                    : 'https://schema.org/InStock',
                  url,
                  seller: { '@type': 'Organization', name: 'Grabfabs', url: SITE_URL },
                }))
              : {
                  '@type': 'Offer',
                  priceCurrency: 'INR',
                  availability: product.outOfStock
                    ? 'https://schema.org/OutOfStock'
                    : 'https://schema.org/InStock',
                  url,
                  seller: { '@type': 'Organization', name: 'Grabfabs', url: SITE_URL },
                },
          },
        ],
      }
    : null;

  return (
    <main className="bg-cream min-h-screen">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailContent slug={slug} />
    </main>
  );
}