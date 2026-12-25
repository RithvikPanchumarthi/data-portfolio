import React, { useEffect } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import './edition.css';

export default function AnthropicEdition() {
  const education = portfolioData.profile.education[0];
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const midtown = portfolioData.profile.experience.find((job) => job.role === 'Data Analyst' && job.company === 'Midtown Consulting Group');
  const links = portfolioData.site.links;

  useEffect(() => {
    const href = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap';
    if (document.querySelector(`link[href="${href}"]`)) return undefined;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
    return undefined;
  }, []);

  return (
    <div className="ant-root">
      <EditionSwitcherBar slug="anthropic" />
      <main id="main-content" className="ant-paper">
        <p className="ant-kicker">Safety, governance & reliability monograph</p>
        <h1>{portfolioData.site.header.name}</h1>
        <p className="ant-sub">
          Custom Recruiter Edition · {portfolioData.site.header.name} × Anthropic. A structured note on
          how this engineer keeps data systems inspectable: contracts, checks, and a human merge gate.
        </p>

        <section className="ant-abstract">
          <h2>Abstract</h2>
          <p>
            {portfolioData.site.about.current} This note highlights graduate training in Information
            Assurance, QA validation that reports failed_layer, human-in-the-loop merge gates, and
            deterministic silver-to-gold contracts. No employment or affiliation with Anthropic is claimed.
          </p>
        </section>

        <dl className="ant-meta">
          <div>
            <dt>Education</dt>
            <dd>{education.degree}</dd>
            <dd>{education.school}, {education.start} to {education.end}</dd>
          </div>
          <div>
            <dt>Current role</dt>
            <dd>{curi.role}, {curi.company}</dd>
            <dd>{curi.start} to present</dd>
          </div>
          <div>
            <dt>Credentials</dt>
            <dd>Microsoft Azure DP-203, DP-900, DP-600</dd>
          </div>
        </dl>

        <section className="ant-sec">
          <h2>1. Training: Information Assurance</h2>
          <p>
            Master&apos;s degree, Computer and Information Systems Security/Information Assurance,
            St. Cloud State University ({education.start} to {education.end}). Undergraduate BTech in
            Computer Science, Jawaharlal Nehru Technological University (2016 to 2020).
          </p>
        </section>

        <section className="ant-sec">
          <h2>2. QA Validation Bot and failed_layer reporting</h2>
          <p>
            On Martian Dynamics, QA validation reports include failed_layer. Agents work from JSON
            task envelopes on stacked PRs under bot/&lt;slug&gt;/&lt;workflow&gt; branches, with
            automated lane_check. A human merges PRs. On 653 demo orders over 90 days, 46/46 product
            and QA checks passed. That window is a demo, not production traction.
          </p>
        </section>

        <section className="ant-sec">
          <h2>3. Human-in-the-loop merge gates</h2>
          <p>
            The 8-agent Git-backed data team (Master/Orchestrator, Architect, Engineer, QA, Analyst,
            BI Developer, Data Scientist, and ML Engineer) does not self-merge. Governance is JSON
            task envelopes, stacked PRs, automated lane_check, QA reports with failed_layer, and a
            human merge gate.
          </p>
        </section>

        <section className="ant-sec">
          <h2>4. Deterministic data contracts</h2>
          <p>
            At Curi, silver-layer Delta tables (entity, address, phone, claim, policy, risk, coverage)
            are guarded before gold:
          </p>
          <ul>
            {portfolioData.pipelines.stages.find((stage) => stage.key === 'quality').points.map((point) => (
              <li key={point}>{point}</li>
            ))}
            <li>
              Anti-joins and ROW_NUMBER() partitioning prevent fan-out and duplicates in high-volume
              insurance transformations.
            </li>
          </ul>
          {midtown ? (
            <p style={{ marginTop: '0.75rem' }}>
              Earlier, at Midtown Consulting Group, data validation rules and Azure Purview governance
              caught data discrepancies on Power BI and Azure Analysis Services KPI work.
            </p>
          ) : null}
        </section>

        <footer className="ant-foot">
          <p>
            Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by,
            or endorsed by Anthropic.
          </p>
          <p style={{ marginTop: '0.65rem' }}>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
            <a href={links.mailto}>Email</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
