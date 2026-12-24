import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

export const EditionsEntryButton = () => {
  const { openDirectory } = useCompanyEdition();
  return (
    <button type="button" className="editions-entry" onClick={openDirectory} aria-label={copy.buttonAria}>
      {copy.buttonLabel}
    </button>
  );
};
