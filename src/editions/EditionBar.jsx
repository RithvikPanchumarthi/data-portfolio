import React from 'react';
import { DIRECTORY_SLUG } from './useEditionQuery';
import './shell.css';

export default function EditionBar({
  currentSlug,
  editions,
  onBackToDefault,
  onSwitchEdition,
  onOpenDirectory,
}) {
  const value = currentSlug || DIRECTORY_SLUG;

  return (
    <div className="edition-bar" role="region" aria-label="Recruiter edition switcher">
      <p className="edition-bar__brand">Custom recruiter editions</p>
      <button type="button" onClick={onBackToDefault}>
        Default portfolio
      </button>
      <button type="button" onClick={onOpenDirectory}>
        All editions
      </button>
      <label>
        Edition
        <select
          value={value}
          onChange={(event) => onSwitchEdition(event.target.value)}
        >
          <option value={DIRECTORY_SLUG}>Directory</option>
          {editions.map((edition) => (
            <option key={edition.slug} value={edition.slug}>
              {edition.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
