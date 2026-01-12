import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    const form = new FormData(e.target);

    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        body: form
      });

      if (!res.ok) throw new Error('Network response was not ok');

      setStatus(t('contact.success'));
    } catch (err) {
      console.error(err);
      setStatus(t('contact.error'));
    } finally {
      setSending(false);
      e.target.reset();
    }
  };

  return (
    <section className="contact-section">
      <h2>{t('contact.title')}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          {t('contact.name')}
          <input name="name" required />
        </label>

        <label>
          {t('contact.email')}
          <input name="email" type="email" required />
        </label>

        <label>
          {t('contact.message')}
          <textarea name="message" required />
        </label>

        <button type="submit" disabled={sending}>
          {sending ? t('contact.sending') : t('contact.send')}
        </button>
      </form>

      {status && <p className="status">{status}</p>}
    </section>
  );
}
