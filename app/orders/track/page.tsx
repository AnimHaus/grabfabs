import type { Metadata } from 'next';
import OrderTrackSearch from './OrderTrackSearch';

export const metadata: Metadata = {
  title: 'Track Your Order — Grabfabs',
  description: 'Track your Grabfabs order by order number or email address.',
  robots: { index: false, follow: false },
};

export default function TrackOrderPage() {
  return (
    <main className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-2xl mx-auto px-6 md:px-12">
        <h1
          className="text-green leading-none mb-3"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(3rem, 8vw, 6rem)' }}
        >
          TRACK ORDER
        </h1>
        <p
          className="text-dark/50 mb-12 text-lg"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          Enter your order number or the email you used at checkout.
        </p>
        <OrderTrackSearch />
      </div>
    </main>
  );
}
