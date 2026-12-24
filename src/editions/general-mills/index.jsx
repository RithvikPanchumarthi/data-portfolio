import React from 'react';
import EditionFrame from '../EditionFrame';
import EditionContact from '../EditionContact';
import {
  MARTIAN_ID,
  POWERBI_ID,
  SNOWFLAKE_ID,
  TABLEAU_ID,
  cleanCopy,
  featuredCertifications,
  jobsWithHighlights,
  period,
  projectById,
} from '../data';

const BrandMark = () => (
  <svg viewBox="0 0 72 72" className="w-16 h-16" aria-hidden="true">
    <circle cx="36" cy="36" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M18 44c8-16 28-16 36 0" fill="none" stroke="currentColor" strokeWidth="3" />
    <circle cx="36" cy="28" r="6" fill="currentColor" />
  </svg>
);

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const martian = projectById(data, MARTIAN_ID);
  const snowflake = projectById(data, SNOWFLAKE_ID);
  const tableau = projectById(data, TABLEAU_ID);
  const powerbi = projectById(data, POWERBI_ID);
  const chapters = [martian, snowflake, tableau, powerbi].filter(Boolean);

  const kpis = [
    { label: 'Git-backed agents', value: '8', note: 'Martian Dynamics Frontier I team' },
    { label: 'QA window', value: '46/46', note: 'Product and QA checks passed' },
    { label: 'Demo orders', value: '653', note: '90-day demo window, not production traction' },
    { label: 'Microsoft exams', value: String(certs.length), note: certs.map((c) => c.name).join(', ') },
  ];

  return (
    <EditionFrame
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    >
      <section className="px-4 md:px-10 lg:px-16 pt-12 pb-16">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase mb-4" style={{ color: meta.accent }}>
              Brand house · {meta.hq}
            </p>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.9] tracking-tight mb-6">
              Consumer analytics,
              <span className="block italic font-serif text-4xl md:text-5xl mt-2" style={{ color: meta.accent }}>
                told like a pantry
              </span>
            </h1>
            <p className="text-lg leading-relaxed max-w-2xl">
              {meta.recruiterPitch} Identity on this site: {data.site.header.identity}. Location:{' '}
              {data.site.hero.location}.
            </p>
          </div>
          <div style={{ color: meta.accent }}>
            <BrandMark />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-16 pb-16">
        <h2 className="text-sm tracking-[0.2em] uppercase mb-6">KPI storytelling (verified only)</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#d7cbb8]">
          {kpis.map((kpi) => (
            <article key={kpi.label} className="p-6 md:p-8" style={{ background: meta.bg }}>
              <p className="font-display text-4xl md:text-5xl leading-none" style={{ color: meta.accent }}>
                {kpi.value}
              </p>
              <h3 className="mt-3 text-sm uppercase tracking-widest">{kpi.label}</h3>
              <p className="mt-2 text-sm opacity-80">{kpi.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-16 py-16" style={{ background: '#efe6d6' }}>
        <h2 className="font-display text-4xl md:text-6xl mb-10">Portfolio chapters</h2>
        <div className="space-y-10">
          {chapters.map((project, index) => (
            <article
              key={project.id}
              className="grid md:grid-cols-[7rem_1fr] gap-6 border-t pt-8"
              style={{ borderColor: 'rgba(27,58,107,0.25)' }}
            >
              <p className="font-display text-3xl" style={{ color: meta.accent }}>
                {String(index + 1).padStart(2, '0')}
              </p>
              <div>
                <h3 className="text-2xl md:text-3xl mb-3">{cleanCopy(project.title)}</h3>
                <p className="leading-relaxed opacity-90">{cleanCopy(project.description)}</p>
                <p className="mt-3 text-xs uppercase tracking-widest opacity-70">
                  {(project.technologies ?? []).join(' · ')}
                </p>
                {project.github && (
                  <a
                    href={project.github}
                    className="inline-block mt-4 underline underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Project link
                    <span className="sr-only"> {data.site.contact.newTabLabel}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed opacity-80">
          Snowflake chapter uses the Tasty Bytes sample (POS, menu, location, loyalty). That is a
          warehouse and governance project, not a {meta.name} dataset.
        </p>
      </section>

      <section className="px-4 md:px-10 lg:px-16 py-16">
        <h2 className="font-display text-4xl mb-8">Kitchen timeline</h2>
        <div className="relative border-l-2 pl-6 md:pl-10 space-y-10" style={{ borderColor: meta.accent }}>
          {jobs.map((job) => (
            <article key={`${job.company}-${job.role}`}>
              <p className="text-xs uppercase tracking-widest" style={{ color: meta.accent }}>
                {period(job.start, job.end)}
                {job.location ? ` · ${job.location}` : ''}
              </p>
              <h3 className="text-xl mt-1">
                {job.role} at {job.company}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <h3 className="text-sm uppercase tracking-widest mb-3">Education</h3>
          {data.profile.education.map((edu) => (
            <p key={edu.school} className="mb-2">
              {edu.degree}, {edu.school} ({edu.start} to {edu.end})
            </p>
          ))}
        </div>
      </section>

      <EditionContact data={data} meta={meta} />
    </EditionFrame>
  );
}
