import React, { createContext, useContext, useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { DIRECTORY_SLUG, recruiterHref } from './registry.js';
import { copyToClipboard, interpolate } from './data.js';
import { groupEditions } from './categories.js';
import { SharePackButton } from './SharePackButton.jsx';
import './edition-chrome.css';
import './print.css';

const copy = portfolioData.site.editions;

export const ChromeHostContext = createContext(false);

export const EditionChromeHost = ({ children, ...barProps }) => (
  <ChromeHostContext.Provider value={true}>
    <EditionChrome nested={false} {...barProps} />
    {children}
  </ChromeHostContext.Provider>
);

const EditionChrome = ({
  meta,
  editions,
  onBackToDefault,
  onSwitchEdition,
  tone = 'dark',
  nested = true,
}) => {
  const hosted = useContext(ChromeHostContext);
  const [copied, setCopied] = useState(false);
  const [query, setQuery] = useState('');
  const href = recruiterHref(meta.slug);

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const source = needle
      ? editions.filter((item) =>
          `${item.name} ${item.slug} ${item.hq} ${item.industry} ${item.tagline}`
            .toLowerCase()
            .includes(needle),
        )
      : editions;
    return groupEditions(source);
  }, [editions, query]);

  if (nested && hosted) return null;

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
      <header
        className={`ed-chrome ed-chrome-${tone}`}
        role="banner"
        style={{
          '--ed-bg': meta.bg,
          '--ed-fg': meta.fg,
          '--ed-accent': meta.accent,
        }}
      >
        <div className="ed-chrome-mark">
          <p className="ed-chrome-kicker">
            {interpolate(copy.disclaimer, { company: meta.name })}
          </p>
          <p className="ed-chrome-title">{meta.tagline}</p>
        </div>
        <div className="ed-chrome-actions">
          <label className="sr-only" htmlFor={`edition-jump-${meta.slug}`}>
            Search editions
          </label>
          <input
            id={`edition-jump-${meta.slug}`}
            type="search"
            className="ed-chrome-search"
            role="combobox"
            aria-label="Search editions"
            aria-autocomplete="list"
            aria-expanded={query.trim().length > 0}
            aria-controls={`edition-switch-${meta.slug}`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump"
            autoComplete="off"
          />
          <label className="sr-only" htmlFor={`edition-switch-${meta.slug}`}>
            {copy.switchLabel}
          </label>
          <select
            id={`edition-switch-${meta.slug}`}
            aria-label={copy.switchLabel}
            value={meta.slug}
            onChange={(event) => onSwitchEdition(event.target.value)}
          >
            <option value={DIRECTORY_SLUG}>{copy.directoryLink}</option>
            {groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <button type="button" aria-label={copy.directoryLink} onClick={() => onSwitchEdition(DIRECTORY_SLUG)}>
            {copy.directoryLink}
          </button>
          <button type="button" aria-label={copied ? copy.copied : copy.copyLink} onClick={onCopy}>
            {copied ? copy.copied : copy.copyLink}
          </button>
          <SharePackButton meta={meta} />
          <button type="button" className="ed-print-btn" aria-label={copy.printLabel} onClick={() => window.print()}>
            {copy.printLabel}
          </button>
          <button type="button" aria-label={copy.backDefault} onClick={onBackToDefault}>
            {copy.backDefault}
          </button>
        </div>
      </header>
    </>
  );
};

export default EditionChrome;
