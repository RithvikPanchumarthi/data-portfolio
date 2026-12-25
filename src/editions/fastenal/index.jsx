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

function BinMark() {
  return (
    <svg className="fst-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3" y="6" width="34" height="28" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3 16 H37 M13 6 V34 M27 6 V34" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const martian = martianProject(data);
  const jobs = visibleJobs(data);
  const fsb = martian?.architecture?.controls.find((row) => /domain/i.test(row.label));
  const gold = martian?.architecture?.flow.find((step) => step.label === 'GOLD');
  const bins = (data.projects ?? []).map((project, index) => ({
    sku: `BIN-${String(index + 1).padStart(2, '0')}`,
    project,
  }));
  const [sku, setSku] = useState(bins[0]?.project.id);
  const open = bins.find((b) => b.project.id === sku) ?? bins[0];

  return (
    <div className="fst" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <div className="fst-wrap">
        <header className="fst-top">
          <div className="fst-brand">
            <BinMark />
            <div>
              <p className="fst-word">FASTENAL</p>
              <p>{showcaseLabel(meta.name)}</p>
            </div>
          </div>
          <p>Winona HQ format · industrial telemetry (read-only)</p>
          <h1>Vending & replenishment console</h1>
        </header>

        <main id="main-content">
          <p style={{ margin: '0.8rem 0.2rem', fontSize: '0.9rem', color: '#3a4654', maxWidth: '46rem' }}>
            Operational app to warehouse to forecast, restated from FSB / Jade Kitchen and Martian Dynamics.
            {affiliationNote(meta.name)}
          </p>

          <section className="fst-path" aria-label="Replenishment path">
            <article>
              <h2>Lane 1</h2>
              <h3>Operational app</h3>
              <p>
                Companion storefront FSB-User (19 merged PRs) on the FSB / Jade Kitchen domain. {fsb?.note}
              </p>
            </article>
            <article>
              <h2>Lane 2</h2>
              <h3>Medallion warehouse</h3>
              <p>
                Bronze and Silver on PostgreSQL 17 / Supabase. Curi Databricks medallion remains the insurance
                platform listed under {data.pipelines.context.role}.
              </p>
            </article>
            <article>
              <h2>Lane 3</h2>
              <h3>Demand forecasting</h3>
              <p>{gold?.note}</p>
            </article>
          </section>

          <h2 className="sr-only">Inventory bins (projects)</h2>
          <div className="fst-bins" role="list">
            {bins.map((bin) => (
              <button
                key={bin.project.id}
                type="button"
                className={bin.project.id === open.project.id ? 'is-on' : ''}
                onClick={() => setSku(bin.project.id)}
                aria-pressed={bin.project.id === open.project.id}
              >
                <em>{bin.sku}</em>
                <strong>{bin.project.title}</strong>
              </button>
            ))}
          </div>

          {open && (
            <section className="fst-detail">
              <h2>
                {open.sku} · {open.project.title}
              </h2>
              <p>{open.project.description}</p>
              <ul className="fst-chips">
                {open.project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="fst-table-wrap">
            <table>
              <caption className="sr-only">Pipeline rails and quality gates</caption>
              <thead>
                <tr>
                  <th scope="col">Control</th>
                  <th scope="col">Verified note</th>
                </tr>
              </thead>
              <tbody>
                {data.pipelines.rails.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
                {data.workbench.qualityGates.map((gate) => (
                  <tr key={gate.key}>
                    <td>{gate.name}</td>
                    <td>{gate.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {martian && (
            <section className="fst-forecast">
              <h2>Supply analytics · {martian.title}</h2>
              <p>{martian.description}</p>
            </section>
          )}

          <section className="fst-jobs">
            <h2>Shift history</h2>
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

          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#6B7785" />
        </main>
      </div>
    </div>
  );
}
