import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const copy = portfolioData.site.contact;
const fields = copy.fields;

const emptyForm = { name: '', email: '', subject: '', message: '' };

// Input hints per field (Modern Web Guidance: forms → autofill and input hints).
const fieldProps = {
  name: { type: 'text', autoComplete: 'name', enterKeyHint: 'next', maxLength: 100 },
  email: {
    type: 'email',
    autoComplete: 'email',
    enterKeyHint: 'next',
    autoCorrect: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    maxLength: 254,
  },
  subject: { type: 'text', autoComplete: 'off', enterKeyHint: 'next', maxLength: 150 },
};

const isExternal = (href) => /^https?:/.test(href ?? '');

const NewTab = () => <span className="sr-only"> {copy.newTabLabel}</span>;

/** Splits "Name *" into the label text and a visual-only asterisk; `required` already tells screen readers. */
const FieldLabel = ({ htmlFor, label }) => {
  const required = label.trim().endsWith('*');
  const text = required ? label.trim().slice(0, -1).trim() : label;
  return (
    <label htmlFor={htmlFor} className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
      {text}
      {required && <span aria-hidden="true"> *</span>}
    </label>
  );
};

const FieldError = ({ id, children }) => (
  <p id={id} className="field-error mt-2 text-sm">
    <span role="img" aria-label="Error">⚠</span> {children}
  </p>
);

/**
 * Keeps aria-invalid and aria-describedby in step with CSS :user-invalid, and announces an error
 * once, through one polite live region, when the user leaves a field
 * (Modern Web Guidance: validate-input-after-interaction, accessible-error-announcement).
 */
