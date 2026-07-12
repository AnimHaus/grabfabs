'use client';

import Link from 'next/link';
import type { OrderTrackResponse } from '@/app/lib/api';

const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'delivered'] as const;

const STATUS_LABELS: Record<string, string> = {
  pending: 'Order Placed',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const STATUS_DESCRIPTIONS: Record<string, string> = {
  pending: 'We received your order and are processing it.',
  confirmed: 'Your order has been confirmed and is being prepared.',
  shipped: 'Your order is on its way!',
  delivered: 'Your order has been delivered. Enjoy!',
  cancelled: 'This order was cancelled.',
};

function StatusTimeline({ status }: { status: string }) {
  if (status === 'cancelled') {
    return (
      <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
        <div className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center text-white text-xs flex-shrink-0">✕</div>
        <div>
          <p className="text-red-700 font-bold text-sm" style={{ fontFamily: 'var(--font-syne)' }}>Cancelled</p>
          <p className="text-red-400 text-xs" style={{ fontFamily: 'var(--font-dm-sans)' }}>{STATUS_DESCRIPTIONS.cancelled}</p>
        </div>
      </div>
    );
  }

  const currentIdx = STATUS_STEPS.indexOf(status as typeof STATUS_STEPS[number]);

  return (
    <div className="relative">
      {/* Connecting line */}
      <div className="absolute left-3.5 top-7 bottom-7 w-px bg-dark/10" />
      <div className="flex flex-col gap-0">
        {STATUS_STEPS.map((step, idx) => {
          const done = idx < currentIdx;
          const active = idx === currentIdx;
          return (
            <div key={step} className="flex items-start gap-4 py-3 relative">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10 transition-colors ${
                  done
                    ? 'bg-green text-cream'
                    : active
                    ? 'bg-amber text-cream ring-4 ring-amber/20'
                    : 'bg-dark/10 text-dark/30'
                }`}
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {done ? '✓' : idx + 1}
              </div>
              <div className="pt-0.5">
                <p
                  className={`text-sm font-bold ${active ? 'text-dark' : done ? 'text-green' : 'text-dark/30'}`}
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  {STATUS_LABELS[step]}
                </p>
                {active && (
                  <p className="text-dark/50 text-xs mt-0.5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                    {STATUS_DESCRIPTIONS[step]}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrderCard({ order, expanded = false }: { order: OrderTrackResponse; expanded?: boolean }) {
  const date = new Date(order.created_at).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="bg-green/5 border border-green/15 rounded-3xl p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs tracking-widest uppercase text-dark/40 mb-1" style={{ fontFamily: 'var(--font-syne)' }}>
            Order • {date}
          </p>
          <p
            className="text-dark font-black text-sm break-all"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            #{order.razorpay_order_id ?? order.id}
          </p>
          {order.masked_email && (
            <p className="text-dark/40 text-xs mt-0.5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              {order.masked_email}
            </p>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase ${
              order.status === 'delivered'
                ? 'bg-green/10 text-green'
                : order.status === 'cancelled'
                ? 'bg-red-100 text-red-600'
                : order.status === 'shipped'
                ? 'bg-blue-50 text-blue-600'
                : 'bg-amber/10 text-amber-700'
            }`}
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            {STATUS_LABELS[order.status] ?? order.status}
          </span>
          <p className="text-dark font-black mt-1" style={{ fontFamily: 'var(--font-anton)', fontSize: '1.25rem' }}>
            ₹{order.total}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <StatusTimeline status={order.status} />

      {/* Items */}
      {expanded && order.items.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-dark/10 pt-4">
          <p className="text-xs tracking-widest uppercase text-dark/40 font-bold" style={{ fontFamily: 'var(--font-syne)' }}>Items</p>
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between items-center gap-4 text-sm">
              <div>
                <p className="text-dark font-bold" style={{ fontFamily: 'var(--font-syne)' }}>{item.name}</p>
                <p className="text-dark/40 text-xs" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                  {item.sku_label} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-dark font-black flex-shrink-0" style={{ fontFamily: 'var(--font-anton)' }}>
                ₹{item.unit_price * item.quantity}
              </span>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 border-t border-dark/10 pt-3 text-sm">
            <div className="flex justify-between">
              <span className="text-dark/50" style={{ fontFamily: 'var(--font-dm-sans)' }}>Subtotal</span>
              <span className="text-dark font-bold" style={{ fontFamily: 'var(--font-syne)' }}>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark/50" style={{ fontFamily: 'var(--font-dm-sans)' }}>Shipping</span>
              <span
                className={order.shipping_fee === 0 ? 'text-green font-bold text-xs tracking-widest uppercase' : 'text-dark font-bold'}
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {order.shipping_fee === 0 ? 'Free' : `₹${order.shipping_fee}`}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-dark/10">
              <span className="text-dark font-black tracking-widest uppercase text-xs" style={{ fontFamily: 'var(--font-syne)' }}>Total</span>
              <span className="text-dark font-black text-xl" style={{ fontFamily: 'var(--font-anton)' }}>₹{order.total}</span>
            </div>
          </div>
        </div>
      )}

      {/* Shipping address when expanded */}
      {expanded && order.shipping_address?.full_name && (
        <div className="border-t border-dark/10 pt-4 flex flex-col gap-1 text-sm">
          <p className="text-xs tracking-widest uppercase text-dark/40 font-bold mb-1" style={{ fontFamily: 'var(--font-syne)' }}>Delivering to</p>
          <p className="text-dark font-bold" style={{ fontFamily: 'var(--font-syne)' }}>{order.shipping_address.full_name}</p>
          <p className="text-dark/60" style={{ fontFamily: 'var(--font-dm-sans)' }}>
            {order.shipping_address.line1}
            {order.shipping_address.line2 ? `, ${order.shipping_address.line2}` : ''}
          </p>
          <p className="text-dark/60" style={{ fontFamily: 'var(--font-dm-sans)' }}>
            {order.shipping_address.city}, {order.shipping_address.state} — {order.shipping_address.pincode}
          </p>
        </div>
      )}

      {/* View detail link when in list mode */}
      {!expanded && (
        <Link
          href={`/orders/${order.razorpay_order_id ?? order.id}`}
          className="text-center text-xs tracking-widest uppercase font-bold text-green hover:text-green-mid transition-colors border-t border-dark/10 pt-4"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          View Details →
        </Link>
      )}
    </div>
  );
}
