import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';

const contact = portfolioData.site.contact;
const editionsCopy = portfolioData.site.editions;
const links = portfolioData.site.links;

const EditionContact = () => {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus('');
    try {
      const body = new FormData(form);
      const response = await fetch(contact.formspreeUrl, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('send failed');
      form.reset();
      setStatus(contact.successMessage);
    } catch {
      setStatus(contact.errorMessage);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="ed-contact" id="contact">
      <h2>{editionsCopy.contactCta}</h2>
      <div className="ed-contact-links">
        <a href={links.mailto}>{links.email}</a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={portfolioData.site.hero.resume.href} target="_blank" rel="noopener noreferrer">
          {portfolioData.site.hero.resume.label}
        </a>
      </div>
      <form action={contact.formspreeUrl} method="POST" onSubmit={onSubmit}>
        <div className="ed-honeypot" aria-hidden="true">
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="sr-only" htmlFor="ed-name">{contact.fields.name.label}</label>
        <input id="ed-name" name="name" required maxLength={120} autoComplete="name" placeholder={contact.fields.name.placeholder} />
        <label className="sr-only" htmlFor="ed-email">{contact.fields.email.label}</label>
        <input id="ed-email" name="email" type="email" required autoComplete="email" placeholder={contact.fields.email.placeholder} />
        <label className="sr-only" htmlFor="ed-subject">{contact.fields.subject.label}</label>
        <input id="ed-subject" name="subject" required maxLength={160} placeholder={contact.fields.subject.placeholder} />
        <label className="sr-only" htmlFor="ed-message">{contact.fields.message.label}</label>
        <textarea id="ed-message" name="message" required rows={5} placeholder={contact.fields.message.placeholder} />
        <button type="submit" disabled={sending}>
          {sending ? contact.sendingLabel : contact.submitLabel}
        </button>
      </form>
      {status ? <p role="status">{status}</p> : null}
    </section>
  );
};

export default EditionContact;
