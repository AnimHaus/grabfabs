import type { Metadata } from 'next';
import { products, getProductBySlug, fetchProductsWithImages } from '../../lib/products';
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
  const ogImage = `${SITE_URL}/og.png`;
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

  // Use live data so JSON-LD has real images and pricing from the backend
  const allProducts = await fetchProductsWithImages();
  const product = allProducts.find((p) => p.slug === slug) ?? getProductBySlug(slug);

  const url = `${SITE_URL}/products/${slug}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
      { '@type': 'ListItem', position: 3, name: product?.name ?? slug, item: url },
    ],
  };

  const productLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: [product.heroImage, product.image].filter(Boolean).length > 0
          ? [product.heroImage, product.image].filter(Boolean)
          : [`${SITE_URL}/og.png`],
        description: product.longDescription || product.description,
        sku: product.slug,
        brand: {
          '@type': 'Brand',
          name: 'Grabfabs',
        },
        offers: product.pricing.length > 1
          ? product.pricing.map((sku) => ({
              '@type': 'Offer',
              name: sku.label,
              url,
              priceCurrency: 'INR',
              price: String(sku.price),
              availability: product.outOfStock
                ? 'https://schema.org/OutOfStock'
                : 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
            }))
          : product.pricing.length === 1
            ? {
                '@type': 'Offer',
                url,
                priceCurrency: 'INR',
                price: String(product.pricing[0].price),
                availability: product.outOfStock
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition',
              }
            : {
                '@type': 'Offer',
                url,
                priceCurrency: 'INR',
                availability: product.outOfStock
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition',
              },
      }
    : null;

  return (
    <main className="bg-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {productLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
        />
      )}
      <ProductDetailContent slug={slug} />
    </main>
  );
}