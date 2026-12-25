import React, { useMemo, useState } from 'react';
import './edition.css';

const plain = (text) => String(text || '').replace(/\u2014/g, ', ');

const OvalMark = () => (
  <svg className="ford__mark" viewBox="0 0 88 36" aria-hidden="true">
    <ellipse cx="44" cy="18" rx="42" ry="16" fill="none" stroke="#003478" strokeWidth="3" />
    <path d="M18 18h52" stroke="#003478" strokeWidth="2" />
    <circle cx="44" cy="18" r="4" fill="#003478" />
  </svg>
);

export default function FordEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const snowflake = data.projects.find((project) => project.id === 7);
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const silver = data.pipelines.stages.find((stage) => stage.key === 'silver');
  const quality = data.pipelines.stages.find((stage) => stage.key === 'quality');
  const gold = data.pipelines.stages.find((stage) => stage.key === 'gold');
  const qa = martian.architecture.controls.find((item) => item.label === 'QA window');
  const gov = martian.architecture.controls.find((item) => item.label === 'Governance');
  const domain = martian.architecture.controls.find((item) => item.label === 'Domain');

  const models = useMemo(
    () => [
      {
        id: 'lakehouse',
        badge: 'Platform',
        name: 'Lakehouse Platform',
        trim: 'Medallion / Connected',
        drivetrain: `${curi.role} at ${curi.company}`,
        summary: data.site.about.current,
        specs: [
          { label: 'Powertrain', value: data.pipelines.context.summary },
          { label: 'Silver entities', value: silver.entities.join(', ') },
          { label: 'Conversion notebooks', value: '10+ SQL conversion notebooks with DDL and INSERT pipelines' },
          { label: 'Quality', value: quality.points.join(' ') },
          { label: 'Gold', value: gold.summary },
          { label: 'Rails', value: data.pipelines.rails.map((rail) => `${rail.label}: ${rail.value}`).join('; ') },
        ],
      },
      {
        id: 'martian',
        badge: 'AI Team',
        name: 'Martian Dynamics AI Team',
        trim: '8-agent / Git-backed',
        drivetrain: martian.architecture.flow[0].note,
        summary: plain(martian.description),
        specs: [
          { label: 'Bronze', value: martian.architecture.flow.find((item) => item.label === 'BRONZE').note },
          { label: 'Silver', value: martian.architecture.flow.find((item) => item.label === 'SILVER').note },
          { label: 'Gold', value: martian.architecture.flow.find((item) => item.label === 'GOLD').note },
          { label: 'Controls', value: gov.note },
          { label: 'Stack', value: martian.technologies.join(', ') },
        ],
      },
      {
        id: 'jade',
        badge: 'Commerce',
        name: 'Jade Kitchen Commerce Pipeline',
        trim: 'FSB connected data',
        drivetrain: domain.note,
        summary: plain(qa.note),
        specs: [
          { label: 'Domain', value: domain.note },
          { label: 'QA window', value: plain(qa.note) },
          { label: 'Governance', value: gov.note },
          { label: 'Related warehouse', value: snowflake.title },
          { label: 'Certifications', value: data.profile.certifications.filter((item) => item.featured).map((item) => item.name).join(', ') },
        ],
      },
    ],
    [curi, data, domain, gold, gov, martian, qa, quality, silver, snowflake],
  );

  const [selectedId, setSelectedId] = useState('lakehouse');
  const selected = models.find((model) => model.id === selectedId);

  return (
    <div className="ford">
      <main id="main-content">
        <header className="ford__hero">
          <OvalMark />
          <p className="ford__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <p className="ford__hq">
            {meta.hq} · {meta.industry}
          </p>
          <h1>Showroom Lineup & Connected-Data Trim Selector</h1>
          <p className="ford__lead">
            {data.site.header.name}, {data.site.header.role}. Three switchable models, verified specs
            only. Oval mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="ford__trim" role="tablist" aria-label="Connected-data trim selector">
          {models.map((model) => (
            <button
              key={model.id}
              type="button"
              role="tab"
              id={`ford-tab-${model.id}`}
              aria-selected={selectedId === model.id}
              aria-controls={`ford-panel-${model.id}`}
              className={selectedId === model.id ? 'is-on' : undefined}
              onClick={() => setSelectedId(model.id)}
            >
              <span>{model.badge}</span>
              {model.name}
            </button>
          ))}
        </div>

        <section className="ford__lot" aria-label="Showroom lineup">
          {models.map((model) => (
            <button
              key={model.id}
              type="button"
              className={`ford__car${selectedId === model.id ? ' is-on' : ''}`}
              aria-pressed={selectedId === model.id}
              onClick={() => setSelectedId(model.id)}
            >
              <span className="ford__silhouette" aria-hidden="true" />
              <strong>{model.name}</strong>
              <em>{model.trim}</em>
            </button>
          ))}
        </section>

        <section
          className="ford__sheet"
          id={`ford-panel-${selected.id}`}
          role="tabpanel"
          aria-labelledby={`ford-tab-${selected.id}`}
        >
          <p className="ford__badge">{selected.trim}</p>
          <h2>{selected.name}</h2>
          <p className="ford__drive">{selected.drivetrain}</p>
          <p>{selected.summary}</p>
          <table>
            <caption>Verified connected-data specs</caption>
            <tbody>
              {selected.specs.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Ford Motor Company. Geometric oval mark only. 653 orders are a 90-day
          demo window, not production traction.
        </footer>
      </main>
    </div>
  );
}
