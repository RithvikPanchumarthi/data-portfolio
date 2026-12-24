import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import './edition.css';

const scrub = (text) => text.replace(/\u2014/g, ',');

export default function OpenaiEdition() {
  const [open, setOpen] = useState('martian');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const snowflake = portfolioData.projects.find((project) => project.id === 7);
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const featuredCerts = portfolioData.profile.certifications.filter((item) => item.featured);
  const skills = portfolioData.site.about.skills.map((skill) => skill.name);
  const links = portfolioData.site.links;

  const cases = [
    {
      id: 'martian',
      title: 'Martian Dynamics: Multi-Agent Data Team',
      dek: 'Git-backed 8-agent platform. JSON task envelopes, automated lane_check, human merge gate.',
      body: scrub(martian.description),
    },
    {
      id: 'fsb',
      title: 'FSB / Jade Kitchen domain',
      dek: 'Current Martian Dynamics domain with companion storefront work.',
      body: 'Current domain is FSB / Jade Kitchen, with companion storefront FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged). On 653 demo orders over 90 days, 46/46 product and QA checks passed. That is a demo window, not production traction. No public Martian Dynamics repository URL.',
    },
    {
      id: 'curi',
      title: 'Curi Health Databricks',
      dek: curi.role + ', ' + curi.start + ' to present.',
      body: scrub(portfolioData.pipelines.context.summary) + ' ' + curi.highlights.join(' '),
    },
  ];

  const capabilities = [
    { area: 'Platforms', detail: skills.slice(0, 5).join('; ') },
    { area: 'Pipelines', detail: 'ETL/ELT, Apache Spark, Apache Airflow, Data Modeling, dbt, SQL (Advanced), Python' },
    { area: 'Quality', detail: 'Data validation, PK uniqueness, NOT NULL, foreign-key orphan and row-count reconciliation checks' },
    { area: 'BI', detail: 'Power BI, Tableau, Excel (Advanced), Jupyter Notebooks' },
    { area: 'Credentials', detail: featuredCerts.map((item) => item.name).join(', ') },
    { area: 'Flagship warehouse', detail: snowflake.title + '. RBAC, dynamic masking, resource monitors.' },
  ];

  return (
    <div className="oai-root">
      <EditionSwitcherBar slug="openai" />
      <main id="main-content">
        <header className="oai-hero">
          <p className="oai-kicker">Research & Engineering Index · San Francisco homage</p>
          <h1>{portfolioData.site.header.name}</h1>
          <p className="oai-lede">
            Custom Recruiter Edition · {portfolioData.site.header.name} × OpenAI. {portfolioData.site.header.role}
            {' '}in the Greater Minneapolis-St. Paul Area, open to relocation. {portfolioData.site.about.paragraphs[0]}
          </p>
        </header>

        <section className="oai-section" aria-label="Featured case studies">
          <h2>Featured systems</h2>
          {cases.map((item) => {
            const expanded = open === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="oai-card"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? '' : item.id)}
              >
                <h3>{item.title}</h3>
                <p>{item.dek}</p>
                {expanded ? <p className="oai-more">{item.body}</p> : null}
              </button>
            );
          })}
        </section>

        <section className="oai-section" aria-label="Capabilities index">
          <h2>Capabilities index</h2>
          <div className="oai-table-wrap">
            <table className="oai-table">
              <thead>
                <tr>
                  <th scope="col">Lane</th>
                  <th scope="col">Verified from portfolio data</th>
                </tr>
              </thead>
              <tbody>
                {capabilities.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.area}</th>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="oai-foot">
          <p>
            Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by, or endorsed by OpenAI.
          </p>
          <div className="oai-links">
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.mailto}>Email</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
