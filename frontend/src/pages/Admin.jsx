import { useState } from 'react';
import {
  createProduct,
  deleteProduct,
  updateOrderStatus,
  updateProduct
} from '../services/api.js';

const ADMIN_EMAIL = 'kaafiye@gmail.com';
const ADMIN_PASS = '1122';

export default function Admin({
  lang,
  products,
  setProducts,
  orders,
  setOrders,
  onNotify
}) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('kaafiye_admin') === '1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [tab, setTab] = useState('products');

  const [newProd, setNewProd] = useState({
    name: '',
    category_slug: 'mobiles',
    brand: 'Kaafiye',
    price: '',
    old_price: '',
    specs: '',
    image_url: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState('');

  const L = (en, so) => (lang === 'en' ? en : so);

  function handleLogin(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASS) {
      sessionStorage.setItem('kaafiye_admin', '1');
      setAuthed(true);
      setLoginErr('');
      onNotify(L('Welcome back, Kaafiye Admin!', 'Ku soo dhawoow Maamulka Kaafiye!'));
    } else {
      setLoginErr(L('Invalid email or password.', 'Email-ka ama password-ku waa khalad.'));
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('kaafiye_admin');
    setAuthed(false);
  }

  async function handleAddProduct(e) {
    e.preventDefault();
    const payload = {
      ...newProd,
      price: Number(newProd.price),
      old_price: Number(newProd.old_price) || 0,
      image_url:
        newProd.image_url ||
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
    };

    let created = {
      ...payload,
      id: products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0) + 1,
      rating: 4.9,
      reviews: 1
    };

    try {
      const res = await createProduct(payload);
      if (res?.data) created = { ...created, ...res.data };
    } catch {
      // Local fallback when backend is offline
    }

    setProducts((prev) => [created, ...prev]);
    setNewProd({
      name: '',
      category_slug: 'mobiles',
      brand: 'Kaafiye',
      price: '',
      old_price: '',
      specs: '',
      image_url: ''
    });
    onNotify(L('Product added to catalog!', 'Alaabta cusub waa lagu daray!'));
  }

  async function handleSavePrice(id) {
    const priceNum = Number(editPrice);
    if (!priceNum || priceNum < 0) return;

    try {
      await updateProduct(id, { price: priceNum });
    } catch {
      // Local fallback
    }

    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price: priceNum } : p))
    );
    setEditingId(null);
    onNotify(L('Price updated!', 'Qiimaha waa la cusboonaysiiyay!'));
  }

  async function handleDeleteProduct(id) {
    try {
      await deleteProduct(id);
    } catch {
      // Local fallback
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
    onNotify(L('Product removed.', 'Alaabta waa la tirtiray.'));
  }

  async function handleStatusChange(orderId, status) {
    try {
      await updateOrderStatus(orderId, status);
    } catch {
      // Local fallback
    }
    setOrders((prev) =>
      prev.map((o) =>
        (o.order_code === orderId || o.id === orderId) ? { ...o, status } : o
      )
    );
    onNotify(L(`Order updated to ${status}`, `Dalabka waxaa loo beddelay ${status}`));
  }

  if (!authed) {
    return (
      <div className="page-enter">
        <section className="w sec" style={{ maxWidth: 460 }}>
          <div className="admin-login-3d">
            <img
              src="/kaafiye-logo.jpg"
              alt="Kaafiye Admin"
              style={{ width: 90, margin: '0 auto 16px', borderRadius: 18 }}
            />
            <h1 style={{ textAlign: 'center', fontSize: 28, fontWeight: 900, marginBottom: 6 }}>
              Kaafiye <span className="gt">Admin</span>
            </h1>
            <p style={{ textAlign: 'center', color: 'var(--mut)', fontSize: 14, marginBottom: 22 }}>
              {L('Sign in to manage products, pricing & orders.', 'Soo gal si aad u maamusho alaabta iyo dalabaadka.')}
            </p>

            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 12 }}>
              <input
                type="email"
                required
                placeholder="Email (kaafiye@gmail.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {loginErr && (
                <div style={{ color: 'var(--r)', fontSize: 13, fontWeight: 800, textAlign: 'center' }}>
                  {loginErr}
                </div>
              )}
              <button className="btn" type="submit" style={{ width: '100%', marginTop: 4 }}>
                {L('Unlock Dashboard →', 'Fur Dashboard-ka →')}
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total_amount || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="page-enter">
      <section className="page-hero-3d-wrap">
        <div className="page-hero-3d" style={{ gridTemplateColumns: '1fr auto', padding: '32px 36px' }}>
          <div className="ph-grid-bg" aria-hidden="true" />
          <div className="ph-content">
            <div className="hero-kicker">
              <span className="ph-pulse-dot" />
              <span>{L('God-Level Command Center', 'Xarunta Maamulka Kaafiye')}</span>
            </div>
            <h1 style={{ marginBottom: 6 }}>
              Kaafiye <span className="gt">Admin Dashboard</span>
            </h1>
            <p style={{ opacity: 0.78, fontSize: 14.5 }}>
              {L('Add products, edit prices live, and track or update customer orders.', 'Ku dar alaab, beddel qiimaha, oo maamul dalabaadka macaamiisha.')}
            </p>
          </div>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <button className="btn outline" onClick={handleLogout}>
              {L('Logout', 'Ka Bax')}
            </button>
          </div>
        </div>
      </section>

      <section className="w sec">
        {/* 3D KPI Cards */}
        <div className="cat-grid" style={{ marginBottom: 28 }}>
          <div className="pillar-3d">
            <small style={{ color: 'var(--mut)', fontWeight: 800 }}>{L('TOTAL REVENUE', 'DAKHLIGA GUUD')}</small>
            <div className="gt" style={{ fontSize: 36, fontWeight: 900 }}>${totalRevenue}</div>
          </div>
          <div className="pillar-3d">
            <small style={{ color: 'var(--mut)', fontWeight: 800 }}>{L('TOTAL ORDERS', 'DALABAADKA')}</small>
            <div className="gt" style={{ fontSize: 36, fontWeight: 900 }}>{orders.length}</div>
          </div>
          <div className="pillar-3d">
            <small style={{ color: 'var(--mut)', fontWeight: 800 }}>{L('PENDING ORDERS', 'SUGITAAN')}</small>
            <div className="gt" style={{ fontSize: 36, fontWeight: 900 }}>{pendingOrders}</div>
          </div>
          <div className="pillar-3d">
            <small style={{ color: 'var(--mut)', fontWeight: 800 }}>{L('ACTIVE PRODUCTS', 'ALAABTA')}</small>
            <div className="gt" style={{ fontSize: 36, fontWeight: 900 }}>{products.length}</div>
          </div>
        </div>

        {/* Admin Tabs */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
          <button className={`chip ${tab === 'products' ? 'on' : ''}`} onClick={() => setTab('products')}>
            📦 {L('Manage Products', 'Maamul Alaabta')} ({products.length})
          </button>
          <button className={`chip ${tab === 'orders' ? 'on' : ''}`} onClick={() => setTab('orders')}>
            🧾 {L('Manage Orders', 'Maamul Dalabaadka')} ({orders.length})
          </button>
        </div>

        {tab === 'products' ? (
          <div className="two-col">
            {/* Add Product Form */}
            <form className="glass-box" onSubmit={handleAddProduct} style={{ display: 'grid', gap: 12 }}>
              <h3>➕ {L('Add New Product', 'Ku Dar Alaab Cusub')}</h3>
              <input
                required
                placeholder={L('Product Name', 'Magaca Alaabta')}
                value={newProd.name}
                onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
              />
              <select
                value={newProd.category_slug}
                onChange={(e) => setNewProd({ ...newProd, category_slug: e.target.value })}
              >
                <option value="mobiles">Mobiles</option>
                <option value="laptops">Laptops</option>
                <option value="home-tv">TV & Home</option>
                <option value="solar">Solar</option>
                <option value="other">Accessories</option>
              </select>
              <input
                placeholder={L('Brand (e.g. Kaafiye)', 'Shirkadda (tusaale: Kaafiye)')}
                value={newProd.brand}
                onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input
                  required
                  type="number"
                  min="1"
                  placeholder={L('Price ($)', 'Qiimaha ($)')}
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                />
                <input
                  type="number"
                  min="0"
                  placeholder={L('Old Price ($)', 'Qiimihii hore ($)')}
                  value={newProd.old_price}
                  onChange={(e) => setNewProd({ ...newProd, old_price: e.target.value })}
                />
              </div>
              <input
                required
                placeholder={L('Specs (e.g. 256GB · 8GB RAM)', 'Faahfaahinta (256GB · 8GB RAM)')}
                value={newProd.specs}
                onChange={(e) => setNewProd({ ...newProd, specs: e.target.value })}
              />
              <input
                placeholder={L('Image URL (optional)', 'Link-ga Sawirka (ikhtiyaari)')}
                value={newProd.image_url}
                onChange={(e) => setNewProd({ ...newProd, image_url: e.target.value })}
              />
              <button className="btn" type="submit">
                {L('Publish Product →', 'Soo Bandhig Alaabta →')}
              </button>
            </form>

            {/* Product List with Edit & Delete */}
            <div className="glass-box" style={{ display: 'grid', gap: 12, maxHeight: 620, overflowY: 'auto' }}>
              <h3>{L('Catalog Inventory', 'Liiska Alaabta')}</h3>
              {products.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    paddingBottom: 12,
                    borderBottom: '1px solid var(--line)'
                  }}
                >
                  <img
                    src={p.image_url}
                    alt={p.name}
                    style={{ width: 52, height: 52, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 14 }}>{p.name}</strong>
                    <small style={{ color: 'var(--mut)' }}>{p.category_slug}</small>
                  </div>

                  {editingId === p.id ? (
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        style={{ width: 80, padding: '6px 8px' }}
                      />
                      <button className="btn" style={{ padding: '6px 10px', fontSize: 12 }} onClick={() => handleSavePrice(p.id)}>
                        ✓
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <b className="price-now" style={{ fontSize: 16 }}>${p.price}</b>
                      <button
                        className="chip"
                        style={{ padding: '5px 10px', fontSize: 12 }}
                        onClick={() => {
                          setEditingId(p.id);
                          setEditPrice(String(p.price));
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        className="chip"
                        style={{ padding: '5px 10px', fontSize: 12 }}
                        onClick={() => handleDeleteProduct(p.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="glass-box" style={{ display: 'grid', gap: 14 }}>
            <h3>{L('Customer Orders', 'Dalabaadka Macaamiisha')}</h3>
            {orders.length === 0 ? (
              <p style={{ color: 'var(--mut)' }}>
                {L('No orders placed yet. Orders from Checkout will appear here.', 'Wali dalab lama samayn. Dalabaadka cusub halkan ayay ka soo muuqan doonaan.')}
              </p>
            ) : (
              orders.map((o) => {
                const oid = o.order_code || o.id;
                return (
                  <div
                    key={oid}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 12,
                      paddingBottom: 14,
                      borderBottom: '1px solid var(--line)'
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--r)' }}>#{oid}</strong> — <b>{o.customer_name}</b>
                      <div style={{ fontSize: 13, color: 'var(--mut)' }}>
                        {o.customer_phone} · {o.customer_city} · {o.payment_method}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <b className="price-now" style={{ fontSize: 18 }}>${o.total_amount}</b>
                      <select
                        value={o.status || 'pending'}
                        onChange={(e) => handleStatusChange(oid, e.target.value)}
                        style={{ width: 150, padding: '8px 10px' }}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </section>
    </div>
  );
}
