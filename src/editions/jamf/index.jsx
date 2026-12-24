import React, { useState } from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

const AGENTS = [
  'Master/Orchestrator',
  'Architect',
  'Engineer',
  'QA',
  'Analyst',
  'BI Developer',
  'Data Scientist',
  'ML Engineer',
];

const TAGS = [
  {
    id: 'lane',
    label: 'lane_check',
    detail: 'Automated lane_check on stacked PRs under bot/<slug>/<workflow> branches.',
  },
  {
    id: 'failed',
    label: 'failed_layer',
    detail: 'QA validation reports include failed_layer so a human can see which medallion layer broke.',
  },
  {
    id: 'human',
    label: 'human_merge_gate',
    detail: 'A human-in-the-loop merge gate: a human merges PRs. Agents do not land production changes unsupervised.',
  },
  {
    id: 'demo',
    label: 'qa_window:46/46',
    detail: '46/46 product and QA checks passed on 653 demo orders over 90 days. Demo window, not production traction.',
  },
];

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const facts = factsFromPortfolio(data);
  const ia = facts.education[0];
  const martian = facts.martian;
  const [tag, setTag] = useState('lane');
  const selected = TAGS.find((item) => item.id === tag);

  return (
    <div className="jamf" style={{ background: meta.bg, color: meta.fg }}>
      <header className="jamf-chrome">
        <div className="jamf-chrome__left">
          <Wordmark letters="J" label="Geometric Jamf mark" />
          <div>
            <p className="jamf-kicker">{meta.hq}</p>
            <p className="jamf-title">Security telemetry console</p>
          </div>
        </div>
        <p className="jamf-status">read-only · custom recruiter edition</p>
      </header>

      <div className="jamf-shell">
        <aside className="jamf-side" aria-label="Agent roster">
          <p>8-agent Git team</p>
          <ul>
            {AGENTS.map((agent) => (
              <li key={agent}>
                <span className="jamf-dot" aria-hidden="true" />
                {agent}
              </li>
            ))}
          </ul>
        </aside>

        <main id="main-content" className="jamf-main">
          <RecruiterBanner company={meta.name} />
          <h1>Rithvik Panchumarthi</h1>
          <p className="jamf-role">
            {facts.role} · {meta.industry}
          </p>
          <p className="jamf-pitch">{meta.tagline}</p>

          <section className="jamf-ia">
            <h2>Information Assurance</h2>
            {ia ? (
              <p>
                {ia.degree}, {ia.school} ({ia.start} to {ia.end}). Used here as a security-telemetry
                mindset for Git governance, not a Jamf product certification.
              </p>
            ) : null}
            <CertRow certs={facts.featuredCerts} />
          </section>

          <section className="jamf-tags" aria-labelledby="jamf-tag-title">
            <h2 id="jamf-tag-title">Governance tags</h2>
            <div className="jamf-tag-row">
              {TAGS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={tag === item.id ? 'is-on' : undefined}
                  aria-pressed={tag === item.id}
                  onClick={() => setTag(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <pre>
              <code>
                {`# ${selected.label}\n${selected.detail}`}
              </code>
            </pre>
            {martian ? <p>{stripEmDash(martian.architecture.controls[0].note)}.</p> : null}
          </section>

          <section className="jamf-stack">
            <h2>Fleet data path</h2>
            <ol>
              <li>Bronze / Silver: PostgreSQL 17 / Supabase</li>
              <li>Gold: DuckDB / MotherDuck star schema (BI marts, KPI semantic layer, forecasting)</li>
              <li>Domain: FSB / Jade Kitchen · FSB-User 19 merged PRs · Data-Software 177/164 PRs</li>
            </ol>
            <p>{facts.aboutCurrent}</p>
          </section>

          <EditionContact facts={facts} />
        </main>
      </div>
    </div>
  );
}
