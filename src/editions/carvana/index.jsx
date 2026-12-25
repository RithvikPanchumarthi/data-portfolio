import React, { useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { featuredCerts, interpolate, plainText } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import './carvana.css';

const copy = portfolioData.site.editions;

const FILTERS = [
  { key: 'all', label: 'All inventory' },
  { key: 'platforms', label: 'Platforms', ids: [9, 7, 8] },
  { key: 'analytics', label: 'Analytics', ids: [4, 6, 5] },
  { key: 'quality', label: 'SQL and quality', ids: [2, 1, 3] },
];

const CarvanaEdition = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(data.projects[0]?.id);
  const certs = featuredCerts(data);
  const currentFilter = FILTERS.find((item) => item.key === filter) ?? FILTERS[0];
  const inventory = useMemo(() => {
    if (!currentFilter.ids) return data.projects;
    return data.projects.filter((project) => currentFilter.ids.includes(project.id));
  }, [currentFilter, data.projects]);

  const selected = inventory.find((project) => project.id === selectedId) ?? inventory[0];

  const facts = [
    data.profile.headline,
    data.site.hero.location,
    ...certs.map((cert) => cert.name),
    '46/46 QA checks on 653 demo orders (90-day demo window)',
  ];

  return (
    <div className="ed-carvana">
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      />
      <main id="main-content">
        <section className="carvana-hero">
          <div className="carvana-hero-inner">
            <p>{interpolate(copy.disclaimer, { company: meta.name })}</p>
            <h1>Portfolio Vending Machine</h1>
            <p>
              Filter the inventory, inspect architecture, and leave with verified facts only.
              {` `}{interpolate(copy.unofficial, { company: meta.name })}
            </p>
            <div className="carvana-facts" aria-label="No-haggle verified facts">
              {facts.map((fact) => (
                <span key={fact}>No-haggle · {fact}</span>
              ))}
            </div>
            <div className="carvana-machine">
              <div className="carvana-filters" role="toolbar" aria-label="Inventory filters">
                {FILTERS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={item.key === filter ? 'is-on' : undefined}
                    aria-pressed={item.key === filter}
                    onClick={() => {
                      setFilter(item.key);
                      const next = item.ids
                        ? data.projects.find((project) => item.ids.includes(project.id))
                        : data.projects[0];
                      if (next) setSelectedId(next.id);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="carvana-slots">
                {inventory.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className={project.id === selected?.id ? 'carvana-slot is-on' : 'carvana-slot'}
                    onClick={() => setSelectedId(project.id)}
                  >
                    <strong>{plainText(project.title)}</strong>
                    {project.technologies.slice(0, 3).join(' · ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {selected ? (
          <section className="carvana-inspect">
            <article>
              <p>{copy.verifiedLabel}</p>
              <h2>{plainText(selected.title)}</h2>
              <p>{plainText(selected.description)}</p>
              {selected.architecture ? (
                <div className="carvana-arch">
                  {selected.architecture.flow.map((step) => (
                    <div key={step.label}>
                      <h3>{step.label}</h3>
                      <p>{plainText(step.note)}</p>
                    </div>
                  ))}
                  {selected.architecture.controls.map((step) => (
                    <div key={step.label}>
                      <h3>{step.label}</h3>
                      <p>{plainText(step.note)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{selected.technologies.join(', ')}</p>
              )}
              {selected.github ? (
                <p>
                  <a href={selected.github} target="_blank" rel="noopener noreferrer">
                    Open source
                  </a>
                </p>
              ) : (
                <p>{data.site.martian.privateNote}</p>
              )}
            </article>
          </section>
        ) : null}
        <EditionContact />
      </main>
    </div>
  );
};

export default CarvanaEdition;
