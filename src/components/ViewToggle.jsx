import React from 'react';
import { useViewMode } from '../hooks/useViewMode';
import { portfolioData } from '../data/portfolioData.js';

const copy = portfolioData.site.views;

const OPTIONS = [
  { key: 'workbench', label: copy.workbench },
  { key: 'editorial', label: copy.editorial },
];

const ViewToggle = () => {
  const { mode, setMode } = useViewMode();

  const onKeyDown = (event) => {
    const index = OPTIONS.findIndex((option) => option.key === mode);
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setMode(OPTIONS[(index + 1) % OPTIONS.length].key);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setMode(OPTIONS[(index - 1 + OPTIONS.length) % OPTIONS.length].key);
    }
  };

  return (
    <div className="view-toggle" role="radiogroup" aria-label={copy.groupLabel} onKeyDown={onKeyDown}>
      {OPTIONS.map((option) => {
        const checked = mode === option.key;
        return (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            className={`view-toggle-option${checked ? ' is-active' : ''}`}
            onClick={() => setMode(option.key)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default ViewToggle;
