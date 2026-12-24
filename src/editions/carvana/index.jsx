import React, { useEffect, useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import { jobsWithHighlights, jobPeriod, withoutEmDash } from '../facts.js';
import './edition.css';

const AISLES = [
  { id: 'all', label: 'All inventory' },
  { id: 'platform', label: 'Platforms', match: [9] },
  { id: 'warehouse', label: 'Warehouses', match: [7] },
  { id: 'analytics', label: 'Analytics', match: [4, 6, 5, 3] },
  { id: 'sql', label: 'SQL', match: [2] },
  { id: 'apps', label: 'Apps', match: [8, 1] },
];

const inspectionSteps = (project) => {
  if (project.architecture?.flow?.length) {
    return project.architecture.flow;
  }
  return project.technologies.map((tech) => ({
    label: tech,
    note: withoutEmDash(project.description).slice(0, 140),
  }));
};

const verifiedBadges = (project) => {
  const badges = [];
  if (project.featured) badges.push('Featured');
  if (project.architecture) badges.push('Architecture verified');
  if (project.github) badges.push('Public repo');
  if (project.demo) badges.push('Live demo');
  if (project.id === 9) badges.push('46/46 QA (demo window)');
  return badges;
};

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const [aisle, setAisle] = useState('all');
  const [selectedId, setSelectedId] = useState(data.projects[0].id);
  const [angle, setAngle] = useState(0);

  const inventory = useMemo(() => {
    const rule = AISLES.find((item) => item.id === aisle);
    if (!rule || rule.id === 'all') return data.projects;
    return data.projects.filter((project) => rule.match.includes(project.id));
  }, [aisle, data.projects]);

  useEffect(() => {
    if (inventory.length && !inventory.some((project) => project.id === selectedId)) {
      setSelectedId(inventory[0].id);
      setAngle(0);
    }
  }, [inventory, selectedId]);

  const selected = inventory.find((project) => project.id === selectedId) || inventory[0];
  const steps = inspectionSteps(selected);
  const step = steps[angle % steps.length];
  const jobs = jobsWithHighlights(data);

  const pick = (id) => {
    setSelectedId(id);
    setAngle(0);
  };

  return (
    <div className="cv-ed">
      <EditionChrome
        meta={meta}
        data={data}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      >
        <header className="cv-hero">
          <div className="cv-hero-inner">
            <p className="kicker">Portfolio vending machine</p>
            <h1>No-haggle verified facts</h1>
            <p className="lead">
              {meta.recruiterPitch}
              {' '}
              Shop the same project list as the default portfolio. Filters change the slots, not the facts.
            </p>
          </div>
        </header>

        <section className="cv-machine" aria-label="Project finder">
          <div className="cv-glass">
            <div className="cv-slot-row" role="toolbar" aria-label="Inventory filters">
              {AISLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={aisle === item.id ? 'is-on' : undefined}
                  aria-pressed={aisle === item.id}
                  onClick={() => setAisle(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="cv-grid">
              {inventory.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={`cv-slot${project.id === selected.id ? ' is-on' : ''}`}
                  onClick={() => pick(project.id)}
                >
                  <span className="num">Slot {String(index + 1).padStart(2, '0')}</span>
                  <strong>{withoutEmDash(project.title)}</strong>
                  <div className="cv-badges">
                    {verifiedBadges(project).map((badge) => (
                      <span key={badge}>{badge}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>

            {selected ? (
            <div className="cv-inspect">
              <h2>{withoutEmDash(selected.title)}</h2>
              <p>{withoutEmDash(selected.description)}</p>
              <div className="cv-badges facts" aria-label="No-haggle verified facts">
                {verifiedBadges(selected).map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
                {selected.technologies.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="cv-360">
                <button
                  type="button"
                  aria-label="Previous architecture angle"
                  onClick={() => setAngle((value) => (value + steps.length - 1) % steps.length)}
                >
                  ‹
                </button>
                <div className="cv-360-card">
                  <span>
                    360 inspection
                    {' '}
                    { (angle % steps.length) + 1 }
                    /
                    {steps.length}
                  </span>
                  <strong>{step.label}</strong>
                  <p>{withoutEmDash(step.note)}</p>
                </div>
                <button
                  type="button"
                  aria-label="Next architecture angle"
                  onClick={() => setAngle((value) => (value + 1) % steps.length)}
                >
                  ›
                </button>
              </div>
              {selected.github ? (
                <p>
                  <a href={selected.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  {selected.demo ? (
                    <>
                      {' · '}
                      <a href={selected.demo} target="_blank" rel="noopener noreferrer">Live demo</a>
                    </>
                  ) : null}
                </p>
              ) : (
                <p>No public repository URL for this system.</p>
              )}
            </div>
            ) : null}
          </div>
        </section>

        <section className="cv-jobs">
          <h3>Lot history (verified roles)</h3>
          <ul>
            {jobs.map((job) => (
              <li key={`${job.company}-${job.role}`}>
                <strong>{job.role}</strong>
                {' · '}
                {job.company}
                {' · '}
                {jobPeriod(job, 'present')}
              </li>
            ))}
          </ul>
        </section>
      </EditionChrome>
    </div>
  );
}
