import React, { useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import { jobsWithHighlights, jobPeriod, withoutEmDash } from '../facts.js';
import './edition.css';

const DEPARTMENTS = [
  { id: 'all', label: 'All aisles' },
  { id: 'platforms', label: 'Data platforms', match: [9] },
  { id: 'warehouse', label: 'Warehousing', match: [7] },
  { id: 'analytics', label: 'Analytics', match: [4, 6, 5, 3] },
  { id: 'sql', label: 'SQL & quality', match: [2] },
  { id: 'apps', label: 'Apps & Python', match: [8, 1] },
];

const departmentFor = (id) => {
  const found = DEPARTMENTS.find((item) => item.match?.includes(id));
  return found ? found.label : 'General';
};

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const [dept, setDept] = useState('all');
  const jobs = jobsWithHighlights(data);

  const tiles = useMemo(() => {
    const rule = DEPARTMENTS.find((item) => item.id === dept);
    if (!rule || rule.id === 'all') return data.projects;
    return data.projects.filter((project) => rule.match.includes(project.id));
  }, [data.projects, dept]);

  return (
    <div className="tg-ed">
      <EditionChrome
        meta={meta}
        data={data}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      >
        <header className="tg-hero">
          <p className="kicker">{data.site.hero.location}</p>
          <h1>Same-Day Data Delivery</h1>
          <p className="lead">
            {meta.recruiterPitch}
            {' '}
            Department filters merchandize the verified project catalog. The fulfillment strip below restates the Curi medallion; it is a retail frame, not a delivery SLA.
          </p>
        </header>

        <div className="tg-pills" role="toolbar" aria-label="Departments">
          {DEPARTMENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={dept === item.id ? 'is-on' : undefined}
              aria-pressed={dept === item.id}
              onClick={() => setDept(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul className="tg-grid">
          {tiles.map((project) => (
            <li key={project.id}>
              <article className="tg-tile">
                <span className="dept">{departmentFor(project.id)}</span>
                <h2>{withoutEmDash(project.title)}</h2>
                <p>{withoutEmDash(project.description)}</p>
                {project.github ? (
                  <a className="tg-cta" href={project.github} target="_blank" rel="noopener noreferrer">
                    View details
                  </a>
                ) : (
                  <span className="tg-cta" aria-disabled="true">Private system</span>
                )}
              </article>
            </li>
          ))}
        </ul>

        <section className="tg-fulfill">
          <div className="inner">
            <h2>Fulfillment lane</h2>
            <p className="note">
              {data.pipelines.context.role}
              {': '}
              {data.pipelines.context.summary}
              {' '}
              Silver only moves after the quality gate.
            </p>
            <div className="tg-steps">
              {data.pipelines.stages.map((stage) => (
                <article key={stage.key} className="tg-step">
                  <span>{stage.name}</span>
                  {stage.summary}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="tg-roles">
          <h2>Team member history</h2>
          <ul>
            {jobs.map((job) => (
              <li key={`${job.company}-${job.role}`}>
                <strong>{job.role}</strong>
                {' · '}
                {job.company}
                {' · '}
                {jobPeriod(job, data.site.experience.presentLabel)}
              </li>
            ))}
          </ul>
        </section>
      </EditionChrome>
    </div>
  );
}
