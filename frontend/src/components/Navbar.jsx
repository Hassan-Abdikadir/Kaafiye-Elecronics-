import { NAV_ITEMS } from '../data/products.js';

export default function Navbar({
  page,
  setPage,
  lang,
  toggleLang,
  theme,
  toggleTheme,
  cartCount
}) {
  const L = (en, so) => (lang === 'en' ? en : so);

  const marqueeItems = [
    L('⚡ Flash Deals: Up to 25% OFF on Smartphones & Laptops', '⚡ Qiimo-dhimis Degdeg ah: Ilaa 25% OFF Mobiles & Laptops'),
    L('☀️ Complete Home Solar Kits with 5-Year Warranty', '☀️ Qalabka Tamarta Solar oo leh Damaanad 5 Sano ah'),
    L('🚚 Same-Day Express Delivery Available', '🚚 Keenis Degdeg ah isla Maalintaas'),
    L('🎁 Use Code KAAFIYE10 for Extra 10% OFF at Checkout', '🎁 Isticmaal Koodhka KAAFIYE10 si aad u hesho 10% OFF')
  ];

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
          <button className="brand-btn" onClick={() => setPage('home')}>
            <img className="brand-logo" src="/kaafiye-logo.jpg" alt="Kaafiye Electronics" />
            <div>
              <div className="brand-title">
                KAAFIY<em>E</em>
              </div>
              <small className="brand-sub">ELECTRONICS</small>
            </div>
          </button>

          <nav className="nav-menu" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? 'on' : ''}`}
                onClick={() => setPage(item.id)}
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

            {/* Admin Login Button */}
            <button
              className={`action-btn-3d admin-btn-3d ${page === 'admin' ? 'active-admin' : ''}`}
              onClick={() => setPage('admin')}
              data-tip={L('Admin Login', 'Galitaanka Maamulka')}
              aria-label="Admin Login"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <circle cx="12" cy="10" r="2.5" />
                <path d="M8.5 16.5a4.5 4.5 0 0 1 7 0" />
              </svg>
              <span className="action-label">{L('Admin', 'Maamul')}</span>
            </button>

            {/* Cart CTA */}
            <button
              className="cart-btn-3d"
              onClick={() => setPage('cart')}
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
          </div>
        </header>
      </div>
    </>
  );
}
