import { useState } from 'react';
import { submitOrder } from '../services/api.js';

export default function Cart({ lang, cart, products, onUpdateQty, onClear }) {
  const [customer, setCustomer] = useState({ customer_name: '', customer_phone: '', customer_city: '' });
  const [status, setStatus] = useState('');
  const L = (en, so) => (lang === 'en' ? en : so);

  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find((p) => String(p.id) === String(id));
      return product ? { product, qty } : null;
    })
    .filter(Boolean);

  const total = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0);

  async function handleCheckout(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus(L('Placing order...', 'Dalabka waa la dirayaa...'));
    try {
      await submitOrder({
        ...customer,
        items: items.map(({ product, qty }) => ({
          product_id: product.id,
          quantity: qty,
          unit_price: product.price
        }))
      });
      setStatus(L('Order submitted!', 'Dalabka waa la gudbiyay!'));
      onClear();
    } catch {
      setStatus(L('Order failed (check backend).', 'Dalabka wuu fashilmay.'));
    }
  }

  return (
    <div className="container section" style={{ maxWidth: 720 }}>
      <h1 style={{ marginBottom: 18 }}>{L('Shopping Cart', 'Dambiisha Iibka')}</h1>
      {items.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>{L('Your cart is empty.', 'Dambiishu waa maran tahay.')}</p>
      ) : (
        <>
          <div style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
            {items.map(({ product, qty }) => (
              <div key={product.id} className="card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{product.name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>${product.price} × {qty}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button className="pill-btn" onClick={() => onUpdateQty(product.id, qty - 1)}>-</button>
                  <span>{qty}</span>
                  <button className="pill-btn" onClick={() => onUpdateQty(product.id, qty + 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ marginBottom: 16 }}>{L('Total', 'Wadar')}: ${total}</h3>

          <form onSubmit={handleCheckout} style={{ display: 'grid', gap: 12 }}>
            <input
              required
              placeholder={L('Full name', 'Magaca oo buuxa')}
              value={customer.customer_name}
              onChange={(e) => setCustomer({ ...customer, customer_name: e.target.value })}
            />
            <input
              required
              placeholder={L('Phone number', 'Lambarka telefoonka')}
              value={customer.customer_phone}
              onChange={(e) => setCustomer({ ...customer, customer_phone: e.target.value })}
            />
            <input
              placeholder={L('City', 'Magaalada')}
              value={customer.customer_city}
              onChange={(e) => setCustomer({ ...customer, customer_city: e.target.value })}
            />
            <button className="btn-primary" type="submit">
              {L('Place Order', 'Gudbi Dalabka')}
            </button>
          </form>
        </>
      )}
      {status && <p style={{ marginTop: 14, color: 'var(--muted)' }}>{status}</p>}
    </div>
  );
}
