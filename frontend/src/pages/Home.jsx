import { useEffect, useState } from 'react';
import Typewriter from '../components/Typewriter.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES } from '../data/products.js';

export default function Home({
  lang,
  products,
  onAdd,
  onQuickView,
  wishlist,
  onToggleWish,
  setPage
}) {
  const L = (en, so) => (lang === 'en' ? en : so);
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 5 * 3600));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const phrases =
    lang === 'en'
      ? [
          'Next-Gen 5G Smartphones.',
          'Pro Business & Gaming Laptops.',
          'Clean 24/7 Home Solar Power.',
          '4K Smart TVs & Smart Living.'
        ]
      : [
          'Telefoono 5G oo Casri ah.',
          'Laptops Shaqo & Gaming Xooggan.',
          'Tamarta Solar oo 24/7 Shaqeysa.',
          'TV-yo 4K & Qalabka Guriga.'
        ];

  const heroProduct = products[0];

  return (
    <div className="page-enter">
      {/* 3D Hero Section */}
      <section className="hero-3d">
        <div className="hero-shell">
          <div>
            <div className="hero-kicker">
              <span>⚡</span>
              <span>{L('Official Kaafiye Electronics Store', 'Dukaanka Rasmiga ah ee Kaafiye Electronics')}</span>
            </div>

            <h1>
              {L('Power Your World With', 'Ku Xooji Noloshaada')}{' '}
              <span className="gt">{L('Smart Tech', 'Tiknoolajiyad Casri ah')}</span>
            </h1>

            <Typewriter phrases={phrases} />

            <p className="hero-desc">
              {L(
                'Discover authentic smartphones, high-speed laptops, 4K TVs, and complete home solar systems backed by official warranty and same-day delivery.',
                'Hel telefoono asal ah, laptops xawaare sare leh, TV-yo 4K, iyo qalabka tamarta solar oo leh damaanad rasmi ah iyo keenis degdeg ah.'
              )}
            </p>

            <div className="hero-cta">
              <button className="btn" onClick={() => setPage('shop')}>
                {L('Shop All Electronics →', 'Dukaameyso Hadda →')}
              </button>
              <button className="btn outline" onClick={() => setPage('solar')}>
                {L('Explore Solar Kits ☀️', 'Eeg Qalabka Solar ☀️')}
              </button>
            </div>
          </div>

          {heroProduct && (
            <div className="hero-stage">
              <div className="hero-float-tag t1">🛡️ {L('2-Year Warranty', 'Damaanad 2 Sano')}</div>
              <div className="hero-float-tag t2">🔥 {L('Save up to 25%', 'Dhimis ilaa 25%')}</div>

              <div className="hero-showcase-card">
                <img src={heroProduct.image_url} alt={heroProduct.name} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>{heroProduct.brand}</div>
                    <div style={{ fontWeight: 800, fontSize: 17 }}>{heroProduct.name}</div>
                  </div>
                  <button
                    className="btn"
                    style={{ padding: '9px 16px', fontSize: 13 }}
                    onClick={() => onAdd(heroProduct)}
                  >
                    ${heroProduct.price} · {L('Buy', 'Iibso')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3D Categories */}
      <section className="w sec">
        <div className="sec-head">
          <h2>
            {L('Browse by', 'Dooro')} <span className="gt">{L('Category', 'Qaybta')}</span>
          </h2>
          <button className="chip" onClick={() => setPage('shop')}>
            {L('View All →', 'Eeg Dhammaan →')}
          </button>
        </div>

        <div className="cat-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              className="cat-3d"
              onClick={() => setPage(cat.slug === 'other' ? 'shop' : cat.slug)}
            >
              <img className="cat-3d-img" src={cat.image} alt={cat.en} loading="lazy" />
              <div style={{ fontWeight: 800, fontSize: 16 }}>
                {lang === 'en' ? cat.en : cat.so}
              </div>
              <small style={{ opacity: 0.75, fontSize: 12.5 }}>
                {lang === 'en' ? cat.desc_en : cat.desc_so}
              </small>
            </button>
          ))}
        </div>
      </section>

      {/* Live Flash Deal Banner */}
      <section className="w" style={{ paddingBottom: 16 }}>
        <div className="deal-band">
          <div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 900, marginBottom: 6 }}>
              ⚡ {L('Flash Sale Ends Soon', 'Qiimo-dhimista Maanta Way Dhammaanaysaa')}
            </h2>
            <p style={{ opacity: 0.9 }}>
              {L(
                'Use promo code KAAFIYE10 at checkout for an extra 10% OFF.',
                'Isticmaal koodhka KAAFIYE10 marka aad dalbanayso si aad u hesho 10% dhimis dheeraad ah.'
              )}
            </p>
          </div>

          <div className="countdown">
            <div className="countdown-box"><b>{hrs}</b>{L('HRS', 'SAAC')}</div>
            <div className="countdown-box"><b>{mins}</b>{L('MIN', 'DAQ')}</div>
            <div className="countdown-box"><b>{secs}</b>{L('SEC', 'ILB')}</div>
          </div>
        </div>
      </section>

      {/* Best Selling 3D Products */}
      <section className="w sec">
        <div className="sec-head">
          <h2>
            {L('Best Selling', 'Alaabta Ugu')} <span className="gt">{L('Electronics', 'Iibka Badan')}</span>
          </h2>
          <button className="btn dark" onClick={() => setPage('shop')}>
            {L('All 13+ Products', 'Dhammaan Alaabta')}
          </button>
        </div>

        <div className="prod-grid">
          {products.slice(0, 8).map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={onAdd}
              onQuickView={onQuickView}
              isWished={wishlist.includes(p.id)}
              onToggleWish={onToggleWish}
              lang={lang}
            />
          ))}
        </div>
      </section>

      {/* Trust Stats */}
      <section className="stats-band">
        <div className="w stats-grid">
          <div>
            <b className="gt">10K+</b>
            <span>{L('Happy Customers', 'Macaamiil Ku Qanacsan')}</span>
          </div>
          <div>
            <b className="gt">24h</b>
            <span>{L('Express Delivery', 'Keenis Degdeg ah')}</span>
          </div>
          <div>
            <b className="gt">5 Yrs</b>
            <span>{L('Solar Warranty', 'Damaanadda Solar-ka')}</span>
          </div>
          <div>
            <b className="gt">100%</b>
            <span>{L('Genuine Products', 'Alaab Asal ah')}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
