import React, { useMemo, useState } from 'react';
import './edition.css';

const CellMark = () => (
  <svg className="gm__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="4" y="4" width="18" height="18" fill="none" stroke="#0170CE" strokeWidth="2" />
    <rect x="26" y="4" width="18" height="18" fill="#0170CE" />
    <rect x="4" y="26" width="18" height="18" fill="#0170CE" opacity="0.45" />
    <rect x="26" y="26" width="18" height="18" fill="none" stroke="#0170CE" strokeWidth="2" />
  </svg>
);

export default function GeneralMotorsEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const snowflake = data.projects.find((project) => project.id === 7);
  const midtown = data.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Engineer',
  );
  const aarleo = data.profile.experience.find((job) => job.company === 'Aarleo technologies');
  const silver = data.pipelines.stages.find((stage) => stage.key === 'silver');

  const modules = useMemo(
    () => [
      {
        id: 'etl',
        family: 'Drive unit',
        title: 'ETL / ELT',
        snaps: ['schema', 'azure', 'databricks'],
        body: data.site.about.focus[0].text,
        facts: [
          ...midtown.highlights,
          aarleo.highlights[0],
          aarleo.highlights[1],
        ],
      },
      {
        id: 'schema',
        family: 'Pack cell',
        title: 'Star schemas',
        snaps: ['etl', 'bi', 'snowflake'],
        body: martian.architecture.flow.find((item) => item.label === 'GOLD').note,
        facts: [
          silver.points[0],
          `Silver entities: ${silver.entities.join(', ')}`,
          snowflake.architecture.flow.map((step) => `${step.label}: ${step.note}`).join('; '),
        ],
      },
      {
        id: 'bi',
        family: 'Cabin module',
        title: 'BI marts',
        snaps: ['schema', 'gcp', 'snowflake'],
        body: data.projects.find((project) => project.id === 4).description,
        facts: [
          data.projects.find((project) => project.id === 6).title,
          data.profile.experience.find((job) => job.role === 'Data Analyst' && job.company === 'Midtown Consulting Group').highlights[0],
          'Gold DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer, and demand forecasting and churn models',
        ],
      },
      {
        id: 'azure',
        family: 'Platform rail',
        title: 'Azure',
        snaps: ['etl', 'databricks'],
        body: data.site.about.focus[1].text,
        facts: [
          ...data.profile.certifications.filter((item) => item.featured).map((item) => `${item.name} (${item.issuer})`),
          'Azure (Data Factory, Synapse, Databricks)',
        ],
      },
      {
        id: 'databricks',
        family: 'Platform rail',
        title: 'Databricks',
        snaps: ['etl', 'azure'],
        body: data.pipelines.context.summary,
        facts: data.pipelines.rails.map((rail) => `${rail.label}: ${rail.value}`),
      },
      {
        id: 'snowflake',
        family: 'Platform rail',
        title: 'Snowflake',
        snaps: ['schema', 'bi'],
        body: snowflake.description,
        facts: snowflake.technologies,
      },
      {
        id: 'gcp',
        family: 'Platform rail',
        title: 'GCP',
        snaps: ['bi'],
        body: data.site.about.skills.find((skill) => skill.name.startsWith('GCP')).name,
        facts: [data.profile.headline, data.site.about.paragraphs[1]],
      },
    ],
    [aarleo, data, martian, midtown, silver, snowflake],
  );

  const [activeId, setActiveId] = useState('etl');
  const active = modules.find((item) => item.id === activeId);

  return (
    <div className="gm">
      <main id="main-content">
        <header className="gm__hero">
          <CellMark />
          <p className="gm__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <p className="gm__meta">
            {meta.hq} · {meta.industry}
          </p>
          <h1>Modular Platform Architecture Grid</h1>
          <p>
            Ultium-inspired blocks for {data.site.header.name}. Select a cell to see which rails it
            snaps to. Cell mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="gm__grid" role="list">
          {modules.map((item) => {
            const snapped = active.snaps.includes(item.id) || item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`gm__cell${item.id === activeId ? ' is-on' : ''}${snapped ? ' is-snap' : ''}`}
                aria-pressed={item.id === activeId}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.family}</span>
                <strong>{item.title}</strong>
              </button>
            );
          })}
        </div>

        <section className="gm__detail" aria-live="polite">
          <p className="gm__kicker">{active.family}</p>
          <h2>{active.title} module</h2>
          <p>{active.body}</p>
          <p className="gm__snaps">
            Snaps to: {active.snaps.map((id) => modules.find((item) => item.id === id).title).join(', ')}
          </p>
          <ul>
            {active.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by General Motors. Geometric cell mark only.
        </footer>
      </main>
    </div>
  );
}
