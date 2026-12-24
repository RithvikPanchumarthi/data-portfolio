import React, { useState } from 'react';

export default function EditionContact({ data, accent, fg, muted }) {
  const copy = data.site.contact;
  const links = data.site.links;
  const [status, setStatus] = useState('idle');

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus('sending');
    const body = new FormData(form);
    try {
      const response = await fetch(copy.formspreeUrl, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      setStatus(response.ok ? 'success' : 'error');
      if (response.ok) form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="border-t pt-10" style={{ borderColor: muted }}>
      <h2 className="text-xs uppercase tracking-[0.22em]" style={{ color: muted }}>
        Contact
      </h2>
      <p className="mt-2 max-w-xl text-sm" style={{ color: fg }}>
        {copy.promptNote}
      </p>
      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit} noValidate>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <label className="block text-xs uppercase tracking-widest sm:col-span-1" style={{ color: muted }}>
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-2 w-full border bg-transparent px-3 py-3 text-sm"
            style={{ borderColor: muted, color: fg }}
          />
        </label>
        <label className="block text-xs uppercase tracking-widest sm:col-span-1" style={{ color: muted }}>
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="mt-2 w-full border bg-transparent px-3 py-3 text-sm"
            style={{ borderColor: muted, color: fg }}
          />
        </label>
        <label className="block text-xs uppercase tracking-widest sm:col-span-2" style={{ color: muted }}>
          Subject
          <input
            required
            name="subject"
            className="mt-2 w-full border bg-transparent px-3 py-3 text-sm"
            style={{ borderColor: muted, color: fg }}
          />
        </label>
        <label className="block text-xs uppercase tracking-widest sm:col-span-2" style={{ color: muted }}>
          Message
          <textarea
            required
            name="message"
            rows={5}
            className="mt-2 w-full resize-y border bg-transparent px-3 py-3 text-sm"
            style={{ borderColor: muted, color: fg }}
          />
        </label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ background: accent, color: '#fff' }}
          >
            {status === 'sending' ? copy.sendingLabel : copy.submitLabel}
          </button>
          {status === 'success' && (
            <p role="status" className="text-sm">
              {copy.successMessage}
            </p>
          )}
          {status === 'error' && (
            <p role="status" className="text-sm">
              {copy.errorMessage}
            </p>
          )}
        </div>
      </form>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <li>
          <a href={links.mailto} className="underline underline-offset-4">
            {links.email}
          </a>
        </li>
        <li>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            GitHub
          </a>
        </li>
      </ul>
    </section>
  );
}
