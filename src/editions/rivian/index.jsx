import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import './edition.css';

const TRIMS = [
  {
    id: 'platform',
    label: 'Data Platform Trim',
    hint: 'Medallion, warehouse, Azure',
    spec: {
      drivetrain: 'Curi Databricks / AWS analytical platform with Apache Spark and Airflow. Midtown Azure Data Factory, Synapse, Data Lake. Aarleo AWS Glue, S3, Redshift and Snowflake.',
      tools: ['Databricks', 'Apache Spark', 'Apache Airflow', 'Azure Data Factory', 'Synapse Analytics', 'Snowflake', 'SQL'],
      proof: [
        '10+ SQL conversion notebooks populate silver Delta tables: entity, address, phone, claim, policy, risk, coverage.',
        'Snowflake Tasty Bytes warehouse: raw, harmonized, analytics schemas with RBAC, masking, and resource monitors.',
        'Microsoft Azure DP-203, DP-900, and DP-600.',
      ],
    },
  },
  {
    id: 'agents',
    label: 'AI Agents Trim',
    hint: '8-agent Git-backed team',
    spec: {
      drivetrain: 'Martian Dynamics: Git-backed 8-agent AI data team. Agents work from JSON task envelopes on stacked PRs, with automated lane_check and a human merge gate.',
      tools: ['Multi-Agent Orchestration', 'Git', 'PostgreSQL 17', 'Supabase', 'JSON task envelopes', 'lane_check'],
      proof: [
        'Roles: Master/Orchestrator, Architect, Engineer, QA, Analyst, BI Developer, Data Scientist, ML Engineer.',
        'QA reports include failed_layer. A human merges PRs.',
        'FSB-User 19 merged PRs. Data-Software 177 PRs, 164 merged.',
      ],
    },
  },
  {
    id: 'bi',
    label: 'BI & Analytics Trim',
    hint: 'Marts, Tableau, Power BI',
    spec: {
      drivetrain: 'Gold on DuckDB / MotherDuck star schema powers BI marts and a KPI semantic layer. Career BI includes Tableau campaign analytics and Power BI KPI models.',
      tools: ['DuckDB', 'MotherDuck', 'Tableau', 'Power BI', 'Excel', 'Star Schema'],
      proof: [
        'Gold layer: BI marts, KPI semantic layer, demand forecasting and churn models. No invented scores.',
        'Marketing Campaign Analytics Platform on Tableau (Airbnb dataset).',
        'Sales Performance Analytics Dashboard in Power BI. Midtown: Power BI dashboards and Azure Analysis Services models.',
      ],
    },
  },
];

export default function RivianEdition() {
  const [trimId, setTrimId] = useState('platform');
  const trim = TRIMS.find((item) => item.id === trimId) || TRIMS[0];
  const links = portfolioData.site.links;

  return (
    <div className="rv-root">
      <EditionSwitcherBar slug="rivian" />
      <main id="main-content">
        <header className="rv-hero">
          <div className="rv-hero-inner">
            <p className="rv-kicker">Capability configurator · Irvine homage</p>
            <h1>{portfolioData.site.header.name}</h1>
            <p>
              Custom Recruiter Edition · {portfolioData.site.header.name} × Rivian. Toggle a trim to inspect
              verified specs. {portfolioData.site.header.role}. {portfolioData.site.about.location}.
            </p>
          </div>
        </header>

        <div className="rv-trims" role="group" aria-label="Capability trims">
          {TRIMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rv-trim"
              aria-pressed={item.id === trimId}
              onClick={() => setTrimId(item.id)}
            >
              {item.label}
              <small>{item.hint}</small>
            </button>
          ))}
        </div>

        <section className="rv-spec" aria-live="polite">
          <h2>{trim.label}</h2>
          <div className="rv-grid">
            <article className="rv-card">
              <h3>Drivetrain</h3>
              <p>{trim.spec.drivetrain}</p>
            </article>
            <article className="rv-card">
              <h3>Tools</h3>
              <ul>
                {trim.spec.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
            <article className="rv-card">
              <h3>Verified outcomes</h3>
              <ul>
                {trim.spec.proof.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          </div>
          {trimId === 'agents' ? (
            <article className="rv-card" style={{ marginTop: '0.75rem' }}>
              <h3>QA window</h3>
              <p>
                46/46 product and QA checks passed on 653 demo orders over 90 days. Demo window, not
                production traction. Domain: FSB / Jade Kitchen.
              </p>
            </article>
          ) : null}
        </section>

        <footer className="rv-foot">
          <p>
            Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by,
            or endorsed by Rivian.
          </p>
          <p style={{ marginTop: '0.65rem' }}>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.mailto}>Email</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
