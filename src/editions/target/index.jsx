import React, { useId, useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { interpolate, plainText, visibleJobs } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import { onExclusiveTabKeyDown } from '../a11y.js';
import './target.css';

const copy = portfolioData.site.editions;

const DEPTS = [
  { key: 'all', label: 'All aisles' },
  { key: 'engineering', label: 'Data Engineering', ids: [9, 7, 2] },
  { key: 'analytics', label: 'Analytics', ids: [4, 6, 5, 3] },
  { key: 'platforms', label: 'Platforms', ids: [9, 7, 8, 1] },
  { key: 'quality', label: 'Quality', ids: [9, 2] },
];

const TargetEdition = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const tabId = useId();
  const [dept, setDept] = useState('all');
  const current = DEPTS.find((item) => item.key === dept) ?? DEPTS[0];
  const tiles = useMemo(() => {
    if (!current.ids) return data.projects;
    return data.projects.filter((project) => current.ids.includes(project.id));
  }, [current, data.projects]);
  const jobs = visibleJobs(data);
  const pipeline = data.pipelines;

  return (
    <div className="ed-target">
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
        tone="light"
      />
      <main id="main-content">
        <section className="tgt-hero">
          <div>
            <div className="tgt-mark" aria-hidden="true" />
            <p>{interpolate(copy.disclaimer, { company: meta.name })}</p>
            <h1>Same-Day Data Delivery</h1>
            <p>
              Minneapolis-based merchandising of verified data systems. Target HQ is Minneapolis;
              so is this engineer. {interpolate(copy.unofficial, { company: meta.name })}
            </p>
            <p>{data.site.hero.location}</p>
          </div>
          <div>
            <p>
              {jobs[0]?.role} at {jobs[0]?.company}: {jobs[0]?.highlights[0]}
            </p>
          </div>
        </section>

        <div
          className="tgt-pills"
          role="tablist"
          aria-label="Department filters"
          onKeyDown={(event) => onExclusiveTabKeyDown(event, DEPTS, dept, setDept, (item) => item.key)}
        >
          {DEPTS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`${tabId}-${item.key}`}
              className={item.key === dept ? 'is-on' : undefined}
              aria-selected={item.key === dept}
              aria-controls={`${tabId}-panel`}
              tabIndex={item.key === dept ? 0 : -1}
              onClick={() => setDept(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <section className="tgt-grid" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${dept}`} aria-live="polite">
          {tiles.map((project) => (
            <article key={project.id} className="tgt-card">
              <p className="tgt-dept">{current.label}</p>
              <h2>{plainText(project.title)}</h2>
              <p>{plainText(project.description).slice(0, 220)}{project.description.length > 220 ? '…' : ''}</p>
              {project.github ? (
                <a className="tgt-cta" href={project.github} target="_blank" rel="noopener noreferrer">
                  View item
                </a>
              ) : (
                <span className="tgt-cta">Private flagship (no public repo)</span>
              )}
            </article>
          ))}
        </section>

        <section className="tgt-aisle">
          <h2>Fulfillment lane: medallion quality before gold</h2>
          <p>{pipeline.context.summary}</p>
          <div className="tgt-lane">
            {pipeline.stages.map((stage) => (
              <article key={stage.key}>
                <h3>{stage.name}</h3>
                <p>{stage.summary}</p>
              </article>
            ))}
          </div>
        </section>
        <EditionContact />
      </main>
    </div>
  );
};

export default TargetEdition;
