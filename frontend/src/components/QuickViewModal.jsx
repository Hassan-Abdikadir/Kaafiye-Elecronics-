export default function QuickViewModal({ product, onClose, onAdd, lang }) {
  if (!product) return null;
  const L = (en, so) => (lang === 'en' ? en : so);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="two-col" style={{ alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 22,
              overflow: 'hidden',
              background: 'var(--stage)',
              height: 320
            }}
          >
            <img
              src={product.image_url}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span
              style={{
                display: 'inline-block',
                padding: '5px 12px',
                borderRadius: 999,
                background: 'rgba(225,6,0,0.12)',
                color: 'var(--r)',
                fontWeight: 800,
                fontSize: 12,
                marginBottom: 10
              }}
            >
              {product.brand || product.category_slug}
            </span>
            <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>{product.name}</h2>
            <p style={{ color: 'var(--mut)', marginBottom: 14 }}>{product.specs}</p>

            <div style={{ display: 'flex', gap: 16, fontSize: 13.5, marginBottom: 18 }}>
              <span>⭐ {product.rating || '4.9'} ({product.reviews || 100} {L('reviews', 'faallo')})</span>
              <span>🛡️ {lang === 'en' ? (product.warranty_en || '1-Year Warranty') : (product.warranty_so || 'Damaanad 1 Sano')}</span>
            </div>

            <div style={{ marginBottom: 22 }}>
              <span className="price-now" style={{ fontSize: 32 }}>${product.price}</span>
              {product.old_price > 0 && (
                <span className="price-old" style={{ fontSize: 16 }}>${product.old_price}</span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="btn"
                onClick={() => {
                  onAdd(product);
                  onClose();
                }}
              >
                {L('Add to Cart', 'Ku dar Dambiisha')}
              </button>
              <button className="btn dark" onClick={onClose}>
                {L('Close', 'Xir')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
