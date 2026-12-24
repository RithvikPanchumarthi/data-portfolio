import React, { useMemo, useState } from 'react';
import { recruiterUrl } from './registry.js';
import { portfolioData } from '../data/portfolioData.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './directory.css';

const copy = portfolioData.site.editions;

const CopyLinkButton = ({ slug }) => {
  const [state, setState] = useState('idle');

  const onCopy = async () => {
    const url = recruiterUrl(slug);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(copy.copyLink, url);
    }
    setState('copied');
    window.setTimeout(() => setState('idle'), 1600);
  };

  return (
    <button type="button" className="ed-dir-copy" onClick={onCopy}>
      {state === 'copied' ? copy.copied : copy.copyLink}
    </button>
  );
};

const EditionsDirectory = ({ unknownSlug }) => {
  const { editions, openEdition, closeEdition } = useCompanyEdition();
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('all');

  const industries = useMemo(
    () => [...new Set(editions.map((edition) => edition.industry))].sort(),
    [editions],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return editions.filter((edition) => {
      if (industry !== 'all' && edition.industry !== industry) return false;
      if (!needle) return true;
      const hay = [edition.name, edition.slug, edition.hq, edition.industry, edition.tagline, edition.recruiterPitch]
        .join(' ')
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [editions, industry, query]);

  return (
    <div className="ed-dir">
      <a href="#edition-directory" className="skip-link">
        {portfolioData.site.a11y.skipToContent}
      </a>
      <header className="ed-dir-bar">
        <button type="button" onClick={closeEdition}>
          {copy.back}
        </button>
        <p>{copy.directoryKicker}</p>
      </header>

      <main id="edition-directory" className="ed-dir-main">
        <p className="ed-dir-kicker">{copy.directoryKicker}</p>
        <h1>{copy.directoryTitle}</h1>
        <p className="ed-dir-lead">{copy.directoryLead}</p>
        {unknownSlug ? (
          <p className="ed-dir-unknown" role="status">
            {copy.unknownLead.replace('{slug}', unknownSlug)}
          </p>
        ) : null}

        <div className="ed-dir-tools">
          <label className="ed-dir-search">
            <span>{copy.searchLabel}</span>
            <input
              type="search"
              value={query}
              placeholder={copy.searchPlaceholder}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="ed-dir-filter">
            <span>{copy.filterLabel}</span>
            <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
              <option value="all">{copy.filterAll}</option>
              {industries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="ed-dir-count" role="status">
          {(filtered.length === 1 ? copy.resultsLabelOne : copy.resultsLabel).replace(
            '{count}',
            String(filtered.length),
          )}
        </p>

        {filtered.length === 0 ? (
          <p>{copy.emptyLabel}</p>
        ) : (
          <ul className="ed-dir-grid">
            {filtered.map((edition) => (
              <li key={edition.slug}>
                <article
                  className="ed-dir-card"
                  style={{
                    '--preview-bg': edition.bg,
                    '--preview-fg': edition.fg,
                    '--preview-accent': edition.accent,
                  }}
                >
                  <button
                    type="button"
                    className="ed-dir-preview"
                    onClick={() => openEdition(edition.slug)}
                    aria-label={`${copy.previewLabel}: ${edition.name}`}
                  >
                    <span className="ed-dir-swatch" aria-hidden="true" />
                    <span className="ed-dir-layout">{edition.layoutStyle}</span>
                    <h2>{edition.name}</h2>
                    <span className="ed-dir-meta">
                      {edition.hq}
                      {' · '}
                      {edition.industry}
                    </span>
                    <span className="ed-dir-tagline">{edition.tagline}</span>
                  </button>
                  <p className="ed-dir-pitch">{edition.recruiterPitch}</p>
                  <div className="ed-dir-actions">
                    <button type="button" className="ed-dir-open" onClick={() => openEdition(edition.slug)}>
                      {copy.openEdition}
                    </button>
                    <CopyLinkButton slug={edition.slug} />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default EditionsDirectory;
