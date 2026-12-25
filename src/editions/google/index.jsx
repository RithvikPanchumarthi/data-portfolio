import React, { useState } from 'react';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import {
  affiliationNote,
  martianProject,
  showcaseLabel,
} from '../fromPortfolio.js';
import './edition.css';

export default function GoogleEdition({ data, meta }) {
  const martian = martianProject(data);
  const gcp = data.site.about.skills.find((skill) => skill.name.startsWith('GCP'));
  const azure = data.site.about.skills.find((skill) => skill.name.startsWith('Azure'));
  const snowflake = data.site.about.skills.find((skill) => skill.name === 'Snowflake');
  const silver = data.pipelines.stages.find((stage) => stage.key === 'silver');

  const metrics = [
    { value: '46/46', label: 'Product and QA checks on the demo window' },
    { value: '653', label: 'Demo orders over 90 days (not production traction)' },
    { value: '19', label: 'FSB-User merged PRs' },
    { value: '177 / 164', label: 'Data-Software PRs / merged' },
    { value: '10+', label: 'SQL conversion notebooks at Curi' },
    { value: '7', label: 'Silver entities in the Databricks medallion' },
  ];

  const blueprints = [
    {
      id: 'curi',
      title: 'Curi lakehouse (Databricks / AWS)',
      body: data.pipelines.context.summary,
      flow: data.pipelines.stages.map((stage) => ({
        label: stage.name,
        note: stage.summary,
      })),
    },
    {
      id: 'martian',
      title: 'Martian Dynamics medallion',
      body: 'Bronze and Silver on PostgreSQL 17 / Supabase. Gold on DuckDB / MotherDuck.',
      flow: martian?.architecture?.flow ?? [],
    },
    {
      id: 'cloud',
      title: 'Multi-cloud skills (verified labels)',
      body: data.site.about.focus.find((item) => item.title.includes('Cloud'))?.text,
      flow: [gcp, azure, snowflake]
        .filter(Boolean)
        .map((skill) => ({ label: skill.name.split(' ')[0], note: skill.name })),
    },
  ];

  const [openId, setOpenId] = useState('martian');
  const open = blueprints.find((item) => item.id === openId) ?? blueprints[0];

  return (
    <div className="ggl">
      <EditionSwitcherBar currentSlug={meta.slug} companyName={meta.name} />
      <main id="main-content" className="ggl-wrap">
        <div className="ggl-hair" aria-hidden="true">
          <span style={{ background: '#4285F4' }} />
          <span style={{ background: '#EA4335' }} />
          <span style={{ background: '#FBBC05' }} />
          <span style={{ background: '#34A853' }} />
        </div>
        <p className="ggl-kicker">{showcaseLabel(meta.name)}</p>
        <h1>Cloud Architecture & Engineering Casebook</h1>
        <p className="ggl-lead">
          {data.profile.headline}. Structured writeups for Martian Dynamics and FSB / Jade Kitchen,
          with a metrics strip limited to numbers already in the portfolio module.
        </p>

        <section className="ggl-metrics" aria-label="Verified metrics">
          {metrics.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section aria-label="Architecture blueprints">
          <div className="ggl-blueprints">
            {blueprints.map((item) => (
              <article
                key={item.id}
                className="ggl-card"
                style={{
                  background: item.id === openId ? '#f8fbff' : '#fff',
                  borderColor: item.id === openId ? '#1A73E8' : '#e8eaed',
                }}
              >
                <h2>
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    aria-pressed={item.id === openId}
                  >
                    {item.title}
                  </button>
                </h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <article className="ggl-card">
            <h2>{open.title}</h2>
            <ol className="ggl-flow">
              {open.flow.map((step) => (
                <li key={step.label}>
                  <b>{step.label}</b>
                  <span>{step.note}</span>
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="ggl-case">
          {martian ? (
            <article>
              <h2>{martian.title}</h2>
              <p>{martian.description}</p>
              <h3>Controls</h3>
              <ul>
                {(martian.architecture?.controls ?? []).map((row) => (
                  <li key={row.label}>
                    <strong>{row.label}.</strong> {row.note}
                  </li>
                ))}
              </ul>
              <h3>Stack</h3>
              <ul className="ggl-skills">
                {martian.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ) : null}
          <article>
            <h2>FSB / Jade Kitchen domain</h2>
            <p>
              Current Martian Dynamics domain is FSB / Jade Kitchen, with companion storefront
              FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged). On 653 demo orders
              over 90 days, 46/46 product and QA checks passed. This is a demo window, not
              production traction. {data.site.martian.privateNote}
            </p>
            {silver?.entities ? (
              <>
                <h3>Related Curi silver entities (separate lakehouse)</h3>
                <ul className="ggl-skills">
                  {silver.entities.map((entity) => (
                    <li key={entity}>{entity}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </article>
        </section>

        <footer className="ed-foot">
          <p className="ed-note">{affiliationNote(meta.name)}</p>
        </footer>
      </main>
    </div>
  );
}
