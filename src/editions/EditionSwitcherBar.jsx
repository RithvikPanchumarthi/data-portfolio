import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import {
  DIRECTORY_SLUG,
  getEditionMeta,
  listEditions,
  navigateCompany,
} from './registry.js';
import './plugin.css';

const owner = portfolioData.site.header.name;

const EditionSwitcherBar = ({ slug }) => {
  const meta = getEditionMeta(slug);
  const editions = listEditions();
  const company = meta?.name || slug;

  return (
    <header className="ed-bar">
      <p className="ed-bar-kicker">
        Custom Recruiter Edition · {owner} × {company}
      </p>
      <div className="ed-bar-controls">
        <label>
          <span className="sr-only">Switch recruiter edition</span>
          <select
            value={slug}
            onChange={(event) => navigateCompany(event.target.value)}
          >
            {editions.map((edition) => (
              <option key={edition.slug} value={edition.slug}>
                {edition.shortName || edition.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => navigateCompany(DIRECTORY_SLUG)}>
          All editions
        </button>
        <button type="button" onClick={() => navigateCompany(null)}>
          Default Portfolio
        </button>
      </div>
    </header>
  );
};

export default EditionSwitcherBar;
