import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { DIRECTORY_SLUG, recruiterHref } from './registry.js';
import { copyToClipboard, interpolate } from './data.js';
import './edition-chrome.css';
import './print.css';

const copy = portfolioData.site.editions;

const EditionChrome = ({
  meta,
  editions,
  onBackToDefault,
  onSwitchEdition,
  tone = 'dark',
}) => {
  const [copied, setCopied] = useState(false);
  const href = recruiterHref(meta.slug);

  const onCopy = async () => {
    const ok = await copyToClipboard(href);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <>
      <div className="ed-print-banner">
        <p>{interpolate(copy.printBanner, { company: meta.name })}</p>
        <p className="ed-print-url">{href}</p>
        <p>{interpolate(copy.unofficial, { company: meta.name })}</p>
      </div>
      <header className={`ed-chrome ed-chrome-${tone}`} role="banner">
        <div className="ed-chrome-mark">
          <p className="ed-chrome-kicker">
            {interpolate(copy.disclaimer, { company: meta.name })}
          </p>
          <p className="ed-chrome-title">{meta.tagline}</p>
        </div>
        <div className="ed-chrome-actions">
          <label className="sr-only" htmlFor={`edition-switch-${meta.slug}`}>
            {copy.switchLabel}
          </label>
          <select
            id={`edition-switch-${meta.slug}`}
            value={meta.slug}
            onChange={(event) => onSwitchEdition(event.target.value)}
          >
            {editions.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => onSwitchEdition(DIRECTORY_SLUG)}>
            {copy.directoryLink}
          </button>
          <button type="button" onClick={onCopy}>
            {copied ? copy.copied : copy.copyLink}
          </button>
          <button type="button" className="ed-print-btn" onClick={() => window.print()}>
            {copy.printLabel}
          </button>
          <button type="button" onClick={onBackToDefault}>
            {copy.backDefault}
          </button>
        </div>
      </header>
    </>
  );
};

export default EditionChrome;
