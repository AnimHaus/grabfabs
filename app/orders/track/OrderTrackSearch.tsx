'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, type OrderTrackResponse } from '@/app/lib/api';
import OrderCard from '@/app/orders/components/OrderCard';

type Mode = 'order_id' | 'email';

export default function OrderTrackSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('order_id');
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailResults, setEmailResults] = useState<OrderTrackResponse[] | null>(null);

  const inputCls =
    'w-full bg-transparent border border-dark/20 rounded-xl px-4 py-3.5 text-dark focus:outline-none focus:border-green transition-colors';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setEmailResults(null);
    const trimmed = value.trim();
    if (!trimmed) return;

    setLoading(true);
    try {
      if (mode === 'order_id') {
        // Validate it looks like a MongoDB ObjectId (24 hex chars)
        router.push(`/orders/${encodeURIComponent(trimmed)}`);
      } else {
        const results = await api.trackOrdersByEmail(trimmed);
        if (results.length === 0) {
          setError('No orders found for that email address.');
        } else {
          setEmailResults(results);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Mode Toggle */}
      <div className="flex gap-2 mb-8 p-1 bg-dark/5 rounded-full w-fit">
        {(['order_id', 'email'] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); setValue(''); setError(''); setEmailResults(null); }}
            className={`px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase transition-all cursor-pointer ${
              mode === m
                ? 'bg-green text-cream shadow-sm'
                : 'text-dark/50 hover:text-dark'
            }`}
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            {m === 'order_id' ? 'Order Number' : 'Email'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs tracking-widest uppercase text-dark/50"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            {mode === 'order_id' ? 'Order Number' : 'Email Address'}
          </label>
          <input
            required
            type={mode === 'email' ? 'email' : 'text'}
            autoComplete={mode === 'email' ? 'email' : 'off'}
            placeholder={
              mode === 'order_id'
                ? 'e.g. 6846fa3c2e1a7d...'
                : 'e.g. you@example.com'
            }
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={inputCls}
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm" style={{ fontFamily: 'var(--font-dm-sans)' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-green text-cream font-black tracking-widest uppercase text-sm px-8 py-4 rounded-full hover:bg-green-mid transition-colors disabled:opacity-60 cursor-pointer"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {loading ? 'Searching…' : 'Track Order →'}
        </button>
      </form>

      {/* Email results list */}
      {emailResults && (
        <div className="mt-10 flex flex-col gap-4">
          <p
            className="text-xs tracking-widest uppercase text-dark/40 font-bold"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            {emailResults.length} order{emailResults.length !== 1 ? 's' : ''} found
          </p>
          {emailResults.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
