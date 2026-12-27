import { BUSINESS_PHONE, WHATSAPP_NUMBER } from '../services/api.js';

export default function Footer({ lang, setPage, onNotify }) {
  const L = (en, so) => (lang === 'en' ? en : so);

  function handleSubscribe(e) {
    e.preventDefault();
    e.target.reset();
    onNotify(L('Subscribed to Kaafiye VIP Deals!', 'Waad ku biirtay Ogeysiisyada Qiimo-dhimista!'));
  }

  return (
    <footer className="site-footer">
      <div className="w footer-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <img
              src="/kaafiye-logo.jpg"
              alt="Kaafiye Logo"
              style={{ width: 48, height: 48, borderRadius: 12, background: '#fff', padding: 3 }}
            />
            <div>
              <h4 style={{ marginBottom: 2 }}>KAAFIYE ELECTRONICS</h4>
              <small style={{ color: '#ff5a36', fontWeight: 700 }}>NEXT-GEN TECH & SOLAR</small>
            </div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6 }}>
            {L(
              'Genuine smartphones, laptops, 4K TVs, and complete solar systems with official warranty and express delivery.',
              'Telefoono asal ah, laptops, TV-yo 4K, iyo qalabka tamarta solar oo leh damaanad rasmi ah iyo keenis degdeg ah.'
            )}
          </p>
          <div className="pay-badges">
            <span className="pay-badge">EVC Plus</span>
            <span className="pay-badge">ZAAD</span>
            <span className="pay-badge">SAHAL</span>
            <span className="pay-badge">VISA / MC</span>
            <span className="pay-badge">{L('Cash on Delivery', 'Lacagta Markaad Hesho')}</span>
          </div>
        </div>

        <div>
          <h4>{L('Categories', 'Qaybaha')}</h4>
          <button className="footer-link" onClick={() => setPage('mobiles')}>Mobiles</button>
          <button className="footer-link" onClick={() => setPage('laptops')}>Laptops</button>
          <button className="footer-link" onClick={() => setPage('home-tv')}>{L('TV & Home', 'TV & Guri')}</button>
          <button className="footer-link" onClick={() => setPage('solar')}>Solar Systems</button>
        </div>

        <div>
          <h4>{L('Company', 'Shirkadda')}</h4>
          <button className="footer-link" onClick={() => setPage('home')}>{L('Home', 'Hoyga')}</button>
          <button className="footer-link" onClick={() => setPage('shop')}>{L('Shop All', 'Dukaanka')}</button>
          <button className="footer-link" onClick={() => setPage('track')}>{L('Track Order', 'La Soco Dalabka')}</button>
          <button className="footer-link" onClick={() => setPage('about')}>{L('About Us', 'Nagu saabsan')}</button>
          <button className="footer-link" onClick={() => setPage('contact')}>{L('Contact Us', 'Nala soo xiriir')}</button>
          <button className="footer-link" onClick={() => setPage('admin')}>🔐 {L('Admin Dashboard', 'Maamulka')}</button>
        </div>

        <div>
          <h4>{L('VIP Price Alerts', 'Ogeysiiska Qiimaha')}</h4>
          <p style={{ fontSize: 13.5, marginBottom: 12 }}>
            {L('Get weekly flash deals & solar offers.', 'Hel qiimo-dhimista toddobaadlaha ah.')}
          </p>
          <form onSubmit={handleSubscribe} style={{ display: 'grid', gap: 8 }}>
            <input type="email" required placeholder="you@example.com" />
            <button type="submit" className="btn" style={{ padding: '10px 18px' }}>
              {L('Subscribe', 'Isdiiwaangeli')}
            </button>
          </form>
        </div>
      </div>

      <div
        className="w"
        style={{
          marginTop: 40,
          paddingTop: 20,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: 13
        }}
      >
        <span>© {new Date().getFullYear()} Kaafiye Electronics · Hadhwanaag Mall, Hargeisa, Somaliland.</span>
        <span>
          📞 <a href={`tel:${BUSINESS_PHONE.replace(/\s+/g, '')}`}>{BUSINESS_PHONE}</a> ·{' '}
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" style={{ color: '#22c55e', fontWeight: 700 }}>
            💬 WhatsApp
          </a>
        </span>
      </div>
    </footer>
  );
}
