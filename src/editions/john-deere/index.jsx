import React, { useMemo, useState } from 'react';
import './edition.css';

const ShieldMark = () => (
  <svg className="deere__mark" viewBox="0 0 48 56" aria-hidden="true">
    <path d="M24 4l20 8v16c0 12-8 22-20 24C12 50 4 40 4 28V12z" fill="none" stroke="#367C2B" strokeWidth="3" />
    <path d="M16 28h16M24 20v16" stroke="#FFDE00" strokeWidth="3" />
  </svg>
);

export default function JohnDeereEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const stages = data.pipelines.stages;
  const sources = stages.find((stage) => stage.key === 'sources');
  const bronze = stages.find((stage) => stage.key === 'bronze');
  const silver = stages.find((stage) => stage.key === 'silver');
  const quality = stages.find((stage) => stage.key === 'quality');
  const gold = stages.find((stage) => stage.key === 'gold');
  const midtownAnalyst = data.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Analyst',
  );
  const tableau = data.projects.find((project) => project.id === 4);
  const powerbi = data.projects.find((project) => project.id === 6);

  const views = useMemo(
    () => [
      {
        id: 'ingestion',
        label: 'Ingestion',
        kicker: 'Field intake',
        title: 'Sources and Bronze landing',
        cards: [
          { title: sources.name, body: `${sources.summary} ${sources.points.join(' ')}`, tech: sources.tech },
          { title: bronze.name, body: `${bronze.summary} ${bronze.points.join(' ')}`, tech: bronze.tech },
          {
            title: 'Azure intake (Midtown)',
            body: data.profile.experience.find((job) => job.role === 'Data Engineer').highlights[0],
            tech: ['Azure Data Factory', 'Synapse', 'Data Lake Storage'],
          },
          {
            title: data.pipelines.rails[0].label,
            body: data.pipelines.rails[0].value,
            tech: ['Apache Airflow'],
          },
        ],
      },
      {
        id: 'conformance',
        label: 'Conformance',
        kicker: 'Row-level discipline',
        title: 'Silver entities and quality gates',
        cards: [
          { title: silver.name, body: silver.points[0], tech: silver.entities },
          { title: 'Fan-out control', body: silver.points[1], tech: silver.tech },
          { title: quality.name, body: quality.points.join(' '), tech: quality.tech },
          {
            title: 'Martian Bronze / Silver',
            body: `${martian.architecture.flow[1].note}. ${martian.architecture.flow[2].note}.`,
            tech: ['PostgreSQL 17', 'Supabase'],
          },
        ],
      },
      {
        id: 'forecast',
        label: 'Forecasting / BI',
        kicker: 'Yield maps',
        title: 'Gold marts and operator dashboards',
        cards: [
          { title: gold.name, body: `${gold.summary} ${gold.points.join(' ')}`, tech: gold.tech },
          {
            title: 'Martian Gold',
            body: martian.architecture.flow.find((item) => item.label === 'GOLD').note,
            tech: ['DuckDB', 'MotherDuck', 'Star Schema'],
          },
          { title: tableau.title, body: tableau.description, tech: tableau.technologies.slice(0, 4) },
          { title: powerbi.title, body: powerbi.description, tech: powerbi.technologies.slice(0, 4) },
          {
            title: 'Leadership KPIs',
            body: midtownAnalyst.highlights[0],
            tech: ['Power BI', 'Azure Analysis Services'],
          },
        ],
      },
    ],
    [bronze, data, gold, martian, midtownAnalyst, powerbi, quality, silver, sources, tableau],
  );

  const [viewId, setViewId] = useState('ingestion');
  const view = views.find((item) => item.id === viewId);

  return (
    <div className="deere">
      <main id="main-content">
        <header className="deere__hero">
          <ShieldMark />
          <p className="deere__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <p className="deere__meta">
            {meta.hq} · {meta.industry}
          </p>
          <h1>Precision Operations & Telemetry Lakehouse Dashboard</h1>
          <p>
            Operator views for {data.site.header.name}. Switch Ingestion, Conformance, or
            Forecasting/BI. Shield mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="deere__views" role="tablist" aria-label="Telemetry lakehouse views">
          {views.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={viewId === item.id}
              className={viewId === item.id ? 'is-on' : undefined}
              onClick={() => setViewId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <section className="deere__board" aria-live="polite">
          <p className="deere__kicker">{view.kicker}</p>
          <h2>{view.title}</h2>
          <div className="deere__cards">
            {view.cards.map((card) => (
              <article key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <p className="deere__tech">{card.tech.join(' · ')}</p>
              </article>
            ))}
          </div>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Deere & Company. Geometric shield mark only. 653 orders are a 90-day
          demo window, not production traction.
        </footer>
      </main>
    </div>
  );
}
