import React from 'react';
import { useViewMode } from '../hooks/useViewMode';
import { portfolioData } from '../data/portfolioData.js';

const copy = portfolioData.site.views;

const OPTIONS = [
  { key: 'editorial', label: copy.editorial },
  { key: 'workbench', label: copy.workbench },
];

const ViewToggle = () => {
  const { mode, setMode } = useViewMode();

  const onKeyDown = (event) => {
    const index = OPTIONS.findIndex((option) => option.key === mode);
    const direction = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[event.key];
    if (!direction) return;
    const next = (index + direction + OPTIONS.length) % OPTIONS.length;
    event.preventDefault();
    setMode(OPTIONS[next].key);
    event.currentTarget.children[next].focus();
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
