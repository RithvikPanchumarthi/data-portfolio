import React, { useId, useMemo, useState } from 'react';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import { onExclusiveTabKeyDown } from '../a11y.js';
import {
  affiliationNote,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from '../fromPortfolio.js';
import './edition.css';

function Mark() {
  return (
    <svg className="dbx-mark" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="6" fill="#1B3139" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="#FF3621" strokeWidth="3" />
      <circle cx="24" cy="24" r="6" fill="#FF3621" />
    </svg>
  );
}

export default function DatabricksEdition({ data, meta }) {
  const jobs = visibleJobs(data);
  const martian = martianProject(data);
  const silver = data.pipelines.stages.find((stage) => stage.key === 'silver');
  const bronze = data.pipelines.stages.find((stage) => stage.key === 'bronze');
  const gold = data.pipelines.stages.find((stage) => stage.key === 'gold');
  const quality = data.pipelines.stages.find((stage) => stage.key === 'quality');
  const entities = silver?.entities ?? [];

  const cells = useMemo(
    () => [
      {
        id: 'bronze',
        file: '01_bronze_ingest.sql',
        lang: 'SQL',
        code: `-- Bronze: data landed as ingested
-- ${bronze?.summary ?? ''}
-- Compute: ${data.pipelines.rails.find((r) => r.label === 'Compute')?.value}

CREATE TABLE bronze.landing
COMMENT '${bronze?.points?.[0] ?? ''}';`,
        title: bronze?.name,
        body: `${data.pipelines.context.summary} ${bronze?.points?.[0] ?? ''}`,
      },
      {
        id: 'silver',
        file: '02_silver_conformance.py',
        lang: 'Python',
        code: `# Silver conformance notebooks
# ${silver?.points?.[0] ?? ''}

entities = ${JSON.stringify(entities)}
# ${silver?.points?.[1] ?? ''}`,
        title: silver?.name,
        body: silver?.summary,
        chips: entities,
      },
      {
        id: 'gold',
        file: '03_gold_analytics.sql',
        lang: 'SQL',
        code: `-- Gold: analytics-ready layer
-- ${gold?.points?.[0] ?? ''}
-- Orchestration: ${data.pipelines.rails.find((r) => r.label === 'Orchestration')?.value}

SELECT * FROM gold.analytics
WHERE passed_silver_checks = TRUE;`,
        title: gold?.name,
        body: gold?.summary,
      },
      {
        id: 'qa',
        file: '04_qa_gate.json',
        lang: 'JSON',
        code: JSON.stringify(
          {
            role: data.pipelines.context.role,
            gates: data.workbench.qualityGates.map((gate) => ({
              key: gate.key,
              name: gate.name,
              description: gate.description,
            })),
          },
          null,
          2,
        ),
        title: quality?.name,
        body: quality?.summary,
        gates: data.workbench.qualityGates.map((gate) => gate.name),
      },
    ],
    [bronze, silver, gold, quality, entities, data],
  );

  const tabId = useId();
  const [active, setActive] = useState(cells[1].id);
  const open = cells.find((cell) => cell.id === active) ?? cells[0];

  return (
    <div className="dbx">
      <EditionSwitcherBar currentSlug={meta.slug} companyName={meta.name} />
      <div className="dbx-workspace">
        <aside className="dbx-side">
          <Mark />
          <p className="dbx-side-label">Workspace</p>
          <p className="dbx-ws-name">curi.lakehouse / medallion</p>
          <p className="dbx-side-label">Notebooks</p>
          <ul
            className="dbx-files"
            role="tablist"
            aria-label="Notebook files"
            onKeyDown={(event) => onExclusiveTabKeyDown(event, cells, active, setActive)}
          >
            {cells.map((cell) => (
              <li key={cell.id} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`${tabId}-${cell.id}`}
                  className={cell.id === active ? 'is-on' : ''}
                  aria-selected={cell.id === active}
                  aria-controls={`${tabId}-panel`}
                  tabIndex={cell.id === active ? 0 : -1}
                  onClick={() => setActive(cell.id)}
                >
                  {cell.file}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <main id="main-content" className="dbx-main">
          <header className="dbx-hero">
            <p className="dbx-kicker">{showcaseLabel(meta.name)}</p>
            <h1>Lakehouse Notebook / Medallion Workspace</h1>
            <p className="dbx-lead">
              {data.profile.headline}. {data.pipelines.context.role}: {data.site.about.current}
            </p>
          </header>

          <section className="dbx-cells" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${active}`} aria-label="Active notebook cell">
            <article className="dbx-cell">
              <div className="dbx-cell-bar">
                <span>
                  {open.file} · {open.lang}
                </span>
                <button type="button" className="dbx-run" onClick={() => setActive(open.id)}>
                  Run cell
                </button>
              </div>
              <pre className="dbx-code">{open.code}</pre>
              <div className="dbx-output">
                <h2>{open.title}</h2>
                <p>{open.body}</p>
                {open.chips ? (
                  <ul className="dbx-chips">
                    {open.chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                ) : null}
                {open.gates ? (
                  <ul className="dbx-gates">
                    {open.gates.map((gate) => (
                      <li key={gate}>{gate}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          </section>

          {martian ? (
            <section className="dbx-flag">
              <h2>{martian.title}</h2>
              <p>{martian.description}</p>
            </section>
          ) : null}

          <section className="dbx-jobs">
            <h2>Verified roles</h2>
            <ol>
              {jobs.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p>{formatPeriod(job.start, job.end)}</p>
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <footer className="ed-foot">
            <p className="ed-note">{affiliationNote(meta.name)}</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
