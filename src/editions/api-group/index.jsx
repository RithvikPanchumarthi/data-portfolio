import React from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

const NAV = [
  { id: 'overview', label: 'Dispatch' },
  { id: 'branches', label: 'Sources / branches' },
  { id: 'qa', label: 'Safety checks' },
  { id: 'career', label: 'Crew log' },
  { id: 'contact', label: 'Message' },
];

function ShieldMark() {
  return (
    <svg className="api-mark" viewBox="0 0 32 36" aria-hidden="true">
      <path d="M16 3 L28 8 V18 C28 26 21 32 16 33 C11 32 4 26 4 18 V8 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 10 V24 M11 15 H21" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const curi = jobs.find((job) => job.company === 'Curi');
  const midtown = jobs.find((job) => job.company === 'Midtown Consulting Group' && /engineer/i.test(job.role));
  const qa = martian?.architecture?.controls.find((row) => /qa/i.test(row.label));
  const sources = data.pipelines.stages.find((s) => s.key === 'sources');

  return (
    <div className="api" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <div className="api-grid">
        <aside className="api-rail">
          <div className="api-brand">
            <ShieldMark />
            <div>
              <p className="api-word">API</p>
              <p style={{ fontSize: '0.7rem', color: '#8aa0b6' }}>Field ops console</p>
            </div>
          </div>
          <nav aria-label="Edition sections">
            {NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <p className="api-note">{showcaseLabel(meta.name)}</p>
        </aside>

        <main id="main-content" className="api-main">
          <div className="api-banner">
            <p className="api-status">
              <span className="api-dot ok" aria-hidden="true" />
              Branch status: verified facts only
            </p>
            <p className="api-status">
              <span className="api-dot alert" aria-hidden="true" />
              Safety-red / amber indicators are decorative
            </p>
            <p className="api-status">
              <span className="api-dot" aria-hidden="true" />
              {meta.hq}
            </p>
          </div>

          <section id="overview">
            <h1>Multi-branch field operations</h1>
            <p className="api-lead">
              Safety-engineering framing for multi-source consolidation, Azure and Databricks platform work, and
              automated QA. {affiliationNote(meta.name)}
            </p>
            <div className="api-kpis">
              <article>
                <h2>Sources</h2>
                <p>{sources?.summary}</p>
              </article>
              <article>
                <h2>QA window</h2>
                <p>{qa?.note}</p>
              </article>
              <article>
                <h2>Current role</h2>
                <p>{data.pipelines.context.role}</p>
              </article>
            </div>
          </section>

          <section id="branches">
            <h2>Branch tickets (verified platforms)</h2>
            <div className="api-sites">
              <article>
                <h3>Curi · Databricks / AWS</h3>
                <p>{data.pipelines.context.summary}</p>
                <ul>
                  {(curi?.highlights ?? []).slice(0, 3).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
              <article className="amber">
                <h3>Midtown Consulting Group · Azure</h3>
                <p>
                  End-to-end Azure pipelines as listed on the Data Engineer role: Data Factory, Synapse, Data Lake
                  Storage, Databricks on Azure.
                </p>
                <ul>
                  {(midtown?.highlights ?? []).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            </div>
            <p className="api-lead" style={{ marginTop: '0.9rem' }}>
              UCF DARE is not on the verified data module yet, so this edition does not invent that program. Cloud
              migration language here is Curi Databricks plus Midtown Azure only.
            </p>
          </section>

          <div className="api-table-wrap">
            <table>
              <caption className="sr-only">Quality gates as operational checks</caption>
              <thead>
                <tr>
                  <th scope="col">Check</th>
                  <th scope="col">Applies</th>
                  <th scope="col">Note</th>
                </tr>
              </thead>
              <tbody>
                {data.workbench.qualityGates.map((gate) => (
                  <tr key={gate.key}>
                    <td data-label="Check">{gate.name}</td>
                    <td data-label="Applies">{gate.layers.join(', ')}</td>
                    <td data-label="Note">{gate.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {martian && (
            <section id="qa" className="api-qa">
              <h2>46/46 product and QA checks</h2>
              <p>{martian.description}</p>
            </section>
          )}

          <section id="career" className="api-jobs">
            <h2>Crew log</h2>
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

          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#8AA0B6" />
        </main>
      </div>
    </div>
  );
}
