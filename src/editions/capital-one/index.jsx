import React, { useId, useState } from 'react';
import './edition.css';

const Mark = () => (
  <svg className="cap__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="6" fill="#004977" />
    <path d="M14 16h12c6 0 10 4 10 8s-4 8-10 8H14V16z" fill="none" stroke="#fff" strokeWidth="3" />
    <rect x="14" y="34" width="20" height="3" fill="#D03027" />
  </svg>
);

export default function CapitalOneEdition({ data, meta }) {
  const midtownEng = data.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Engineer'
  );
  const midtownAnalyst = data.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Analyst'
  );
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const martian = data.projects.find((project) => project.id === 9);
  const tabs = [
    {
      id: 'cloud',
      label: 'Cloud Migration (Midtown Azure)',
      title: `${midtownEng.role}, ${midtownEng.company}`,
      period: `${midtownEng.start} to ${midtownEng.end}`,
      points: [
        ...midtownEng.highlights,
        `${midtownAnalyst.role}, ${midtownAnalyst.start} to ${midtownAnalyst.end}: ${midtownAnalyst.highlights.join(' ')}`,
      ],
    },
    {
      id: 'lakehouse',
      label: 'Lakehouse (Curi Databricks)',
      title: `${curi.role}, ${curi.company}`,
      period: `${curi.start} to present`,
      points: [data.pipelines.context.summary, ...curi.highlights],
    },
    {
      id: 'qa',
      label: 'Multi-Agent QA (Martian Dynamics)',
      title: martian.title.replace(/\u2014/g, ', '),
      period: 'Frontier I demo window',
      points: [
        martian.description.replace(/\u2014/g, ', '),
        martian.architecture.controls.find((item) => item.label === 'Governance').note,
        martian.architecture.controls.find((item) => item.label === 'QA window').note.replace(/\u2014/g, ', '),
      ],
    },
  ];
  const [active, setActive] = useState('cloud');
  const selected = tabs.find((tab) => tab.id === active);
  const tabId = useId();

  return (
    <div className="cap">
      <main id="main-content">
        <header className="cap__hero">
          <Mark />
          <p className="cap__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Cloud-First Data Engineering Showcase</h1>
          <p>
            Three verified tracks: Midtown Azure pipelines, Curi Databricks lakehouse, Martian
            Dynamics multi-agent QA. No invented metrics.
          </p>
        </header>

        <div className="cap__tabs" role="tablist" aria-label="Cloud-first tracks">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${tabId}-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`${tabId}-panel`}
              className={active === tab.id ? 'is-on' : ''}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <section
          className="cap__panel"
          role="tabpanel"
          id={`${tabId}-panel`}
          aria-labelledby={`${tabId}-${selected.id}`}
        >
          <p className="cap__period">{selected.period}</p>
          <h2>{selected.title}</h2>
          <ul>
            {selected.points.map((point) => (
              <li key={point.slice(0, 48)}>{point}</li>
            ))}
          </ul>
        </section>

        <div className="cap__stats">
          <article>
            <strong>46/46</strong>
            <span>Product and QA checks on the demo window</span>
          </article>
          <article>
            <strong>653</strong>
            <span>Demo orders over 90 days</span>
          </article>
          <article>
            <strong>10+</strong>
            <span>SQL conversion notebooks at Curi</span>
          </article>
        </div>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Capital One. The C mark is geometric, not a trademarked logo.
        </footer>
      </main>
    </div>
  );
}
