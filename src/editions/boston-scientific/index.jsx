import React, { useState } from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

const LAYER_COPY = {
  bronze: {
    title: 'Bronze ingest',
    map: 'Raw landing, as ingested. Curi Databricks / AWS sources plus Martian Dynamics PostgreSQL 17 / Supabase bronze.',
  },
  silver: {
    title: 'Silver conform',
    map: 'Cleaned entity tables and 10+ SQL conversion notebooks. Conceptual DDL only; no invented row counts.',
  },
  gold: {
    title: 'Gold serve',
    map: 'Analytics-ready layer after uniqueness, NOT NULL, orphan, and row-count checks. Martian Gold is DuckDB / MotherDuck.',
  },
};

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const facts = factsFromPortfolio(data);
  const [layer, setLayer] = useState('silver');
  const martian = facts.martian;
  const stage = (facts.pipelines?.stages || []).find((item) => item.key === layer);
  const gates = facts.qualityGates.filter((gate) => gate.layers.includes(layer));

  return (
    <div className="bsc" style={{ background: meta.bg, color: meta.fg }}>
      <header className="bsc-top">
        <div>
          <Wordmark letters="BS" label="Geometric Boston Scientific mark" />
          <p className="bsc-kicker">{meta.hq}</p>
          <h1>Rithvik Panchumarthi</h1>
          <p>{facts.role} · Precision med-device data engineering showcase</p>
        </div>
        <RecruiterBanner company={meta.name} />
      </header>

      <main id="main-content" className="bsc-main">
        <section className="bsc-tele" aria-label="Verified telemetry">
          <article>
            <span>QA WINDOW</span>
            <strong>46/46</strong>
            <p>Product and QA checks on 653 demo orders over 90 days. Demo window, not production traction.</p>
          </article>
          <article>
            <span>MEDALLION</span>
            <strong>B → S → G</strong>
            <p>Curi Databricks medallion plus Martian Dynamics Bronze/Silver on PostgreSQL 17 / Supabase.</p>
          </article>
          <article>
            <span>SILVER TABLES</span>
            <strong>{facts.silverEntities.length}</strong>
            <p>{facts.silverEntities.join(', ')}.</p>
          </article>
        </section>

        <section className="bsc-path" aria-labelledby="bsc-path-title">
          <h2 id="bsc-path-title">{meta.tagline}</h2>
          <div className="bsc-tabs" role="tablist" aria-label="Medallion layers">
            {['bronze', 'silver', 'gold'].map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={layer === key}
                className={layer === key ? 'is-on' : undefined}
                onClick={() => setLayer(key)}
              >
                {LAYER_COPY[key].title}
              </button>
            ))}
          </div>
          <div className="bsc-panel" role="tabpanel">
            <p className="bsc-map">{LAYER_COPY[layer].map}</p>
            {stage ? (
              <>
                <p>{stage.summary}</p>
                <ul>
                  {(stage.points || []).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {layer === 'silver' ? (
              <div className="bsc-chips">
                {facts.silverEntities.map((entity) => (
                  <span key={entity}>{entity}</span>
                ))}
              </div>
            ) : null}
            {layer === 'gold' && martian ? (
              <p>{stripEmDash(martian.architecture.flow[3].note)}.</p>
            ) : null}
            {layer === 'bronze' && martian ? (
              <p>{stripEmDash(martian.architecture.flow[1].note)}.</p>
            ) : null}
            <h3>Gates that apply</h3>
            {gates.length ? (
              <ul className="bsc-gates">
                {gates.map((gate) => (
                  <li key={gate.key}>
                    <span className="bsc-led" aria-hidden="true" />
                    {gate.name}: {gate.description}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Curi quality gates are documented at silver, quality, and gold. Bronze is the raw landing layer.</p>
            )}
          </div>
        </section>

        <section className="bsc-note">
          <p>
            Automated 46/46 verification is from the Martian Dynamics Frontier I demo (FSB / Jade Kitchen),
            not a Boston Scientific device study. {facts.curi ? facts.curi.highlights[2] : ''}
          </p>
          <CertRow certs={facts.featuredCerts} />
        </section>

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
