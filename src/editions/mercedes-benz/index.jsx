import React from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { formatPeriod, interpolate, plainText, projectById, visibleJobs } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import './mercedes.css';

const copy = portfolioData.site.editions;

const MercedesEdition = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const flagship = projectById(data, 9);
  const lakehouse = projectById(data, 7);
  const jobs = visibleJobs(data);
  const pipeline = data.pipelines;
  const present = data.site.experience?.presentLabel ?? 'Present';

  return (
    <div className="ed-mb">
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      />
      <main id="main-content">
        <section className="mb-hero">
          <div className="mb-star" aria-hidden="true">MB</div>
          <p className="mb-kicker">{interpolate(copy.disclaimer, { company: meta.name })}</p>
          <h1>Crafted Data Architecture</h1>
          <p>
            Precision engineering as a showroom metaphor for medallion quality gates, RBAC, and a
            human merge gate. {interpolate(copy.unofficial, { company: meta.name })}
          </p>
        </section>

        <section className="mb-gallery" aria-label="Flagship gallery">
          <div className="mb-flagship">
            <p className="mb-kicker">Flagship commission</p>
            <h2>{plainText(flagship.title)}</h2>
            <p>{plainText(flagship.description)}</p>
            <div className="mb-tele">
              {flagship.architecture.flow.map((step) => (
                <article key={step.label}>
                  <p className="mb-kicker">{step.label}</p>
                  <p className="mb-chip">{plainText(step.note)}</p>
                </article>
              ))}
            </div>
            <p className="mb-chip" style={{ marginTop: '1rem' }}>{data.site.martian.privateNote}</p>
          </div>
          <div className="mb-side">
            <p className="mb-kicker">Companion piece</p>
            <h2>{plainText(lakehouse.title)}</h2>
            <p>{plainText(lakehouse.description)}</p>
          </div>
        </section>

        <section className="mb-flagship">
          <p className="mb-kicker">{pipeline.context.role}</p>
          <h2>Precision telemetry</h2>
          <p>{pipeline.context.summary}</p>
          <div className="mb-tele">
            {pipeline.stages.map((stage) => (
              <article key={stage.key}>
                <p className="mb-kicker">{stage.name}</p>
                <p className="mb-chip">{stage.summary}</p>
                {stage.points?.slice(0, 1).map((point) => (
                  <p key={point} className="mb-chip">{point}</p>
                ))}
              </article>
            ))}
          </div>
        </section>

        <section className="mb-roles">
          <p className="mb-kicker">Provenance</p>
          <h2>Selected appointments</h2>
          <ul>
            {jobs.map((job) => (
              <li key={`${job.role}-${job.company}`}>
                <h3>{job.role}, {job.company}</h3>
                <p className="mb-chip">{formatPeriod(job.start, job.end, present)}</p>
                <p>{job.highlights[0]}</p>
              </li>
            ))}
          </ul>
        </section>
        <EditionContact />
      </main>
    </div>
  );
};

export default MercedesEdition;
