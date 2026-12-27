const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const WHATSAPP_NUMBER = '252634341054';
export const BUSINESS_PHONE = '+252 63 434 1054';

export function buildWhatsAppOrderUrl({ items, total, customer = {}, promoApplied = false }) {
  const lines = [
    '🛒 *KAAFIYE ELECTRONICS — NEW ORDER*',
    ''
  ];
  items.forEach(({ product, qty }, idx) => {
    lines.push(`${idx + 1}. *${product.name}* × ${qty} = $${product.price * qty}`);
  });
  lines.push('');
  if (promoApplied) lines.push('🎁 Promo: KAAFIYE10 (10% OFF)');
  lines.push(`💰 *Total: $${total}*`);
  if (customer.customer_name) lines.push(`👤 Name: ${customer.customer_name}`);
  if (customer.customer_phone) lines.push(`📞 Phone: ${customer.customer_phone}`);
  if (customer.customer_city) lines.push(`📍 City: ${customer.customer_city}`);
  if (customer.payment_method) lines.push(`💳 Payment: ${customer.payment_method}`);
  lines.push('', 'Please confirm my order!');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function fetchProducts(category = 'all', q = '') {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (q) params.set('q', q);

  const res = await fetch(`${API_BASE}/products?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

export async function createProduct(payload) {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to create product');
  return res.json();
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete product');
  return res.json();
}

export async function fetchOrders() {
  const res = await fetch(`${API_BASE}/orders`);
  if (!res.ok) throw new Error('Failed to load orders');
  return res.json();
}

export async function trackOrderByCode(code) {
  const clean = String(code || '').replace('#', '').trim();
  const res = await fetch(`${API_BASE}/orders/track/${encodeURIComponent(clean)}`);
  if (!res.ok) throw new Error('Order not found');
  return res.json();
}

export async function updateOrderStatus(id, status) {
  const res = await fetch(`${API_BASE}/orders/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update order status');
  return res.json();
}

export async function submitOrder(payload) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to submit order');
  return res.json();
}

export async function submitContact(payload) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
}
