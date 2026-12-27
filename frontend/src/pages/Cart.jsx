import { useState } from 'react';
import { buildWhatsAppOrderUrl, submitOrder } from '../services/api.js';
import PageHero3D from '../components/PageHero3D.jsx';

const PAYMENT_METHODS = ['EVC Plus', 'ZAAD', 'SAHAL', 'Visa / MC', 'Cash on Delivery'];

export default function Cart({ lang, cart, products, onAdd, onUpdateQty, onClear, onOrderCreated, onNotify, setPage }) {
  const [customer, setCustomer] = useState({
    customer_name: '',
    customer_phone: '',
    customer_city: 'Hargeisa',
    payment_method: 'ZAAD'
  });
  const [promo, setPromo] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderId, setOrderId] = useState('');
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
  const freeShippingProgress = Math.min(100, Math.round((subtotal / 200) * 100));

  const upsellProducts = products.filter((p) => p.category_slug === 'other' && !cart[p.id]).slice(0, 3);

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
    const generatedCode = `KF-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: generatedCode,
      order_code: generatedCode,
      ...customer,
      promo_code: discountApplied ? 'KAAFIYE10' : '',
      total_amount: total,
      status: 'pending',
      created_at: new Date().toISOString(),
      items: items.map(({ product, qty }) => ({
        product_id: product.id,
        name: product.name,
        quantity: qty,
        unit_price: product.price
      }))
    };

    try {
      await submitOrder(newOrder);
    } catch {
      // Demo fallback when backend is offline
    }
    if (onOrderCreated) onOrderCreated(newOrder);
    setOrderId(generatedCode);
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
          L('Free Express Delivery Over $200.', 'Keenis Bilaash ah Wixii Ka Badan $200.')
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
        {/* 3-Step Visual Stepper */}
        <div className="stepper">
          <div className={`step-pill ${!orderId ? 'active' : ''}`}>
            <span>01</span> {L('Cart Review', 'Hubinta Dambiisha')}
          </div>
          <div className={`step-pill ${items.length > 0 && !orderId ? 'active' : ''}`}>
            <span>02</span> {L('Delivery & Payment', 'Keenista & Lacagta')}
          </div>
          <div className={`step-pill ${orderId ? 'active' : ''}`}>
            <span>03</span> {L('Order Confirmed', 'Dalabka La Xaqiijiyay')}
          </div>
        </div>

        {orderId ? (
          <div className="pillar-3d" style={{ textAlign: 'center', padding: 48, maxWidth: 620, margin: '0 auto' }}>
            <div style={{ fontSize: 54, marginBottom: 12 }}>✅</div>
            <h2 style={{ marginBottom: 8 }}>{L('Order Confirmed!', 'Dalabka Waa La Gudbiyay!')}</h2>
            <p style={{ color: 'var(--r)', fontWeight: 900, fontSize: 18, marginBottom: 10 }}>
              {L('Order ID', 'Lambarka Dalabka')}: #{orderId}
            </p>
            <p style={{ color: 'var(--mut)', marginBottom: 24 }}>
              {L('Our courier team will call you shortly to confirm delivery.', 'Kooxdayada keenista ayaa dhowaan kula soo xiriiri doonta.')}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn" onClick={() => setPage('track')}>
                📦 {L('Track This Order', 'La Soco Dalabka')}
              </button>
              <button className="btn dark" onClick={() => setPage('shop')}>
                {L('Continue Shopping →', 'Sii wad Dukaameysiga →')}
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="glass-box" style={{ textAlign: 'center', padding: 48 }}>
            <h2 style={{ marginBottom: 10 }}>{L('Your cart is empty', 'Dambiishu waa maran tahay')}</h2>
            <button className="btn" onClick={() => setPage('shop')}>
              {L('Browse Electronics', 'Booqo Dukaanka')}
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress Bar */}
            <div className="glass-dock">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 14 }}>
                <span>
                  🚚 {subtotal >= 200
                    ? L('Unlocked: FREE Same-Day Express Delivery!', 'Waad heshay: Keenis Bilaash ah!')
                    : L(`Add $${200 - subtotal} more for FREE Express Delivery`, `Ku dar $${200 - subtotal} si aad u hesho Keenis Bilaash ah`)}
                </span>
                <span>{freeShippingProgress}%</span>
              </div>
              <div className="shipping-bar-bg">
                <div className="shipping-bar-fill" style={{ width: `${freeShippingProgress}%` }} />
              </div>
            </div>

            <div className="two-col" style={{ marginBottom: 36 }}>
              <div className="glass-box" style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3>{L('Items in Cart', 'Alaabta Dambiisha')}</h3>
                  <button
                    type="button"
                    className="chip"
                    style={{ padding: '6px 12px', fontSize: 12 }}
                    onClick={onClear}
                  >
                    {L('Clear Cart', 'Faaruqi')}
                  </button>
                </div>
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

              <form className="glass-box" onSubmit={handleCheckout} style={{ display: 'grid', gap: 14 }}>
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
                  <option value="Hargeisa">Hargeisa — Hadhwanaag Mall (HQ)</option>
                  <option value="Burco">Burco</option>
                  <option value="Berbera">Berbera</option>
                  <option value="Borama">Borama</option>
                </select>

                <div>
                  <small style={{ fontWeight: 800, display: 'block', marginBottom: 8 }}>
                    {L('Select Payment Method', 'Dooro Habka Lacag-bixinta')}
                  </small>
                  <div className="pay-method-grid">
                    {PAYMENT_METHODS.map((pm) => (
                      <button
                        type="button"
                        key={pm}
                        className={`pay-method-card ${customer.payment_method === pm ? 'on' : ''}`}
                        onClick={() => setCustomer({ ...customer, payment_method: pm })}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>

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
                <a
                  className="btn whatsapp-btn"
                  href={buildWhatsAppOrderUrl({
                    items,
                    total,
                    customer,
                    promoApplied: discountApplied
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 {L('Order Directly via WhatsApp', 'Si Toos ah WhatsApp Ugu Dalbo')}
                </a>
              </form>
            </div>

            {/* Frequently Bought Together Upsell */}
            {upsellProducts.length > 0 && (
              <div>
                <h3 style={{ marginBottom: 14 }}>
                  ⚡ {L('Frequently Bought Together', 'Alaabta Inta Badan La Raaciyo')}
                </h3>
                <div className="timeline-grid">
                  {upsellProducts.map((p) => (
                    <div key={p.id} className="pillar-3d" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
                      <img src={p.image_url} alt={p.name} style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <strong style={{ fontSize: 14 }}>{p.name}</strong>
                        <div className="price-now" style={{ fontSize: 16 }}>${p.price}</div>
                      </div>
                      <button className="add-btn" onClick={() => onAdd(p)}>+</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
