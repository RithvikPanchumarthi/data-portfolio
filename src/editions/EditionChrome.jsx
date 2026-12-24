import React from 'react';
import { DIRECTORY_SLUG } from './registry.js';
import './edition-chrome.css';

const Bar = ({ meta, copy, editions, onBackToDefault, onSwitchEdition, placement }) => (
  <div className={`edition-bar edition-bar-${placement}`} role={placement === 'top' ? 'banner' : 'contentinfo'}>
    <div className="edition-bar-inner">
      <p className="edition-disclaimer">
        {copy.disclaimer}
        {' · '}
        {copy.ownerName}
        {' '}
        {copy.times}
        {' '}
        {meta.name}
      </p>
    </div>
    <div className="edition-bar-actions">
      <button type="button" onClick={onBackToDefault}>
        {copy.back}
      </button>
      <button type="button" onClick={() => onSwitchEdition(DIRECTORY_SLUG)}>
        {copy.allEditions}
      </button>
      <label className="sr-only" htmlFor={`edition-switch-${placement}`}>
        {copy.switchLabel}
      </label>
      <select
        id={`edition-switch-${placement}`}
        className="edition-switch"
        value={meta.slug}
        onChange={(event) => onSwitchEdition(event.target.value)}
        aria-label={copy.switchLabel}
      >
        {editions.map((edition) => (
          <option key={edition.slug} value={edition.slug}>
            {edition.name}
          </option>
        ))}
      </select>
    </div>
  </div>
);

const EditionChrome = ({
  meta,
  data,
  editions,
  onBackToDefault,
  onSwitchEdition,
  children,
}) => {
  const copy = {
    ...data.site.editions,
    ownerName: data.site.header.name,
  };

  return (
    <div className="edition-root" data-edition={meta.slug}>
      <a href="#edition-main" className="skip-link edition-skip">
        {data.site.a11y.skipToContent}
      </a>
      <Bar
        meta={meta}
        copy={copy}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
        placement="top"
      />
      <div id="edition-main">{children}</div>
      <Bar
        meta={meta}
        copy={copy}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
        placement="bottom"
      />
      <p className="edition-not-employment" style={{ padding: '0.75rem 1.25rem 1.75rem' }}>
        {copy.notEmployment}
      </p>
    </div>
  );
};

export default EditionChrome;
