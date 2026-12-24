import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const ConsoleMark = () => (
  <svg className="amz__smile" viewBox="0 0 64 24" aria-hidden="true">
    <rect x="1" y="1" width="62" height="22" rx="3" fill="none" stroke="#ff9900" strokeWidth="2" />
    <path d="M8 7h10M8 12h18M8 17h14" stroke="#ff9900" strokeWidth="2" />
  </svg>
);

export default function AmazonEdition({ meta }) {
  const [open, setOpen] = useState('who');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const python = portfolioData.projects.find((project) => project.id === 1);
  const aarleo = portfolioData.profile.experience.find((job) => job.company === 'Aarleo technologies');
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const faqs = [
    {
      id: 'who',
      q: 'Who is this for?',
      a: `${portfolioData.site.header.name}, ${portfolioData.site.header.role} in the ${portfolioData.profile.location}. Custom recruiter edition only.`,
    },
    {
      id: 'aws',
      q: 'What AWS data engineering is on record?',
      a: aarleo.highlights.join(' '),
    },
    {
      id: 'now',
      q: 'What is running now?',
      a: `${curi.role} at ${curi.company}: ${portfolioData.pipelines.context.summary}`,
    },
    {
      id: 'martian',
      q: 'What is Martian Dynamics?',
      a: martian.description.replace(/\u2014/g, ', '),
    },
    {
      id: 'project',
      q: 'Is there an Amazon-themed personal project?',
      a: python.description,
    },
  ];

  return (
    <div className="amz">
      <main id="main-content">
        <div className="amz__console">
          <span>Working backwards · architecture console</span>
          <ConsoleMark />
        </div>
        <p className="amz__console">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <h1>PR/FAQ: Git-backed multi-agent data team on a medallion warehouse</h1>

        <div className="amz__split">
          <article className="amz__paper">
            <h2>Press release (one-pager)</h2>
            <p>
              <strong>SEATTLE framing, Minneapolis delivery.</strong> Rithvik Panchumarthi publishes a
              working-backwards view of Martian Dynamics: an 8-agent Git-backed data team with a
              human merge gate, Bronze/Silver on PostgreSQL 17 / Supabase, and Gold on DuckDB /
              MotherDuck.
            </p>
            <p>
              The current domain is FSB / Jade Kitchen. Companion storefront FSB-User has 19 merged
              PRs. Data-Software has 177 PRs, 164 merged. On 653 demo orders over 90 days, 46/46
              product and QA checks passed (demo window, not production traction).
            </p>
            <p>
              The same engineer currently runs a Databricks / AWS analytical platform at Curi for
              investment, medical, and insurance datasets, orchestrated with Airflow.
            </p>
            <p>
              Earlier AWS ETL/ELT at Aarleo (Mar 2019 to Jul 2021) used Glue, S3, Redshift,
              Snowflake, Airflow, Lambda, and Step Functions.
            </p>
          </article>

          <aside className="amz__faq">
            <h2>FAQ</h2>
            {faqs.map((item) => (
              <details
                key={item.id}
                open={open === item.id}
                onToggle={(event) => {
                  if (event.currentTarget.open) setOpen(item.id);
                }}
              >
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </aside>
        </div>

        <div className="amz__kpis">
          <div className="amz__kpi">
            <strong>Service health · QA window</strong>
            46/46 checks on 653 demo orders / 90 days
          </div>
          <div className="amz__kpi">
            <strong>Agents</strong>
            8 Git-backed roles, human-in-the-loop merge
          </div>
          <div className="amz__kpi">
            <strong>Curi lakehouse</strong>
            10+ SQL conversion notebooks, 7 silver entities
          </div>
          <div className="amz__kpi">
            <strong>AWS tenure on record</strong>
            Aarleo Data Analyst, Mar 2019 to Jul 2021
          </div>
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Amazon or AWS. Console glyph is geometric, not a trademarked logo.
        </footer>
      </main>
    </div>
  );
}
