import PageHero3D from '../components/PageHero3D.jsx';

export default function About({ lang, setPage }) {
  const L = (en, so) => (lang === 'en' ? en : so);

  const pillars = [
    {
      icon: '🛡️',
      title: L('100% Genuine & Warrantied', '100% Asal ah & Damaanad Leh'),
      desc: L(
        'Every phone, laptop, TV, and solar inverter comes sealed with an official Kaafiye warranty.',
        'Telefoon kasta, laptop, TV, iyo solar inverter wuxuu leeyahay damaanad rasmi ah oo Kaafiye ah.'
      )
    },
    {
      icon: '☀️',
      title: L('Solar Energy Experts', 'Khubarada Tamarta Solar'),
      desc: L(
        'Custom home and business solar sizing with lithium batteries and waterproof monocrystalline panels.',
        'Waxaan naqshadeynaa nidaamyada solar-ka guryaha iyo ganacsiga iyadoo la adeegsanayo beteri lithium ah.'
      )
    },
    {
      icon: '🚚',
      title: L('Fast Nationwide Delivery', 'Keenis Degdeg ah'),
      desc: L(
        'Same-day express courier in major cities and secure shipping nationwide.',
        'Keenis isla maalintaas ah magaalooyinka waaweyn iyo diris ammaan ah gobollada dhan.'
      )
    },
    {
      icon: '💬',
      title: L('24/7 Tech Support', 'Taageero Farsamo 24/7'),
      desc: L(
        'Dedicated specialists ready to help you choose, set up, and maintain your electronics.',
        'Khubaro diyaar u ah inay kaa caawiyaan xulashada, rakibidda, iyo dayactirka qalabkaaga.'
      )
    }
  ];

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={L('Our Story & Promise', 'Sheekada & Ballanka Kaafiye')}
        title={L('About', 'Nagu')}
        highlight={L('Kaafiye Electronics', 'Saabsan')}
        typewriterPhrases={[
          L('10,000+ Satisfied Customers.', '10,000+ Macaamiil Ku Qanacsan.'),
          L('100% Authentic Global Tech.', '100% Tiknoolajiyad Asal ah.'),
          L('Trusted Across East Africa.', 'Lagu Kalsoon Yahay Gobolka.')
        ]}
        description={L(
          'Built on trust, competitive pricing, and modern technology for homes and businesses.',
          'Waxaan ku dhisanahay kalsooni, qiimo jaban, iyo tiknoolajiyad casri ah oo loogu talagalay guryaha iyo ganacsiga.'
        )}
        badges={[L('🏆 #1 Tech & Solar', '🏆 #1 Tech & Solar'), L('🛡️ Official Warranty', '🛡️ Damaanad Rasmi ah'), L('🚚 24h Delivery', '🚚 Keenis 24 Saac')]}
        image="/kaafiye-logo.jpg"
        floatingTop="🏆 10K+ Clients"
        floatingBottom="⚡ 100% Genuine"
        cardTitle="Kaafiye Electronics"
        cardSubtitle={L('Official Brand', 'Summadda Rasmiga ah')}
        accentTag="Est. 2026"
      />

      <section className="w sec">
        <div className="two-col" style={{ marginBottom: 40, alignItems: 'center' }}>
          <div className="glass-box">
            <img
              src="/kaafiye-logo.jpg"
              alt="Kaafiye Electronics"
              style={{ width: 180, margin: '0 auto 18px', borderRadius: 20 }}
            />
            <h2 style={{ textAlign: 'center', marginBottom: 10 }}>
              {L('Why Customers Choose Kaafiye', 'Sababta Macaamiishu Noo Doortaan')}
            </h2>
            <p style={{ color: 'var(--mut)', textAlign: 'center', marginBottom: 20 }}>
              {L(
                'We combine global electronics brands with local support, fair pricing, and instant mobile money checkout.',
                'Waxaan isku darnaa tayada caalamiga ah, qiimo tartan leh, iyo adeeg degdeg ah.'
              )}
            </p>
            <div style={{ textAlign: 'center' }}>
              <button className="btn" onClick={() => setPage('shop')}>
                {L('Browse Products', 'Eeg Alaabta')}
              </button>
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {pillars.map((item, i) => (
              <div key={i} className="glass-box" style={{ padding: 20 }}>
                <div style={{ fontSize: 30, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--mut)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
