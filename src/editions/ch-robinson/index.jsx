import React, { useMemo, useState } from 'react';
import EditionFrame from '../EditionFrame';
import EditionContact from '../EditionContact';
import {
  MARTIAN_ID,
  cleanCopy,
  featuredCertifications,
  featuredProjects,
  jobsWithHighlights,
  period,
  projectById,
} from '../data';

const LaneMark = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden="true">
    <rect x="4" y="10" width="56" height="8" fill="currentColor" opacity="0.35" />
    <rect x="10" y="28" width="44" height="8" fill="currentColor" />
    <rect x="16" y="46" width="32" height="8" fill="currentColor" opacity="0.7" />
  </svg>
);

const laneFromPipelines = (pipelines, martian) => [
  {
    key: 'ingest',
    title: 'Ingest',
    subtitle: 'Pickup / tender',
    stages: pipelines.stages.filter((stage) => stage.key === 'sources' || stage.key === 'bronze'),
    note: 'Land source systems as bronze, the raw layer silver is rebuilt from.',
  },
  {
    key: 'transform',
    title: 'Transform',
    subtitle: 'Linehaul / conform',
    stages: pipelines.stages.filter((stage) => stage.key === 'silver'),
    note: 'Silver Delta tables: entity, address, phone, claim, policy, risk, coverage.',
  },
  {
    key: 'qa',
    title: 'QA Gate',
    subtitle: 'Inspection / hold',
    stages: pipelines.stages.filter((stage) => stage.key === 'quality'),
    note: 'Primary-key uniqueness, NOT NULL, foreign-key orphan, and row-count reconciliation before gold.',
  },
  {
    key: 'serve',
    title: 'Serving / Forecasting',
    subtitle: 'Last mile / plan',
    stages: pipelines.stages.filter((stage) => stage.key === 'gold'),
    note: martian
      ? 'Gold serving plus Martian Dynamics DuckDB / MotherDuck star schema for BI marts, a KPI semantic layer, and demand forecasting and churn models.'
      : 'Gold-layer pipelines fed only by data that passed the silver checks.',
  },
];

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const projects = featuredProjects(data);
  const martian = projectById(data, MARTIAN_ID);
  const lanes = useMemo(() => laneFromPipelines(data.pipelines, martian), [data.pipelines, martian]);
  const [active, setActive] = useState(lanes[0]?.key ?? 'ingest');
  const current = lanes.find((lane) => lane.key === active) ?? lanes[0];

  return (
    <EditionFrame
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    >
      <section className="px-4 md:px-8 lg:px-12 pt-10 pb-16 border-b border-white/10">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-blue-300 mb-3">
              Logistics command tower · {meta.hq}
            </p>
            <h1 className="font-mono text-4xl md:text-6xl leading-none tracking-tight mb-4">
              Freight control
              <span className="block text-blue-400">for data platforms</span>
            </h1>
            <p className="max-w-2xl text-sm md:text-base text-slate-300 leading-relaxed">
              {meta.recruiterPitch} Rithvik is a Senior Data Engineer at Curi in the Greater
              Minneapolis-St. Paul Area. This page does not say he worked at {meta.name}.
            </p>
          </div>
          <div className="text-blue-300">
            <LaneMark />
          </div>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 font-mono text-xs">
          {data.pipelines.rails.map((rail) => (
            <div key={rail.label} className="border border-white/15 p-4 bg-slate-950/50">
              <dt className="text-blue-300 uppercase tracking-widest">{rail.label}</dt>
              <dd className="mt-2 text-sm text-white">{rail.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-blue-300 mb-3">Lane board</p>
        <h2 className="text-2xl md:text-4xl mb-6">Select a freight lane</h2>
        <div role="tablist" aria-label="Freight data lanes" className="grid md:grid-cols-4 gap-3 mb-8">
          {lanes.map((lane, index) => {
            const selected = lane.key === current.key;
            return (
              <button
                key={lane.key}
                type="button"
                role="tab"
                aria-selected={selected}
                id={`lane-tab-${lane.key}`}
                aria-controls={`lane-panel-${lane.key}`}
                onClick={() => setActive(lane.key)}
                className={`text-left p-4 border font-mono ${
                  selected ? 'border-blue-400 bg-blue-500/15' : 'border-white/15 bg-slate-950/40'
                }`}
              >
                <span className="text-[10px] tracking-widest uppercase text-blue-300">
                  Lane {String(index + 1).padStart(2, '0')}
                </span>
                <span className="block text-lg mt-1">{lane.title}</span>
                <span className="block text-xs text-slate-400 mt-1">{lane.subtitle}</span>
              </button>
            );
          })}
        </div>
        {current && (
          <div
            role="tabpanel"
            id={`lane-panel-${current.key}`}
            aria-labelledby={`lane-tab-${current.key}`}
            className="border border-blue-400/40 p-5 md:p-8 bg-[#0e1a2e]"
          >
            <h3 className="font-mono text-xl md:text-2xl mb-2">{current.title}</h3>
            <p className="text-slate-300 mb-6">{current.note}</p>
            {current.stages.map((stage) => (
              <article key={stage.key} className="mb-6 last:mb-0">
                <p className="font-mono text-xs uppercase tracking-widest text-blue-300">
                  {stage.name} · {data.pipelines.context.role}
                </p>
                <p className="mt-2">{stage.summary}</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300 list-disc pl-5">
                  {(stage.points ?? []).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {stage.entities && (
                  <p className="mt-3 font-mono text-xs text-blue-200">
                    Silver entities: {stage.entities.join(', ')}
                  </p>
                )}
                <p className="mt-3 font-mono text-xs text-slate-400">
                  {(stage.tech ?? []).join(' · ')}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {martian && (
        <section className="px-4 md:px-8 lg:px-12 py-12 bg-slate-950/60 border-y border-white/10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-300 mb-2">
            Exception lane
          </p>
          <h2 className="text-2xl md:text-4xl mb-4">{cleanCopy(martian.title)}</h2>
          <p className="max-w-4xl text-slate-300 leading-relaxed">{cleanCopy(martian.description)}</p>
          <p className="mt-4 text-xs text-slate-400">{data.site.martian.privateNote.replace(/\u2014/g, ', ')}</p>
        </section>
      )}

      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <h2 className="font-mono text-xl md:text-2xl mb-8">Carrier history (verified roles)</h2>
        <ol className="space-y-6">
          {jobs.map((job) => (
            <li key={`${job.company}-${job.role}`} className="grid md:grid-cols-[10rem_1fr] gap-3 border-l-2 border-blue-400/50 pl-4">
              <p className="font-mono text-xs text-blue-300">{period(job.start, job.end)}</p>
              <div>
                <h3 className="text-lg">
                  {job.role}, {job.company}
                </h3>
                <ul className="mt-2 text-sm text-slate-300 space-y-2 list-disc pl-5">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 font-mono text-xs text-blue-200">
          Microsoft exams: {certs.map((cert) => cert.name).join(', ')}
        </p>
      </section>

      <section className="px-4 md:px-8 lg:px-12 py-12">
        <h2 className="font-mono text-xl md:text-2xl mb-6">Shipment manifests (featured projects)</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <article key={project.id} className="border border-white/15 p-5 bg-slate-950/40">
              <h3 className="text-lg mb-2">{cleanCopy(project.title)}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{cleanCopy(project.description)}</p>
              {project.github && (
                <a
                  href={project.github}
                  className="inline-block mt-4 text-xs font-mono uppercase tracking-widest text-blue-300 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open source
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <EditionContact data={data} meta={meta} />
    </EditionFrame>
  );
}
