import React from 'react';
import EditionSwitcherBar from './EditionSwitcherBar.jsx';
import { DIRECTORY_SLUG, listEditions, writeCompanySlug } from './registry.js';
import './editions-shell.css';

export default function EditionsDirectory() {
  const editions = listEditions();

  return (
    <div className="ed-dir" id="top">
      <EditionSwitcherBar currentSlug={DIRECTORY_SLUG} />
      <main id="main-content" className="ed-dir-main">
        <p className="ed-dir-kicker">Recruiter editions</p>
        <h1>Company-themed portfolios</h1>
        <p className="ed-dir-lead">
          Custom recruiter editions of Rithvik Panchumarthi&apos;s data portfolio.
          Each layout is an unofficial homage. Facts come from the default portfolio
          module. Open an edition, or return to the default Workbench and Editorial views.
        </p>
        <section className="ed-dir-grid" aria-label="Registered recruiter editions">
          {editions.map((item) => (
            <article key={item.slug} className="ed-dir-card">
              <div
                className="ed-dir-swatch"
                style={{ background: item.accent }}
                aria-hidden="true"
              />
              <p className="ed-dir-meta">
                {item.industry} · {item.hq}
              </p>
              <h2>{item.name}</h2>
              <p>{item.tagline}</p>
              <button type="button" onClick={() => writeCompanySlug(item.slug)}>
                Open {item.shortName || item.name}
              </button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
