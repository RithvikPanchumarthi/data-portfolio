import React, { useId, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const VIEWS = [
  { id: 'local', label: 'Local presence' },
  { id: 'qa', label: 'QA tolerances' },
  { id: 'lane', label: 'lane_check + schema' },
];

const Mark = () => (
  <svg className="graco__mark" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="18" fill="none" stroke="#005DAA" strokeWidth="2" />
    <circle cx="24" cy="24" r="3" fill="#005DAA" />
    <path d="M24 6v6M24 36v6M6 24h6M36 24h6" stroke="#005DAA" strokeWidth="2" />
  </svg>
);

export default function GracoEdition({ meta }) {
  const [view, setView] = useState('qa');
  const baseId = useId();
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const governance = martian.architecture.controls.find((item) => item.label === 'Governance');
  const qa = martian.architecture.controls.find((item) => item.label === 'QA window');
  const quality = portfolioData.pipelines.stages.find((stage) => stage.key === 'quality');
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');

  const onKey = (event) => {
    const index = VIEWS.findIndex((item) => item.id === view);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setView(VIEWS[(index + 1) % VIEWS.length].id);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setView(VIEWS[(index - 1 + VIEWS.length) % VIEWS.length].id);
    }
  };

  return (
    <div className="graco">
      <main id="main-content">
        <article className="graco__sheet">
          <Mark />
          <p className="graco__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Precision engineering and QA tolerance console</h1>
          <p>
            Technical drawing of verified data-quality controls. Tolerances are quoted from the
            portfolio data module. No invented yield, defect-per-million, or manufacturing KPIs.
          </p>

          <div className="graco__gauges">
            <div className="graco__gauge">
              <strong>46/46</strong>
              product and QA checks passed
            </div>
            <div className="graco__gauge">
              <strong>653</strong>
              demo orders over 90 days
            </div>
            <div className="graco__gauge">
              <strong>±0</strong>
              failed checks in the published demo window
            </div>
            <div className="graco__gauge">
              <strong>MSP</strong>
              {portfolioData.profile.location}
            </div>
          </div>

          <div role="tablist" aria-label="Tolerance views" onKeyDown={onKey}>
            {VIEWS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${baseId}-${item.id}`}
                aria-selected={view === item.id}
                aria-controls={`${baseId}-panel`}
                tabIndex={view === item.id ? 0 : -1}
                onClick={() => setView(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${view}`}>
            {view === 'local' && (
              <dl>
                <dt>HQ framing</dt>
                <dd>Graco is Minneapolis, MN. Candidate location: {portfolioData.profile.location}.</dd>
                <dt>Current seat</dt>
                <dd>
                  {curi.role} at {curi.company}, {curi.location}. {portfolioData.pipelines.context.summary}
                </dd>
                <dt>MN education</dt>
                <dd>
                  {portfolioData.profile.education[0].degree}, {portfolioData.profile.education[0].school}
                  {' '}({portfolioData.profile.education[0].start} to {portfolioData.profile.education[0].end}).
                </dd>
              </dl>
            )}
            {view === 'qa' && (
              <dl>
                <dt>Demo QA</dt>
                <dd>{qa.note.replace(/\u2014/g, ', ')}</dd>
                <dt>Lakehouse gate</dt>
                <dd>{quality.points.join(' ')}</dd>
                <dt>Curi checks</dt>
                <dd>{curi.highlights[2]}</dd>
              </dl>
            )}
            {view === 'lane' && (
              <dl>
                <dt>lane_check</dt>
                <dd>{governance.note}</dd>
                <dt>Bronze/Silver</dt>
                <dd>PostgreSQL 17 / Supabase</dd>
                <dt>Gold</dt>
                <dd>DuckDB / MotherDuck star schema, BI marts, KPI semantic layer</dd>
                <dt>Human gate</dt>
                <dd>Human-in-the-loop merge. A human merges PRs.</dd>
              </dl>
            )}
          </div>
        </article>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Crosshair mark is geometric,
          not a trademark. Not affiliated with, employed by, or endorsed by Graco Inc.
        </footer>
      </main>
    </div>
  );
}
