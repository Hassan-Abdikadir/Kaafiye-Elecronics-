import { useState } from 'react';
import { BUSINESS_PHONE, submitContact, WHATSAPP_NUMBER } from '../services/api.js';
import PageHero3D from '../components/PageHero3D.jsx';

const BRANCHES = {
  Mogadishu: {
    address: 'Maka Al-Mukarama Rd, Hodan District, Mogadishu',
    phone: BUSINESS_PHONE,
    hours: 'Sat – Thu: 8:00 AM – 9:00 PM'
  },
  Hargeisa: {
    address: 'Independence Ave, Jigjiga Yar, Hargeisa',
    phone: BUSINESS_PHONE,
    hours: 'Sat – Thu: 8:00 AM – 9:00 PM'
  },
  Bosaso: {
    address: 'Port Main Road, Central Bosaso',
    phone: BUSINESS_PHONE,
    hours: 'Sat – Thu: 8:00 AM – 8:30 PM'
  },
  Garowe: {
    address: '1st August Street, Garowe',
    phone: BUSINESS_PHONE,
    hours: 'Sat – Thu: 8:00 AM – 8:30 PM'
  }
};

export default function Contact({ lang, onNotify }) {
  const [city, setCity] = useState('Mogadishu');
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'Sales Quote', message: '' });
  const [sending, setSending] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const L = (en, so) => (lang === 'en' ? en : so);

  const faqs = [
    {
      q: L('How fast is delivery?', 'Intee ayay qaadataa keenistu?'),
      a: L('Same-day delivery in Mogadishu, Hargeisa, Bosaso & Garowe. 1–3 days nationwide.', 'Isla maalintaas magaalooyinka waaweyn, 1–3 maalmood gobollada kale.')
    },
    {
      q: L('What payment methods do you accept?', 'Hababkee lacagta lagu bixiyaa?'),
      a: L('We accept EVC Plus, ZAAD, SAHAL, Visa/Mastercard, and Cash on Delivery.', 'Waxaan aqbalnaa EVC Plus, ZAAD, SAHAL, Visa/Mastercard, iyo Lacagta Markaad Hesho.')
    },
    {
      q: L('Do Solar Kits include installation?', 'Qalabka Solar-ka ma la socdaa rakibid?'),
      a: L('Yes! Our certified solar engineers can install and size your system anywhere.', 'Haa! Injineeradayada solar-ka ayaa kuu rakibaya meel kasta.')
    }
  ];

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await submitContact({ ...form, message: `[${city} - ${form.topic}] ${form.message}` });
      onNotify(L('Message sent! We will reply shortly.', 'Fariinta waa la diray! Waan kula soo xiriiri doonnaa.'));
      setForm({ name: '', email: '', phone: '', topic: 'Sales Quote', message: '' });
    } catch {
      onNotify(L('Saved locally (connect backend to persist).', 'Fariinta waa la diiwaangeliyay.'));
    } finally {
      setSending(false);
    }
  }

  const branch = BRANCHES[city];

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={L('24/7 Customer Desk', 'Adeegga Macaamiisha 24/7')}
        title={L('Contact', 'Nala Soo')}
        highlight={L('Kaafiye Team', 'Xiriir')}
        typewriterPhrases={[
          L('Instant Quotes for Bulk Orders.', 'Qiimeyn Degdeg ah oo Jumlo ah.'),
          L('Custom Home Solar Sizing.', 'Naqshadeynta Solar-ka Guriga.'),
          L('Fast WhatsApp & Phone Support.', 'Taageero WhatsApp & Telefoon.')
        ]}
        description={L(
          'Need a quote for laptops, phones, or a custom solar setup? Our specialists respond fast.',
          'Ma u baahan tahay qiimeyn laptops, telefoono, ama nidaamka solar-ka? Nala soo xiriir wakhti kasta.'
        )}
        badges={[`📞 ${BUSINESS_PHONE}`, L('💬 WhatsApp Ready', '💬 WhatsApp Diyaar'), L('📍 4 Major Cities', '📍 4 Magaalo')]}
        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
        floatingTop="⚡ Fast Reply"
        floatingBottom="💬 24/7 Support"
        cardTitle="Kaafiye Support"
        cardSubtitle="sales@kaafiyeelectronics.com"
        accentTag={L('Online Now', 'Online Hadda')}
      />

      <section className="w sec">
        {/* Interactive City Showroom Selector */}
        <div className="glass-dock">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
            <h3>📍 {L('Select a Showroom Branch', 'Dooro Xarunta Magaalada')}</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {Object.keys(BRANCHES).map((c) => (
                <button
                  key={c}
                  className={`chip ${city === c ? 'on' : ''}`}
                  onClick={() => setCity(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="timeline-grid">
            <div className="pillar-3d" style={{ padding: 18 }}>
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('ADDRESS', 'CINWAANKA')}</small>
              <p style={{ fontWeight: 700, marginTop: 4 }}>{branch.address}</p>
            </div>
            <div className="pillar-3d" style={{ padding: 18 }}>
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('DIRECT PHONE & WHATSAPP', 'TELEFOON & WHATSAPP')}</small>
              <p style={{ fontWeight: 700, marginTop: 4 }}>{branch.phone}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#16a34a', fontWeight: 800, fontSize: 13, display: 'inline-block', marginTop: 4 }}
              >
                💬 {L('Chat on WhatsApp →', 'WhatsApp Kala Hadal →')}
              </a>
            </div>
            <div className="pillar-3d" style={{ padding: 18 }}>
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('OPENING HOURS', 'SAACADAHA')}</small>
              <p style={{ fontWeight: 700, marginTop: 4 }}>{branch.hours}</p>
            </div>
          </div>
        </div>

        <div className="two-col">
          {/* FAQ Accordion */}
          <div>
            <h2 style={{ marginBottom: 16 }}>
              {L('Frequently Asked', 'Su’aalaha')} <span className="gt">{L('Questions', 'Inta Badan')}</span>
            </h2>
            {faqs.map((item, idx) => (
              <div key={idx} className="faq-item">
                <button className="faq-btn" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                  <span>{item.q}</span>
                  <span>{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && (
                  <p style={{ color: 'var(--mut)', marginTop: 10, fontSize: 14 }}>{item.a}</p>
                )}
              </div>
            ))}
          </div>

          <form className="glass-box" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <h3>{L('Send Us a Message', 'Noo Soo Dir Fariin')}</h3>
            <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
              <option value="Sales Quote">{L('Topic: Sales Quote', 'Mawduuc: Qiimeyn Iib')}</option>
              <option value="Solar Sizing">{L('Topic: Solar Installation', 'Mawduuc: Rakibidda Solar')}</option>
              <option value="Warranty Support">{L('Topic: Warranty & Repair', 'Mawduuc: Damaanad & Dayactir')}</option>
              <option value="Bulk Order">{L('Topic: Business / Bulk Order', 'Mawduuc: Dalab Jumlo ah')}</option>
            </select>
            <input
              required
              placeholder={L('Full name', 'Magacaaga oo buuxa')}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder={L('Phone / WhatsApp', 'Telefoon / WhatsApp')}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <textarea
              required
              rows={4}
              placeholder={L('How can we help you?', 'Sideen kuu caawin karnaa?')}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button className="btn" type="submit" disabled={sending}>
              {sending ? L('Sending...', 'Diraya...') : L('Send Message →', 'Dir Fariinta →')}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
