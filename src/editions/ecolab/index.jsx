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

function DropMark() {
  return (
    <svg className="ec-mark" viewBox="0 0 36 44" aria-hidden="true">
      <path
        d="M18 2 C18 2 6 16 6 26 C6 34 11.5 40 18 40 C24.5 40 30 34 30 26 C30 16 18 2 18 2 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="18" cy="26" r="6" fill="currentColor" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const sources = data.pipelines.stages.find((s) => s.key === 'sources');
  const quality = data.pipelines.stages.find((s) => s.key === 'quality');
  const silver = data.pipelines.stages.find((s) => s.key === 'silver');
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const certs = featuredCerts(data);
  const gates = data.workbench.qualityGates;
  const [site, setSite] = useState(gates[0]?.key ?? 'pk');
  const activeGate = gates.find((g) => g.key === site) ?? gates[0];
  const kpiNote = martian?.architecture?.flow.find((step) => /gold/i.test(step.label))?.note;

  return (
    <div className="ec" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="ec-hero">
          <div className="ec-brand">
            <DropMark />
            <div>
              <p>{showcaseLabel(meta.name)}</p>
              <p className="ec-hq">{meta.hq} · {meta.industry}</p>
            </div>
          </div>
          <h1>Operational impact monitor</h1>
          <p>
            Enterprise-scale monitoring language around multi-source pipelines, a KPI semantic layer, and automated
            quality gates. {affiliationNote(meta.name)}
          </p>
        </header>

        <section className="ec-strip" aria-label="Verified operating context">
          <article>
            <h2>Site</h2>
            <p>{data.pipelines.context.role}</p>
          </article>
          <article>
            <h2>Feed</h2>
            <p>{sources?.summary}</p>
          </article>
          <article>
            <h2>Hygiene gate</h2>
            <p>{quality?.summary}</p>
          </article>
        </section>

        <section className="ec-sources">
          <h2>Multi-source intake</h2>
          <p>{data.pipelines.context.summary}</p>
          <ul>
            {(sources?.points ?? []).map((point) => (
              <li key={point}>{point}</li>
            ))}
            {(sources?.tech ?? []).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <section className="ec-monitor">
          <div className="ec-sites" role="tablist" aria-label="Quality gate monitors">
            {gates.map((gate) => (
              <button
                key={gate.key}
                type="button"
                role="tab"
                aria-selected={gate.key === activeGate.key}
                className={gate.key === activeGate.key ? 'is-on' : ''}
                onClick={() => setSite(gate.key)}
              >
                <span className="ec-dot" aria-hidden="true" />
                {gate.name}
              </button>
            ))}
          </div>
          <div className="ec-panel" role="tabpanel">
            <h2>{activeGate.name}</h2>
            <p>{activeGate.description}</p>
            <p className="ec-layers">Applies at: {activeGate.layers.join(', ')}</p>
            <h3>Silver entities under watch</h3>
            <ul className="ec-entities">
              {(silver?.entities ?? data.workbench.entities.map((e) => e.name)).map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <ul>
              {(quality?.points ?? []).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ec-kpi">
          <h2>KPI semantic layer</h2>
          <p>
            {kpiNote ?? 'Gold-layer KPI semantic layer is listed on the Martian Dynamics architecture.'}
          </p>
          {martian && (
            <>
              <p>{martian.description}</p>
              <ul>
                {martian.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section>
          <h2>Operator credentials</h2>
          <div className="ec-certs">
            {certs.map((cert) => (
              <article key={cert.name}>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Shift log</h2>
          {jobs.map((job) => (
            <article key={`${job.company}-${job.role}`} className="ec-job">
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

        <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#5A7388" />
      </main>
    </div>
  );
}
