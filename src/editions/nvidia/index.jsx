import React, { useId, useState } from 'react';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import { onExclusiveTabKeyDown } from '../a11y.js';
import {
  affiliationNote,
  martianProject,
  showcaseLabel,
} from '../fromPortfolio.js';
import './edition.css';

const AGENTS = [
  {
    id: 'master',
    label: 'Master',
    title: 'Master / Orchestrator',
    focus:
      'JSON task envelopes on stacked PRs under bot/<slug>/<workflow> branches. The orchestrator is the first role in the Git-backed 8-agent team.',
  },
  {
    id: 'architect',
    label: 'Architect',
    title: 'Architect',
    focus:
      'Medallion design: Bronze and Silver on PostgreSQL 17 / Supabase; Gold as a DuckDB / MotherDuck star schema.',
  },
  {
    id: 'engineer',
    label: 'Engineer',
    title: 'Engineer',
    focus:
      'Implements lane work from task envelopes. Automated lane_check runs on the stacked PR workflow.',
  },
  {
    id: 'qa',
    label: 'QA',
    title: 'QA',
    focus:
      'QA validation reports that include failed_layer. On 653 demo orders over 90 days, 46/46 product and QA checks passed.',
  },
  {
    id: 'analyst',
    label: 'Analyst',
    title: 'Analyst',
    focus:
      'Works the FSB / Jade Kitchen domain alongside BI, DS, and ML on Gold marts and the KPI semantic layer.',
  },
  {
    id: 'bi',
    label: 'BI',
    title: 'BI Developer',
    focus:
      'Gold star schema that powers BI marts. Companion reporting sits on DuckDB / MotherDuck.',
  },
  {
    id: 'ds',
    label: 'DS',
    title: 'Data Scientist',
    focus:
      'Demand forecasting and churn models are named as Gold outputs. No revenue figure or churn-model score is published.',
  },
  {
    id: 'ml',
    label: 'ML',
    title: 'ML Engineer',
    focus:
      'ML Engineer is the eighth agent in the Frontier I team. Human-in-the-loop merge gate: a human merges PRs.',
  },
];

export default function NvidiaEdition({ data, meta }) {
  const martian = martianProject(data);
  const tabId = useId();
  const [agentId, setAgentId] = useState('master');
  const agent = AGENTS.find((item) => item.id === agentId) ?? AGENTS[0];
  const flow = martian?.architecture?.flow ?? [];
  const controls = martian?.architecture?.controls ?? [];

  return (
    <div className="nv">
      <EditionSwitcherBar currentSlug={meta.slug} companyName={meta.name} />
      <main id="main-content" className="nv-wrap">
        <svg className="nv-mark" viewBox="0 0 48 48" aria-hidden="true">
          <rect width="48" height="48" fill="#0A0A0A" />
          <path d="M8 36V12h6l10 16V12h6v24h-6L14 20v16H8z" fill="#76B900" />
        </svg>
        <p className="nv-kicker">{showcaseLabel(meta.name)}</p>
        <h1>AI Platform Spec & Pipeline Telemetry Console</h1>
        <p className="nv-lead">
          {martian?.title}. {data.profile.headline}.
        </p>

        <section className="nv-specs" aria-label="Engineering spec sheets">
          {flow.map((step) => (
            <article key={step.label} className="nv-spec">
              <h2>{step.label}</h2>
              <p>{step.note}</p>
            </article>
          ))}
          {controls.map((row) => (
            <article key={row.label} className="nv-spec">
              <h2>{row.label}</h2>
              <p>{row.note}</p>
            </article>
          ))}
        </section>

        <section className="nv-console" aria-label="8-agent orchestration loop">
          <div
            className="nv-stages"
            role="tablist"
            aria-label="Agent stages"
            onKeyDown={(event) => onExclusiveTabKeyDown(event, AGENTS, agentId, setAgentId)}
          >
            {AGENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${tabId}-${item.id}`}
                className={item.id === agentId ? 'is-on' : ''}
                aria-selected={item.id === agentId}
                aria-pressed={item.id === agentId}
                aria-controls={`${tabId}-panel`}
                tabIndex={item.id === agentId ? 0 : -1}
                onClick={() => setAgentId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="nv-readout" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${agentId}`}>
            <h2>{agent.title}</h2>
            <p>{agent.focus}</p>
            <dl className="nv-kv">
              <div>
                <dt>Loop</dt>
                <dd>Master → Architect → Engineer → QA → Analyst → BI → DS → ML</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{martian?.description}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="nv-metrics" aria-label="Verification metrics">
          <article>
            <strong>46/46</strong>
            <span>Checks passed on the demo window</span>
          </article>
          <article>
            <strong>653</strong>
            <span>Demo orders over 90 days</span>
          </article>
          <article>
            <strong>19</strong>
            <span>FSB-User merged PRs</span>
          </article>
          <article>
            <strong>177/164</strong>
            <span>Data-Software PRs / merged</span>
          </article>
        </section>

        <footer className="ed-foot">
          <p className="ed-note">{affiliationNote(meta.name)}</p>
        </footer>
      </main>
    </div>
  );
}
