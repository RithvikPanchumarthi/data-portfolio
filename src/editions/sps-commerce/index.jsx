import React, { useState } from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

const NODES = [
  {
    id: 'storefront',
    label: 'Storefront',
    x: 52,
    y: 38,
    copy: 'Companion storefront FSB-User: 19 merged PRs. Domain is FSB / Jade Kitchen, not an SPS retailer network.',
  },
  {
    id: 'warehouse',
    label: 'Warehouse',
    x: 200,
    y: 38,
    copy: 'Data-Software: 177 PRs, 164 merged. Bronze and Silver run on PostgreSQL 17 / Supabase.',
  },
  {
    id: 'gold',
    label: 'KPI layer',
    x: 348,
    y: 38,
    copy: 'Gold is a DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer, and demand forecasting and churn models. No invented revenue or churn score.',
  },
  {
    id: 'qa',
    label: 'QA gate',
    x: 200,
    y: 128,
    copy: 'On 653 demo orders over 90 days, 46/46 product and QA checks passed. A demo window, not production traction. A human merges PRs.',
  },
];

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const facts = factsFromPortfolio(data);
  const martian = facts.martian;
  const [node, setNode] = useState('storefront');
  const selected = NODES.find((item) => item.id === node);

  return (
    <div className="sps" style={{ background: meta.bg, color: meta.fg }}>
      <header className="sps-hero">
        <Wordmark letters="SPS" label="Geometric SPS Commerce wordmark" />
        <p className="sps-kicker">{meta.hq} · {meta.industry}</p>
        <h1>Rithvik Panchumarthi</h1>
        <p className="sps-tag">{meta.tagline}</p>
        <RecruiterBanner company={meta.name} />
      </header>

      <main id="main-content" className="sps-main">
        <section className="sps-net" aria-labelledby="sps-net-title">
          <h2 id="sps-net-title">Retail network map</h2>
          <p>
            B2B SaaS framing of verified Martian Dynamics integration. Not EDI traffic from SPS
            customers.
          </p>
          <svg viewBox="0 0 400 170" role="img" aria-labelledby="sps-net-title sps-net-desc">
            <title id="sps-net-desc">Storefront connects to warehouse, then to KPI layer, with a QA gate below.</title>
            <line x1="88" y1="48" x2="164" y2="48" stroke="#bac8ff" strokeWidth="2" />
            <line x1="236" y1="48" x2="312" y2="48" stroke="#bac8ff" strokeWidth="2" />
            <line x1="200" y1="62" x2="200" y2="108" stroke="#bac8ff" strokeWidth="2" />
            {NODES.map((item) => (
              <g key={item.id}>
                <circle
                  cx={item.x}
                  cy={item.y}
                  r={node === item.id ? 18 : 14}
                  fill={node === item.id ? '#3b5bdb' : '#edf2ff'}
                  stroke="#3b5bdb"
                  strokeWidth="2"
                />
                <text x={item.x} y={item.y + 32} textAnchor="middle" fontSize="11" fill="#1b2340">
                  {item.label}
                </text>
              </g>
            ))}
          </svg>
          <div className="sps-node-btns" role="tablist" aria-label="Network nodes">
            {NODES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={node === item.id}
                className={node === item.id ? 'is-on' : undefined}
                onClick={() => setNode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <article className="sps-node-copy">
            <h3>{selected.label}</h3>
            <p>{selected.copy}</p>
            {martian && node === 'warehouse' ? (
              <p>{stripEmDash(martian.architecture.controls[0].note)}.</p>
            ) : null}
          </article>
        </section>

        <section className="sps-ops">
          <article>
            <h3>Operational integration</h3>
            <p>{facts.aboutCurrent}</p>
            <ul>
              {facts.rails.map((rail) => (
                <li key={rail.label}>
                  {rail.label}: {rail.value}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Semantic / KPI layer</h3>
            <p>
              {martian ? stripEmDash(martian.architecture.flow[3].note) : ''}
            </p>
            <p>
              Curi silver entities feeding analytics-ready gold:{' '}
              {facts.silverEntities.join(', ')}.
            </p>
            <CertRow certs={facts.featuredCerts} />
          </article>
        </section>

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
