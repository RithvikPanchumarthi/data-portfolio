import React from 'react';
import EditionFrame from '../EditionFrame';
import EditionContact from '../EditionContact';
import {
  MARTIAN_ID,
  POWERBI_ID,
  SNOWFLAKE_ID,
  SQL_ID,
  TABLEAU_ID,
  cleanCopy,
  featuredCertifications,
  jobsWithHighlights,
  period,
  projectById,
} from '../data';

const SplitMark = () => (
  <svg viewBox="0 0 72 72" className="w-16 h-16" aria-hidden="true">
    <circle cx="36" cy="36" r="30" fill="none" stroke="#A6192E" strokeWidth="4" />
    <path d="M36 6v60" stroke="#2D5A27" strokeWidth="4" />
    <circle cx="36" cy="36" r="8" fill="#A6192E" />
  </svg>
);

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const martian = projectById(data, MARTIAN_ID);
  const shelf = [projectById(data, SNOWFLAKE_ID), projectById(data, TABLEAU_ID), projectById(data, SQL_ID), projectById(data, POWERBI_ID)].filter(Boolean);
  const controls = martian?.architecture?.controls ?? [];
  const flow = martian?.architecture?.flow ?? [];

  return (
    <EditionFrame
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    >
      <section className="px-4 md:px-10 lg:px-16 pt-12 pb-10 border-b" style={{ borderColor: '#ead9d4' }}>
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase mb-3" style={{ color: '#2D5A27' }}>
              Retail + manufacturing ops · {meta.hq}
            </p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
              Storefront
              <span className="block" style={{ color: meta.accent }}>
                to warehouse
              </span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed">{meta.recruiterPitch}</p>
          </div>
          <SplitMark />
        </div>
      </section>

      {martian && (
        <section className="grid lg:grid-cols-2">
          <article className="p-6 md:p-10 border-b lg:border-r" style={{ borderColor: '#ead9d4', background: '#fff8f6' }}>
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: meta.accent }}>
              Storefront
            </p>
            <h2 className="text-3xl mt-2 mb-4">FSB / Jade Kitchen</h2>
            <p className="leading-relaxed">
              Current Martian Dynamics domain is FSB / Jade Kitchen, with companion storefront
              FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged). This is a demo
              domain, not a {meta.name} account.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {controls.map((item) => (
                <li key={item.label}>
                  <strong className="uppercase tracking-widest text-xs" style={{ color: '#2D5A27' }}>
                    {item.label}.
                  </strong>{' '}
                  {cleanCopy(item.note)}
                </li>
              ))}
            </ul>
          </article>
          <article className="p-6 md:p-10 border-b" style={{ borderColor: '#ead9d4', background: '#f4f7f2' }}>
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: '#2D5A27' }}>
              Warehouse
            </p>
            <h2 className="text-3xl mt-2 mb-4">Medallion + BI marts</h2>
            <ol className="space-y-4">
              {flow.map((step, index) => (
                <li key={step.label} className="flex gap-4">
                  <span
                    className="w-8 h-8 shrink-0 flex items-center justify-center text-white text-sm"
                    style={{ background: index % 2 === 0 ? meta.accent : '#2D5A27' }}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.label}</h3>
                    <p className="text-sm leading-relaxed">{step.note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm" style={{ color: '#6b3a3a' }}>
              {data.site.martian.privateNote.replace(/\u2014/g, ', ')}
            </p>
          </article>
        </section>
      )}

      <section className="px-4 md:px-10 lg:px-16 py-12">
        <h2 className="text-2xl mb-2">QA window</h2>
        <p className="max-w-3xl mb-8 text-sm leading-relaxed">
          On 653 demo orders over 90 days, 46/46 product and QA checks passed. That figure is a
          demo window, not production traction, and it is not a {meta.name} KPI.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { k: '46/46', v: 'Checks passed' },
            { k: '653', v: 'Demo orders' },
            { k: '90 days', v: 'Demo window' },
            { k: '8 agents', v: 'Git-backed team' },
          ].map((tile) => (
            <article key={tile.v} className="p-4 text-center border" style={{ borderColor: '#ead9d4' }}>
              <p className="text-2xl font-semibold" style={{ color: meta.accent }}>
                {tile.k}
              </p>
              <p className="text-xs uppercase tracking-widest mt-1">{tile.v}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-16 py-12" style={{ background: '#f7f3ee' }}>
        <h2 className="text-2xl mb-6">Aisle: supporting analytics</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {shelf.map((project) => (
            <article key={project.id} className="bg-white p-5 border" style={{ borderColor: '#ead9d4' }}>
              <h3 className="text-lg mb-2">{cleanCopy(project.title)}</h3>
              <p className="text-sm leading-relaxed">{cleanCopy(project.description)}</p>
              {project.github && (
                <a
                  href={project.github}
                  className="inline-block mt-3 text-sm underline"
                  style={{ color: meta.accent }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open
                  <span className="sr-only"> {data.site.contact.newTabLabel}</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-16 py-12">
        <h2 className="text-2xl mb-6">Shift log</h2>
        <div className="space-y-8">
          {jobs.map((job) => (
            <article key={`${job.company}-${job.role}`} className="grid md:grid-cols-[14rem_1fr] gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#2D5A27' }}>
                  {period(job.start, job.end)}
                </p>
                <h3 className="text-lg mt-1">{job.role}</h3>
                <p className="text-sm">{job.company}</p>
              </div>
              <ul className="text-sm space-y-2 list-disc pl-5">
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm">
          Microsoft exams: {certs.map((cert) => cert.name).join(', ')}. About:{' '}
          {data.site.about.current}
        </p>
      </section>

      <EditionContact data={data} meta={meta} />
    </EditionFrame>
  );
}
