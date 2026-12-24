import React, { useMemo, useState } from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

function Mark() {
  return (
    <span className="ed3m-mark" aria-hidden="true">
      <i /><i /><i />
    </span>
  );
}

export default function Edition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const stages = data.pipelines.stages;
  const entities = data.workbench.entities;
  const [openId, setOpenId] = useState(data.projects[0]?.id ?? martian?.id);

  const experiments = useMemo(
    () =>
      data.projects.map((project, index) => ({
        spec: `SPEC-${String(index + 1).padStart(3, '0')}`,
        project,
      })),
    [data.projects],
  );

  const open = experiments.find((item) => item.project.id === openId) ?? experiments[0];

  return (
    <div className="ed3m" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="ed3m-hero">
          <div className="ed3m-hero-meta">
            <Mark />
            <p>{showcaseLabel(meta.name)}</p>
          </div>
          <p className="ed3m-kicker">Maplewood / St. Paul applied science format</p>
          <h1>
            Applied{' '}
            <span>Data Science</span>
          </h1>
          <p className="ed3m-lead">
            {data.profile.headline}. Lab catalog of verified platforms, pipelines, and experiments from{' '}
            {data.site.header.name}. {affiliationNote(meta.name)}
          </p>
        </header>

        <div className="ed3m-layout">
          <aside className="ed3m-index" aria-label="Experiment index">
            <h2>Experiment index</h2>
            <ol>
              {experiments.map((item) => (
                <li key={item.project.id}>
                  <button
                    type="button"
                    className={item.project.id === open.project.id ? 'is-open' : ''}
                    onClick={() => setOpenId(item.project.id)}
                    aria-current={item.project.id === open.project.id ? 'true' : undefined}
                  >
                    <span className="ed3m-spec">{item.spec}</span>
                    <span>{item.project.title}</span>
                    {item.project.featured && <em>Featured lot</em>}
                  </button>
                </li>
              ))}
            </ol>
          </aside>

          <section className="ed3m-sheet" aria-labelledby="spec-title">
            <p className="ed3m-sheet-id">{open.spec} · Technical specification</p>
            <h2 id="spec-title">{open.project.title}</h2>
            <p>{open.project.description}</p>
            <h3>Materials / stack</h3>
            <ul className="ed3m-chips">
              {open.project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            {open.project.architecture && (
              <>
                <h3>Process route</h3>
                <ol className="ed3m-flow">
                  {open.project.architecture.flow.map((step) => (
                    <li key={step.label}>
                      <strong>{step.label}</strong>
                      <span>{step.note}</span>
                    </li>
                  ))}
                </ol>
                <h3>Controls</h3>
                <ul className="ed3m-controls">
                  {open.project.architecture.controls.map((row) => (
                    <li key={row.label}>
                      <strong>{row.label}</strong>
                      {row.note}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {open.project.github && (
              <p>
                <a href={open.project.github} target="_blank" rel="noreferrer">
                  Lab notebook / repository
                </a>
              </p>
            )}
          </section>
        </div>

        <section className="ed3m-grid-wrap">
          <h2>Precision grid · silver entities</h2>
          <p>
            Conceptual DDL from the Curi Databricks medallion ({data.pipelines.context.role}). Table names only,
            no invented row counts.
          </p>
          <div className="ed3m-grid">
            {entities.map((entity) => (
              <article key={entity.key}>
                <h3>{entity.table}</h3>
                <p>{entity.comment}</p>
                <table>
                  <caption className="sr-only">{entity.table} columns</caption>
                  <tbody>
                    {entity.columns.map((col) => (
                      <tr key={col.name}>
                        <th scope="row">{col.name}</th>
                        <td>{col.type}</td>
                        <td>{col.constraint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </section>

        <section className="ed3m-routes">
          <h2>Pipeline routes</h2>
          <p>{data.pipelines.context.summary}</p>
          <div className="ed3m-route-cards">
            {stages.map((stage) => (
              <article key={stage.key} data-tone={stage.tone}>
                <h3>{stage.name}</h3>
                <p>{stage.summary}</p>
                <ul>
                  {(stage.points ?? []).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {stage.entities && (
                  <p className="ed3m-ents">{stage.entities.join(' · ')}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="ed3m-tenure">
          <h2>Lab tenure (verified roles)</h2>
          <ol>
            {jobs.map((job) => (
              <li key={`${job.company}-${job.role}`}>
                <div>
                  <h3>{job.role}</h3>
                  <p>
                    {job.company} · {formatPeriod(job.start, job.end)}
                  </p>
                </div>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {martian && (
          <section className="ed3m-flagship">
            <h2>Flagship lot · {martian.title}</h2>
            <p>{martian.description}</p>
          </section>
        )}

        <div className="ed3m-contact">
          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#9A9A9A" />
        </div>
      </main>
    </div>
  );
}
