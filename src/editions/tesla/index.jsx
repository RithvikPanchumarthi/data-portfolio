import React, { useId, useMemo, useState } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { interpolate, plainText, projectById } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import { onExclusiveTabKeyDown } from '../a11y.js';
import './tesla.css';

const copy = portfolioData.site.editions;

const LINEUP = [
  {
    key: 'md3',
    analog: 'Model 3',
    code: 'MD3',
    projectId: 9,
    framing: 'Flagship multi-agent platform',
  },
  {
    key: 'mdy',
    analog: 'Model Y',
    code: 'MDY',
    projectId: 7,
    framing: 'Enterprise lakehouse',
  },
  {
    key: 'ctx',
    analog: 'Cybertruck',
    code: 'CTX',
    projectId: null,
    framing: 'Telemetry and quality-gated medallion',
  },
  {
    key: 'fsb',
    analog: 'FSB / Jade Kitchen',
    code: 'FSB',
    projectId: 9,
    framing: 'Domain interior: FSB / Jade Kitchen',
    domainOnly: true,
  },
];

const TeslaEdition = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const tabId = useId();
  const [active, setActive] = useState(LINEUP[0].key);
  const selected = LINEUP.find((item) => item.key === active) ?? LINEUP[0];
  const project = selected.projectId ? projectById(data, selected.projectId) : null;
  const pipeline = data.pipelines;
  const martian = projectById(data, 9);

  const specs = useMemo(() => {
    if (selected.domainOnly && project) {
      return project.architecture.controls.map((item) => ({
        label: item.label,
        value: plainText(item.note),
      }));
    }
    if (project) {
      const stack = project.technologies.slice(0, 4).join(', ');
      const architecture = project.architecture
        ? project.architecture.flow.map((step) => step.label).join(' / ')
        : 'See project details';
      const qa = project.architecture?.controls?.find((item) => /QA|Governance|Cost/i.test(item.label));
      return [
        { label: 'Stack', value: stack },
        { label: 'Architecture', value: architecture },
        { label: 'QA gate', value: qa ? plainText(qa.note) : 'Documented in project controls' },
        { label: 'Domain', value: selected.framing },
      ];
    }
    const quality = pipeline.stages.find((stage) => stage.key === 'quality');
    return [
      { label: 'Stack', value: pipeline.rails.map((rail) => rail.value).join('; ') },
      { label: 'Architecture', value: pipeline.stages.map((stage) => stage.name).join(' / ') },
      { label: 'QA gate', value: quality?.points?.join(' ') ?? quality?.summary },
      { label: 'Domain', value: pipeline.context.summary },
    ];
  }, [pipeline, project, selected]);

  const body = project ? plainText(project.description) : pipeline.context.summary;
  const title = selected.domainOnly
    ? selected.framing
    : project
      ? plainText(project.title)
      : `${pipeline.context.role} medallion`;

  return (
    <div className="ed-tesla">
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      />
      <main id="main-content">
        <section className="tesla-hero">
          <p className="tesla-code">{interpolate(copy.disclaimer, { company: meta.name })}</p>
          <h1>Lineup for data systems, not vehicles.</h1>
          <p className="lede">
            {meta.recruiterPitch} {data.site.martian.privateNote}
          </p>
          <p className="lede">{interpolate(copy.unofficial, { company: meta.name })}</p>
          <div
            className="tesla-nav"
            role="tablist"
            aria-label="Project lineup"
            onKeyDown={(event) => onExclusiveTabKeyDown(event, LINEUP, active, setActive, (item) => item.key)}
          >
            {LINEUP.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                id={`${tabId}-${item.key}`}
                aria-selected={item.key === active}
                aria-controls={`${tabId}-panel`}
                tabIndex={item.key === active ? 0 : -1}
                className={item.key === active ? 'is-on' : undefined}
                onClick={() => setActive(item.key)}
              >
                {item.analog}
              </button>
            ))}
          </div>
        </section>

        <section className="tesla-band" id={`${tabId}-panel`} role="tabpanel" aria-labelledby={`${tabId}-${active}`} aria-live="polite">
          <div>
            <p className="tesla-code">{selected.code} · {selected.analog} analog</p>
            <h2>{title}</h2>
            <p className="tesla-copy">{body}</p>
            {project?.technologies ? (
              <div className="tesla-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            ) : null}
          </div>
          <dl className="tesla-specs">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="tesla-pipe">
          <p className="tesla-code">FSB / Jade Kitchen domain</p>
          <h2>{plainText(martian.title)}</h2>
          <p className="tesla-note">{data.site.martian.privateNote}</p>
          <ol>
            {martian.architecture.flow.map((step) => (
              <li key={step.label}>
                <h3>{step.label}</h3>
                <p>{plainText(step.note)}</p>
              </li>
            ))}
          </ol>
        </section>
        <EditionContact />
      </main>
    </div>
  );
};

export default TeslaEdition;
