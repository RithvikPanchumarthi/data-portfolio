import { useEffect } from 'react';

export const useEditionFonts = (href) => {
  useEffect(() => {
    if (!href) return undefined;
    const existing = document.head.querySelector(`link[data-edition-font="${href}"]`);
    if (existing) return undefined;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.setAttribute('data-edition-font', href);
    document.head.appendChild(link);
    return undefined;
  }, [href]);
};
