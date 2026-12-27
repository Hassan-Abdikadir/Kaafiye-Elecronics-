import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop({
  lang,
  products,
  initialCategory = 'all',
  onAdd,
  onQuickView,
  wishlist,
  onToggleWish
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [onlyWished, setOnlyWished] = useState(false);
  const L = (en, so) => (lang === 'en' ? en : so);

  const activeCategory = initialCategory !== 'all' ? initialCategory : category;

  let filtered = products.filter((p) => {
    const matchesCat = activeCategory === 'all' || p.category_slug === activeCategory;
    const matchesQ =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.specs.toLowerCase().includes(query.toLowerCase()) ||
      (p.brand || '').toLowerCase().includes(query.toLowerCase());
    const matchesWish = !onlyWished || wishlist.includes(p.id);
    return matchesCat && matchesQ && matchesWish;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'discount') {
    filtered = [...filtered].sort(
      (a, b) => (b.old_price - b.price) - (a.old_price - a.price)
    );
  }

  const pageTitles = {
    all: L('All Electronics', 'Dhammaan Electronics-ka'),
    mobiles: L('Smartphones & 5G', 'Telefoonada Casriga ah'),
    laptops: L('Laptops & Workstations', 'Laptops-ka'),
    'home-tv': L('4K Smart TVs & Home', 'TV-yada & Qalabka Guriga'),
    solar: L('Solar Energy Systems', 'Tamarta Cadceedda (Solar)')
  };

  return (
    <div className="page-enter">
      <div className="page-hero">
        <div className="w">
          <h1><span className="gt">{pageTitles[activeCategory] || pageTitles.all}</span></h1>
          <p style={{ opacity: 0.8 }}>
            {L(
              'Click any product for 3D Quick View, specs, and warranty details.',
              'Guji alaab kasta si aad u aragto faahfaahinta iyo damaanadda.'
            )}
          </p>
        </div>
      </div>

      <section className="w sec">
        <div className="filter-bar">
          <input
            type="search"
            placeholder={L('Search phones, laptops, solar...', 'Raadi telefoono, laptops, solar...')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, minWidth: 220 }}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: 210 }}>
            <option value="featured">{L('Sort: Featured', 'Kala sooc: Caadi')}</option>
            <option value="price-asc">{L('Price: Low to High', 'Qiimo: Kan ugu jaban')}</option>
            <option value="price-desc">{L('Price: High to Low', 'Qiimo: Kan ugu qaalisan')}</option>
            <option value="discount">{L('Biggest Savings', 'Dhimista ugu badan')}</option>
          </select>
          <button
            className={`chip ${onlyWished ? 'on' : ''}`}
            onClick={() => setOnlyWished((w) => !w)}
          >
            ❤️ {L('Wishlist', 'La jeclaaday')} ({wishlist.length})
          </button>
        </div>

        {initialCategory === 'all' && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 26 }}>
            {[
              ['all', L('All', 'Dhammaan')],
              ['mobiles', 'Mobiles'],
              ['laptops', 'Laptops'],
              ['home-tv', L('TV & Home', 'TV & Guri')],
              ['solar', 'Solar'],
              ['other', L('Accessories', 'Agab kale')]
            ].map(([slug, label]) => (
              <button
                key={slug}
                className={`chip ${category === slug ? 'on' : ''}`}
                onClick={() => setCategory(slug)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="glass-box" style={{ textAlign: 'center', padding: 50 }}>
            <h3>{L('No matching products found.', 'Alaab u dhiganta lama helin.')}</h3>
          </div>
        ) : (
          <div className="prod-grid">
            {filtered.map((p) => (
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
        )}
      </section>
    </div>
  );
}
