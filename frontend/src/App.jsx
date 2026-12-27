import { useEffect, useState } from 'react';
import IntroSplash from './components/IntroSplash.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import QuickViewModal from './components/QuickViewModal.jsx';
import CompareModal from './components/CompareModal.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Cart from './pages/Cart.jsx';
import { SAMPLE_PRODUCTS } from './data/products.js';
import { fetchProducts } from './services/api.js';

const CATEGORY_PAGES = new Set(['mobiles', 'laptops', 'home-tv', 'solar']);

export default function App() {
  const [page, setPage] = useState('home');
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  useEffect(() => {
    fetchProducts()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setProducts(res.data);
        }
      })
      .catch(() => {
        // Fallback to SAMPLE_PRODUCTS when backend is offline
      });
  }, []);

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  }

  function addToCart(product) {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    notify(
      lang === 'en'
        ? `Added "${product.name}" to cart`
        : `"${product.name}" waxaa lagu daray dambiisha`
    );
  }

  function updateQty(id, qty) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  function toggleWish(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleCompare(id) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        notify(lang === 'en' ? 'You can compare up to 3 items' : 'Waxaad isbarbardhigi kartaa ilaa 3 alaab');
        return prev;
      }
      return [...prev, id];
    });
  }

  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const compareItems = products.filter((p) => compareIds.includes(p.id));

  return (
    <div>
      <IntroSplash />

      <Navbar
        page={page}
        setPage={setPage}
        lang={lang}
        toggleLang={() => setLang((l) => (l === 'en' ? 'so' : 'en'))}
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />

      <main>
        {page === 'home' && (
          <Home
            lang={lang}
            products={products}
            onAdd={addToCart}
            onQuickView={setQuickProduct}
            wishlist={wishlist}
            onToggleWish={toggleWish}
            setPage={setPage}
          />
        )}
        {page === 'shop' && (
          <Shop
            lang={lang}
            products={products}
            onAdd={addToCart}
            onQuickView={setQuickProduct}
            wishlist={wishlist}
            onToggleWish={toggleWish}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}
        {CATEGORY_PAGES.has(page) && (
          <Shop
            lang={lang}
            products={products}
            initialCategory={page}
            onAdd={addToCart}
            onQuickView={setQuickProduct}
            wishlist={wishlist}
            onToggleWish={toggleWish}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}
        {page === 'about' && <About lang={lang} setPage={setPage} />}
        {page === 'contact' && <Contact lang={lang} onNotify={notify} />}
        {page === 'cart' && (
          <Cart
            lang={lang}
            cart={cart}
            products={products}
            onAdd={addToCart}
            onUpdateQty={updateQty}
            onClear={() => setCart({})}
            onNotify={notify}
            setPage={setPage}
          />
        )}
      </main>

      <Footer lang={lang} setPage={setPage} onNotify={notify} />

      <QuickViewModal
        product={quickProduct}
        onClose={() => setQuickProduct(null)}
        onAdd={addToCart}
        lang={lang}
      />

      {showCompare && (
        <CompareModal
          items={compareItems}
          onClose={() => setShowCompare(false)}
          onAdd={addToCart}
          lang={lang}
        />
      )}

      {compareIds.length > 0 && (
        <div className="compare-dock">
          <span>⚖️ {compareIds.length}/3</span>
          <button className="btn" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => setShowCompare(true)}>
            {lang === 'en' ? 'Compare Now' : 'Isbarbardhig'}
          </button>
          <button onClick={() => setCompareIds([])} style={{ opacity: 0.75, fontWeight: 800 }}>
            ✕
          </button>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
