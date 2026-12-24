import React from 'react';
import './shell.css';

export default function EditionDirectory({ editions, unknown, onSwitchEdition }) {
  return (
    <main id="main-content" className="edition-dir">
      <h1>Custom recruiter editions</h1>
      <p className="edition-dir__lede">
        Independent showcases of Rithvik Panchumarthi&apos;s verified data-engineering work,
        mapped to company themes. These are not employment claims, official brand pages,
        or endorsements.
      </p>
      {unknown ? (
        <p className="edition-dir__note" role="status">
          No edition named "{unknown}". Pick one below, or return to the default portfolio.
        </p>
      ) : null}
      {editions.length === 0 ? (
        <p>No editions are registered yet.</p>
      ) : (
        <div className="edition-dir__grid">
          {editions.map((edition) => (
            <button
              key={edition.slug}
              type="button"
              className="edition-dir__card"
              onClick={() => onSwitchEdition(edition.slug)}
            >
              <span
                className="edition-dir__swatch"
                style={{ background: edition.accent }}
                aria-hidden="true"
              />
              <h2>{edition.name}</h2>
              <p className="edition-dir__meta">
                {edition.industry} · {edition.hq}
              </p>
              <p>{edition.tagline}</p>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
