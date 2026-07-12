'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, type OrderTrackResponse } from '@/app/lib/api';
import OrderCard from '@/app/orders/components/OrderCard';

export default function OrderDetailClient({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<OrderTrackResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .trackOrderById(orderId)
      .then(setOrder)
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Order not found.')
      )
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[30vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-green border-t-transparent animate-spin" />
          <p className="text-dark/40 text-sm" style={{ fontFamily: 'var(--font-dm-sans)' }}>
            Loading order…
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[30vh] text-center gap-4">
        <p className="text-dark/60 text-lg" style={{ fontFamily: 'var(--font-dm-sans)' }}>
          {error}
        </p>
        <Link
          href="/orders/track"
          className="text-green text-sm font-bold tracking-widest uppercase hover:underline"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          ← Try again
        </Link>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-2xl">
      <OrderCard order={order} expanded />
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/orders/track"
          className="text-dark/40 text-xs tracking-widest uppercase font-bold hover:text-green transition-colors"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          ← Track Another Order
        </Link>
        <Link
          href="/products"
          className="text-dark/40 text-xs tracking-widest uppercase font-bold hover:text-green transition-colors"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Continue Shopping →
        </Link>
      </div>
    </div>
  );
}
