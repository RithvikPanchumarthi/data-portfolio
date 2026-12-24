import React, { useState } from 'react';

const emptyForm = { name: '', email: '', subject: '', message: '' };

const EditionContact = ({ data, meta }) => {
  const copy = data.site.contact;
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(copy.formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          _gotcha: form.elements._gotcha?.value ?? '',
          edition: meta.slug,
        }),
      });
      if (response.ok) {
        setStatus('success');
        setFormData(emptyForm);
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="px-4 md:px-8 lg:px-12 py-16 md:py-24">
      <p className="edition-disclaimer mb-3">{copy.label}</p>
      <h2 className="text-3xl md:text-5xl font-light mb-4">{copy.heading}</h2>
      <p className="max-w-2xl mb-10 opacity-80">{copy.promptNote}</p>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        <form onSubmit={onSubmit} action={copy.formspreeUrl} method="POST" aria-label={copy.label} className="space-y-6">
          <p className="text-xs opacity-70">{copy.requiredNote}</p>
          {['name', 'email', 'subject'].map((key) => (
            <div key={key}>
              <label htmlFor={`ed-${key}`} className="block text-xs tracking-widest uppercase mb-2 opacity-70">
                {copy.fields[key].label}
              </label>
              <input
                id={`ed-${key}`}
                name={key}
                type={key === 'email' ? 'email' : 'text'}
                autoComplete={key === 'email' ? 'email' : key === 'name' ? 'name' : 'off'}
                required
                value={formData[key]}
                onChange={onChange}
                className="edition-input"
                placeholder={copy.fields[key].placeholder}
              />
            </div>
          ))}
          <div>
            <label htmlFor="ed-message" className="block text-xs tracking-widest uppercase mb-2 opacity-70">
              {copy.fields.message.label}
            </label>
            <textarea
              id="ed-message"
              name="message"
              required
              rows={5}
              maxLength={5000}
              value={formData.message}
              onChange={onChange}
              className="edition-textarea resize-y min-h-[8rem]"
              placeholder={copy.fields.message.placeholder}
            />
          </div>
          <div className="edition-honeypot" aria-hidden="true">
            <label htmlFor="ed-gotcha">Leave this empty</label>
            <input type="text" id="ed-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="text-sm tracking-widest uppercase underline underline-offset-8 disabled:opacity-50"
          >
            {sending ? copy.sendingLabel : copy.submitLabel}
          </button>
          <div role="status">
            {status === 'success' && <p className="text-sm">{copy.successMessage}</p>}
            {status === 'error' && <p className="text-sm">{copy.errorMessage}</p>}
          </div>
        </form>
        <ul className="space-y-4">
          {copy.directLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="underline underline-offset-4"
              >
                {link.label}
                {link.external && <span className="sr-only"> {copy.newTabLabel}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default EditionContact;
