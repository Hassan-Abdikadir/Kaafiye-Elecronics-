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
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button onClick={() => setPage('home')} style={{ fontWeight: 900, fontSize: 18 }}>
          KAAFIYE <span style={{ color: 'var(--brand-red)' }}>ELECTRONICS</span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${page === item.id ? 'active' : ''}`}
              onClick={() => setPage(item.id)}
            >
              {lang === 'en' ? item.en : item.so}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="pill-btn" onClick={toggleLang}>
            {lang === 'en' ? 'SO' : 'EN'}
          </button>
          <button className="pill-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="pill-btn" onClick={() => setPage('cart')}>
            🛒 {cartCount}
          </button>
        </div>
      </div>
    </header>
  );
}
