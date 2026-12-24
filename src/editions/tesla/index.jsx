import React, { useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import {
  jobPeriod,
  jobsWithHighlights,
  projectById,
  silverEntities,
  stageByKey,
  withoutEmDash,
} from '../facts.js';
import './edition.css';

const buildLineup = (data) => {
  const martian = projectById(data, 9);
  const snowflake = projectById(data, 7);
  const tableau = projectById(data, 4);
  const quality = stageByKey(data, 'quality');
  const silver = stageByKey(data, 'silver');
  const entities = silverEntities(data).join(', ');

  return [
    {
      code: 'Model Y',
      shape: 'crossover',
      title: withoutEmDash(martian.title),
      body: withoutEmDash(martian.description),
      range: 'PostgreSQL 17 / Supabase Bronze and Silver; DuckDB / MotherDuck Gold',
      architecture: 'Git-backed 8-agent team on stacked PRs with a human merge gate',
      qa: martian.architecture.controls.find((item) => item.label === 'QA window')?.note,
      steps: martian.architecture.flow,
      href: martian.github,
    },
    {
      code: 'Model 3',
      shape: 'sedan',
      title: 'Enterprise Lakehouse',
      body: data.pipelines.context.summary,
      range: data.pipelines.rails.find((rail) => rail.label === 'Compute')?.value,
      architecture: `${silver.summary} Silver entities: ${entities}.`,
      qa: quality.points.join(' '),
      steps: data.pipelines.stages.map((stage) => ({ label: stage.name, note: stage.summary })),
    },
    {
      code: 'Cybertruck',
      shape: 'truck',
      title: 'FSB / Jade Kitchen domain',
      body: martian.architecture.controls.find((item) => item.label === 'Domain')?.note,
      range: 'Companion FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged)',
      architecture: martian.architecture.flow.find((step) => step.label === 'GOLD')?.note,
      qa: '46/46 product and QA checks passed on 653 demo orders over 90 days (demo window, not production traction).',
      steps: martian.architecture.controls,
    },
    {
      code: 'Model S',
      shape: 'sedan',
      title: withoutEmDash(snowflake.title),
      body: withoutEmDash(snowflake.description),
      range: 'Snowflake RAW, HARMONIZED, and ANALYTICS on S3-staged POS and customer data',
      architecture: snowflake.architecture.controls.find((item) => item.label === 'RBAC')?.note,
      qa: snowflake.architecture.controls.find((item) => item.label === 'Cost governance')?.note,
      steps: snowflake.architecture.flow,
      href: snowflake.github,
    },
    {
      code: 'Model X',
      shape: 'suv',
      title: withoutEmDash(tableau.title),
      body: withoutEmDash(tableau.description),
      range: tableau.technologies.join(', '),
      architecture: 'ETL into Tableau dashboards for campaign targeting',
      qa: 'Airbnb dataset cleaned before visualization. No additional metrics claimed.',
      steps: tableau.technologies.slice(0, 4).map((tech) => ({ label: tech, note: 'Verified project technology' })),
      href: tableau.github,
    },
  ];
};

export default function Edition({ data, meta: editionMeta, onBackToDefault, onSwitchEdition, editions }) {
  const lineup = useMemo(() => buildLineup(data), [data]);
  const [active, setActive] = useState(0);
  const vehicle = lineup[active];
  const jobs = jobsWithHighlights(data);
  const profile = data.profile;
  const resume = data.site.hero.resume;

  return (
    <div className="tesla-ed">
      <EditionChrome
        meta={editionMeta}
        data={data}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      >
        <header className="tesla-hero">
          <p className="tesla-kicker">{editionMeta.industry}</p>
          <h1>
            {data.site.header.name}
            <br />
            <em>Data Lineup</em>
          </h1>
          <p className="tesla-lead">
            {editionMeta.recruiterPitch}
            {' '}
            Role:
            {' '}
            {profile.headline}.
            {' '}
            {data.site.hero.location}.
          </p>
        </header>

        <div className="tesla-switcher" role="tablist" aria-label="Flagship systems">
          {lineup.map((item, index) => (
            <button
              key={item.code}
              type="button"
              role="tab"
              aria-selected={index === active}
              className={index === active ? 'is-on' : undefined}
              onClick={() => setActive(index)}
            >
              <span className="code">{item.code}</span>
              <span className="name">{item.title}</span>
            </button>
          ))}
        </div>

        <section className="tesla-stage" aria-live="polite">
          <div className="tesla-stage-inner">
            <div>
              <p className="tesla-model-label">{vehicle.code}</p>
              <h2>{vehicle.title}</h2>
              <p className="body">{vehicle.body}</p>
              {vehicle.href ? (
                <div className="tesla-links">
                  <a href={vehicle.href} target="_blank" rel="noopener noreferrer">
                    Open source
                  </a>
                </div>
              ) : null}
            </div>
            <div className="tesla-silhouette" data-shape={vehicle.shape} aria-hidden="true" />
          </div>
        </section>

        <section className="tesla-specs" aria-label="Spec strip">
          <dl className="tesla-specs-grid">
            <div className="tesla-spec">
              <dt>Range / Stack</dt>
              <dd>{vehicle.range}</dd>
            </div>
            <div className="tesla-spec">
              <dt>Architecture</dt>
              <dd>{vehicle.architecture}</dd>
            </div>
            <div className="tesla-spec">
              <dt>QA Gate</dt>
              <dd>{withoutEmDash(vehicle.qa)}</dd>
            </div>
          </dl>
        </section>

        <section className="tesla-arch">
          <h3>Telemetry</h3>
          <div className="tesla-steps">
            {vehicle.steps.map((step) => (
              <article key={step.label} className="tesla-step">
                <span>{step.label}</span>
                {step.note}
              </article>
            ))}
          </div>
        </section>

        <section className="tesla-jobs">
          <h3>Verified roles</h3>
          {jobs.map((job) => (
            <article key={`${job.company}-${job.role}`} className="tesla-job">
              <strong>{job.role}</strong>
              <span>{job.company}</span>
              <span>{jobPeriod(job, data.site.experience.presentLabel)}</span>
            </article>
          ))}
          <div className="tesla-links">
            <a href={resume.href} target="_blank" rel="noopener noreferrer">{resume.label}</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={data.site.header.socialLinks[0].href} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </section>
      </EditionChrome>
    </div>
  );
}
