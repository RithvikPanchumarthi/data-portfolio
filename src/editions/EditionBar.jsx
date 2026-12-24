import React from 'react';
import { DIRECTORY_SLUG } from './registry';

const showcaseLabel = (meta) =>
  `Custom Recruiter Edition · Rithvik Panchumarthi × ${meta.name}`;

const EditionBar = ({
  meta,
  editions,
  onBackToDefault,
  onSwitchEdition,
  directory = false,
}) => (
  <header className="edition-bar">
    <p className="edition-disclaimer m-0 flex-1 min-w-[12rem]">
      {directory
        ? 'Custom Recruiter Editions · Rithvik Panchumarthi'
        : showcaseLabel(meta)}
    </p>
    <label className="sr-only" htmlFor="edition-switcher">
      Switch recruiter edition
    </label>
    <select
      id="edition-switcher"
      value={directory ? DIRECTORY_SLUG : meta?.slug ?? ''}
      onChange={(event) => {
        const value = event.target.value;
        if (value === '') onBackToDefault();
        else onSwitchEdition(value);
      }}
    >
      <option value="">Default portfolio</option>
      <option value={DIRECTORY_SLUG}>All editions</option>
      {editions.map((item) => (
        <option key={item.slug} value={item.slug}>
          {item.name}
        </option>
      ))}
    </select>
    <button type="button" onClick={onBackToDefault}>
      Default portfolio
    </button>
    {!directory && (
      <button type="button" onClick={() => onSwitchEdition(DIRECTORY_SLUG)}>
        All editions
      </button>
    )}
  </header>
);

export default EditionBar;
export { showcaseLabel };
