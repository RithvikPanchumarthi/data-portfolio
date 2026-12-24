import React, { useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { recruiterHref } from './registry.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './directory.css';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

const EditionsDirectory = () => {
  const { editions, raw, kind, setCompany, backToDefault } = useCompanyEdition();
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('all');
  const [copied, setCopied] = useState('');

  const industries = useMemo(
    () => ['all', ...Array.from(new Set(editions.map((item) => item.industry))).sort()],
    [editions],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return editions.filter((item) => {
      const industryOk = industry === 'all' || item.industry === industry;
      if (!industryOk) return false;
      if (!needle) return true;
      const hay = `${item.name} ${item.industry} ${item.hq} ${item.tagline} ${item.recruiterPitch}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [editions, industry, query]);

  const onCopy = async (slug) => {
    const href = recruiterHref(slug);
    try {
      await navigator.clipboard.writeText(href);
      setCopied(slug);
      window.setTimeout(() => setCopied(''), 1600);
    } catch {
      window.prompt('Copy recruiter link', href);
    }
  };

  return (
    <div className="ed-dir" id="top">
      <header className="ed-chrome ed-chrome-light" style={{ '--ed-bg': '#f6f3ec', '--ed-fg': '#1c1915', '--ed-accent': '#1c1915', '--ed-on-accent': '#f6f3ec', '--ed-line': '#d8d1c6' }}>
        <div className="ed-chrome-mark">
          <p className="ed-chrome-kicker">{copy.directoryKicker}</p>
          <p className="ed-chrome-title">{copy.navLabel}</p>
        </div>
        <div className="ed-chrome-actions">
          <button type="button" onClick={backToDefault}>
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
          <div>
            <label className="sr-only" htmlFor="ed-dir-industry">{copy.industryLabel}</label>
            <select
              id="ed-dir-industry"
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
            >
              {industries.map((item) => (
                <option key={item} value={item}>
                  {item === 'all' ? copy.industryAll : item}
                </option>
              ))}
            </select>
          </div>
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
                {item.industry} · {item.hq}
              </p>
              <h2>{item.name}</h2>
              <p>{item.recruiterPitch}</p>
              <div className="ed-dir-card-actions">
                <button type="button" onClick={() => setCompany(item.slug)}>
                  {copy.openEdition}
                </button>
                <button type="button" className="ghost" onClick={() => onCopy(item.slug)}>
                  {copied === item.slug ? copy.copied : copy.copyLink}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};

export default EditionsDirectory;
