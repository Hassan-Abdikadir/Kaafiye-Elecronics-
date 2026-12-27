export default function Footer({ lang, setPage }) {
  const L = (en, so) => (lang === 'en' ? en : so);

  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div>
          <h4 style={{ color: 'var(--text)', marginBottom: 6 }}>KAAFIYE Electronics</h4>
          <p>{L('All the electronics you need, in one place.', 'Electronics-ka aad u baahan tahay, hal meel.')}</p>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button onClick={() => setPage('shop')}>{L('Shop', 'Dukaanka')}</button>
          <button onClick={() => setPage('about')}>{L('About', 'Nagu saabsan')}</button>
          <button onClick={() => setPage('contact')}>{L('Contact', 'Xiriir')}</button>
        </div>
      </div>
    </footer>
  );
}
