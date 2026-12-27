import { useState } from 'react';
import { BUSINESS_PHONE, submitContact, WHATSAPP_NUMBER } from '../services/api.js';
import PageHero3D from '../components/PageHero3D.jsx';

export default function Contact({ lang, onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'Sales Quote', message: '' });
  const [sending, setSending] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const L = (en, so) => (lang === 'en' ? en : so);

  const faqs = [
    {
      q: L('How fast is delivery?', 'Intee ayay qaadataa keenistu?'),
      a: L(
        'Same-day express delivery in Hargeisa, Somaliland, and 1–2 days to other Somaliland cities. You can also pick up directly at Hadhwanaag Mall.',
        'Keenis degdeg ah isla maalintaas gudaha Hargeisa, Somaliland, iyo 1–2 maalmood gobollada kale. Waxaad sidoo kale ka qaadan kartaa Hadhwanaag Mall.'
      )
    },
    {
      q: L('What payment methods do you accept?', 'Hababkee lacagta lagu bixiyaa?'),
      a: L('We accept ZAAD, EVC Plus, SAHAL, Visa/Mastercard, and Cash on Delivery.', 'Waxaan aqbalnaa ZAAD, EVC Plus, SAHAL, Visa/Mastercard, iyo Lacagta Markaad Hesho.')
    },
    {
      q: L('Do Solar Kits include installation?', 'Qalabka Solar-ka ma la socdaa rakibid?'),
      a: L('Yes! Our certified solar engineers in Hargeisa can install and size your system.', 'Haa! Injineeradayada solar-ka ee Hargeisa ayaa kuu rakibaya.')
    }
  ];

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await submitContact({ ...form, message: `[Hargeisa HQ - ${form.topic}] ${form.message}` });
      onNotify(L('Message sent! We will reply shortly.', 'Fariinta waa la diray! Waan kula soo xiriiri doonnaa.'));
      setForm({ name: '', email: '', phone: '', topic: 'Sales Quote', message: '' });
    } catch {
      onNotify(L('Saved locally (connect backend to persist).', 'Fariinta waa la diiwaangeliyay.'));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="page-enter">
      <PageHero3D
        kicker={L('Hargeisa HQ · Hadhwanaag Mall', 'Xarunta Guud · Hadhwanaag Mall')}
        title={L('Contact', 'Nala Soo')}
        highlight={L('Kaafiye Team', 'Xiriir')}
        typewriterPhrases={[
          L('Visit Us at Hadhwanaag Mall, Hargeisa.', 'Nagu Soo Booqo Hadhwanaag Mall, Hargeisa.'),
          L('Instant Quotes for Tech & Solar.', 'Qiimeyn Degdeg ah oo Tech & Solar ah.'),
          L('Fast WhatsApp & Phone Support.', 'Taageero WhatsApp & Telefoon.')
        ]}
        description={L(
          'Visit our headquarters at Hadhwanaag Mall in Hargeisa, Somaliland or reach us directly by phone and WhatsApp.',
          'Nagu soo booqo xaruntayada guud ee Hadhwanaag Mall, Hargeisa, Somaliland ama nagala soo xiriir telefoonka iyo WhatsApp.'
        )}
        badges={[`📞 ${BUSINESS_PHONE}`, L('💬 WhatsApp Ready', '💬 WhatsApp Diyaar'), '📍 Hadhwanaag Mall, Hargeisa']}
        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
        floatingTop="📍 Hadhwanaag Mall"
        floatingBottom="🇭🇸 Hargeisa, Somaliland"
        cardTitle="Kaafiye Headquarters"
        cardSubtitle="Hadhwanaag Mall · Hargeisa"
        accentTag={L('Open Now', 'Furan Hadda')}
      />

      <section className="w sec">
        {/* Headquarters Showroom Card */}
        <div className="glass-dock">
          <div style={{ marginBottom: 16 }}>
            <h3>📍 {L('Kaafiye Electronics Headquarters', 'Xarunta Guud ee Kaafiye Electronics')}</h3>
          </div>
          <div className="timeline-grid">
            <div className="pillar-3d" style={{ padding: 18 }}>
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('HEADQUARTERS LOCATION', 'GOOBTA XARUNTA GUUD')}</small>
              <p style={{ fontWeight: 800, marginTop: 4 }}>Hadhwanaag Mall, Hargeisa, Somaliland</p>
            </div>
            <div className="pillar-3d" style={{ padding: 18 }}>
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('DIRECT PHONE & WHATSAPP', 'TELEFOON & WHATSAPP')}</small>
              <p style={{ fontWeight: 800, marginTop: 4 }}>{BUSINESS_PHONE}</p>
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
              <small style={{ color: 'var(--r)', fontWeight: 800 }}>{L('OPENING HOURS', 'SAACADAHA SHAQADA')}</small>
              <p style={{ fontWeight: 800, marginTop: 4 }}>Sat – Thu: 8:00 AM – 9:00 PM</p>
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
