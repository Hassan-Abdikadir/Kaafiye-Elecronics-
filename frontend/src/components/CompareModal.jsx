import { useEffect } from 'react';

export default function CompareModal({ items = [], onClose, onAdd, lang }) {
  useEffect(() => {
    if (!items || items.length === 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items, onClose]);

  if (!items || items.length === 0) return null;
  const L = (en, so) => (lang === 'en' ? en : so);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 960 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <h2 style={{ marginBottom: 18 }}>
          ⚖️ {L('Product Comparison', 'Isbarbardhigga Alaabta')}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${items.length}, minmax(200px, 1fr))`,
            gap: 16,
            overflowX: 'auto'
          }}
        >
          {items.map((p) => (
            <div key={p.id} className="pillar-3d" style={{ padding: 16 }}>
              <img
                src={p.image_url}
                alt={p.name}
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 14, marginBottom: 12 }}
              />
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{p.brand || p.category_slug}</small>
              <h3 style={{ fontSize: 16, margin: '4px 0 8px' }}>{p.name}</h3>
              <div className="price-now" style={{ marginBottom: 8 }}>${p.price}</div>
              <p style={{ fontSize: 13, color: 'var(--mut)', marginBottom: 10 }}>{p.specs}</p>
              <div style={{ fontSize: 12.5, marginBottom: 14 }}>
                ⭐ {p.rating || '4.8'} · 🛡️ {lang === 'en' ? (p.warranty_en || '1-Year Warranty') : (p.warranty_so || 'Damaanad 1 Sano')}
              </div>
              <button
                className="btn"
                style={{ width: '100%', padding: '10px 14px' }}
                onClick={() => {
                  onAdd(p);
                  onClose();
                }}
              >
                {L('+ Add to Cart', '+ Ku dar Dambiisha')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
