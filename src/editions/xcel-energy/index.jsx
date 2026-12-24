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

function GridMark() {
  return (
    <svg className="xc-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 20 H38 M20 2 V38 M10 2 V38 M30 2 V38 M2 10 H38 M2 30 H38" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
    </svg>
  );
}

function LineDiagram({ stages }) {
  const width = 920;
  const step = width / stages.length;
  return (
    <svg className="xc-svg" viewBox={`0 0 ${width} 140`} role="img" aria-labelledby="xc-diagram-title xc-diagram-desc">
      <title id="xc-diagram-title">Read-only medallion architecture diagram</title>
      <desc id="xc-diagram-desc">
        Static one-line diagram of verified pipeline stages from sources through gold.
      </desc>
      <line x1="20" y1="56" x2={width - 20} y2="56" stroke="#4b5a6a" strokeWidth="3" />
      {stages.map((stage, index) => {
        const x = step * index + step / 2;
        const fill = stage.tone === 'gold' ? '#e4c04a' : stage.tone === 'bronze' ? '#b87333' : stage.tone === 'silver' ? '#8a97a6' : '#e4002b';
        return (
          <g key={stage.key}>
            <rect x={x - 70} y="18" width="140" height="76" rx="2" fill="#fff" stroke={fill} strokeWidth="2.5" />
            <text x={x} y="48" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#1a242e">
              {stage.name.toUpperCase()}
            </text>
            <text x={x} y="70" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fill="#4b5a6a">
              {stage.key}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const stages = data.pipelines.stages;
  const martian = martianProject(data);
  const jobs = visibleJobs(data);
  const gates = data.workbench.qualityGates;
  const gold = martian?.architecture?.flow.find((step) => step.label === 'GOLD');

  return (
    <div className="xc" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="xc-top">
          <div className="xc-brand">
            <GridMark />
            <div>
              <p>{showcaseLabel(meta.name)}</p>
              <p className="xc-status">
                <span className="xc-live" aria-hidden="true" />
                Telemetry console · read-only static feed
              </p>
            </div>
          </div>
          <h1>Grid-grade data infrastructure</h1>
          <p>
            ETL/ELT reliability, medallion layers, and demand forecasting framed as utility-style architecture.
            No live SCADA values. {affiliationNote(meta.name)}
          </p>
        </header>

        <section className="xc-board" aria-label="Architecture diagram">
          <h2>One-line diagram (static)</h2>
          <div className="xc-svg-wrap">
            <LineDiagram stages={stages} />
          </div>
          <p>{data.pipelines.context.summary}</p>
        </section>

        <section className="xc-panels">
          {stages.map((stage) => (
            <article key={stage.key} data-tone={stage.tone}>
              <header>
                <span />
                <h2>{stage.name}</h2>
              </header>
              <p>{stage.summary}</p>
              <ul>
                {(stage.points ?? []).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="xc-tech">{(stage.tech ?? []).join(' · ')}</p>
            </article>
          ))}
        </section>

        <section className="xc-ops">
          <article>
            <h2>Breaker panel · quality gates</h2>
            <ul>
              {gates.map((gate) => (
                <li key={gate.key}>
                  <strong>{gate.name}</strong>
                  <span>{gate.description}</span>
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h2>Demand / marts</h2>
            <p>
              Gold-layer wording from Martian Dynamics: {gold?.note ?? 'DuckDB / MotherDuck star schema listed on the flagship project.'}
            </p>
            <p>
              Curi rails: {data.pipelines.rails.map((row) => `${row.label} ${row.value}`).join('; ')}
            </p>
          </article>
        </section>

        {martian && (
          <section className="xc-flag">
            <h2>Plant model · {martian.title}</h2>
            <ol>
              {martian.architecture.flow.map((step) => (
                <li key={step.label}>
                  <strong>{step.label}</strong>
                  {step.note}
                </li>
              ))}
            </ol>
            <p>{martian.description}</p>
          </section>
        )}

        <section>
          <h2>Crew log (verified roles)</h2>
          <div className="xc-jobs">
            {jobs.map((job) => (
              <article key={`${job.company}-${job.role}`}>
                <h3>{job.role}</h3>
                <p>
                  {job.company} · {formatPeriod(job.start, job.end)}
                </p>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#5C6B7A" />
      </main>
    </div>
  );
}
