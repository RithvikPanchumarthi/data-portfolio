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

function StewardMark() {
  return (
    <svg className="thv-mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 8 C14 16 12 20 20 32 C28 20 26 16 20 8 Z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const gates = data.workbench.qualityGates;
  const humanGate = martian?.architecture?.controls.find((row) => /governance/i.test(row.label));
  const qaWindow = martian?.architecture?.controls.find((row) => /qa/i.test(row.label));

  return (
    <div className="thv" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="thv-mast">
          <div className="thv-brand">
            <StewardMark />
            <div>
              <p className="thv-word">THRIVENT</p>
              <p>{showcaseLabel(meta.name)}</p>
            </div>
          </div>
          <p className="thv-issue">
            Minneapolis HQ format
            <br />
            LinkedIn as of {data.profile.asOf}
          </p>
        </header>

        <h1>Stewardship of governed data</h1>
        <p className="thv-lede">
          A calm finance brief for {data.site.header.name}: {data.profile.headline}. Copy is remapped from
          verified Curi, Midtown, and Frontier I work only. {affiliationNote(meta.name)}
        </p>

        <section className="thv-chapters">
          <article className="thv-essay">
            <h2>Chapter I · Platform</h2>
            <p>
              {data.pipelines.context.role}. {data.pipelines.context.summary} Silver tables named in the
              workbench ({data.workbench.entities.map((e) => e.name).join(', ')}) are populated by SQL conversion
              notebooks with DDL and INSERT pipelines. Nothing here invents production volume or revenue.
            </p>
          </article>
          <aside className="thv-pull">
            <p>
              Human-in-the-loop is listed as a merge gate: a human merges PRs. Agents do not close the book alone.
            </p>
            <p>{humanGate?.note}</p>
          </aside>
        </section>

        <section className="thv-steward" aria-label="Stewardship pillars">
          <article>
            <h2>Governed platforms</h2>
            <p>{data.pipelines.context.summary}</p>
            <ul>
              {data.pipelines.rails.map((row) => (
                <li key={row.label}>
                  {row.label}: {row.value}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h2>Audit-ready QA</h2>
            <p>
              Silver-to-gold checks from the Curi medallion. Primary-key uniqueness, NOT NULL, foreign-key orphan
              checks, and row-count reconciliation.
            </p>
          </article>
          <article>
            <h2>Human in the loop</h2>
            <p>
              Martian Dynamics is a Git-backed 8-agent team with automated lane_check, QA reports that include
              failed_layer, and a human merge gate. {qaWindow?.note}
            </p>
          </article>
        </section>

        <section className="thv-gates">
          <h2>Quality gates (Curi Databricks)</h2>
          <ul className="thv-gate-list">
            {gates.map((gate) => (
              <li key={gate.key}>
                <strong>{gate.name}</strong>
                <span>
                  {gate.description}
                  <em> Layers: {gate.layers.join(', ')}</em>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="thv-roles">
          <h2>Verified tenure</h2>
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

        {martian && (
          <section className="thv-flag">
            <h2>{martian.title}</h2>
            <p>{martian.description}</p>
          </section>
        )}

        <div className="thv-contact">
          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#B7B0A4" />
        </div>
      </main>
    </div>
  );
}
