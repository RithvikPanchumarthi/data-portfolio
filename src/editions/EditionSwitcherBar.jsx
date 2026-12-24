import React, { useContext } from 'react';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import EditionChrome, { ChromeHostContext } from './EditionChrome.jsx';

export default function EditionSwitcherBar({
  currentSlug,
  companyName,
  meta: metaProp,
  editions: editionsProp,
  onBackToDefault,
  onSwitchEdition,
}) {
  const hosted = useContext(ChromeHostContext);
  const ctx = useCompanyEdition();
  if (hosted) return null;

  const meta =
    metaProp ||
    ctx.meta ||
    (currentSlug
      ? {
          slug: currentSlug,
          name: companyName || currentSlug,
          tagline: '',
          accent: '#1c1915',
          bg: '#111111',
          fg: '#f4f4f4',
        }
      : null);
  if (!meta) return null;

  return (
    <EditionChrome
      meta={meta}
      editions={editionsProp || ctx.editions}
      onBackToDefault={onBackToDefault || ctx.backToDefault}
      onSwitchEdition={onSwitchEdition || ctx.setCompany}
    />
  );
}
