import React from 'react';
import EditionChrome from '../EditionChrome.jsx';
import { useEditionFonts } from '../useEditionFonts.js';
import {
  featuredCertifications,
  featuredProjects,
  jobsWithHighlights,
  jobPeriod,
  projectById,
  silverEntities,
  withoutEmDash,
} from '../facts.js';
import './edition.css';

const FONT =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Outfit:wght@300;400;500;600&display=swap';

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  useEditionFonts(FONT);

  const martian = projectById(data, 9);
  const snowflake = projectById(data, 7);
  const sql = projectById(data, 2);
  const jobs = jobsWithHighlights(data);
  const certs = featuredCertifications(data);
  const featured = featuredProjects(data);
  const entities = silverEntities(data);

  const pieces = [
    {
      index: '01 Flagship',
      title: withoutEmDash(martian.title),
      body: withoutEmDash(martian.description),
      flagship: true,
    },
    {
      index: '02 Atelier',
      title: withoutEmDash(snowflake.title),
      body: withoutEmDash(snowflake.description),
    },
    {
      index: '03 Precision',
      title: withoutEmDash(sql.title),
      body: withoutEmDash(sql.description),
    },
  ];

  const gauges = [
    {
      label: 'Orchestration',
      value: martian.architecture.flow[0].note,
    },
    {
      label: 'Medallion metals',
      value: 'Bronze and Silver on PostgreSQL 17 / Supabase. Gold on DuckDB / MotherDuck.',
    },
    {
      label: 'QA window',
      value: withoutEmDash(martian.architecture.controls.find((item) => item.label === 'QA window')?.note),
    },
    {
      label: 'Curi silver entities',
      value: entities.join(' · '),
    },
    {
      label: 'Curi compute',
      value: data.pipelines.rails.find((rail) => rail.label === 'Compute')?.value,
    },
    {
      label: 'Featured systems',
      value: featured.map((project) => withoutEmDash(project.title)).join(' · '),
    },
  ];

  return (
    <div className="mb-ed">
      <EditionChrome
        meta={meta}
        data={data}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      >
        <header className="mb-hero">
          <div className="mark" aria-hidden="true" />
          <p className="mb-kicker">{meta.industry}</p>
          <h1>Crafted Data Architecture</h1>
          <p className="lead">
            {meta.recruiterPitch}
            {' '}
            {data.site.header.name},
            {' '}
            {data.site.header.role}.
            {' '}
            {data.site.hero.location}.
          </p>
        </header>

        <hr className="mb-rule" />

        <section className="mb-gallery">
          <h2>Flagship gallery</h2>
          <div className="mb-gallery-grid">
            {pieces.map((piece) => (
              <article key={piece.index} className={`mb-piece${piece.flagship ? ' flagship' : ''}`}>
                <p className="index">{piece.index}</p>
                <h3>{piece.title}</h3>
                <p>{piece.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-cluster">
          <h2>Precision telemetry</h2>
          <div className="mb-gauges">
            {gauges.map((gauge) => (
              <article key={gauge.label} className="mb-gauge">
                <span>{gauge.label}</span>
                {gauge.value}
              </article>
            ))}
          </div>
        </section>

        <section className="mb-creds">
          <div>
            <h3>Atelier credentials</h3>
            <ul>
              {certs.map((cert) => (
                <li key={cert.name}>
                  {cert.name}
                  {cert.issuer ? ` · ${cert.issuer}` : ''}
                </li>
              ))}
              {data.profile.education.map((item) => (
                <li key={item.school}>
                  {item.degree}
                  {' · '}
                  {item.school}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Commissioned roles</h3>
            <ul>
              {jobs.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  {job.role}
                  {' · '}
                  {job.company}
                  {' · '}
                  {jobPeriod(job, data.site.experience.presentLabel)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </EditionChrome>
    </div>
  );
}
