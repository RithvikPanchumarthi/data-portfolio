import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const STAGES = [
  { id: 'bronze', label: 'Stage 1 · Bronze', caption: 'Raw capture' },
  { id: 'silver', label: 'Stage 2 · Silver', caption: 'Conformance & dedup' },
  { id: 'gold', label: 'Stage 3 · Gold', caption: 'Clean BI marts' },
];

const Mark = () => (
  <svg className="donaldson__mark" viewBox="0 0 90 36" aria-hidden="true">
    <rect x="2" y="6" width="22" height="24" rx="11" fill="none" stroke="#0055A5" strokeWidth="3" />
    <rect x="34" y="6" width="22" height="24" rx="11" fill="none" stroke="#0055A5" strokeWidth="3" />
    <rect x="66" y="6" width="22" height="24" rx="11" fill="#E8F3FC" stroke="#0055A5" strokeWidth="3" />
  </svg>
);

export default function DonaldsonEdition({ meta }) {
  const [stage, setStage] = useState('silver');
  const bronze = portfolioData.pipelines.stages.find((item) => item.key === 'bronze');
  const silver = portfolioData.pipelines.stages.find((item) => item.key === 'silver');
  const gold = portfolioData.pipelines.stages.find((item) => item.key === 'gold');
  const quality = portfolioData.pipelines.stages.find((item) => item.key === 'quality');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');

  const detail = {
    bronze: {
      title: 'Bronze: raw capture',
      body: `${bronze.summary} ${bronze.points[0]} On Martian Dynamics, Bronze runs on PostgreSQL 17 / Supabase.`,
      chips: bronze.tech.concat(['PostgreSQL 17', 'Supabase']),
    },
    silver: {
      title: 'Silver: conformance and deduplication',
      body: `${silver.summary} ${silver.points.join(' ')} ${curi.highlights[3]}`,
      chips: silver.entities,
    },
    gold: {
      title: 'Gold: clean BI marts and semantic KPIs',
      body: `${gold.summary} ${gold.points[0]} Quality gate first: ${quality.points.join(' ')} Martian Gold is a DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer, and demand forecasting and churn models.`,
      chips: gold.tech.concat(['DuckDB', 'MotherDuck']),
    },
  }[stage];

  return (
    <div className="donaldson">
      <main id="main-content">
        <Mark />
        <p className="donaldson__kicker">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <h1>3-stage data filtration pipeline</h1>
        <p>
          Bloomington clean-tech schematic. Medallion layers from the Curi Databricks platform and
          Martian Dynamics, drawn as filter stages. No invented particle counts or efficiency
          percentages.
        </p>

        <div className="donaldson__schematic" role="group" aria-label="Filtration stages">
          {STAGES.map((item, index) => (
            <React.Fragment key={item.id}>
              {index > 0 ? <span className="donaldson__arrow" aria-hidden="true">→</span> : null}
              <button
                type="button"
                className="donaldson__stage"
                aria-pressed={stage === item.id}
                onClick={() => setStage(item.id)}
              >
                <span>{item.label}</span>
                {item.caption}
              </button>
            </React.Fragment>
          ))}
        </div>

        <section className="donaldson__detail" aria-live="polite">
          <h2>{detail.title}</h2>
          <p>{detail.body}</p>
          <ul className="donaldson__chips">
            {detail.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </section>

        <p>
          Domain on the warehouse side: {martian.architecture.controls[1].note}. Demo QA window:
          46/46 checks on 653 demo orders over 90 days.
        </p>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Three-capsule mark is geometric.
          Not affiliated with, employed by, or endorsed by Donaldson Company, Inc.
        </footer>
      </main>
    </div>
  );
}
