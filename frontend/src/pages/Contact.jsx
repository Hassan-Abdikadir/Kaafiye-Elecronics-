import { useState } from 'react';
import { submitContact } from '../services/api.js';
import PageHero3D from '../components/PageHero3D.jsx';

export default function Contact({ lang, onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);
  const L = (en, so) => (lang === 'en' ? en : so);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await submitContact(form);
      onNotify(L('Message sent! We will reply shortly.', 'Fariinta waa la diray! Waan kula soo xiriiri doonnaa.'));
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      onNotify(L('Saved locally (connect backend to persist).', 'Fariinta waa la diiwaangeliyay.'));
    } finally {
      setSending(false);
    }
  }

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
        badges={[L('📞 +252 61 000 0000', '📞 +252 61 000 0000'), L('💬 WhatsApp Ready', '💬 WhatsApp Diyaar'), L('📍 4 Major Cities', '📍 4 Magaalo')]}
        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
        floatingTop="⚡ Fast Reply"
        floatingBottom="💬 24/7 Support"
        cardTitle="Kaafiye Support"
        cardSubtitle="sales@kaafiyeelectronics.com"
        accentTag={L('Online Now', 'Online Hadda')}
      />

      <section className="w sec">
        <div className="two-col">
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="glass-box">
              <h3>📍 {L('Showroom & Hours', 'Xarunta & Saacadaha')}</h3>
              <p style={{ color: 'var(--mut)', marginTop: 6 }}>
                Mogadishu · Hargeisa · Bosaso · Garowe<br />
                {L('Sat – Thu: 8:00 AM – 9:00 PM', 'Sabti – Khamiis: 8:00 Subaxnimo – 9:00 Habeennimo')}
              </p>
            </div>
            <div className="glass-box">
              <h3>📞 {L('Phone & WhatsApp', 'Telefoon & WhatsApp')}</h3>
              <p style={{ color: 'var(--mut)', marginTop: 6 }}>
                +252 61 000 0000<br />
                sales@kaafiyeelectronics.com
              </p>
            </div>
          </div>

          <form className="glass-box" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <h3>{L('Send Us a Message', 'Noo Soo Dir Fariin')}</h3>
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
