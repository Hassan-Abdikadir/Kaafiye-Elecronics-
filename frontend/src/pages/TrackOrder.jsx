import { useState } from 'react';
import PageHero3D from '../components/PageHero3D.jsx';
import { trackOrderByCode } from '../services/api.js';

const STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];

export default function TrackOrder({ lang, orders = [] }) {
  const [code, setCode] = useState(orders[0]?.order_code || '');
  const [result, setResult] = useState(orders[0] || null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const L = (en, so) => (lang === 'en' ? en : so);

  async function handleTrack(e) {
    e?.preventDefault();
    const clean = code.replace('#', '').trim().toUpperCase();
    if (!clean) return;
    setError('');
    setLoading(true);

    const localMatch = orders.find(
      (o) => String(o.order_code || o.id).replace('#', '').toUpperCase() === clean
    );
    if (localMatch) {
      setResult(localMatch);
      setLoading(false);
      return;
    }

    try {
      const res = await trackOrderByCode(clean);
      setResult(res.data);
    } catch {
      setResult(null);
      setError(L('Order not found. Check your Order ID (e.g. KF-123456).', 'Dalabka lama helin. Hubi lambarka (tusaale: KF-123456).'));
    } finally {
      setLoading(false);
    }
  }

  const stepIndex = result ? Math.max(0, STEPS.indexOf(result.status)) : -1;

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={L('Live Order Status', 'La Socodka Dalabka Tooska ah')}
        title={L('Track Your', 'La Soco')}
        highlight={L('Order', 'Dalabkaaga')}
        typewriterPhrases={[
          L('Real-Time Courier Updates.', 'Warbixinta Keenista Tooska ah.'),
          L('Enter Your #KF-XXXXXX Code.', 'Geli Lambarka #KF-XXXXXX.'),
          L('Fast & Transparent Delivery.', 'Keenis Degdeg ah oo La Hubo.')
        ]}
        description={L(
          'Enter your Kaafiye Order ID to check real-time preparation, dispatch, and delivery status.',
          'Geli lambarka dalabkaaga si aad u aragto halka uu marayo diyaarinta iyo keenista.'
        )}
        badges={[L('📦 Live Status', '📦 Xaaladda Tooska ah'), L('🚚 Same-Day Courier', '🚚 Keenis Degdeg ah'), L('🛡️ Verified Delivery', '🛡️ Keenis La Hubo')]}
        image="https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80"
        floatingTop="📦 #KF-Tracking"
        floatingBottom="⚡ Live Updates"
        cardTitle={L('Kaafiye Express', 'Keenista Kaafiye')}
        cardSubtitle={L('Order Radar', 'Raadraaca Dalabka')}
        accentTag="24/7 Tracking"
      />

      <section className="w sec" style={{ maxWidth: 860 }}>
        <form className="glass-dock" onSubmit={handleTrack} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input
            required
            placeholder={L('Enter Order ID (e.g. KF-123456)', 'Geli Lambarka Dalabka (tusaale: KF-123456)')}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ flex: 1, minWidth: 220 }}
          />
          <button className="btn" type="submit" disabled={loading}>
            {loading ? L('Searching...', 'Raadinaya...') : L('Track Order →', 'Raadi Dalabka →')}
          </button>
        </form>

        {orders.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
            <small style={{ color: 'var(--mut)', fontWeight: 700, alignSelf: 'center' }}>
              {L('Recent:', 'Dalabaadkii dhawaa:')}
            </small>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.order_code || o.id}
                className="chip"
                onClick={() => {
                  setCode(o.order_code || o.id);
                  setResult(o);
                  setError('');
                }}
              >
                #{o.order_code || o.id}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="glass-box" style={{ textAlign: 'center', color: 'var(--r)', fontWeight: 800 }}>
            {error}
          </div>
        )}

        {result && (
          <div className="pillar-3d" style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
              <div>
                <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('ORDER ID', 'LAMBARKA DALABKA')}</small>
                <h2 style={{ margin: 0 }}>#{result.order_code || result.id}</h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <small style={{ color: 'var(--mut)', fontWeight: 700 }}>{L('TOTAL AMOUNT', 'WADARTA')}</small>
                <div className="price-now" style={{ fontSize: 26 }}>${result.total_amount}</div>
              </div>
            </div>

            {result.status === 'cancelled' ? (
              <div className="glass-box" style={{ textAlign: 'center', color: 'var(--r)', fontWeight: 800, marginBottom: 20 }}>
                ❌ {L('This order was cancelled.', 'Dalabkan waa la joojiyay.')}
              </div>
            ) : (
              <div className="stepper" style={{ marginBottom: 26 }}>
                {[
                  ['pending', L('Pending', 'Sugitaan')],
                  ['confirmed', L('Confirmed', 'La Xaqiijiyay')],
                  ['shipped', L('Shipped', 'Waa La Diray')],
                  ['delivered', L('Delivered', 'La Guddoonsiiyay')]
                ].map(([key, label], idx) => (
                  <div key={key} className={`step-pill ${idx <= stepIndex ? 'active' : ''}`}>
                    <span>0{idx + 1}</span> {label}
                  </div>
                ))}
              </div>
            )}

            <div className="timeline-grid">
              <div className="glass-box" style={{ padding: 16 }}>
                <small style={{ color: 'var(--mut)', fontWeight: 700 }}>{L('CUSTOMER', 'MACMIILKA')}</small>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{result.customer_name}</div>
                <div style={{ fontSize: 13.5, color: 'var(--mut)' }}>{result.customer_phone} · {result.customer_city}</div>
              </div>
              <div className="glass-box" style={{ padding: 16 }}>
                <small style={{ color: 'var(--mut)', fontWeight: 700 }}>{L('PAYMENT', 'LACAG-BIXINTA')}</small>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{result.payment_method || 'EVC Plus'}</div>
                <div style={{ fontSize: 13.5, color: 'var(--mut)' }}>{new Date(result.created_at).toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
