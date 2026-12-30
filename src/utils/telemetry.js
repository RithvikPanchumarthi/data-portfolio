function loadOnIdle(src) {
  const load = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(load, { timeout: 4000 });
  } else if (document.readyState === 'complete') {
    load();
  } else {
    window.addEventListener('load', load, { once: true });
  }
}

const gaId = import.meta.env.VITE_GA4_ID && import.meta.env.VITE_GA4_ID.trim();
if (gaId) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', gaId);
  loadOnIdle('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId));
}

const clarityId = import.meta.env.VITE_CLARITY_ID && import.meta.env.VITE_CLARITY_ID.trim();
if (clarityId) {
  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  loadOnIdle('https://www.clarity.ms/tag/' + encodeURIComponent(clarityId));
}
