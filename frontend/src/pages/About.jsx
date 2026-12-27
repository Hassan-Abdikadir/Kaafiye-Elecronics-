export default function About({ lang }) {
  const L = (en, so) => (lang === 'en' ? en : so);

  return (
    <div className="container section">
      <h1 style={{ marginBottom: 14 }}>{L('About Kaafiye Electronics', 'Nagu saabsan')}</h1>
      <p style={{ color: 'var(--muted)', maxWidth: 680 }}>
        {L(
          'Kaafiye Electronics provides quality smartphones, laptops, home appliances, and solar energy solutions.',
          'Kaafiye Electronics waxay bixisaa telefoono, laptops, qalabka guriga, iyo xalalka tamarta qorraxda (solar).'
        )}
      </p>
    </div>
  );
}
