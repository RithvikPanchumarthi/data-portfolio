import React, { useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { listEditions, recruiterHref, recruiterOutreachNote } from './registry.js';
import { copyToClipboard, isMinnesotaHq } from './data.js';
import { CATEGORY_ORDER, editionCategory } from './categories.js';
import { downloadTextFile, editionsCsv } from './sharePack.js';
import { SharePackButton } from './SharePackButton.jsx';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import { onExclusiveTabKeyDown } from './a11y.js';
import './directory.css';
import './edition-chrome.css';
import './print.css';

const copy = portfolioData.site.editions;

const EditionsDirectory = () => {
  const { editions, raw, kind, setCompany, backToDefault } = useCompanyEdition();
  const catalog = editions?.length ? editions : listEditions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [mnOnly, setMnOnly] = useState(false);
  const [copied, setCopied] = useState('');

  const categories = useMemo(() => {
    const present = new Set(catalog.map(editionCategory));
    return ['all', ...CATEGORY_ORDER.filter((label) => present.has(label))];
  }, [catalog]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalog.filter((item) => {
      const bucket = editionCategory(item);
      if (category !== 'all' && bucket !== category) return false;
      if (mnOnly && !isMinnesotaHq(item.hq)) return false;
      if (!needle) return true;
      const hay = `${item.name} ${item.slug} ${item.industry} ${item.hq} ${item.tagline} ${item.recruiterPitch} ${bucket}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [catalog, category, mnOnly, query]);

  const markCopied = (key) => {
    setCopied(key);
    window.setTimeout(() => setCopied(''), 1600);
  };

  const onCopyLink = async (item) => {
    const ok = await copyToClipboard(recruiterHref(item.slug));
    if (ok) markCopied(`${item.slug}:link`);
  };

  const onCopyNote = async (item) => {
    const ok = await copyToClipboard(recruiterOutreachNote(item));
    if (ok) markCopied(`${item.slug}:note`);
  };

  return (
    <div className="ed-dir" id="top">
      <header className="ed-chrome ed-chrome-light" style={{ '--ed-bg': '#f6f3ec', '--ed-fg': '#1c1915', '--ed-accent': '#1c1915', '--ed-on-accent': '#f6f3ec', '--ed-line': '#d8d1c6' }}>
        <div className="ed-chrome-mark">
          <p className="ed-chrome-kicker">{copy.directoryKicker}</p>
          <p className="ed-chrome-title">{copy.navLabel} ({catalog.length})</p>
        </div>
        <div className="ed-chrome-actions">
          <button type="button" aria-label={copy.backDefault} onClick={backToDefault}>
            {copy.backDefault}
          </button>
        </div>
      </header>

      <main id="main-content" className="ed-dir-hero">
        <p className="ed-dir-kicker">{copy.directoryKicker}</p>
        <h1>{copy.directoryTitle}</h1>
        <p>{copy.directoryLead}</p>
        {kind === 'unknown' ? (
          <p className="ed-dir-unknown" role="status">
            {copy.unknown} {raw ? `(${raw})` : ''}
          </p>
        ) : null}

        <div className="ed-dir-tools">
          <div>
            <label className="sr-only" htmlFor="ed-dir-search">{copy.searchLabel}</label>
            <input
              id="ed-dir-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
            />
          </div>
          <button
            type="button"
            className={mnOnly ? 'ed-dir-toggle is-on' : 'ed-dir-toggle'}
            aria-pressed={mnOnly}
            onClick={() => setMnOnly((value) => !value)}
          >
            {copy.mnHqLabel}
          </button>
          <button
            type="button"
            className="ed-dir-toggle ed-csv-export"
            onClick={() => downloadTextFile('rithvik-company-editions.csv', editionsCsv(catalog))}
          >
            {copy.exportCsv}
          </button>
        </div>

        <div
          className="ed-dir-pills"
          role="tablist"
          aria-label={copy.industryLabel}
          onKeyDown={(event) => onExclusiveTabKeyDown(event, categories, category, setCategory, (item) => item)}
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              className={category === item ? 'is-on' : undefined}
              aria-selected={category === item}
              tabIndex={category === item ? 0 : -1}
              onClick={() => setCategory(item)}
            >
              {item === 'all' ? copy.industryAll : item}
            </button>
          ))}
        </div>
      </main>

      {filtered.length === 0 ? (
        <p className="ed-dir-empty" role="status">{copy.empty}</p>
      ) : (
        <section className="ed-dir-grid" aria-label={copy.directoryTitle}>
          {filtered.map((item) => (
            <article key={item.slug} className="ed-dir-card">
              <div
                className="ed-dir-swatch"
                style={{ background: `linear-gradient(135deg, ${item.bg} 0%, ${item.accent} 100%)` }}
                aria-hidden="true"
              />
              <p className="ed-dir-meta">
                {editionCategory(item)} · {item.hq}
              </p>
              <h2>{item.name}</h2>
              <p>{item.recruiterPitch}</p>
              <div className="ed-dir-card-actions">
                <button type="button" onClick={() => setCompany(item.slug)}>
                  {copy.openEdition}
                </button>
                <button type="button" className="ghost" onClick={() => onCopyLink(item)}>
                  {copied === `${item.slug}:link` ? copy.copied : copy.copyLink}
                </button>
                <button type="button" className="ghost" onClick={() => onCopyNote(item)}>
                  {copied === `${item.slug}:note` ? copy.copied : copy.copyNote}
                </button>
                <SharePackButton meta={item} className="ghost ed-share-trigger" />
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};

export default EditionsDirectory;
