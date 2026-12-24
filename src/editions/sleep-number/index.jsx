import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const Wave = () => (
  <svg className="sn__wave" viewBox="0 0 80 24" aria-hidden="true">
    <path d="M2 14c8-12 16 12 24 0s16 12 24 0 16 12 24 0" fill="none" stroke="#6c8ae4" strokeWidth="4" />
  </svg>
);

export default function SleepNumberEdition({ meta }) {
  const gates = portfolioData.workbench.qualityGates;
  const stages = portfolioData.pipelines.stages.filter((stage) => stage.key !== 'sources');
  const [gateKey, setGateKey] = useState(gates[0].key);
  const [layer, setLayer] = useState('quality');
  const gate = gates.find((item) => item.key === gateKey);
  const stage = stages.find((item) => item.key === layer) || stages[0];
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');

  return (
    <div className="sn">
      <main id="main-content">
        <header className="sn__hero">
          <Wave />
          <p className="sn__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Twin Cities Smart-Product Telemetry Showcase</h1>
          <p>
            Local presence: {portfolioData.profile.location}. Nightly-batch language is a
            presentation frame for the documented Curi medallion and Martian Dynamics quality
            window. No invented IoT device metrics.
          </p>
        </header>

        <div className="sn__board">
          <article className="sn__card">
            <h2>Minneapolis presence</h2>
            <p>
              {curi.role} at {curi.company}, {curi.location}. {portfolioData.site.hero.location}.
            </p>
            <p>{portfolioData.pipelines.context.summary}</p>
          </article>

          <article className="sn__card">
            <h2>Nightly batch inspector</h2>
            <div className="sn__pills" role="group" aria-label="Medallion layer">
              {stages.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={layer === item.key}
                  onClick={() => setLayer(item.key)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <p>
              <strong>{stage.name}.</strong> {stage.summary}
            </p>
            <p>{stage.points[0]}</p>
          </article>

          <article className="sn__card">
            <h2>Quality-score inspection</h2>
            <label>
              Gate
              <select value={gateKey} onChange={(event) => setGateKey(event.target.value)}>
                {gates.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <p className="sn__score" aria-live="polite">
              {gate.layers.includes(layer) ? 'Applies' : 'Idle'}
            </p>
            <p>{gate.description}</p>
            <p>Applies at: {gate.layers.join(', ')}.</p>
          </article>

          <article className="sn__card">
            <h2>Gold forecasting (demo)</h2>
            <p>{martian.architecture.flow.find((item) => item.label === 'GOLD').note}</p>
            <p>{martian.architecture.controls.find((item) => item.label === 'QA window').note.replace(/\u2014/g, ', ')}</p>
          </article>
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Sleep Number. Geometric waveform only.
        </footer>
      </main>
    </div>
  );
}
