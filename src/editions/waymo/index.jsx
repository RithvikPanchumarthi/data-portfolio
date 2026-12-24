import React, { useMemo, useState } from 'react';
import './edition.css';

const plain = (text) => String(text || '').replace(/\u2014/g, ', ');

const LidarMark = () => (
  <svg className="waymo__mark" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="28" fill="none" stroke="#0077FF" strokeWidth="2" />
    <circle cx="32" cy="32" r="12" fill="none" stroke="#00E89D" strokeWidth="2" />
    <path d="M32 4v12M32 48v12M4 32h12M48 32h12" stroke="#0077FF" strokeWidth="2" />
  </svg>
);

export default function WaymoEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const gov = martian.architecture.controls.find((item) => item.label === 'Governance');
  const qa = martian.architecture.controls.find((item) => item.label === 'QA window');
  const quality = data.pipelines.stages.find((stage) => stage.key === 'quality');
  const gates = data.workbench.qualityGates;

  const cases = useMemo(
    () => [
      {
        id: 'odd',
        code: 'ODD-01',
        title: 'Operational design domain',
        status: 'Documented',
        detail: `${data.site.header.name} is a ${data.site.header.role} in the ${data.profile.location}. Current work: ${data.site.about.current}`,
      },
      {
        id: 'envelopes',
        code: 'CTRL-02',
        title: 'Deterministic JSON task envelopes',
        status: 'On record',
        detail: gov.note,
      },
      {
        id: 'lane',
        code: 'CHK-03',
        title: 'lane_check automation',
        status: 'Automated',
        detail: 'Agents work from JSON task envelopes on stacked PRs under bot/<slug>/<workflow> branches, with automated lane_check.',
      },
      {
        id: 'failed',
        code: 'DIAG-04',
        title: 'failed_layer diagnostics',
        status: 'Reported',
        detail: 'QA validation reports include failed_layer so a failing medallion layer is named before a human merge.',
      },
      {
        id: 'evidence',
        code: 'EVD-05',
        title: '46/46 checks on 653 demo orders',
        status: 'Demo window',
        detail: plain(qa.note),
      },
      {
        id: 'human',
        code: 'GATE-06',
        title: 'Human merge gates',
        status: 'Required',
        detail: 'Human-in-the-loop merge gate (a human merges PRs). Same engineer also applies silver-to-gold checks at Curi.',
      },
    ],
    [data, gov, qa],
  );

  const [openId, setOpenId] = useState('evidence');
  const open = cases.find((item) => item.id === openId);

  return (
    <div className="waymo">
      <main id="main-content">
        <header className="waymo__hero">
          <LidarMark />
          <p className="waymo__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <p className="waymo__meta">
            {meta.hq} · {meta.industry} · Safety case draft
          </p>
          <h1>Safety & Verification Readiness Report</h1>
          <p>
            Structured like an autonomous-systems safety case for Martian Dynamics and Curi quality
            gates. Range mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="waymo__score">
          <div>
            <strong>46/46</strong>
            <span>product and QA checks passed</span>
          </div>
          <div>
            <strong>653</strong>
            <span>demo orders over 90 days</span>
          </div>
          <div>
            <strong>Human</strong>
            <span>merge gate still required</span>
          </div>
        </div>

        <div className="waymo__cases" role="tablist" aria-label="Safety case sections">
          {cases.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={openId === item.id}
              className={openId === item.id ? 'is-on' : undefined}
              onClick={() => setOpenId(item.id)}
            >
              <code>{item.code}</code>
              <span>{item.title}</span>
              <b>{item.status}</b>
            </button>
          ))}
        </div>

        <section className="waymo__panel" aria-live="polite">
          <h2>
            {open.code}: {open.title}
          </h2>
          <p>{open.detail}</p>
          <p>{plain(martian.description)}</p>
        </section>

        <section className="waymo__gates">
          <h2>Curi silver-to-gold checks (parallel evidence)</h2>
          <p>{quality.summary}</p>
          <ul>
            {gates.map((gate) => (
              <li key={gate.key}>
                <strong>{gate.name}</strong>
                {gate.description}
              </li>
            ))}
          </ul>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Waymo. Geometric range mark only. 653 orders are a 90-day demo window,
          not production traction.
        </footer>
      </main>
    </div>
  );
}
