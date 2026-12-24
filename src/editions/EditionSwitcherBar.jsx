import React from 'react';
import { DIRECTORY_SLUG, listEditions } from './registry.js';
import './edition-switcher.css';

const Mark = () => (
  <svg className="ed-switch__mark" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 12h12M12 8v8" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function EditionSwitcherBar({ currentSlug, companyName, onNavigate }) {
  const editions = listEditions();
  const selectValue = currentSlug || DIRECTORY_SLUG;
  const partner = companyName || 'All Editions';

  const onSelect = (event) => {
    const value = event.target.value;
    onNavigate(value === DIRECTORY_SLUG ? DIRECTORY_SLUG : value);
  };

  return (
    <div className="ed-switch" role="region" aria-label="Recruiter edition switcher">
      <Mark />
      <p className="ed-switch__copy">
        Custom Recruiter Edition · Rithvik Panchumarthi × {partner}
      </p>
      <div className="ed-switch__actions">
        <label>
          Switch edition
          <select value={selectValue} onChange={onSelect}>
            <option value={DIRECTORY_SLUG}>All editions</option>
            {editions.map((edition) => (
              <option key={edition.slug} value={edition.slug}>
                {edition.shortName || edition.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => onNavigate(DIRECTORY_SLUG)}>
          All editions
        </button>
        <button type="button" onClick={() => onNavigate(null)}>
          Default Portfolio
        </button>
      </div>
    </div>
  );
}
