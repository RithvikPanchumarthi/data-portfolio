import React from 'react';
import EditionFrame from '../EditionFrame';
import EditionContact from '../EditionContact';
import {
  MARTIAN_ID,
  cleanCopy,
  featuredCertifications,
  jobsWithHighlights,
  period,
  projectById,
} from '../data';

const FieldMark = () => (
  <svg viewBox="0 0 72 72" className="w-16 h-16" aria-hidden="true">
    <polygon points="36,6 66,24 66,52 36,70 6,52 6,24" fill="none" stroke="currentColor" strokeWidth="3" />
    <polygon points="36,18 52,28 52,46 36,56 20,46 20,28" fill="currentColor" opacity="0.85" />
  </svg>
);

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const martian = projectById(data, MARTIAN_ID);
  const silver = data.pipelines.stages.find((stage) => stage.key === 'silver');
  const quality = data.pipelines.stages.find((stage) => stage.key === 'quality');
  const gold = data.pipelines.stages.find((stage) => stage.key === 'gold');
  const sources = data.pipelines.stages.find((stage) => stage.key === 'sources');

  const plots = [
    {
      title: 'Databricks / Delta Lake',
      body: data.pipelines.context.summary,
    },
    {
      title: 'Multi-source ETL',
      body: 'Azure Data Factory ingestion, Synapse processing, and Data Lake Storage (Midtown Consulting). AWS Glue, S3, Redshift, and Snowflake warehousing (Aarleo). Spark and Airflow on Databricks / AWS (Curi).',
    },
    {
      title: 'Forecasting and churn models',
      body: 'Martian Dynamics Gold is a DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer, and demand forecasting and churn models. No churn-model score is published.',
    },
    {
      title: 'Cooperative review rails',
      body: data.pipelines.rails.find((rail) => rail.label === 'CI/CD')?.value,
    },
  ];

  return (
    <EditionFrame
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    >
      <section className="px-4 md:px-8 lg:px-12 pt-12 pb-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase mb-3" style={{ color: '#5c7a3a' }}>
              Precision cooperative · {meta.hq}
            </p>
            <h1 className="text-4xl md:text-6xl leading-tight font-semibold mb-4">
              Field-to-silo
              <span className="block font-normal" style={{ color: meta.accent }}>
                data platform
              </span>
            </h1>
            <p className="max-w-2xl leading-relaxed">{meta.recruiterPitch}</p>
          </div>
          <div style={{ color: '#2E7D4F' }}>
            <FieldMark />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-12 pb-12">
        <h2 className="text-sm tracking-[0.2em] uppercase mb-4">Co-op plots</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {plots.map((plot) => (
            <article
              key={plot.title}
              className="p-5 md:p-6 min-h-[10rem]"
              style={{ background: '#e7efe3', border: '1px solid #c5d6b8' }}
            >
              <h3 className="text-lg mb-2">{plot.title}</h3>
              <p className="text-sm leading-relaxed">{plot.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-12 py-12" style={{ background: '#143228', color: '#F4F1E6' }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: meta.accent }}>
          {data.pipelines.context.role}
        </p>
        <h2 className="text-3xl md:text-5xl mb-8">Medallion as crop layers</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {[sources, silver, quality].filter(Boolean).map((stage) => (
            <article key={stage.key} className="border border-white/15 p-5">
              <h3 className="text-xl mb-2" style={{ color: meta.accent }}>
                {stage.name}
              </h3>
              <p className="text-sm mb-3">{stage.summary}</p>
              <ul className="text-sm space-y-2 list-disc pl-5">
                {(stage.points ?? []).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {stage.entities && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {stage.entities.map((entity) => (
                    <span
                      key={entity}
                      className="text-center text-xs uppercase tracking-widest py-2"
                      style={{ background: '#1c4738' }}
                    >
                      {entity}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
        {gold && (
          <p className="mt-8 text-sm opacity-90">
            {gold.name}: {gold.summary} {gold.points?.[0]}
          </p>
        )}
      </section>

      {martian && (
        <section className="px-4 md:px-8 lg:px-12 py-12">
          <h2 className="text-3xl mb-4">{cleanCopy(martian.title)}</h2>
          <p className="max-w-4xl leading-relaxed mb-6">{cleanCopy(martian.description)}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {(martian.architecture?.flow ?? []).map((step) => (
              <article key={step.label} className="p-4" style={{ background: '#efe6c9' }}>
                <h3 className="text-sm uppercase tracking-widest mb-2">{step.label}</h3>
                <p className="text-sm">{step.note}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="px-4 md:px-8 lg:px-12 py-12">
        <h2 className="text-2xl mb-6">Member record (roles)</h2>
        <div className="space-y-5">
          {jobs.map((job) => (
            <article key={`${job.company}-${job.role}`} className="border-t pt-4" style={{ borderColor: '#c5d6b8' }}>
              <h3 className="text-lg">
                {job.role}, {job.company}
              </h3>
              <p className="text-xs uppercase tracking-widest mt-1" style={{ color: '#5c7a3a' }}>
                {period(job.start, job.end)}
              </p>
              <ul className="mt-3 text-sm space-y-2">
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm">
          Credentials: {certs.map((cert) => `${cert.name} (${cert.issuer})`).join(', ')}
        </p>
      </section>

      <EditionContact data={data} meta={meta} />
    </EditionFrame>
  );
}
