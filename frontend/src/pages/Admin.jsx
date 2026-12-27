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
  const [showPass, setShowPass] = useState(false);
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
        <section className="w sec" style={{ maxWidth: 940 }}>
          <div className="admin-portal-3d">
            {/* Left 3D Brand Showcase */}
            <div className="admin-portal-left">
              <div className="ph-grid-bg" aria-hidden="true" />
              <div className="admin-logo-aura">
                <img src="/kaafiye-logo.jpg" alt="Kaafiye Electronics Logo" />
              </div>
              <div className="hero-kicker" style={{ marginBottom: 12 }}>
                <span className="ph-pulse-dot" />
                <span>{L('Restricted Executive Access', 'Gelitaan Maamul oo Gaar ah')}</span>
              </div>
              <h2>
                Kaafiye <span className="gt">Command Center</span>
              </h2>
              <p style={{ opacity: 0.78, fontSize: 14.5, lineHeight: 1.6, marginBottom: 20 }}>
                {L(
                  'Manage live product inventory, update pricing, and track or dispatch customer orders in real time.',
                  'Maamul alaabta dukaanka, cusboonaysii qiimaha, oo la soco dalabaadka macaamiisha si toos ah.'
                )}
              </p>
              <div className="ph-pills">
                <span className="ph-pill">🛡️ {L('Protected Portal', 'Ammaan Sare')}</span>
                <span className="ph-pill">📦 {L('Live Inventory', 'Alaab Toos ah')}</span>
                <span className="ph-pill">⚡ {L('Instant Sync', 'Isbeddel Degdeg ah')}</span>
              </div>
            </div>

            {/* Right Glassmorphic Login Form */}
            <div className="admin-portal-right">
              <div className="admin-form-head">
                <img src="/kaafiye-logo.jpg" alt="Kaafiye" className="admin-mini-logo" />
                <div>
                  <h1 style={{ fontSize: 24, fontWeight: 900, lineHeight: 1.1 }}>
                    {L('Admin Sign In', 'Soo Gal Maamulka')}
                  </h1>
                  <small style={{ color: 'var(--mut)', fontWeight: 600 }}>
                    {L('Kaafiye Electronics Portal', 'Xarunta Maamulka Kaafiye')}
                  </small>
                </div>
              </div>

              <form onSubmit={handleLogin} style={{ display: 'grid', gap: 14 }}>
                <div className="input-3d-wrap">
                  <span className="input-3d-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    required
                    placeholder={L('Admin Email', 'Email-ka Maamulka')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="input-3d-wrap">
                  <span className="input-3d-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    placeholder={L('Password', 'Furaha Sirta')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pass-eye-btn"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>

                {loginErr && (
                  <div className="admin-err-box">
                    ⚠️ {loginErr}
                  </div>
                )}

                <button className="btn" type="submit" style={{ width: '100%', padding: '14px 20px', marginTop: 4 }}>
                  {L('Unlock Command Center →', 'Fur Maamulka →')}
                </button>
              </form>
            </div>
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
