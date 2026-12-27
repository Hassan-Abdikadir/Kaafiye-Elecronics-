import { useState } from 'react';
import { submitContact } from '../services/api.js';

export default function Contact({ lang }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const L = (en, so) => (lang === 'en' ? en : so);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(L('Sending...', 'Diraya...'));
    try {
      await submitContact(form);
      setStatus(L('Message sent!', 'Fariinta waa la diray!'));
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus(L('Could not send message (check backend).', 'Fariinta lama diri karin.'));
    }
  }

  return (
    <div className="container section" style={{ maxWidth: 600 }}>
      <h1 style={{ marginBottom: 18 }}>{L('Contact Us', 'Nala soo xiriir')}</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <input
          required
          placeholder={L('Your name', 'Magacaaga')}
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
          placeholder={L('Phone', 'Telefoon')}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <textarea
          required
          rows={4}
          placeholder={L('Message', 'Fariin')}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <button className="btn-primary" type="submit">
          {L('Send Message', 'Dir Fariinta')}
        </button>
        {status && <p style={{ color: 'var(--muted)' }}>{status}</p>}
      </form>
    </div>
  );
}
