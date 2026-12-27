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

  const steps = [
    { num: '01', title: L('Global Direct Sourcing', 'Soo Dejin Toos ah'), desc: L('Factory-sealed electronics direct from certified manufacturers.', 'Qalab si toos ah uga yimaada warshadaha rasmiga ah.') },
    { num: '02', title: L('50-Point Quality Check', 'Hubinta Tayada'), desc: L('Every solar kit & laptop is tested by our engineers before dispatch.', 'Qalab kasta waa la tijaabiyaa ka hor intaan la dirin.') },
    { num: '03', title: L('Same-Day Dispatch', 'Diris Isla Maalintaas'), desc: L('Express delivery across Hargeisa, Somaliland & all regions.', 'Keenis degdeg ah gudaha Hargeisa iyo gobollada dhan.') },
    { num: '04', title: L('Long-Term Warranty', 'Damaanad Joogto ah'), desc: L('1 to 10-year warranty support with genuine replacement parts.', 'Damaanad 1 ilaa 10 sano ah iyo adeeg dayactir.') }
  ];

  const reviews = [
    { name: 'Abdirahman M.', city: 'Hargeisa, Somaliland', text: L('Bought the 3kW Home Solar Kit — zero blackouts since day one!', 'Waxaan iibsaday Solar Kit 3kW — koronto la’aan dambe ma jirto!') },
    { name: 'Hodan A.', city: 'Hargeisa, Somaliland', text: L('My Business Laptop 14" arrived the same afternoon. Super fast and genuine.', 'Laptop-kayga isla galabta ayuu i soo gaaray. Tayadiisu waa heer sare.') },
    { name: 'Faysal K.', city: 'Burco, Somaliland', text: L('Best prices compared to the market and ZAAD/EVC checkout is effortless.', 'Qiimo ka jaban suuqa iyo adeeg hufan oo degdeg ah.') }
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
        <div className="two-col" style={{ marginBottom: 50, alignItems: 'center' }}>
          <div className="pillar-3d" style={{ textAlign: 'center' }}>
            <img
              src="/kaafiye-logo.jpg"
              alt="Kaafiye Electronics"
              style={{ width: 170, margin: '0 auto 18px', borderRadius: 20 }}
            />
            <h2 style={{ marginBottom: 10 }}>
              {L('Why Customers Choose Kaafiye', 'Sababta Macaamiishu Noo Doortaan')}
            </h2>
            <p style={{ color: 'var(--mut)', marginBottom: 20 }}>
              {L(
                'We combine global electronics brands with local support, fair pricing, and instant mobile money checkout.',
                'Waxaan isku darnaa tayada caalamiga ah, qiimo tartan leh, iyo adeeg degdeg ah.'
              )}
            </p>
            <button className="btn" onClick={() => setPage('shop')}>
              {L('Browse Products →', 'Eeg Alaabta →')}
            </button>
          </div>

          <div className="timeline-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
            {pillars.map((item, i) => (
              <div key={i} className="pillar-3d" style={{ padding: 20 }}>
                <div className="pillar-icon">{item.icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--mut)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Quality Process */}
        <h2 style={{ marginBottom: 20 }}>
          {L('How Kaafiye', 'Sida Kaafiye u')} <span className="gt">{L('Delivers Excellence', 'Bixiso Tayada')}</span>
        </h2>
        <div className="timeline-grid" style={{ marginBottom: 50 }}>
          {steps.map((s) => (
            <div key={s.num} className="step-card">
              <span className="step-num">{s.num}</span>
              <h3 style={{ fontSize: 16, marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--mut)' }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Customer Testimonials */}
        <h2 style={{ marginBottom: 20 }}>
          {L('Verified Customer', 'Faallooyinka')} <span className="gt">{L('Reviews', 'Macaamiisha')}</span>
        </h2>
        <div className="timeline-grid">
          {reviews.map((r, i) => (
            <div key={i} className="pillar-3d">
              <div style={{ color: '#ffb800', marginBottom: 8 }}>★★★★★</div>
              <p style={{ fontSize: 14, marginBottom: 14 }}>"{r.text}"</p>
              <strong>{r.name}</strong> · <small style={{ color: 'var(--mut)' }}>{r.city}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
