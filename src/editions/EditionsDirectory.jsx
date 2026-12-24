import React from 'react';
import { listEditions } from './registry.js';
import EditionSwitcherBar from './EditionSwitcherBar.jsx';
import './edition-directory.css';

export default function EditionsDirectory({ onNavigate }) {
  const editions = listEditions();

  return (
    <div className="ed-dir">
      <EditionSwitcherBar currentSlug="all" companyName="All Editions" onNavigate={onNavigate} />
      <main id="main-content">
        <p className="ed-dir__hq">Recruiter editions directory</p>
        <h1>Custom recruiter editions</h1>
        <p className="ed-dir__lead">
          Unofficial, company-themed layouts of Rithvik Panchumarthi&apos;s verified data-engineering
          work. Each page is a custom homage for recruiters. No employment or official affiliation
          is claimed.
        </p>
        <ul className="ed-dir__grid">
          {editions.map((edition) => (
            <li key={edition.slug}>
              <button
                type="button"
                className="ed-dir__card"
                style={{ '--ed-accent': edition.accent }}
                onClick={() => onNavigate(edition.slug)}
              >
                <span className="ed-dir__swatch" aria-hidden="true" />
                <p className="ed-dir__hq">
                  {edition.hq} · {edition.industry}
                </p>
                <h2>{edition.name}</h2>
                <p className="ed-dir__tag">{edition.tagline}</p>
              </button>
            </li>
          ))}
        </ul>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Geometric marks only. No claim
          of employment or official affiliation with listed companies.
        </footer>
      </main>
    </div>
  );
}
