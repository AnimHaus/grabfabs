import { products, getProductBySlug } from '../../lib/products';
import ProductDetailContent from './ProductDetailContent';

const SITE_URL = 'https://grabfabs.com';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const url = `${SITE_URL}/products/${slug}`;
  return {
    title: `${product.name} — Feel Good Food | Grabfabs`,
    description: product.description,
    keywords: [
      product.name,
      'healthy snacks India',
      'buy healthy food online India',
      'clean food Kolkata',
      `${product.name.toLowerCase()} India`,
      'Grabfabs',
      'feel good food',
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} — Grabfabs`,
      description: product.description,
      url,
      siteName: 'Grabfabs',
      images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: product.name }],
      type: 'website',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} — Grabfabs`,
      description: product.description,
      images: [`${SITE_URL}/og.jpg`],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main className="bg-cream min-h-screen">
      <ProductDetailContent slug={slug} />
    </main>
  );
}