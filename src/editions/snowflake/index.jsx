import React, { useMemo, useState } from 'react';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import {
  affiliationNote,
  martianProject,
  showcaseLabel,
  snowflakeProject,
} from '../fromPortfolio.js';
import './edition.css';

function Crystal() {
  return (
    <svg className="sflx-mark" viewBox="0 0 80 80" aria-hidden="true">
      <polygon points="40,4 72,40 40,76 8,40" fill="none" stroke="#29B5E8" strokeWidth="3" />
      <polygon points="40,18 58,40 40,62 22,40" fill="#29B5E8" />
    </svg>
  );
}

export default function SnowflakeEdition({ data, meta }) {
  const snowflake = snowflakeProject(data);
  const martian = martianProject(data);
  const etlSkill = data.site.about.skills.find((skill) => skill.name === 'ETL/ELT Pipelines');
  const clouds = data.site.about.skills.filter((skill) =>
    ['Snowflake', 'Azure (Data Factory, Synapse, Databricks)', 'GCP (BigQuery, Cloud Storage)'].includes(skill.name),
  );

  const listings = useMemo(
    () => [
      {
        id: 'etl',
        kind: 'Pipeline',
        title: etlSkill?.name,
        filter: 'pipelines',
        body: data.site.about.paragraphs[1],
        points: visiblePoints(data, 'Curi'),
      },
      {
        id: 'warehouse',
        kind: 'Listing',
        title: snowflake?.title,
        filter: 'warehouse',
        body: snowflake?.description,
        points: snowflake?.architecture?.flow?.map((step) => `${step.label}: ${step.note}`) ?? [],
      },
      {
        id: 'star',
        kind: 'Semantic',
        title: 'Star schema and KPI semantic layer',
        filter: 'semantic',
        body: martian?.description,
        points: martian?.architecture?.flow?.map((step) => `${step.label}: ${step.note}`) ?? [],
      },
      {
        id: 'cloud',
        kind: 'Multi-cloud',
        title: 'Snowflake, Databricks, Azure, GCP',
        filter: 'cloud',
        body: data.site.about.focus.find((item) => item.title.includes('Cloud'))?.text,
        points: clouds.map((skill) => skill.name),
      },
    ],
    [data, snowflake, martian, etlSkill, clouds],
  );

  const filters = [
    { id: 'all', label: 'All listings' },
    { id: 'pipelines', label: 'ETL / ELT' },
    { id: 'warehouse', label: 'Warehouse' },
    { id: 'semantic', label: 'Semantic layer' },
    { id: 'cloud', label: 'Multi-cloud' },
  ];
  const [filter, setFilter] = useState('all');
  const shown = listings.filter((item) => filter === 'all' || item.filter === filter);

  const worksheet = `-- Data Cloud worksheet (verified objects only)
-- Project: ${snowflake?.title}
${(snowflake?.architecture?.flow ?? [])
    .map((step) => `-- ${step.label.padEnd(12, ' ')} ${step.note}`)
    .join('\n')}
`;

  return (
    <div className="sflx">
      <EditionSwitcherBar currentSlug={meta.slug} companyName={meta.name} />
      <main id="main-content" className="sflx-sheet">
        <header className="sflx-hero">
          <div>
            <p className="sflx-kicker">{showcaseLabel(meta.name)}</p>
            <h1>Data Cloud Worksheet & Marketplace Catalog</h1>
            <p className="sflx-lead">{data.profile.headline}.</p>
          </div>
          <Crystal />
        </header>

        <section className="sflx-ws" aria-label="Worksheet">
          <div className="sflx-ws-bar">
            <span>Worksheet · tasty_bytes / analytics</span>
            <span>Role hierarchy from the Snowflake project</span>
          </div>
          <pre>{worksheet}</pre>
        </section>

        <div className="sflx-tools" role="toolbar" aria-label="Filter data product listings">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-on' : ''}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <section className="sflx-grid" aria-label="Data product listings">
          {shown.map((item) => (
            <article key={item.id} className="sflx-card">
              <p className="sflx-kind">{item.kind}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
              {item.points?.length ? (
                <ul>
                  {item.points.slice(0, 4).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </section>

        {snowflake?.architecture?.controls ? (
          <section className="sflx-rbac" aria-label="Governance controls">
            {snowflake.architecture.controls.map((row) => (
              <article key={row.label}>
                <h2>{row.label}</h2>
                <p>{row.note}</p>
              </article>
            ))}
          </section>
        ) : null}

        <footer className="ed-foot">
          <p className="ed-note">{affiliationNote(meta.name)}</p>
        </footer>
      </main>
    </div>
  );
}

function visiblePoints(data, company) {
  const job = data.profile.experience.find((item) => item.company === company);
  return job?.highlights ?? [];
}