const useUserInvalidAria = (formRef, announcerRef) => {
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return undefined;

    const supportsUserInvalid = CSS.supports?.('selector(:user-invalid)');
    const touched = new WeakSet();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    let announceTimer;
    let announcedField;

    const isUserInvalid = (el) =>
      supportsUserInvalid ? el.matches(':user-invalid') : touched.has(el) && !el.validity.valid;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error) return;
      const label = el.labels?.[0]?.textContent.replace('*', '').trim();
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = `${label}: Error: ${error.textContent.replace('⚠', '').trim()}`;
      }, 500);
    };

    const sync = (el, announce = false) => {
      if (!el.matches?.('input, textarea')) return;
      const invalid = isUserInvalid(el);
      el.classList.toggle('user-invalid-fallback', !supportsUserInvalid && invalid);
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const onBlur = (e) => {
      if (e.target.value) touched.add(e.target);
      sync(e.target, true);
    };
    const onInput = (e) => {
      if (e.target.hasAttribute('aria-invalid')) sync(e.target);
    };
    // A failed submit fires 'invalid' on each failing field, in DOM order. The browser's bubble is
    // suppressed (it covered the inline error), so focus the first invalid field ourselves; focusing it
    // makes screen readers read its error through aria-describedby.
    let focusPending = false;
    const onInvalid = (e) => {
      e.preventDefault();
      touched.add(e.target);
      announced.add(e.target);
      sync(e.target);
      if (!focusPending) {
        focusPending = true;
        const first = e.target;
        setTimeout(() => {
          focusPending = false;
          first.focus();
        });
      }
    };

    [...form.elements].forEach((el) => sync(el));
    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);
    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [formRef, announcerRef]);
};

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef(null);
  const announcerRef = useRef(null);

  useUserInvalidAria(formRef, announcerRef);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(copy.formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        // Includes Formspree's `_gotcha` honeypot, which only bots fill in.
        body: JSON.stringify({ ...formData, _gotcha: form.elements._gotcha?.value ?? '' }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData(emptyForm);
        // Reset the form too, so :user-invalid clears on the now-empty fields.
        form.reset();

        if (typeof gtag !== 'undefined') {
          gtag('event', copy.analytics.event, {
            event_category: copy.analytics.category,
            event_label: copy.analytics.label,
          });
        }
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactRows = copy.rows;

  const renderInput = (key) => (
    <div className="contact-field">
      <FieldLabel htmlFor={key} label={fields[key].label} />
      <input
        id={key}
        name={key}
        value={formData[key]}
        onChange={handleChange}
        required
        data-error={`${key}-error`}
        className="contact-input"
        placeholder={fields[key].placeholder}
        {...fieldProps[key]}
      />
      <FieldError id={`${key}-error`}>{fields[key].error}</FieldError>
    </div>
  );

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container-max">
        <SectionHeader label={copy.label} />

        <Reveal>
          <h2 className="font-display text-[12vw] lg:text-hero leading-none tracking-tight mb-8 text-foreground">
            {copy.heading}
          </h2>
        </Reveal>

        <Reveal>
          <div className="w-full h-px bg-border mb-12 lg:mb-16" />
        </Reveal>

        <Reveal className="mb-12 lg:mb-16 max-w-2xl">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground font-light leading-tight mb-4">
            {copy.promptLines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h3>
          <p className="text-sm text-muted-foreground tracking-widest uppercase">
            {copy.promptNote}
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            action={copy.formspreeUrl}
            method="POST"
            aria-label={copy.label}
            className="space-y-8"
          >
            <p className="text-xs text-muted-foreground">{copy.requiredNote}</p>

            <div className="grid md:grid-cols-2 gap-8">
              {renderInput('name')}
              {renderInput('email')}
            </div>

            {renderInput('subject')}

            <div className="contact-field">
              <FieldLabel htmlFor="message" label={fields.message.label} />
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                maxLength={5000}
                data-error="message-error"
                className="contact-input resize-y min-h-[8rem]"
                placeholder={fields.message.placeholder}
              />
              <FieldError id="message-error">{fields.message.error}</FieldError>
            </div>

            {/* Honeypot for spam bots: hidden from people, screen readers and the tab order. */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="_gotcha">Leave this empty</label>
              <input type="text" id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            {/* Enabled until a submit is in flight, so an incomplete form still shows its errors. */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="contact-submit text-sm tracking-widest uppercase text-foreground hover:text-accent underline underline-offset-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? copy.sendingLabel : copy.submitLabel}
            </button>

            <div role="status">
              {submitStatus === 'success' && (
                <p className="text-sm text-foreground border-l-2 border-accent pl-4">
                  {copy.successMessage}
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="field-error-box text-sm border-l-2 pl-4">
                  <span role="img" aria-label="Error">⚠</span> {copy.errorMessage}
                </p>
              )}
            </div>
            <p ref={announcerRef} aria-live="polite" className="sr-only" />
          </form>

          <div className="space-y-0 max-w-2xl">
            {contactRows.map((row, index) => {
              const inner = (
                <>
                  <span className="text-sm text-muted-foreground tracking-widest uppercase">{row.label}</span>
                  <span className="contact-row-value text-muted-foreground flex items-center gap-3 text-right">
                    {row.value}
                    {row.href && <span aria-hidden="true" className="contact-row-arrow inline-block">↗</span>}
                    {isExternal(row.href) && <NewTab />}
                  </span>
                </>
              );

              const rowClass =
                'contact-row flex items-center justify-between gap-6 border-t border-border py-5 md:py-6 px-4 -mx-4';

              return row.href ? (
                <Reveal as="a" key={row.label} href={row.href} delay={index * 0.08} className={rowClass}
                  {...(isExternal(row.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {inner}
                </Reveal>
              ) : (
                <Reveal key={row.label} delay={index * 0.08} className={rowClass}>
                  {inner}
                </Reveal>
              );
            })}
            <div className="border-t border-border" />
          </div>
        </div>

        <Reveal className="mt-16 lg:mt-24 pt-12 lg:pt-16 border-t border-border">
          <p className="text-sm text-muted-foreground mb-6 lg:mb-8 tracking-widest uppercase">
            {copy.directLabel}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 md:gap-16">
            {copy.directLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-lg lg:text-xl text-muted-foreground hover:text-accent transition-colors underline underline-offset-4 break-all sm:break-normal"
              >
                {link.label}
                {link.external && <NewTab />}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal
          as="footer"
          className="mt-24 lg:mt-32 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {copy.footerName}. {copy.footerCredit}
          </p>
          <a
            href={portfolioData.site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-accent transition-colors underline underline-offset-4"
          >
            {copy.linkedinCta}
            <NewTab />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
