import React, { useId, useMemo, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import { onExclusiveTabKeyDown } from '../a11y.js';
import './edition.css';

const AGENTS = [
  { id: 'orchestrator', label: 'Master / Orchestrator', layer: 'control', note: 'Routes JSON task envelopes onto stacked PRs under bot/<slug>/<workflow> branches.' },
  { id: 'architect', label: 'Architect', layer: 'control', note: 'Shapes medallion contracts: Bronze and Silver on PostgreSQL 17 / Supabase, Gold on DuckDB / MotherDuck.' },
  { id: 'engineer', label: 'Engineer', layer: 'build', note: 'Implements Git-backed pipeline work for the 8-agent data team.' },
  { id: 'qa', label: 'QA', layer: 'gate', note: 'Writes validation reports that include failed_layer before anything can merge.' },
  { id: 'analyst', label: 'Analyst', layer: 'gold', note: 'Consumes Gold star-schema marts and the KPI semantic layer.' },
  { id: 'bi', label: 'BI Developer', layer: 'gold', note: 'Builds BI marts on DuckDB / MotherDuck Gold.' },
  { id: 'ds', label: 'Data Scientist', layer: 'gold', note: 'Demand forecasting and churn models sit on the Gold star schema.' },
  { id: 'ml', label: 'ML Engineer', layer: 'gold', note: 'Works alongside the Data Scientist on Gold-layer model work.' },
];

const SYSTEMS = [
  { id: 'bronze', label: 'Bronze', layer: 'store', note: 'Bronze layer on PostgreSQL 17 / Supabase.' },
  { id: 'silver', label: 'Silver', layer: 'store', note: 'Silver layer on PostgreSQL 17 / Supabase.' },
  { id: 'gold', label: 'Gold', layer: 'store', note: 'DuckDB / MotherDuck star schema: BI marts, KPI semantic layer, demand forecasting and churn models.' },
  { id: 'lane', label: 'lane_check', layer: 'gate', note: 'Automated lane_check on stacked PRs before a human is asked to merge.' },
  { id: 'merge', label: 'Human merge gate', layer: 'gate', note: 'A human merges PRs. Agents do not self-merge.' },
];

const Mark = () => (
  <svg className="xai-mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" fill="none" stroke="#9AE6FF" strokeWidth="1" />
    <path d="M10 38 L24 8 L38 38" fill="none" stroke="#F4F6F8" strokeWidth="1.4" />
    <circle cx="24" cy="24" r="3" fill="#9AE6FF" />
  </svg>
);

export default function XaiEdition() {
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const profile = portfolioData.profile;
  const links = portfolioData.site.links;
  const nodes = useMemo(() => [...AGENTS, ...SYSTEMS], []);
  const tabId = useId();
  const [activeId, setActiveId] = useState('orchestrator');
  const active = nodes.find((node) => node.id === activeId) || nodes[0];

  return (
    <div className="xai-root">
      <EditionSwitcherBar slug="xai" />
      <main id="main-content">
        <section className="xai-hero">
          <Mark />
          <p className="xai-kicker">First-principles engineering dossier · Palo Alto homage</p>
          <h1>{portfolioData.site.header.name}</h1>
          <p className="xai-role">
            {portfolioData.site.header.role}. {profile.headline}. Custom Recruiter Edition · {portfolioData.site.header.name} × xAI.
          </p>
        </section>

        <div className="xai-body">
          <section className="xai-inspector" aria-label="System architecture inspector">
            <p className="xai-label">Martian Dynamics inspector</p>
            <div
              className="xai-nodes"
              role="tablist"
              aria-label="Architecture nodes"
              onKeyDown={(event) => onExclusiveTabKeyDown(event, nodes, activeId, setActiveId)}
            >
              {nodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  id={`${tabId}-${node.id}`}
                  className="xai-node"
                  aria-selected={node.id === activeId}
                  aria-pressed={node.id === activeId}
                  aria-controls={`${tabId}-panel`}
                  tabIndex={node.id === activeId ? 0 : -1}
                  onClick={() => setActiveId(node.id)}
                >
                  {node.label}
                  <small>{node.layer}</small>
                </button>
              ))}
            </div>
            <div className="xai-detail" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${activeId}`}>
              <h2>{active.label}</h2>
              <p>{active.note}</p>
            </div>
            <p className="xai-detail" style={{ marginTop: '0.75rem', borderColor: 'rgba(255,255,255,0.12)' }}>
              {martian.description.replace(/\u2014/g, ',')}
            </p>
          </section>

          <section className="xai-logs" aria-label="Proof of work logs">
            <p className="xai-label">Proof-of-work logs</p>
            <p className="xai-log">
              <strong>QA window</strong> 46/46 product and QA checks passed on 653 demo orders over 90 days. Demo window, not production traction.
            </p>
            <p className="xai-log">
              <strong>companions</strong> FSB-User 19 merged PRs · Data-Software 177 PRs, 164 merged. No public Martian Dynamics repository URL.
            </p>
            <p className="xai-log">
              <strong>domain</strong> FSB / Jade Kitchen on Bronze-Silver PostgreSQL 17 / Supabase and Gold DuckDB / MotherDuck.
            </p>
            <p className="xai-log">
              <strong>certs</strong> {profile.certifications.filter((item) => item.featured).map((item) => item.name).join(' · ')}
            </p>
            <p className="xai-log">
              <strong>now</strong> Senior Data Engineer, Curi. Databricks / AWS medallion with 10+ SQL conversion notebooks and silver entities entity, address, phone, claim, policy, risk, coverage.
            </p>
            <p className="xai-log">
              <strong>base</strong> {portfolioData.site.about.location}
            </p>
          </section>
        </div>

        <footer className="xai-foot">
          <p>
            Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by, or endorsed by xAI.
          </p>
          <div className="xai-links">
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.mailto}>Email</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
