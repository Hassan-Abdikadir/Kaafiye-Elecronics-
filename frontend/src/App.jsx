import { lazy, Suspense, useEffect, useState } from 'react';
import IntroSplash from './components/IntroSplash.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { SAMPLE_PRODUCTS } from './data/products.js';
import { fetchOrders, fetchProducts } from './services/api.js';

const Shop = lazy(() => import('./pages/Shop.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const TrackOrder = lazy(() => import('./pages/TrackOrder.jsx'));
const Admin = lazy(() => import('./pages/Admin.jsx'));
const QuickViewModal = lazy(() => import('./components/QuickViewModal.jsx'));
const CompareModal = lazy(() => import('./components/CompareModal.jsx'));

const CATEGORY_PAGES = new Set(['mobiles', 'laptops', 'home-tv', 'solar']);

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState('home');
  const [lang, setLang] = useState(() => loadStorage('kaafiye_lang', 'en'));
  const [theme, setTheme] = useState(() => loadStorage('kaafiye_theme', 'light'));
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [orders, setOrders] = useState(() => loadStorage('kaafiye_orders', []));
  const [cart, setCart] = useState(() => loadStorage('kaafiye_cart', {}));
  const [wishlist, setWishlist] = useState(() => loadStorage('kaafiye_wish', []));
  const [onlyWishedNav, setOnlyWishedNav] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('kaafiye_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('kaafiye_lang', JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('kaafiye_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kaafiye_wish', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('kaafiye_orders', JSON.stringify(orders));
  }, [orders]);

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

    fetchOrders()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setOrders(res.data);
        }
      })
      .catch(() => {});
  }, []);

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  }

  function navigate(targetPage, options = {}) {
    setOnlyWishedNav(Boolean(options.onlyWished));
    setPage(targetPage);
  }

  function addToCart(product, qty = 1) {
    const amount = Math.max(1, Number(qty) || 1);
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + amount }));
    notify(
      lang === 'en'
        ? `Added ${amount > 1 ? `${amount}× ` : ''}"${product.name}" to cart`
        : `${amount > 1 ? `${amount}× ` : ''}"${product.name}" waxaa lagu daray dambiisha`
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
    setWishlist((prev) => {
      const exists = prev.includes(id);
      notify(
        exists
          ? (lang === 'en' ? 'Removed from Wishlist' : 'Waa laga saaray Wishlist')
          : (lang === 'en' ? 'Saved to Wishlist ❤️' : 'Waa lagu daray Wishlist ❤️')
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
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
        setPage={(target, opts) => navigate(target, opts)}
        lang={lang}
        toggleLang={() => setLang((l) => (l === 'en' ? 'so' : 'en'))}
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />

      <main>
        <Suspense fallback={<div className="w sec" style={{ textAlign: 'center' }}>Loading...</div>}>
          {page === 'home' && (
            <Home
              lang={lang}
              products={products}
              onAdd={addToCart}
              onQuickView={setQuickProduct}
              wishlist={wishlist}
              onToggleWish={toggleWish}
              setPage={(target) => navigate(target)}
            />
          )}
          {page === 'shop' && (
            <Shop
              lang={lang}
              products={products}
              initialOnlyWished={onlyWishedNav}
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
          {page === 'about' && <About lang={lang} setPage={(target) => navigate(target)} />}
          {page === 'contact' && <Contact lang={lang} onNotify={notify} />}
          {page === 'cart' && (
            <Cart
              lang={lang}
              cart={cart}
              products={products}
              onAdd={addToCart}
              onUpdateQty={updateQty}
              onClear={() => setCart({})}
              onOrderCreated={(newOrder) => setOrders((prev) => [newOrder, ...prev])}
              onNotify={notify}
              setPage={(target) => navigate(target)}
            />
          )}
          {page === 'track' && <TrackOrder lang={lang} orders={orders} />}
          {page === 'admin' && (
            <Admin
              lang={lang}
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              onNotify={notify}
            />
          )}
        </Suspense>
      </main>

      <Footer lang={lang} setPage={(target) => navigate(target)} onNotify={notify} />

      <Suspense fallback={null}>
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
      </Suspense>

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
