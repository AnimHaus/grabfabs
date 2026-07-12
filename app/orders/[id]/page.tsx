import type { Metadata } from 'next';
import OrderDetailClient from './OrderDetailClient';

export const metadata: Metadata = {
  title: 'Order Details — Grabfabs',
  robots: { index: false, follow: false },
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-2xl mx-auto px-6 md:px-12">
        <h1
          className="text-green leading-none mb-10"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          ORDER STATUS
        </h1>
        <OrderDetailClient orderId={id} />
      </div>
    </main>
  );
}
