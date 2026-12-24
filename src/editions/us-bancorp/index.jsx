import React, { useState } from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  featuredCerts,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

const NAV = [
  { id: 'overview', label: 'Control room' },
  { id: 'audit', label: 'Auditability' },
  { id: 'certs', label: 'Credentials vault' },
  { id: 'rails', label: 'Pipeline rails' },
  { id: 'career', label: 'Work history' },
  { id: 'contact', label: 'Secure message' },
];

function ShieldMark() {
  return (
    <svg className="usb-mark" viewBox="0 0 32 36" aria-hidden="true">
      <path d="M16 2 L30 8 V18 C30 27 22 33 16 34 C10 33 2 27 2 18 V8 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 18 H22 M16 12 V24" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const [pane, setPane] = useState('overview');
  const martian = martianProject(data);
  const certs = featuredCerts(data);
  const jobs = visibleJobs(data);
  const gates = data.workbench.qualityGates;
  const rails = data.pipelines.rails;

  return (
    <div className="usb" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <div className="usb-shell">
        <aside className="usb-side">
          <div className="usb-brand">
            <ShieldMark />
            <div>
              <p className="usb-word">USB</p>
              <p>Governed data workspace</p>
            </div>
          </div>
          <nav aria-label="Edition sections">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={pane === item.id ? 'is-on' : ''}
                onClick={() => setPane(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="usb-side-note">{showcaseLabel(meta.name)}</p>
        </aside>

        <main id="main-content" className="usb-main">
          <header className="usb-top">
            <p>Institutional console · Minneapolis HQ format</p>
            <p className="usb-disclaimer">{showcaseLabel(meta.name)}</p>
            <h1>Digital banking dashboard for a data engineer</h1>
            <p className="usb-disclaimer">{affiliationNote(meta.name)}</p>
          </header>

          <section id="overview" className="usb-cards">
            <article>
              <h2>Account holder</h2>
              <p className="usb-big">{data.site.header.name}</p>
              <p>{data.profile.headline}</p>
              <p>{data.site.hero.location}</p>
            </article>
            <article>
              <h2>Microsoft exams (featured)</h2>
              <ul>
                {certs.map((cert) => (
                  <li key={cert.name}>
                    <span>{cert.name}</span>
                    <span>{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article>
              <h2>Current book</h2>
              <p>{data.pipelines.context.role}</p>
              <p>{data.pipelines.context.summary}</p>
            </article>
          </section>

          <section id="audit" className="usb-audit">
            <h2>Auditability ledger</h2>
            <p>
              Controls restated from Martian Dynamics (Frontier I). Git-backed agents, automated checks, and a human
              merge gate. Demo orders are labeled as a demo window, not production traction.
            </p>
            {martian?.architecture?.controls && (
              <table>
                <caption className="sr-only">Governance controls</caption>
                <thead>
                  <tr>
                    <th scope="col">Control</th>
                    <th scope="col">Verified note</th>
                  </tr>
                </thead>
                <tbody>
                  {martian.architecture.controls.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <ul className="usb-chips">
              <li>lane_check</li>
              <li>QA reports with failed_layer</li>
              <li>Human merge gate</li>
              <li>Stacked PRs on bot/slug/workflow</li>
            </ul>
          </section>

          <section id="certs" className="usb-vault">
            <h2>Credentials vault</h2>
            <p>Azure / Fabric path as listed on the portfolio profile. Dates are not invented when the source has none.</p>
            <div className="usb-cert-grid">
              {certs.map((cert) => (
                <article key={cert.name}>
                  <p>Exam</p>
                  <h3>{cert.name}</h3>
                  <p>{cert.issuer}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="rails">
            <h2>Pipeline rails</h2>
            <dl className="usb-rails">
              {rails.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <h3>Silver-to-gold quality gates</h3>
            <ol className="usb-gates">
              {gates.map((gate) => (
                <li key={gate.key}>
                  <strong>{gate.name}</strong>
                  <span>{gate.description}</span>
                  <em>Layers: {gate.layers.join(', ')}</em>
                </li>
              ))}
            </ol>
          </section>

          <section id="career">
            <h2>Posted activity (roles with highlights)</h2>
            {jobs.map((job) => (
              <article key={`${job.company}-${job.role}`} className="usb-job">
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

          {martian && (
            <section className="usb-flag">
              <h2>{martian.title}</h2>
              <p>{martian.description}</p>
            </section>
          )}

          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#8FA3B8" />
        </main>
      </div>
    </div>
  );
}
