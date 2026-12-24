import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { DIRECTORY_SLUG, recruiterHref } from './registry.js';
import { interpolate } from './data.js';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

const EditionChrome = ({
  meta,
  editions,
  onBackToDefault,
  onSwitchEdition,
  tone = 'dark',
}) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const href = recruiterHref(meta.slug);
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt('Copy recruiter link', href);
    }
  };

  return (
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
        <button type="button" onClick={onBackToDefault}>
          {copy.backDefault}
        </button>
      </div>
    </header>
  );
};

export default EditionChrome;
