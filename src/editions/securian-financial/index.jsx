import React, { useState } from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

function OakMark() {
  return (
    <svg className="sec-mark" viewBox="0 0 36 40" aria-hidden="true">
      <rect x="2" y="2" width="32" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M18 8 V32 M10 16 H26 M12 24 H24" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const entities = data.workbench.entities;
  const [open, setOpen] = useState(entities[0]?.key ?? 'entity');
  const active = entities.find((e) => e.key === open) ?? entities[0];
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const gold = martian?.architecture?.flow.find((step) => step.label === 'GOLD');
  const sqlProject = data.projects.find((p) => p.id === 2);

  return (
    <div className="sec" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <div className="sec-shell">
        <main id="main-content">
          <header className="sec-hero">
            <div className="sec-hero-row">
              <OakMark />
              <div>
                <p className="sec-kicker">{showcaseLabel(meta.name)}</p>
                <p>{meta.hq} · {meta.industry}</p>
              </div>
            </div>
            <h1>Retirement analytics worksheet</h1>
            <p>
              Structured actuarial language around insurance silver tables, SQL/Databricks conversions, and Gold-layer
              demand forecasting and churn models. {affiliationNote(meta.name)}
            </p>
          </header>

          <section className="sec-life" aria-label="Silver entity life tables">
            <div className="sec-life-nav" role="tablist" aria-label="Silver entities">
              {entities.map((entity) => (
                <button
                  key={entity.key}
                  type="button"
                  role="tab"
                  aria-selected={entity.key === active.key}
                  className={entity.key === active.key ? 'is-on' : ''}
                  onClick={() => setOpen(entity.key)}
                >
                  {entity.table}
                </button>
              ))}
            </div>
            <div className="sec-life-panel" role="tabpanel">
              <h2>{active.table}</h2>
              <p>{active.comment}</p>
              <table>
                <caption className="sr-only">{active.table} conceptual columns</caption>
                <thead>
                  <tr>
                    <th scope="col">Column</th>
                    <th scope="col">Type</th>
                    <th scope="col">Constraint</th>
                    <th scope="col">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {active.columns.map((col) => (
                    <tr key={col.name}>
                      <th scope="row">{col.name}</th>
                      <td>{col.type}</td>
                      <td>{col.constraint || 'none'}</td>
                      <td>{col.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="sec-ents">{data.workbench.ddlDisclaimer}</p>
            </div>
          </section>

          <section className="sec-schema">
            <h2>Star schema / modeling notes</h2>
            <div className="sec-stars">
              <article>
                <h3>Curi silver (insurance)</h3>
                <p>
                  Entities include claim, policy, risk, and coverage. {data.pipelines.stages.find((s) => s.key === 'silver')?.points?.[0]}
                </p>
              </article>
              <article>
                <h3>Martian Gold</h3>
                <p>{gold?.note}</p>
              </article>
            </div>
          </section>

          <section className="sec-etl" aria-label="ETL stages">
            {data.pipelines.stages.map((stage) => (
              <article key={stage.key} data-tone={stage.tone}>
                <h3>{stage.name}</h3>
                <p>{stage.summary}</p>
                {stage.entities && <p className="sec-ents">{stage.entities.join(' · ')}</p>}
              </article>
            ))}
          </section>

          <section className="sec-risk">
            <h2>Risk / churn modeling (verified Gold wording)</h2>
            {martian && <p>{martian.description}</p>}
            {sqlProject && (
              <p>
                SQL processing project: {sqlProject.title}. {sqlProject.description}
              </p>
            )}
            {martian && (
              <ul>
                {martian.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="sec-jobs">
            <h2>Career ledger</h2>
            {jobs.map((job) => (
              <article key={`${job.company}-${job.role}`}>
                <header>
                  <h3>{job.role}</h3>
                  <p>
                    {job.company} · {formatPeriod(job.start, job.end)}
                  </p>
                </header>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#5B6770" />
        </main>
      </div>
    </div>
  );
}
