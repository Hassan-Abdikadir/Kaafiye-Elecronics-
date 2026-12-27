import ProductCard from '../components/ProductCard.jsx';

export default function Home({ lang, products, onAdd, setPage }) {
  const L = (en, so) => (lang === 'en' ? en : so);

  return (
    <div className="container section">
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 'clamp(30px, 5vw, 52px)', fontWeight: 900, marginBottom: 12 }}>
          {L('Kaafiye Electronics', 'Kaafiye Electronics')}
        </h1>
        <p style={{ color: 'var(--muted)', maxWidth: 600, marginBottom: 20 }}>
          {L(
            'Mobiles, laptops, TVs, and solar systems — ready for React + Supabase full-stack development.',
            'Mobiles, laptops, TVs, iyo solar — oo diyaar u ah horumarinta React + Supabase.'
          )}
        </p>
        <button className="btn-primary" onClick={() => setPage('shop')}>
          {L('Browse Shop', 'Booqo Dukaanka')}
        </button>
      </div>

      <h2 style={{ marginBottom: 18 }}>{L('Featured Products', 'Alaabta Ugu Fiican')}</h2>
      <div className="grid">
        {products.slice(0, 6).map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} lang={lang} />
        ))}
      </div>
    </div>
  );
}
