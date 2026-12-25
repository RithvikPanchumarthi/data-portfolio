import React, { useId, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const RAILS = [
  { id: 'curi', label: 'Curi Health analytics' },
  { id: 'fsb', label: 'Order-to-warehouse' },
  { id: 'local', label: 'Twin Cities readiness' },
];

const Mark = () => (
  <svg className="patterson__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="6" y="8" width="36" height="32" fill="none" stroke="#008080" strokeWidth="3" />
    <path d="M6 18h36M16 8v32" stroke="#002B5C" strokeWidth="3" />
  </svg>
);

export default function PattersonEdition({ meta }) {
  const [rail, setRail] = useState('curi');
  const baseId = useId();
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const silver = portfolioData.pipelines.stages.find((stage) => stage.key === 'silver');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const scsu = portfolioData.profile.education[0];

  const onKey = (event) => {
    const index = RAILS.findIndex((item) => item.id === rail);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setRail(RAILS[(index + 1) % RAILS.length].id);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setRail(RAILS[(index - 1 + RAILS.length) % RAILS.length].id);
    }
  };

  return (
    <div className="patterson">
      <main id="main-content">
        <header className="patterson__mast">
          <Mark />
          <p className="patterson__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Healthcare distribution and analytics brief</h1>
          <p>
            St. Paul distribution framing for verified health-adjacent data work. Curi medical and
            insurance analytics on one rail. FSB / Jade Kitchen storefront-to-warehouse on the
            other. Twin Cities residency on the third.
          </p>
        </header>

        <div role="tablist" aria-label="Distribution brief rails" onKeyDown={onKey}>
          {RAILS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-${item.id}`}
              aria-selected={rail === item.id}
              aria-controls={`${baseId}-panel`}
              tabIndex={rail === item.id ? 0 : -1}
              onClick={() => setRail(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="patterson__brief">
          <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${rail}`}>
            {rail === 'curi' && (
              <>
                <h2>{curi.role} at {curi.company}</h2>
                <p>{portfolioData.pipelines.context.summary}</p>
                <ul>
                  {curi.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </>
            )}
            {rail === 'fsb' && (
              <>
                <h2>FSB / Jade Kitchen order-to-warehouse</h2>
                <p>
                  Current domain is FSB / Jade Kitchen, with companion storefront FSB-User (19
                  merged PRs) and Data-Software (177 PRs, 164 merged). On 653 demo orders over 90
                  days, 46/46 product and QA checks passed. Demo window, not production traction.
                </p>
                <p>{martian.architecture.controls[0].note}</p>
              </>
            )}
            {rail === 'local' && (
              <>
                <h2>Twin Cities local readiness</h2>
                <p>
                  Candidate location: {portfolioData.profile.location}. Curi seat: {curi.location}.
                  Patterson HQ framing is St. Paul, MN.
                </p>
                <p>
                  Minnesota graduate work: {scsu.degree} at {scsu.school} ({scsu.start} to {scsu.end}).
                  Earlier Minnesota role: Graduate Research Assistant, St. Cloud State University
                  (Jan 2022 to Dec 2022).
                </p>
              </>
            )}
          </div>
          <aside>
            <h2>Silver entity family</h2>
            <ul>
              {silver.entities.map((entity) => (
                <li key={entity}>{entity}</li>
              ))}
            </ul>
            <p>
              Healthcare-adjacent tables on record: claim, policy, risk, coverage. No UCF DARE
              copy (not in the portfolio data module).
            </p>
          </aside>
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Folder-grid mark is geometric.
          Not affiliated with, employed by, or endorsed by Patterson Companies, Inc.
        </footer>
      </main>
    </div>
  );
}
