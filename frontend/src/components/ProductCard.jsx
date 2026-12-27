import { useState } from 'react';

export default function ProductCard({
  product,
  onAdd,
  onQuickView,
  isWished,
  onToggleWish,
  isCompared,
  onToggleCompare,
  lang
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const L = (en, so) => (lang === 'en' ? en : so);

  const discount =
    product.old_price > product.price
      ? Math.round((1 - product.price / product.old_price) * 100)
      : 0;

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div className="card-3d-wrap" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <article
        className="card-3d"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
      >
        <div className="card-pic" onClick={() => onQuickView(product)}>
          {discount > 0 && <span className="card-badge">-{discount}% OFF</span>}
          <button
            className="wish-btn"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWish(product.id);
            }}
            aria-label="Toggle wishlist"
          >
            {isWished ? '❤️' : '🤍'}
          </button>
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="card-meta">
          <span>{product.brand || product.category_slug}</span>
          <span>⭐ {product.rating || '4.8'} ({product.reviews || 50})</span>
        </div>

        <h3 className="card-title" onClick={() => onQuickView(product)}>
          {product.name}
        </h3>
        <p className="card-specs">{product.specs}</p>

        <div className="card-bottom">
          <div>
            <span className="price-now">${product.price}</span>
            {product.old_price > 0 && <span className="price-old">${product.old_price}</span>}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {onToggleCompare && (
              <button
                className="icon-pill"
                style={{
                  height: 42,
                  borderRadius: 14,
                  background: isCompared ? 'var(--g)' : 'var(--soft)',
                  color: isCompared ? '#fff' : 'inherit'
                }}
                onClick={() => onToggleCompare(product.id)}
                title={L('Compare', 'Isbarbardhig')}
              >
                ⚖️
              </button>
            )}
            <button className="add-btn" onClick={() => onAdd(product)}>
              {L('+ Add', '+ Ku dar')}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
