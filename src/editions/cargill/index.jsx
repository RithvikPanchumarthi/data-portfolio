import React from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  featuredCerts,
  featuredProjects,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

function GrainMark() {
  return (
    <svg className="cg-mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 8 C12 16 12 24 20 32 C28 24 28 16 20 8 Z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

const CLOUD_LANES = [
  {
    key: 'databricks',
    label: 'Databricks',
    note: 'Curi analytical platform on Databricks / AWS with Spark and Airflow; Midtown used Databricks on Azure for transformation and ML workloads.',
  },
  {
    key: 'snowflake',
    label: 'Snowflake',
    note: 'Snowflake Cloud Data Warehouse & Governance (Tasty Bytes): raw, harmonized, analytics schemas, RBAC, masking, resource monitors. Aarleo used Snowflake as the primary warehouse.',
  },
  {
    key: 'azure',
    label: 'Azure',
    note: 'Midtown Data Engineer: Data Factory ingestion, Synapse processing, Data Lake Storage, ADF / Logic Apps, Azure DevOps CI/CD, SQL MI and serverless pools.',
  },
  {
    key: 'gcp',
    label: 'GCP',
    note: 'Listed on the LinkedIn headline (SQL, Azure, Databricks, Snowflake, Python, GCP, BI). Cloud IT Tec Dataproc wording is still pending owner copy, so it is not restated here.',
  },
  {
    key: 'olap',
    label: 'PostgreSQL / DuckDB',
    note: 'Martian Dynamics Bronze/Silver on PostgreSQL 17 / Supabase; Gold on DuckDB / MotherDuck star schema for BI marts, KPI semantic layer, and demand forecasting.',
  },
];

export default function Edition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const certs = featuredCerts(data);
  const featured = featuredProjects(data);
  const snowflake = data.projects.find((p) => p.id === 7);
  const gold = martian?.architecture?.flow.find((step) => step.label === 'GOLD');

  return (
    <div className="cg" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="cg-hero">
          <div>
            <div className="cg-brand">
              <GrainMark />
              <div>
                <p className="cg-kicker">{showcaseLabel(meta.name)}</p>
                <p>{meta.hq} · private global agribusiness format</p>
              </div>
            </div>
            <h1>Commodity & supply-chain intelligence</h1>
            <p className="cg-lede">
              Multi-cloud lakehouse engineering drawn only from verified roles and projects. No invented harvest
              volumes, revenue, or trading P&L. {affiliationNote(meta.name)}
            </p>
          </div>
          <aside className="cg-stamp">
            <p>{data.profile.headline}</p>
            <p style={{ marginTop: '0.55rem' }}>{data.profile.location}</p>
            <p style={{ marginTop: '0.55rem' }}>{gold?.note}</p>
          </aside>
        </header>

        <section className="cg-lanes" aria-label="Cloud lanes">
          {CLOUD_LANES.map((lane) => (
            <article key={lane.key}>
              <h2>{lane.label}</h2>
              <p>{lane.note}</p>
            </article>
          ))}
        </section>

        <section className="cg-dense">
          {snowflake && (
            <article>
              <h2>{snowflake.title}</h2>
              <p>{snowflake.description}</p>
              <ul className="cg-chips">
                {snowflake.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          )}
          <article>
            <h2>Featured lots</h2>
            {featured.map((project) => (
              <p key={project.id}>
                <strong>{project.title}.</strong> {project.description.slice(0, 180)}
                {project.description.length > 180 ? '…' : ''}
              </p>
            ))}
          </article>
        </section>

        {martian && (
          <section className="cg-forecast">
            <h2>Demand forecasting · {martian.title}</h2>
            <p>{martian.description}</p>
          </section>
        )}

        <section>
          <h2>Featured Microsoft exams</h2>
          <div className="cg-certs">
            {certs.map((cert) => (
              <article key={cert.name}>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cg-jobs">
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

        <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#8A6A45" />
      </main>
    </div>
  );
}
