import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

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

  function addToCart(product) {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  }

  function updateQty(id, qty) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        lang={lang}
        toggleLang={() => setLang((l) => (l === 'en' ? 'so' : 'en'))}
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        cartCount={cartCount}
      />

      <main>
        {page === 'home' && <Home lang={lang} products={products} onAdd={addToCart} setPage={setPage} />}
        {page === 'shop' && <Shop lang={lang} products={products} onAdd={addToCart} />}
        {CATEGORY_PAGES.has(page) && (
          <Shop lang={lang} products={products} initialCategory={page} onAdd={addToCart} />
        )}
        {page === 'about' && <About lang={lang} />}
        {page === 'contact' && <Contact lang={lang} />}
        {page === 'cart' && (
          <Cart
            lang={lang}
            cart={cart}
            products={products}
            onUpdateQty={updateQty}
            onClear={() => setCart({})}
          />
        )}
      </main>

      <Footer lang={lang} setPage={setPage} />
    </div>
  );
}
