import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

const EditionsEntryButton = ({ short = false }) => {
  const { openDirectory } = useCompanyEdition();
  return (
    <button type="button" className="editions-entry" onClick={openDirectory}>
      {short ? copy.navShort : copy.navLabel}
    </button>
  );
};

export default EditionsEntryButton;
