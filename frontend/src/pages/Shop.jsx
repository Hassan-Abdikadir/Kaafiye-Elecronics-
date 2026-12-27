import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop({ lang, products, initialCategory = 'all', onAdd }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const L = (en, so) => (lang === 'en' ? en : so);

  const activeCategory = initialCategory !== 'all' ? initialCategory : category;
  const filtered = products.filter((p) => {
    const matchesCat = activeCategory === 'all' || p.category_slug === activeCategory;
    const matchesQ =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.specs.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <div className="container section">
      <h1 style={{ marginBottom: 18 }}>{L('Shop', 'Dukaanka')}</h1>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
        <input
          type="search"
          placeholder={L('Search products...', 'Raadi alaab...')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, minWidth: 220 }}
        />
        {initialCategory === 'all' && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: 180 }}
          >
            <option value="all">{L('All Categories', 'Dhammaan')}</option>
            <option value="mobiles">Mobiles</option>
            <option value="laptops">Laptops</option>
            <option value="home-tv">{L('TV & Home', 'TV & Guri')}</option>
            <option value="solar">Solar</option>
            <option value="other">{L('Other', 'Agab kale')}</option>
          </select>
        )}
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} lang={lang} />
        ))}
      </div>
    </div>
  );
}
