import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { listEditions, navigateCompany } from './registry.js';
import './plugin.css';

const owner = portfolioData.site.header.name;

const EditionsDirectory = () => {
  const editions = listEditions();

  return (
    <div className="ed-dir">
      <a href="#edition-directory" className="skip-link">
        {portfolioData.site.a11y.skipToContent}
      </a>
      <header className="ed-bar" style={{ '--ed-bar-bg': '#1a1916', '--ed-bar-fg': '#f4f1ea', '--ed-bar-accent': '#e8d48b' }}>
        <p className="ed-bar-kicker">Custom Recruiter Edition · {owner} × Directory</p>
        <div className="ed-bar-controls">
          <button type="button" onClick={() => navigateCompany(null)}>
            Default Portfolio
          </button>
        </div>
      </header>
      <main id="edition-directory" className="ed-dir-main">
        <p className="ed-dir-kicker">Recruiter editions</p>
        <h1>Company-themed portfolios</h1>
        <p className="ed-dir-lead">
          Each edition is an unofficial custom homage for recruiters. Layouts are
          inspired by how those companies present products. Facts come only from
          this site&apos;s verified portfolio data. No employment or affiliation
          is claimed.
        </p>
        <ul className="ed-dir-grid">
          {editions.map((edition) => (
            <li key={edition.slug}>
              <button
                type="button"
                className="ed-dir-card"
                style={{ '--ed-accent': edition.accent }}
                onClick={() => navigateCompany(edition.slug)}
              >
                <span className="ed-dir-swatch" aria-hidden="true" />
                <h2>{edition.name}</h2>
                <p className="ed-dir-meta">
                  {edition.hq} · {edition.industry}
                </p>
                <p className="ed-dir-tag">{edition.tagline}</p>
                <p className="ed-dir-desc">{edition.description}</p>
              </button>
            </li>
          ))}
        </ul>
        <p className="ed-dir-note">
          Unofficial custom portfolio homage created for recruiters. These pages
          do not claim employment, endorsement, or official affiliation with any
          listed company.
        </p>
      </main>
    </div>
  );
};

export default EditionsDirectory;
