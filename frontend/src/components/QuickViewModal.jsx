import { useEffect, useState } from 'react';
import { buildWhatsAppOrderUrl } from '../services/api.js';

export default function QuickViewModal({ product, onClose, onAdd, lang }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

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

            <div style={{ marginBottom: 18 }}>
              <span className="price-now" style={{ fontSize: 32 }}>${product.price * qty}</span>
              {product.old_price > 0 && (
                <span className="price-old" style={{ fontSize: 16 }}>${product.old_price * qty}</span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{L('Quantity:', 'Tirada:')}</span>
              <button className="icon-pill" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <strong style={{ minWidth: 24, textAlign: 'center' }}>{qty}</strong>
              <button className="icon-pill" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                className="btn"
                onClick={() => {
                  onAdd(product, qty);
                  onClose();
                }}
              >
                {L('Add to Cart', 'Ku dar Dambiisha')}
              </button>
              <a
                className="btn whatsapp-btn"
                href={buildWhatsAppOrderUrl({
                  items: [{ product, qty }],
                  total: product.price * qty
                })}
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 {L('Order on WhatsApp', 'WhatsApp Ku Dalbo')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
