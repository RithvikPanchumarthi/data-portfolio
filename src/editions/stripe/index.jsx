import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import './edition.css';

const SNIPPETS = {
  envelope: {
    file: 'task_envelope.json',
    code: `{
  "workflow": "bot/<slug>/<workflow>",
  "team": [
    "Master/Orchestrator",
    "Architect",
    "Engineer",
    "QA",
    "Analyst",
    "BI Developer",
    "Data Scientist",
    "ML Engineer"
  ],
  "controls": {
    "lane_check": "automated",
    "qa_report": "failed_layer",
    "merge_gate": "human"
  },
  "domain": "FSB / Jade Kitchen"
}`,
  },
  schema: {
    file: 'medallion_schema.sql',
    code: `-- Conceptual silver contracts (verified table names only)
-- Curi Databricks medallion
CREATE TABLE silver.entity   (entity_id STRING NOT NULL);
CREATE TABLE silver.address  (/* entity family */);
CREATE TABLE silver.phone    (/* entity family */);
CREATE TABLE silver.claim    (/* insurance */);
CREATE TABLE silver.policy   (/* insurance */);
CREATE TABLE silver.risk     (/* insurance */);
CREATE TABLE silver.coverage (/* insurance */);

-- Martian Dynamics
-- Bronze/Silver: PostgreSQL 17 / Supabase
-- Gold: DuckDB / MotherDuck star schema`,
  },
  qa: {
    file: 'qa_gate.json',
    code: `{
  "window": "90 days",
  "demo_orders": 653,
  "checks_passed": "46/46",
  "failed_layer": null,
  "production_traction": false,
  "companions": {
    "FSB-User": "19 merged PRs",
    "Data-Software": "177 PRs, 164 merged"
  }
}`,
  },
};

export default function StripeEdition() {
  const [file, setFile] = useState('envelope');
  const snippet = SNIPPETS[file];
  const workvibe = portfolioData.projects.find((project) => project.id === 8);
  const links = portfolioData.site.links;
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');

  return (
    <div className="st-root">
      <EditionSwitcherBar slug="stripe" />
      <main id="main-content" className="st-split">
        <section className="st-left">
          <p className="st-kicker">API docs & pipeline split · South San Francisco homage</p>
          <h1>{portfolioData.site.header.name}</h1>
          <p className="lede">
            Custom Recruiter Edition · {portfolioData.site.header.name} × Stripe. {portfolioData.site.header.role}.
            Left: verified engineering impact. Right: conceptual contracts restated from Martian Dynamics
            and the Curi medallion. Not live production APIs.
          </p>

          <article className="st-block">
            <h2>Contracts before gold</h2>
            <p>
              {curi.role} at {curi.company}: {portfolioData.pipelines.context.summary} Primary-key uniqueness,
              NOT NULL, foreign-key orphan and row-count reconciliation checks keep migrations reliable
              into gold-layer pipelines.
            </p>
          </article>

          <article className="st-block">
            <h2>Agent envelopes with a human merge</h2>
            <ul>
              <li>JSON task envelopes on stacked PRs under bot/&lt;slug&gt;/&lt;workflow&gt; branches.</li>
              <li>Automated lane_check and QA reports that include failed_layer.</li>
              <li>A human merges PRs. 46/46 checks on 653 demo orders over 90 days (demo window).</li>
            </ul>
          </article>

          <article className="st-block">
            <h2>Payments-adjacent build</h2>
            <p>
              {workvibe.title.replace(/\u2014/g, ':')} includes Supabase auth with GitHub OAuth, Stripe
              webhooks for premium accounts, premium listings sorted via PostgreSQL indexing, and
              structured-output skill extraction from PDF resumes.
            </p>
          </article>
        </section>

        <section className="st-right" aria-label="Contract snippets">
          <div className="st-tabs" role="tablist" aria-label="Contract files">
            {Object.entries(SNIPPETS).map(([id, item]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={file === id}
                onClick={() => setFile(id)}
              >
                {item.file}
              </button>
            ))}
          </div>
          <pre className="st-code" tabIndex={0}>
            {snippet.code}
          </pre>
          <p className="st-note">
            Conceptual snippets restating verified architecture. No invented row counts or revenue.
          </p>
        </section>
      </main>
      <footer className="st-foot">
        <p>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by,
          or endorsed by Stripe.
        </p>
        <p style={{ marginTop: '0.55rem' }}>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
          <a href={links.mailto}>Email</a>
        </p>
      </footer>
    </div>
  );
}
