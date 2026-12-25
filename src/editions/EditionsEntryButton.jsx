import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { listEditions } from './registry.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

const EditionsEntryButton = () => {
  const { openDirectory, editions } = useCompanyEdition();
  const count = (editions?.length ? editions : listEditions()).length;
  return (
    <button type="button" className="editions-entry" onClick={openDirectory} title={copy.navLabel}>
      {`${copy.navLabel} (${count})`}
    </button>
  );
};

export default EditionsEntryButton;
