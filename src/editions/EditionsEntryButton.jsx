import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { listEditions } from './registry.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import './edition-chrome.css';

const copy = portfolioData.site.editions;

const EditionsEntryButton = ({ short = false }) => {
  const { openDirectory, editions } = useCompanyEdition();
  const count = (editions?.length ? editions : listEditions()).length;
  return (
    <button type="button" className="editions-entry" onClick={openDirectory} title={copy.navLabel}>
      <span className={short ? 'hidden sm:inline' : undefined}>{`${copy.navLabel} (${count})`}</span>
      {short && <span className="sm:hidden">{`${copy.navShort} (${count})`}</span>}
    </button>
  );
};

export default EditionsEntryButton;
