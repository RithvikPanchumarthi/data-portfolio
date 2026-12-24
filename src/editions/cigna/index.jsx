import React, { useId, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const TABS = [
  { id: 'lakehouse', label: 'Databricks Lakehouse' },
  { id: 'migration', label: 'Cloud Migration (Midtown Azure)' },
  { id: 'semantic', label: 'BI & Semantic Layer' },
];

const Mark = () => (
  <svg className="cigna__mark" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="none" stroke="#43b02a" strokeWidth="4" />
    <circle cx="24" cy="24" r="8" fill="#0072ce" />
  </svg>
);

export default function CignaEdition({ meta }) {
  const [tab, setTab] = useState('lakehouse');
  const baseId = useId();
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const midtownDe = portfolioData.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Engineer',
  );
  const midtownDa = portfolioData.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Analyst',
  );
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const silver = portfolioData.pipelines.stages.find((stage) => stage.key === 'silver');
  const rails = portfolioData.pipelines.rails;

  const onTabKey = (event) => {
    const index = TABS.findIndex((item) => item.id === tab);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setTab(TABS[(index + 1) % TABS.length].id);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setTab(TABS[(index - 1 + TABS.length) % TABS.length].id);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setTab(TABS[0].id);
    }
    if (event.key === 'End') {
      event.preventDefault();
      setTab(TABS[TABS.length - 1].id);
    }
  };

  return (
    <div className="cigna">
      <main id="main-content">
        <header className="cigna__hero">
          <Mark />
          <p className="cigna__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Health Services Analytics & Cloud Migration Portal</h1>
          <p>
            Enterprise grid for verified lakehouse, Azure migration, and semantic-layer work. No
            UCF DARE copy (not in the portfolio data module).
          </p>
        </header>

        <div role="tablist" aria-label="Health services analytics views" onKeyDown={onTabKey}>
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls={`${baseId}-panel`}
              tabIndex={tab === item.id ? 0 : -1}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${tab}`}>
          {tab === 'lakehouse' && (
            <>
              <h2>Databricks Lakehouse</h2>
              <p>{portfolioData.pipelines.context.summary}</p>
              <div className="cigna__grid">
                {silver.entities.map((entity) => (
                  <div className="cigna__tile" key={entity}>
                    <span>Silver Delta</span>
                    {entity}
                  </div>
                ))}
                {rails.map((rail) => (
                  <div className="cigna__tile" key={rail.label}>
                    <span>{rail.label}</span>
                    {rail.value}
                  </div>
                ))}
              </div>
              <ul>
                {curi.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </>
          )}
          {tab === 'migration' && (
            <>
              <h2>Cloud migration (Midtown Azure)</h2>
              <p>
                {midtownDe.role}, {midtownDe.company} ({midtownDe.start} to {midtownDe.end}).
                Cloud IT Tec Software Engineer dates are on file (Sep 2025 to Oct 2025) with no
                published Dataproc bullets, so they are not restated here.
              </p>
              <div className="cigna__grid">
                {midtownDe.highlights.map((line) => (
                  <div className="cigna__tile" key={line}>
                    <span>Verified outcome</span>
                    {line}
                  </div>
                ))}
              </div>
            </>
          )}
          {tab === 'semantic' && (
            <>
              <h2>BI and semantic layer</h2>
              <p>
                {midtownDa.highlights[0]} Martian Dynamics Gold is a DuckDB / MotherDuck star
                schema that powers BI marts, a KPI semantic layer, and demand forecasting and
                churn models.
              </p>
              <div className="cigna__grid">
                {martian.architecture.flow.map((step) => (
                  <div className="cigna__tile" key={step.label}>
                    <span>{step.label}</span>
                    {step.note}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by The Cigna Group.
        </footer>
      </main>
    </div>
  );
}
