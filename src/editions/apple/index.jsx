import React, { useId, useState } from 'react';
import { onExclusiveTabKeyDown } from '../a11y.js';
import './edition.css';

const stripDash = (text) => (text || '').replace(/\u2014/g, ', ');

const Mark = () => (
  <svg className="apl__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#000" />
    <path d="M14 32V16h4l8 10V16h4v16h-4L18 22v10h-4z" fill="#fff" />
  </svg>
);

export default function AppleEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const aarleo = data.profile.experience.find((job) => job.company === 'Aarleo technologies');
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const pipelines = data.pipelines;
  const cards = [
    {
      id: 'etl',
      span: 'wide',
      kicker: 'ETL / ELT',
      title: `${aarleo.role}, ${aarleo.company}`,
      summary: `${aarleo.start} to ${aarleo.end}. ${aarleo.highlights[0]}`,
      body: aarleo.highlights.join(' '),
    },
    {
      id: 'lakehouse',
      span: 'tall',
      kicker: 'Databricks lakehouse',
      title: `${curi.role}, ${curi.company}`,
      summary: pipelines.context.summary,
      body: `${curi.highlights[1]} ${curi.highlights[2]}`,
    },
    {
      id: 'martian',
      span: 'wide',
      kicker: 'Martian Dynamics',
      title: stripDash(martian.title),
      summary: 'Git-backed 8-agent team. Human merge gate.',
      body: stripDash(martian.description),
    },
    {
      id: 'fsb',
      span: 'square',
      kicker: 'FSB / Jade Kitchen',
      title: 'Demo domain',
      summary: martian.architecture.controls.find((item) => item.label === 'Domain').note,
      body: martian.architecture.controls.find((item) => item.label === 'QA window').note.replace(/\u2014/g, ', '),
    },
    {
      id: 'qa',
      span: 'square',
      kicker: 'QA window',
      title: '46/46 checks',
      summary: '653 demo orders over 90 days. Demo window, not production traction.',
      body: martian.architecture.controls.find((item) => item.label === 'Governance').note,
    },
  ];
  const tabId = useId();
  const [active, setActive] = useState('etl');
  const selected = cards.find((card) => card.id === active);

  return (
    <div className="apl">
      <main id="main-content">
      <section className="apl__keynote">
        <Mark />
        <p className="apl__kicker">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <h1>Product Keynote &amp; Bento Spec Grid</h1>
        <p className="apl__lead">
          {data.site.header.name}, {data.site.header.role}. Career in data from {aarleo.start} at{' '}
          {aarleo.company} through {curi.role} at {curi.company}.
        </p>
        <a className="apl__link" href={data.profile.linkedinUrl}>
          LinkedIn profile
        </a>
      </section>

      <section className="apl__bento-band" aria-label="Bento spec grid">
        <div
          className="apl__bento"
          role="tablist"
          aria-label="Career spec tiles"
          onKeyDown={(event) => onExclusiveTabKeyDown(event, cards, active, setActive)}
        >
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              role="tab"
              id={`${tabId}-${card.id}`}
              className={`apl__tile apl__tile--${card.span}${active === card.id ? ' is-on' : ''}`}
              aria-selected={active === card.id}
              aria-pressed={active === card.id}
              aria-controls={`${tabId}-panel`}
              tabIndex={active === card.id ? 0 : -1}
              onClick={() => setActive(card.id)}
            >
              <span>{card.kicker}</span>
              <strong>{card.title}</strong>
              <p>{card.summary}</p>
            </button>
          ))}
        </div>
        <article className="apl__inspect" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${active}`}>
          <h2>{selected.title}</h2>
          <p>{selected.body}</p>
        </article>
      </section>

      <section className="apl__obsidian">
        <p className="apl__kicker">Silver entities at Curi</p>
        <ul>
          {(pipelines.stages.find((stage) => stage.key === 'silver').entities || []).map((entity) => (
            <li key={entity}>{entity}</li>
          ))}
        </ul>
      </section>

      <footer>
        Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by,
        or endorsed by Apple. The mark is typographic, not a trademarked logo.
      </footer>
      </main>
    </div>
  );
}
