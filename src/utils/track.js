/**
 * GA4 helpers for the existing measurement ID in index.html (G-HSZSSRQ2ST).
 * No-ops when gtag is absent (local QA stubs, privacy blockers, or delayed load).
 * Event names and recommended params: docs/seo/SEO_AUDIT.md
 */

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

function outboundKind(url) {
  if (url.protocol === 'mailto:') return { event: 'contact_email_click', label: 'email' };
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'linktr.ee') return { event: 'resume_click', label: 'resume' };
  if (host === 'github.com') return { event: 'outbound_click', label: 'github' };
  if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) {
    return { event: 'outbound_click', label: 'linkedin' };
  }
  if (host === 'public.tableau.com') return { event: 'outbound_click', label: 'tableau' };
  if (host === 'formspree.io') return null;
  return { event: 'outbound_click', label: host };
}

export function trackOutboundHref(href, extra = {}) {
  if (!href || typeof window === 'undefined') return;
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return;
  }
  if (url.origin === window.location.origin) return;
  const kind = outboundKind(url);
  if (!kind) return;
  trackEvent(kind.event, {
    event_category: 'engagement',
    event_label: extra.label || kind.label,
    link_url: url.href,
    link_domain: url.hostname.replace(/^www\./, ''),
    transport_type: 'beacon',
    ...extra,
  });
}

export function installClickTracking() {
  const onClick = (event) => {
    const anchor = event.target.closest?.('a[href]');
    if (!anchor) return;
    const text = (anchor.getAttribute('aria-label') || anchor.textContent || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
    trackOutboundHref(anchor.href, text ? { link_text: text } : {});
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
