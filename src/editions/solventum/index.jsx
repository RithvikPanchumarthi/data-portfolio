import React from 'react';
import { EditionContact, RecruiterBanner, factsFromPortfolio } from '../kit';
import './styles.css';

const AGENTS = [
  { role: 'Master / Orchestrator', note: 'JSON task envelopes on stacked PRs under bot/<slug>/<workflow> branches.' },
  { role: 'Architect', note: 'Shapes Bronze, Silver, and Gold with the rest of the Git-backed team.' },
  { role: 'Engineer', note: 'Implements medallion layers: PostgreSQL 17 / Supabase, then DuckDB / MotherDuck.' },
  { role: 'QA', note: 'Validation reports include failed_layer. Automated lane_check before merge.' },
  { role: 'Analyst', note: 'Works the FSB / Jade Kitchen domain alongside BI and science lanes.' },
  { role: 'BI Developer', note: 'Gold star schema powers BI marts and a KPI semantic layer.' },
  { role: 'Data Scientist', note: 'Demand forecasting and churn models on Gold. No score is published.' },
  { role: 'ML Engineer', note: 'Eighth seat on the 8-agent team. A human still merges every PR.' },
];

export default function Edition({ data, meta }) {
  const facts = factsFromPortfolio(data);
  const curi = facts.curi;
  const martian = facts.martian;
  const stages = facts.pipelines?.stages || [];

  return (
    <div className="svt" style={{ background: meta.bg, color: meta.fg }}>
      <header className="svt-mast">
        <div className="svt-mast-inner">
          <RecruiterBanner company={meta.name} />
          <span className="ed-mark" aria-hidden="true" title="Custom geometric mark">
            <span>SV</span>
          </span>
          <p className="svt-kicker">{meta.hq}</p>
          <h1>{facts.name}</h1>
          <p>
            {facts.role}. Custom Recruiter Edition for Solventum hiring themes: multi-agent AI
            engineering and modern cloud lakehouses. Not an official Solventum site.
          </p>
        </div>
      </header>

      <main id="main-content" className="svt-sheet">
        <p className="svt-quote">
          Git-backed 8-agent AI data team. Agents work from JSON task envelopes on stacked PRs,
          with a human-in-the-loop merge gate.
        </p>
        <p>
          {martian ? martian.description.replace(/\u2014/g, ': ') : facts.aboutCurrent}
        </p>

        <h2>The eight seats</h2>
        <p>
          Names below are the Martian Dynamics roles from the Frontier I write-up. They are not
          Solventum job titles and not a claim that this team runs inside Solventum.
        </p>
        <div className="svt-agents">
          {AGENTS.map((agent) => (
            <article key={agent.role}>
              <h3>{agent.role}</h3>
              <p>{agent.note}</p>
            </article>
          ))}
        </div>

        <h2>Modern cloud lakehouses</h2>
        <p>
          {curi
            ? `${curi.role} at ${curi.company}, ${curi.start} to Present. ${curi.highlights[0]}`
            : facts.aboutCurrent}
        </p>
        <div className="svt-lake">
          {stages.map((stage) => (
            <article key={stage.key}>
              <strong>{stage.name}. </strong>
              {stage.summary} {(stage.points || []).join(' ')}
            </article>
          ))}
        </div>
        <p>
          Orchestration: Apache Airflow. Compute: Apache Spark on Databricks / AWS. CI/CD: Git and
          GitHub schema migrations, pull-request reviews in Agile sprints.
        </p>
        <p>
          Featured credentials: {facts.featuredCerts.map((cert) => cert.name).join(', ')}.
        </p>

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
