import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const Spark = () => (
  <svg className="wmt__spark" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="6" fill="#ffc220" />
    <path d="M24 4v8M24 36v8M4 24h8M36 24h8M9 9l6 6M33 33l6 6M39 9l-6 6M15 33l-6 6" stroke="#ffc220" strokeWidth="3" />
  </svg>
);

export default function WalmartEdition({ meta }) {
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const nodes = [
    {
      id: 'storefront',
      layer: 'Storefront',
      title: 'FSB-User',
      body: martian.architecture.controls.find((item) => item.label === 'Domain').note,
    },
    {
      id: 'bronze',
      layer: 'Bronze',
      title: 'PostgreSQL 17 / Supabase',
      body: martian.architecture.flow.find((item) => item.label === 'BRONZE').note,
    },
    {
      id: 'silver',
      layer: 'Silver',
      title: 'Conformed kitchen ops',
      body: martian.architecture.flow.find((item) => item.label === 'SILVER').note,
    },
    {
      id: 'gold',
      layer: 'Gold / warehouse',
      title: 'DuckDB / MotherDuck',
      body: martian.architecture.flow.find((item) => item.label === 'GOLD').note,
    },
  ];
  const [active, setActive] = useState('storefront');
  const selected = nodes.find((node) => node.id === active);
  const qa = martian.architecture.controls.find((item) => item.label === 'QA window');
  const gov = martian.architecture.controls.find((item) => item.label === 'Governance');

  return (
    <div className="wmt">
      <main id="main-content">
        <header className="wmt__banner">
          <Spark />
          <p className="wmt__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Omnichannel Storefront-to-Warehouse Blueprint</h1>
          <p>
            FSB / Jade Kitchen demo domain: companion storefront into a medallion warehouse.
            Spark mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="wmt__flow" role="group" aria-label="Storefront to warehouse stages">
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className="wmt__node"
              aria-pressed={active === node.id}
              onClick={() => setActive(node.id)}
            >
              <span>{node.layer}</span>
              <strong>{node.title}</strong>
              <p>{node.body}</p>
            </button>
          ))}
        </div>

        <section className="wmt__detail">
          <h2>
            {selected.layer}: {selected.title}
          </h2>
          <p>{selected.body}</p>
          <p>{martian.description.replace(/\u2014/g, ', ')}</p>
          <p>{qa.note.replace(/\u2014/g, ', ')}</p>
          <p>{gov.note}</p>
          <div className="wmt__chips">
            {martian.technologies.map((tech) => (
              <b key={tech}>{tech}</b>
            ))}
          </div>
        </section>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Walmart. 653 orders are a 90-day demo window, not production traction.
        </footer>
      </main>
    </div>
  );
}
