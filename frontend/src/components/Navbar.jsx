import { useState } from 'react';
import { NAV_ITEMS } from '../data/products.js';

export default function Navbar({
  page,
  setPage,
  lang,
  toggleLang,
  theme,
  toggleTheme,
  cartCount,
  wishlistCount
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const L = (en, so) => (lang === 'en' ? en : so);

  const marqueeItems = [
    L('⚡ Flash Deals: Up to 25% OFF on Smartphones & Laptops', '⚡ Qiimo-dhimis Degdeg ah: Ilaa 25% OFF Mobiles & Laptops'),
    L('☀️ Complete Home Solar Kits with 5-Year Warranty', '☀️ Qalabka Tamarta Solar oo leh Damaanad 5 Sano ah'),
    L('🚚 Same-Day Express Delivery Available', '🚚 Keenis Degdeg ah isla Maalintaas'),
    L('🎁 Use Code KAAFIYE10 for Extra 10% OFF at Checkout', '🎁 Isticmaal Koodhka KAAFIYE10 si aad u hesho 10% OFF')
  ];

  function handleNav(id) {
    setPage(id);
    setMenuOpen(false);
  }

  return (
    <>
      <div className="top-marquee">
        <div className="top-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>

      <div className="nav-wrap">
        <header className="nav-pill">
          <button className="brand-btn" onClick={() => handleNav('home')}>
            <img className="brand-logo" src="/kaafiye-logo.jpg" alt="Kaafiye Electronics" />
            <div>
              <div className="brand-title">
                KAAFIY<em>E</em>
              </div>
              <small className="brand-sub">ELECTRONICS</small>
            </div>
          </button>

          <nav className={`nav-menu ${menuOpen ? 'open' : ''}`} aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? 'on' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                {lang === 'en' ? item.en : item.so}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="icon-pill" onClick={toggleLang} title="Switch Language">
              {lang === 'en' ? 'SO' : 'EN'}
            </button>
            <button className="icon-pill" onClick={toggleTheme} title="Toggle Theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button
              className="icon-pill"
              onClick={() => handleNav('shop')}
              title={L('Wishlist', 'Kuwa la jeclaaday')}
            >
              ❤️
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>
            <button
              className="icon-pill dark-pill"
              onClick={() => handleNav('cart')}
              title={L('Shopping Cart', 'Dambiisha Iibka')}
            >
              🛒
              <span className="badge-count">{cartCount}</span>
            </button>
            <button
              className="icon-pill burger-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </header>
      </div>
    </>
  );
}
