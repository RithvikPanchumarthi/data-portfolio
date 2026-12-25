import React, { useId, useState } from 'react';
import { onExclusiveTabKeyDown } from '../a11y.js';
import './edition.css';

const Mark = () => (
  <svg className="pln__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" fill="#10161A" stroke="#F5F8FA" strokeWidth="2" />
    <path d="M10 34L24 8l14 26H10z" fill="none" stroke="#F5F8FA" strokeWidth="1.5" />
    <circle cx="24" cy="26" r="3" fill="#F5F8FA" />
  </svg>
);

export default function PalantirEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const stages = data.pipelines.stages;
  const nodes = [
    {
      id: 'sources',
      label: 'Source Systems',
      body: `${stages.find((s) => s.key === 'sources').summary} ${stages.find((s) => s.key === 'sources').points[0]}`,
    },
    {
      id: 'bronze',
      label: 'Bronze Raw',
      body: `${martian.architecture.flow.find((s) => s.label === 'BRONZE').note}. ${stages.find((s) => s.key === 'bronze').points[0]}`,
    },
    {
      id: 'silver',
      label: 'Silver Conformed',
      body: `${martian.architecture.flow.find((s) => s.label === 'SILVER').note}. ${stages.find((s) => s.key === 'silver').points[0]}`,
    },
    {
      id: 'gold',
      label: 'Gold Marts',
      body: martian.architecture.flow.find((s) => s.label === 'GOLD').note,
    },
    {
      id: 'qa',
      label: 'QA Gate',
      body: `${stages.find((s) => s.key === 'quality').points.join(' ')} QA reports include failed_layer. ${martian.architecture.controls.find((c) => c.label === 'QA window').note.replace(/\u2014/g, ', ')}`,
    },
    {
      id: 'merge',
      label: 'Human Merge',
      body: martian.architecture.controls.find((c) => c.label === 'Governance').note,
    },
  ];
  const tabId = useId();
  const [active, setActive] = useState('sources');
  const selected = nodes.find((node) => node.id === active);

  return (
    <div className="pln">
      <main id="main-content">
        <header className="pln__head">
          <Mark />
          <p className="pln__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Interactive Ontology Object Explorer</h1>
          <p>
            Inspect how operational data and AI agent workflows are modeled. Object graph is
            conceptual, built only from verified Curi pipelines and Martian Dynamics controls.
          </p>
        </header>

        <ol
          className="pln__graph"
          role="tablist"
          aria-label="Ontology object graph"
          onKeyDown={(event) => onExclusiveTabKeyDown(event, nodes, active, setActive)}
        >
          {nodes.map((node, index) => (
            <li key={node.id} role="presentation">
              <button
                type="button"
                role="tab"
                id={`${tabId}-${node.id}`}
                className={active === node.id ? 'is-on' : ''}
                aria-selected={active === node.id}
                aria-pressed={active === node.id}
                aria-controls={`${tabId}-panel`}
                tabIndex={active === node.id ? 0 : -1}
                onClick={() => setActive(node.id)}
              >
                <span className="pln__id">OBJ.{String(index + 1).padStart(2, '0')}</span>
                {node.label}
              </button>
              {index < nodes.length - 1 ? <span className="pln__edge" aria-hidden="true">→</span> : null}
            </li>
          ))}
        </ol>

        <section className="pln__inspect" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${active}`} aria-live="polite">
          <p className="pln__id">Selected object</p>
          <h2>{selected.label}</h2>
          <p>{selected.body}</p>
          <dl>
            <div>
              <dt>Orchestrator</dt>
              <dd>{martian.architecture.flow[0].note}</dd>
            </div>
            <div>
              <dt>Domain</dt>
              <dd>{martian.architecture.controls.find((c) => c.label === 'Domain').note}</dd>
            </div>
          </dl>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Palantir. Grid mark is geometric, not a trademarked logo.
        </footer>
      </main>
    </div>
  );
}
