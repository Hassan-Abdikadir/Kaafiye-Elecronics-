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

          <div className="nav-action-dock">
            {/* Language Switcher */}
            <button
              className="action-btn-3d"
              onClick={toggleLang}
              data-tip={L('Switch to Somali', 'U beddel English')}
              aria-label="Switch Language"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="action-label">{lang === 'en' ? 'EN' : 'SO'}</span>
            </button>

            {/* Theme Switcher */}
            <button
              className="action-btn-3d"
              onClick={toggleTheme}
              data-tip={theme === 'light' ? L('Dark Mode', 'Muuqaal Madow') : L('Light Mode', 'Muuqaal Cad')}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>

            {/* Wishlist */}
            <button
              className={`action-btn-3d ${wishlistCount > 0 ? 'has-wish' : ''}`}
              onClick={() => {
                setPage('shop', { onlyWished: wishlistCount > 0 });
                setMenuOpen(false);
              }}
              data-tip={L('Saved Items', 'Alaabta La Jeclaaday')}
              aria-label="Wishlist"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill={wishlistCount > 0 ? '#e10600' : 'none'} stroke={wishlistCount > 0 ? '#e10600' : 'currentColor'} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
            </button>

            {/* Cart CTA */}
            <button
              className="cart-btn-3d"
              onClick={() => handleNav('cart')}
              data-tip={L('Open Cart', 'Fur Dambiisha')}
              aria-label="Shopping Cart"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="cart-label">{L('Cart', 'Dambiil')}</span>
              <span className="cart-count-pill">{cartCount}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="action-btn-3d burger-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </header>
      </div>
    </>
  );
}
