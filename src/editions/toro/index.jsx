import React, { useId, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const MACHINES = [
  { id: 'databricks', label: 'Databricks Lakehouse' },
  { id: 'martian', label: 'Martian Dynamics' },
  { id: 'fsb', label: 'FSB Storefront-to-Warehouse' },
];

const Mark = () => (
  <svg className="toro__mark" viewBox="0 0 64 32" aria-hidden="true">
    <rect x="2" y="6" width="60" height="20" fill="none" stroke="#CC0000" strokeWidth="3" />
    <path d="M10 16h44M32 8v16" stroke="#CC0000" strokeWidth="3" />
  </svg>
);

export default function ToroEdition({ meta }) {
  const [machine, setMachine] = useState('databricks');
  const baseId = useId();
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const silver = portfolioData.pipelines.stages.find((stage) => stage.key === 'silver');
  const bronze = portfolioData.pipelines.stages.find((stage) => stage.key === 'bronze');
  const gold = portfolioData.pipelines.stages.find((stage) => stage.key === 'gold');
  const qa = portfolioData.pipelines.stages.find((stage) => stage.key === 'quality');

  const onKey = (event) => {
    const index = MACHINES.findIndex((item) => item.id === machine);
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setMachine(MACHINES[(index + 1) % MACHINES.length].id);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setMachine(MACHINES[(index - 1 + MACHINES.length) % MACHINES.length].id);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setMachine(MACHINES[0].id);
    }
    if (event.key === 'End') {
      event.preventDefault();
      setMachine(MACHINES[MACHINES.length - 1].id);
    }
  };

  return (
    <div className="toro">
      <main id="main-content">
        <div className="toro__banner">
          <p className="toro__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <Mark />
        </div>
        <h1>Equipment-lineup platform spec sheet</h1>
        <p className="toro__lead">
          Bloomington, MN industrial framing for a Minneapolis-based Senior Data Engineer. Three
          flagship platforms compared as rugged machines. Facts only from the verified portfolio
          module. No invented horsepower, revenue, or fleet metrics.
        </p>

        <div role="tablist" aria-label="Flagship data platforms" onKeyDown={onKey}>
          {MACHINES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-${item.id}`}
              aria-selected={machine === item.id}
              aria-controls={`${baseId}-panel`}
              tabIndex={machine === item.id ? 0 : -1}
              onClick={() => setMachine(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${machine}`}>
          {machine === 'databricks' && (
            <>
              <h2>Databricks Lakehouse (Curi)</h2>
              <table>
                <tbody>
                  <tr>
                    <th>Duty class</th>
                    <td>{curi.role} at {curi.company} ({curi.start} to present)</td>
                  </tr>
                  <tr>
                    <th>Chassis</th>
                    <td>{portfolioData.pipelines.context.summary}</td>
                  </tr>
                  <tr>
                    <th>Bronze intake</th>
                    <td>{bronze.summary} {bronze.points[0]}</td>
                  </tr>
                  <tr>
                    <th>Silver entities</th>
                    <td>{silver.entities.join(', ')}</td>
                  </tr>
                  <tr>
                    <th>Quality gate</th>
                    <td>{qa.points.join(' ')}</td>
                  </tr>
                  <tr>
                    <th>Gold output</th>
                    <td>{gold.summary} {gold.points[0]}</td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
          {machine === 'martian' && (
            <>
              <h2>Martian Dynamics (Frontier I)</h2>
              <table>
                <tbody>
                  <tr>
                    <th>Crew</th>
                    <td>
                      Git-backed 8-agent team: Master/Orchestrator, Architect, Engineer, QA,
                      Analyst, BI Developer, Data Scientist, and ML Engineer
                    </td>
                  </tr>
                  {martian.architecture.flow.map((step) => (
                    <tr key={step.label}>
                      <th>{step.label}</th>
                      <td>{step.note}</td>
                    </tr>
                  ))}
                  <tr>
                    <th>Stack</th>
                    <td>{martian.technologies.join(', ')}</td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
          {machine === 'fsb' && (
            <>
              <h2>FSB / Jade Kitchen storefront-to-warehouse</h2>
              <table>
                <tbody>
                  {martian.architecture.controls.map((item) => (
                    <tr key={item.label}>
                      <th>{item.label}</th>
                      <td>{item.note.replace(/\u2014/g, ', ')}</td>
                    </tr>
                  ))}
                  <tr>
                    <th>Demo window</th>
                    <td>
                      46/46 product and QA checks passed on 653 demo orders over 90 days. Demo
                      orders, not production traction. No public Martian Dynamics repository URL.
                    </td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </div>

        <div className="toro__row">
          {portfolioData.pipelines.rails.map((rail) => (
            <div className="toro__chip" key={rail.label}>
              <span>{rail.label}</span>
              {rail.value}
            </div>
          ))}
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Geometric turf-line mark only.
          Not affiliated with, employed by, or endorsed by The Toro Company.
        </footer>
      </main>
    </div>
  );
}
