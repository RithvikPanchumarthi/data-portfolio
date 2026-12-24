import React from 'react';
import EditionFrame from '../EditionFrame';
import EditionContact from '../EditionContact';
import {
  MARTIAN_ID,
  SNOWFLAKE_ID,
  cleanCopy,
  featuredCertifications,
  featuredProjects,
  jobsWithHighlights,
  period,
  projectById,
} from '../data';

const StackMark = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
    <rect x="8" y="8" width="48" height="10" fill="currentColor" />
    <rect x="14" y="22" width="36" height="10" fill="currentColor" opacity="0.75" />
    <rect x="20" y="36" width="24" height="10" fill="currentColor" opacity="0.5" />
    <rect x="26" y="50" width="12" height="10" fill="currentColor" />
  </svg>
);

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const projects = featuredProjects(data);
  const martian = projectById(data, MARTIAN_ID);
  const snowflake = projectById(data, SNOWFLAKE_ID);
  const skills = data.site.about.skills;

  const stacks = [
    {
      name: 'Azure',
      points: [
        'Midtown Consulting: Data Factory ingestion, Synapse Analytics processing, Data Lake Storage, Databricks on Azure, ADF and Logic Apps orchestration, Azure DevOps CI/CD, SQL managed instances, Synapse serverless SQL pools.',
        'Data Analyst role: Power BI, Azure Analysis Services, Azure Purview governance.',
        'Credentials: Microsoft Azure DP-203, DP-900, and DP-600.',
      ],
    },
    {
      name: 'Databricks',
      points: [
        data.pipelines.context.summary,
        'Silver Delta tables: entity, address, phone, claim, policy, risk, coverage.',
        'Midtown: Databricks on Azure for advanced transformation and ML workloads.',
      ],
    },
    {
      name: 'Snowflake',
      points: [
        'Tasty Bytes warehouse: raw, harmonized, and analytics schemas loaded from S3 stages (orders, menu, location, loyalty).',
        snowflake?.architecture?.controls?.map((item) => `${item.label}: ${item.note}`).join(' ') ??
          'RBAC, data masking, and cost governance on the warehouse project.',
        'Aarleo: Snowflake as the primary data warehouse, with Power BI and Tableau on Snowflake data.',
      ],
    },
    {
      name: 'PostgreSQL / DuckDB',
      points: [
        'Martian Dynamics Bronze and Silver run on PostgreSQL 17 / Supabase.',
        'Gold is a DuckDB / MotherDuck star schema for BI marts, a KPI semantic layer, and demand forecasting and churn models.',
      ],
    },
  ];

  const governance = [
    {
      label: 'Quality gates',
      text: 'Primary-key uniqueness, NOT NULL, foreign-key orphan checks, and row-count reconciliation before gold.',
    },
    {
      label: 'Warehouse RBAC',
      text: snowflake?.architecture?.controls?.find((item) => item.label === 'RBAC')?.note,
    },
    {
      label: 'Masking',
      text: snowflake?.architecture?.controls?.find((item) => item.label === 'Data masking')?.note,
    },
    {
      label: 'Catalog',
      text: 'Azure Purview governance to catch data discrepancies (Midtown Data Analyst role).',
    },
  ].filter((item) => item.text);

  return (
    <EditionFrame
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    >
      <section className="px-4 md:px-8 lg:px-10 pt-10 pb-8 border-b" style={{ borderColor: 'rgba(224,161,6,0.35)' }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase" style={{ color: meta.accent }}>
              Ops board · {meta.hq}
            </p>
            <h1 className="font-display text-5xl md:text-7xl leading-none mt-3">
              CO-OP
              <span className="block" style={{ color: meta.accent }}>
                DATA OPS
              </span>
            </h1>
            <p className="max-w-2xl mt-4 text-sm md:text-base text-amber-50/80">{meta.recruiterPitch}</p>
          </div>
          <div style={{ color: meta.accent }}>
            <StackMark />
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 xl:grid-cols-4">
        {stacks.map((stack) => (
          <article
            key={stack.name}
            className="p-5 md:p-6 border-b md:border-r"
            style={{ borderColor: 'rgba(243,239,228,0.12)' }}
          >
            <h2 className="font-display text-3xl mb-4" style={{ color: meta.accent }}>
              {stack.name}
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-amber-50/85">
              {stack.points.map((point) => (
                <li key={point.slice(0, 40)}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-10" style={{ background: '#0b1c35' }}>
        <h2 className="font-display text-3xl mb-6">Governance strip</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {governance.map((item) => (
            <article key={item.label} className="p-4 border" style={{ borderColor: meta.accent }}>
              <h3 className="text-xs uppercase tracking-widest mb-2" style={{ color: meta.accent }}>
                {item.label}
              </h3>
              <p className="text-sm">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-10 overflow-x-auto">
        <h2 className="font-display text-3xl mb-4">Role ledger</h2>
        <table className="w-full text-left text-sm min-w-[40rem]">
          <caption className="sr-only">Verified roles with highlights</caption>
          <thead>
            <tr className="text-xs uppercase tracking-widest" style={{ color: meta.accent }}>
              <th className="py-3 pr-4">When</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Org</th>
              <th className="py-3">Verified work</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={`${job.company}-${job.role}`} className="border-t border-white/10 align-top">
                <td className="py-3 pr-4 whitespace-nowrap font-mono text-xs">
                  {period(job.start, job.end)}
                </td>
                <td className="py-3 pr-4">{job.role}</td>
                <td className="py-3 pr-4">{job.company}</td>
                <td className="py-3">
                  <ul className="space-y-1">
                    {job.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-xs uppercase tracking-widest" style={{ color: meta.accent }}>
          {certs.map((cert) => cert.name).join(' · ')}
        </p>
      </section>

      {martian && (
        <section className="px-4 md:px-8 lg:px-10 py-10 border-t border-white/10">
          <h2 className="font-display text-3xl mb-3">{cleanCopy(martian.title)}</h2>
          <p className="text-sm leading-relaxed text-amber-50/85 max-w-4xl">{cleanCopy(martian.description)}</p>
        </section>
      )}

      <section className="px-4 md:px-8 lg:px-10 py-10">
        <h2 className="font-display text-3xl mb-6">Featured work</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <article key={project.id} className="p-5 border border-white/15">
              <h3 className="text-lg mb-2">{cleanCopy(project.title)}</h3>
              <p className="text-sm text-amber-50/80">{cleanCopy(project.description)}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs uppercase tracking-widest opacity-70">
          Skills band: {skills.map((skill) => skill.name).join(' · ')}
        </p>
      </section>

      <EditionContact data={data} meta={meta} />
    </EditionFrame>
  );
}
