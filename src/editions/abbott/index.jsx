import React, { useState } from 'react';
import { EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio } from '../kit';
import './styles.css';

export default function Edition({ data, meta }) {
  const facts = factsFromPortfolio(data);
  const stages = facts.pipelines?.stages || [];
  const [active, setActive] = useState(facts.pipelines?.defaultStageKey || stages[0]?.key);
  const current = stages.find((stage) => stage.key === active) || stages[0];
  const martian = facts.martian;
  const entities = facts.workbench?.entities || [];

  return (
    <div className="abt" style={{ background: meta.bg, color: meta.fg }}>
      <header className="abt-top">
        <RecruiterBanner company={meta.name} />
        <div className="abt-identity">
          <div>
            <Wordmark letters="Δ" label="Custom diagnostic mark" />
            <p className="abt-kicker">{meta.industry} · {meta.hq}</p>
            <h1>{facts.name}</h1>
          </div>
          <p className="abt-lede">
            {facts.role}. Lab-style readout of verified silver entities and lineage from the Curi
            Databricks medallion. Not an Abbott assay panel and not an employment claim.
          </p>
        </div>
      </header>

      <main id="main-content" className="abt-lab">
        <h2 className="abt-kicker">Data-lineage explorer</h2>
        <div className="abt-lineage" role="tablist" aria-label="Medallion lineage">
          {stages.map((stage) => (
            <button
              key={stage.key}
              type="button"
              role="tab"
              aria-selected={current?.key === stage.key}
              aria-pressed={current?.key === stage.key}
              onClick={() => setActive(stage.key)}
            >
              <strong>{stage.name}</strong>
              <p>{stage.summary}</p>
            </button>
          ))}
        </div>
        {current ? (
          <div className="abt-detail" role="tabpanel">
            <p>
              <strong>{current.name}. </strong>
              {(current.points || []).join(' ')}
            </p>
            {current.tech?.length ? (
              <p>Tech on this layer: {current.tech.join(', ')}.</p>
            ) : null}
          </div>
        ) : null}

        <h2 className="abt-kicker">Diagnostic card grid</h2>
        <div className="abt-grid">
          {entities.map((entity, index) => (
            <article className="abt-card" key={entity.key}>
              <header>
                <span>Panel {String(index + 1).padStart(2, '0')}</span>
                <span>SILVER</span>
              </header>
              <h3>{entity.table}</h3>
              <p>{entity.comment}</p>
              <p>
                Keys:{' '}
                {entity.columns
                  .filter((col) => col.constraint === 'NOT NULL' || /foreign key/i.test(col.note))
                  .map((col) => col.name)
                  .join(', ') || entity.columns[0]?.name}
              </p>
            </article>
          ))}
        </div>

        <div className="abt-hitl">
          <article>
            <h2>Human-in-the-loop QA</h2>
            <p>
              {martian
                ? martian.architecture.controls[0].note
                : 'Human merge gate on stacked agent PRs.'}
            </p>
            <p>
              A human merges PRs. Automated lane_check and QA reports with failed_layer run first.
              That is the verification analog for a diagnostics lab, mapped from Martian Dynamics,
              not from Abbott systems.
            </p>
          </article>
          <article>
            <h2>Verified window</h2>
            <p>
              On 653 demo orders over 90 days, 46/46 product and QA checks passed. Demo window, not
              production traction. Companion repos: FSB-User 19 merged PRs; Data-Software 177 PRs,
              164 merged.
            </p>
          </article>
        </div>

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
