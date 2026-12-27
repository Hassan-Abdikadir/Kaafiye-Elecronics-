export default function ProductCard({ product, onAdd, lang }) {
  const discount =
    product.old_price > product.price
      ? Math.round((1 - product.price / product.old_price) * 100)
      : 0;

  return (
    <article className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>
          {product.category_slug}
        </span>
        {discount > 0 && (
          <span
            style={{
              background: 'var(--brand-red)',
              color: '#fff',
              fontSize: 11,
              fontWeight: 800,
              padding: '3px 8px',
              borderRadius: 999
            }}
          >
            -{discount}%
          </span>
        )}
      </div>

      <h3 style={{ fontSize: 17 }}>{product.name}</h3>
      <small style={{ color: 'var(--muted)' }}>{product.specs}</small>

      <div className="card-footer">
        <span className="card-price">
          ${product.price}
          {product.old_price > 0 && <s>${product.old_price}</s>}
        </span>
        <button className="btn-primary" style={{ padding: '8px 14px' }} onClick={() => onAdd(product)}>
          {lang === 'en' ? '+ Add' : '+ Ku dar'}
        </button>
      </div>
    </article>
  );
}
