import { useState } from 'react';
import { submitOrder } from '../services/api.js';
import PageHero3D from '../components/PageHero3D.jsx';

export default function Cart({ lang, cart, products, onUpdateQty, onClear, onNotify, setPage }) {
  const [customer, setCustomer] = useState({
    customer_name: '',
    customer_phone: '',
    customer_city: 'Mogadishu',
    payment_method: 'EVC Plus'
  });
  const [promo, setPromo] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const L = (en, so) => (lang === 'en' ? en : so);

  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find((p) => String(p.id) === String(id));
      return product ? { product, qty } : null;
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  function applyPromo() {
    if (promo.trim().toUpperCase() === 'KAAFIYE10') {
      setDiscountApplied(true);
      onNotify(L('10% Promo Code Applied!', 'Koodhka 10% dhimis waa la aqbalay!'));
    } else {
      onNotify(L('Invalid code. Try KAAFIYE10', 'Koodh khaldan. Tijaabi KAAFIYE10'));
    }
  }

  async function handleCheckout(e) {
    e.preventDefault();
    if (items.length === 0) return;
    try {
      await submitOrder({
        ...customer,
        items: items.map(({ product, qty }) => ({
          product_id: product.id,
          quantity: qty,
          unit_price: product.price
        }))
      });
    } catch {
      // Demo fallback when backend is offline
    }
    setOrdered(true);
    onClear();
    onNotify(L('Order Confirmed! Thank you for shopping with Kaafiye.', 'Dalabkaaga waa la xaqiijiyay! Mahadsanid.'));
  }

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={L('Express Secure Checkout', 'Lacag-bixin Ammaan ah')}
        title={L('Shopping', 'Dambiisha')}
        highlight={L('Cart & Checkout', '& Dalabka')}
        typewriterPhrases={[
          L('Pay with EVC Plus, ZAAD & SAHAL.', 'Ku bixi EVC Plus, ZAAD & SAHAL.'),
          L('Use KAAFIYE10 for 10% OFF.', 'Isticmaal KAAFIYE10 (10% OFF).'),
          L('Same-Day Courier Delivery.', 'Keenis Degdeg ah Isla Maalintaas.')
        ]}
        description={L(
          'Review your items, apply your VIP promo code, and complete your order in seconds.',
          'Hubi alaabtaada, geli koodhka dhimista, oo dhammaystir dalabkaaga ilbiriqsiyo gudahood.'
        )}
        badges={[L('🔒 Secure Order', '🔒 Dalab Ammaan ah'), L('🎁 Code: KAAFIYE10', '🎁 Koodh: KAAFIYE10'), L('🚚 Express Shipping', '🚚 Keenis Degdeg ah')]}
        image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
        floatingTop={`🛒 ${items.reduce((s, i) => s + i.qty, 0)} Items`}
        floatingBottom={`💰 Total: $${total}`}
        cardTitle={L('Express Checkout', 'Dalab Degdeg ah')}
        cardSubtitle="EVC · ZAAD · SAHAL · CARD"
        accentTag="10% OFF: KAAFIYE10"
      />

      <section className="w sec">
        {ordered ? (
          <div className="glass-box" style={{ textAlign: 'center', padding: 48 }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>
            <h2 style={{ marginBottom: 10 }}>{L('Order Confirmed!', 'Dalabka Waa La Gudbiyay!')}</h2>
            <p style={{ color: 'var(--mut)', marginBottom: 22 }}>
              {L('Our team will contact you shortly for delivery.', 'Kooxdayadu waxay kula soo xiriiri doontaa dhowaan.')}
            </p>
            <button className="btn" onClick={() => setPage('shop')}>
              {L('Continue Shopping', 'Sii wad Dukaameysiga')}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="glass-box" style={{ textAlign: 'center', padding: 48 }}>
            <h2 style={{ marginBottom: 10 }}>{L('Your cart is empty', 'Dambiishu waa maran tahay')}</h2>
            <button className="btn" onClick={() => setPage('shop')}>
              {L('Browse Electronics', 'Booqo Dukaanka')}
            </button>
          </div>
        ) : (
          <div className="two-col">
            <div className="glass-box" style={{ display: 'grid', gap: 14 }}>
              <h3>{L('Items in Cart', 'Alaabta Dambiisha')}</h3>
              {items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    paddingBottom: 14,
                    borderBottom: '1px solid var(--line)'
                  }}
                >
                  <img
                    src={product.image_url}
                    alt={product.name}
                    style={{ width: 68, height: 68, borderRadius: 14, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <strong>{product.name}</strong>
                    <div style={{ fontSize: 13, color: 'var(--mut)' }}>${product.price} × {qty}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button className="icon-pill" onClick={() => onUpdateQty(product.id, qty - 1)}>-</button>
                    <b>{qty}</b>
                    <button className="icon-pill" onClick={() => onUpdateQty(product.id, qty + 1)}>+</button>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <input
                  placeholder={L('Promo code (try KAAFIYE10)', 'Koodhka dhimista (KAAFIYE10)')}
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <button type="button" className="btn dark" onClick={applyPromo}>
                  {L('Apply', 'Adeegso')}
                </button>
              </div>
            </div>

            <form className="glass-box" onSubmit={handleCheckout} style={{ display: 'grid', gap: 12 }}>
              <h3>{L('Delivery & Payment', 'Keenista & Lacag-bixinta')}</h3>
              <input
                required
                placeholder={L('Full name', 'Magacaaga oo buuxa')}
                value={customer.customer_name}
                onChange={(e) => setCustomer({ ...customer, customer_name: e.target.value })}
              />
              <input
                required
                placeholder={L('Phone number', 'Lambarka telefoonka')}
                value={customer.customer_phone}
                onChange={(e) => setCustomer({ ...customer, customer_phone: e.target.value })}
              />
              <select
                value={customer.customer_city}
                onChange={(e) => setCustomer({ ...customer, customer_city: e.target.value })}
              >
                <option value="Mogadishu">Mogadishu</option>
                <option value="Hargeisa">Hargeisa</option>
                <option value="Bosaso">Bosaso</option>
                <option value="Garowe">Garowe</option>
              </select>
              <select
                value={customer.payment_method}
                onChange={(e) => setCustomer({ ...customer, payment_method: e.target.value })}
              >
                <option value="EVC Plus">EVC Plus</option>
                <option value="ZAAD">ZAAD</option>
                <option value="SAHAL">SAHAL</option>
                <option value="Card">Visa / Mastercard</option>
                <option value="Cash on Delivery">{L('Cash on Delivery', 'Lacagta Markaad Hesho')}</option>
              </select>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, display: 'grid', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{L('Subtotal', 'Wadar hore')}</span>
                  <b>${subtotal}</b>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--r)' }}>
                    <span>{L('Promo (KAAFIYE10)', 'Dhimis (10%)')}</span>
                    <b>-${discount}</b>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20 }}>
                  <b>{L('Total', 'Wadarta Guud')}</b>
                  <b className="price-now">${total}</b>
                </div>
              </div>

              <button className="btn" type="submit">
                {L('Confirm Order →', 'Xaqiiji Dalabka →')}
              </button>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
