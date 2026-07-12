const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(err.detail ?? `HTTP ${res.status}`);
  }
  return res.json();
}

export type BackendProduct = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  long_description: string;
  highlights: string[];
  nutrition_note: string;
  pricing: { label: string; price: number }[];
  color: string;
  accent: string;
  image: string;
  hero_image: string;
  stock: number;
  is_active: boolean;
};

export type CreateOrderPayload = {
  items: {
    product_id: string;
    slug: string;
    name: string;
    sku_label: string;
    quantity: number;
    unit_price: number;
  }[];
  shipping_address: {
    full_name: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  guest_email?: string;
  notes?: string;
};

export type OrderResponse = {
  id: string;
  razorpay_order_id: string | null;
  total: number;
  subtotal: number;
  shipping_fee: number;
  status: string;
  payment_status: string;
};

export type RazorpayOrderResponse = {
  razorpay_order_id: string;
  amount: number;
  currency: string;
  key_id: string;
};

export type VerifyPaymentPayload = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type OrderTrackItem = {
  product_id: string;
  slug: string;
  name: string;
  sku_label: string;
  quantity: number;
  unit_price: number;
};

export type OrderTrackResponse = {
  id: string;
  razorpay_order_id: string | null;
  items: OrderTrackItem[];
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  payment_status: 'unpaid' | 'paid' | 'refunded';
  shipping_address: {
    full_name: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
    country?: string;
  };
  notes: string;
  created_at: string;
  updated_at: string;
  masked_email: string | null;
};

export const api = {
  getProduct: (slug: string) => apiFetch<BackendProduct>(`/products/${slug}`),

  listProducts: () => apiFetch<BackendProduct[]>('/products/?active_only=true'),

  createOrder: (payload: CreateOrderPayload) =>
    apiFetch<OrderResponse>('/orders/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createRazorpayOrder: (orderId: string) =>
    apiFetch<RazorpayOrderResponse>(`/orders/${orderId}/razorpay-order`, {
      method: 'POST',
    }),

  verifyPayment: (orderId: string, payload: VerifyPaymentPayload) =>
    apiFetch<OrderResponse>(`/orders/${orderId}/verify-payment`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  trackOrderById: (orderId: string) =>
    apiFetch<OrderTrackResponse>(`/orders/track/${orderId}`),

  trackOrdersByEmail: (email: string) =>
    apiFetch<OrderTrackResponse[]>('/orders/track/by-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};
