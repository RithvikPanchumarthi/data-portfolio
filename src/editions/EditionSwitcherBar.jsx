import React from 'react';
import { DIRECTORY_SLUG, listEditions, writeCompanySlug } from './registry.js';
import { showcaseLabel } from './fromPortfolio.js';
import './editions-shell.css';

export default function EditionSwitcherBar({ currentSlug, companyName }) {
  const editions = listEditions();
  const label = companyName
    ? showcaseLabel(companyName)
    : 'Custom Recruiter Edition · Rithvik Panchumarthi';

  return (
    <div className="ed-bar">
      <p className="ed-bar-label">{label}</p>
      <div className="ed-bar-actions">
        <label className="sr-only" htmlFor="ed-switcher">
          Switch recruiter edition
        </label>
        <select
          id="ed-switcher"
          value={currentSlug || ''}
          onChange={(event) => writeCompanySlug(event.target.value)}
        >
          <option value={DIRECTORY_SLUG}>All editions</option>
          {editions.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.shortName || item.name}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => writeCompanySlug(DIRECTORY_SLUG)}>
          All editions
        </button>
        <button type="button" onClick={() => writeCompanySlug(null)}>
          Default Portfolio
        </button>
      </div>
    </div>
  );
}
