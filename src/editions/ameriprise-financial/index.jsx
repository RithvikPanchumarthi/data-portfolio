import React from 'react';
import EditionContact from '../EditionContact';
import {
  affiliationNote,
  featuredProjects,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../kit';
import './edition.css';

const SLEEVES = [
  {
    key: 'de',
    name: 'Data Engineering',
    mandate: 'Ingestion, warehousing, medallion, orchestration',
    roleMatch: (job) =>
      /data engineer|software engineer|data consultant/i.test(job.role) ||
      /airflow|synapse|databricks|snowflake|glue|redshift/i.test(job.highlights.join(' ')),
    projectMatch: (p) =>
      /warehouse|pipeline|sql|snowflake|spark|etl|elt/i.test(`${p.title} ${p.description} ${p.technologies.join(' ')}`),
  },
  {
    key: 'bi',
    name: 'BI / Semantic Layer',
    mandate: 'KPI models, dashboards, reporting automation',
    roleMatch: (job) =>
      /analyst|research/i.test(job.role) ||
      /power bi|tableau|purview|kpi/i.test(job.highlights.join(' ')),
    projectMatch: (p) =>
      /tableau|power bi|excel|visualization|kpi|semantic/i.test(`${p.title} ${p.description} ${p.technologies.join(' ')}`),
  },
  {
    key: 'ai',
    name: 'Agentic AI systems',
    mandate: 'Git-backed multi-agent platforms and AI-assisted delivery',
    roleMatch: () => false,
    projectMatch: (p) => p.id === 9 || /agent|orchestration|forecast/i.test(`${p.title} ${p.technologies.join(' ')}`),
  },
];

function Diamond() {
  return (
    <svg className="am-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 6 L18 12 L12 18 L6 12 Z" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

export default function Edition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const featured = featuredProjects(data);
  const stats = data.aiStats.cursor;

  const holdings = SLEEVES.map((sleeve) => {
    const roles = jobs.filter(sleeve.roleMatch);
    const projects = data.projects.filter(sleeve.projectMatch);
    return { ...sleeve, roles, projects };
  });

  return (
    <div className="am" style={{ '--ed-accent': meta.accent, '--ed-bg': meta.bg, '--ed-fg': meta.fg }}>
      <main id="main-content">
        <header className="am-hero">
          <div className="am-hero-row">
            <Diamond />
            <p>{showcaseLabel(meta.name)}</p>
          </div>
          <p className="am-kicker">Private-client ledger · Minneapolis</p>
          <h1>Portfolio allocation</h1>
          <p className="am-lede">
            A structured view of {data.site.header.name}&apos;s verified work across Data Engineering, BI / semantic
            layer, and Agentic AI. LinkedIn profile as of {data.profile.asOf}. Roles with empty highlights are omitted.{' '}
            {affiliationNote(meta.name)}
          </p>
        </header>

        <section className="am-statement">
          <div>
            <h2>Account</h2>
            <p>{data.site.header.name}</p>
            <p>{data.profile.headline}</p>
            <p>{data.profile.location}</p>
          </div>
          <div>
            <h2>Current mandate</h2>
            <p>{data.pipelines.context.role}</p>
            <p>{data.pipelines.context.summary}</p>
          </div>
        </section>

        <section className="am-sleeves" aria-label="Allocation sleeves">
          {holdings.map((sleeve) => (
            <article key={sleeve.key}>
              <header>
                <p>Sleeve</p>
                <h2>{sleeve.name}</h2>
                <p>{sleeve.mandate}</p>
              </header>
              <h3>Holdings (roles)</h3>
              {sleeve.roles.length === 0 ? (
                <p className="am-empty">
                  {sleeve.key === 'ai'
                    ? 'No titled Agentic AI employer role on file. The sleeve is funded by the Martian Dynamics project and Cursor workflow stats below.'
                    : 'No matching role with highlights.'}
                </p>
              ) : (
                <ul>
                  {sleeve.roles.map((job) => (
                    <li key={`${job.company}-${job.role}`}>
                      <strong>{job.role}</strong>
                      <span>
                        {job.company} · {formatPeriod(job.start, job.end)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <h3>Positions (projects)</h3>
              <ul>
                {sleeve.projects.map((project) => (
                  <li key={project.id}>
                    <strong>{project.title}</strong>
                    {project.featured && <em>Core</em>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="am-table-wrap">
          <h2>Transaction register (career)</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Role</th>
                <th scope="col">Firm</th>
                <th scope="col">Highlights</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={`${job.company}-${job.role}-${job.start}`}>
                  <td>{formatPeriod(job.start, job.end)}</td>
                  <td>{job.role}</td>
                  <td>{job.company}</td>
                  <td>
                    <ul>
                      {job.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {martian && (
          <section className="am-core">
            <h2>Flagship position · {martian.title}</h2>
            <p>{martian.description}</p>
            {stats && (
              <p className="am-ai">
                Cursor workflow as of {stats.asOf}: {stats.tokens.toLocaleString('en-US')} tokens, {stats.agents} agents
                run, longest-running agent {stats.longestRunningAgent}. Models listed: {stats.models.join(', ')}.
              </p>
            )}
          </section>
        )}

        <section>
          <h2>Featured lots</h2>
          <div className="am-featured">
            {featured.map((project) => (
              <article key={project.id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="am-contact">
          <EditionContact data={data} accent={meta.accent} fg={meta.fg} muted="#A89B86" />
        </div>
      </main>
    </div>
  );
}
