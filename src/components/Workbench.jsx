import React, { useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';

const { pipelines, workbench } = portfolioData;
const copy = portfolioData.site.workbench;
const location = portfolioData.site.hero.location;
const contactLinks = portfolioData.site.header.socialLinks.filter(
  (link) => link.label === 'LinkedIn' || link.label === 'Email'
);
const stages = pipelines.stages;
const defaultStageKey = pipelines.defaultStageKey;

const toneBar = {
  neutral: 'bg-muted',
  bronze: 'bg-bronze',
  silver: 'bg-silver',
  gold: 'bg-gold',
};

const toneText = {
  neutral: 'text-muted-foreground',
  bronze: 'text-bronze',
  silver: 'text-silver',
  gold: 'text-gold',
};

const tabId = (key) => `wb-stage-${key}`;
const panelId = (key) => `wb-stage-panel-${key}`;
const entityTabId = (key) => `wb-entity-${key}`;

const TOKEN = /(\b(?:CREATE|TABLE|NOT|NULL|PRIMARY|KEY|CONSTRAINT|BOOLEAN|STRING|TIMESTAMP|COMMENT)\b|--[^\n]*|'[^']*')/g;

const SqlView = ({ sql }) => {
  const nodes = [];
  let last = 0;
  let match;
  const source = sql;
  TOKEN.lastIndex = 0;
  while ((match = TOKEN.exec(source))) {
    if (match.index > last) nodes.push(source.slice(last, match.index));
    const token = match[0];
    let className = 'sql-kw';
    if (token.startsWith('--')) className = 'sql-comment';
    else if (token.startsWith("'")) className = 'sql-str';
    nodes.push(
      <span key={`${match.index}-${token}`} className={className}>
        {token}
      </span>
    );
    last = match.index + token.length;
  }
  if (last < source.length) nodes.push(source.slice(last));
  return (
    <pre className="sql-view whitespace-pre-wrap break-words">
      <code>{nodes}</code>
    </pre>
  );
};

const buildDdl = (entity) => {
  const lines = [
    `-- ${entity.comment}`,
    `-- ${workbench.ddlDisclaimer}`,
    `CREATE TABLE ${entity.table} (`,
  ];
  entity.columns.forEach((column, index) => {
    const comma = index < entity.columns.length - 1 ? ',' : '';
    const note = column.note ? `  -- ${column.note}` : '';
    lines.push(`  ${column.name} ${column.type}${column.constraint ? ` ${column.constraint}` : ''}${comma}${note}`);
  });
  lines.push(');');
  return lines.join('\n');
};

const Workbench = () => {
  const [stageKey, setStageKey] = useState(defaultStageKey);
  const [entityKey, setEntityKey] = useState(workbench.entities[0].key);
  const [mobilePane, setMobilePane] = useState('dag');
  const tabRefs = useRef({});

  const stageIndex = Math.max(0, stages.findIndex((stage) => stage.key === stageKey));
  const stage = stages[stageIndex];
  const entity = workbench.entities.find((item) => item.key === entityKey) ?? workbench.entities[0];
  const ddl = useMemo(() => buildDdl(entity), [entity]);

  const selectStage = (index, { focus = false } = {}) => {
    const next = stages[index];
    if (!next) return;
    setStageKey(next.key);
    if (focus) tabRefs.current[next.key]?.focus();
  };

  const onStageKeyDown = (event) => {
    const last = stages.length - 1;
    const moves = {
      ArrowRight: stageIndex === last ? 0 : stageIndex + 1,
      ArrowDown: stageIndex === last ? 0 : stageIndex + 1,
      ArrowLeft: stageIndex === 0 ? last : stageIndex - 1,
      ArrowUp: stageIndex === 0 ? last : stageIndex - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    selectStage(moves[event.key], { focus: true });
  };

  const gates = workbench.qualityGates.filter((gate) => gate.layers.includes(stage.key));
  const idleGates = workbench.qualityGates.filter((gate) => !gate.layers.includes(stage.key));

  return (
    <section id="workbench" className="workbench-section" aria-labelledby="workbench-title">
      <div id="pipelines" className="sr-only">
        {copy.pipelinesAlias}
      </div>
      <div className="container-max px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] tracking-widest uppercase text-muted-foreground mb-2">{copy.kicker}</p>
            <h2 id="workbench-title" className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">
              {pipelines.context.summary}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tracking-widest uppercase text-muted-foreground">
              <span>{location}</span>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-foreground underline underline-offset-4 hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </p>
          </div>
          <p className="text-[11px] tracking-widest uppercase text-muted-foreground shrink-0">
            {pipelines.context.role} · {copy.readOnly}
          </p>
        </div>

        <div className="md:hidden flex gap-2 mb-3" role="tablist" aria-label={copy.mobilePanesLabel}>
          {copy.mobilePanes.map((pane) => (
            <button
              key={pane.key}
              type="button"
              role="tab"
              aria-selected={mobilePane === pane.key}
              className={`flex-1 border px-3 py-2 text-[11px] tracking-widest uppercase ${
                mobilePane === pane.key
                  ? 'border-foreground bg-card text-foreground'
                  : 'border-border text-muted-foreground'
              }`}
              onClick={() => setMobilePane(pane.key)}
            >
              {pane.label}
            </button>
          ))}
        </div>

        <div className="workbench-shell">
          <aside className={`workbench-pane ${mobilePane === 'dag' ? '' : 'max-md:hidden'}`}>
            <p className="workbench-pane-label">{copy.dagLabel}</p>
            <ol
              role="tablist"
              aria-label={copy.tablistLabel}
              onKeyDown={onStageKeyDown}
              className="flex flex-col gap-1"
            >
              {stages.map((item, index) => {
                const selected = item.key === stage.key;
                return (
                  <li key={item.key} role="presentation">
                    <button
                      ref={(el) => {
                        tabRefs.current[item.key] = el;
                      }}
                      type="button"
                      role="tab"
                      id={tabId(item.key)}
                      aria-selected={selected}
                      aria-controls={panelId(item.key)}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectStage(index)}
                      className={`stage-tab w-full text-left border px-3 py-3 ${selected ? '' : 'bg-background'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true" className={`block h-1.5 w-1.5 rounded-full ${toneBar[item.tone]}`} />
                        <span className={`font-mono text-xs tracking-wide ${toneText[item.tone]}`}>{item.name}</span>
                      </span>
                      <span className="block mt-1 text-xs text-muted-foreground leading-snug">{item.summary}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <ul className="flex flex-wrap gap-1 mt-4" aria-label={copy.techLabel}>
              {stage.tech.map((tech) => (
                <li
                  key={tech}
                  className="px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground border border-border"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </aside>

          <div
            className={`workbench-pane workbench-pane-center ${mobilePane === 'schema' ? '' : 'max-md:hidden'}`}
            role="tabpanel"
            id={panelId(stage.key)}
            aria-labelledby={tabId(stage.key)}
          >
            <p className="workbench-pane-label">{copy.paneLabels[stage.key] ?? copy.schemaLabel}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{stage.points[0]}</p>

            {stage.key === 'silver' ? (
              <>
                <div role="tablist" aria-label={copy.entityTablistLabel} className="flex flex-wrap gap-1 mb-4">
                  {workbench.entities.map((item) => {
                    const selected = item.key === entity.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        id={entityTabId(item.key)}
                        aria-selected={selected}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setEntityKey(item.key)}
                        className={`font-mono text-[11px] px-2.5 py-1 border ${
                          selected
                            ? 'border-foreground bg-secondary text-foreground'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
                <SqlView sql={ddl} />
                {stage.points.slice(1).map((point) => (
                  <p key={point} className="mt-4 text-xs text-muted-foreground leading-relaxed">
                    {point}
                  </p>
                ))}
              </>
            ) : (
              <div className="border border-border bg-background p-4">
                <p className={`font-mono text-xs mb-2 ${toneText[stage.tone]}`}>{stage.name}</p>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {stage.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className={`workbench-pane ${mobilePane === 'quality' ? '' : 'max-md:hidden'}`}>
            <p className="workbench-pane-label">{copy.qualityLabel}</p>
            <p className="text-xs text-muted-foreground mb-3">
              {copy.qualityHint.replace('{layer}', stage.name)}
            </p>
            <ul className="space-y-2">
              {workbench.qualityGates.map((gate) => {
                const active = gate.layers.includes(stage.key);
                return (
                  <li
                    key={gate.key}
                    className={`border p-3 ${active ? 'border-foreground bg-card' : 'border-border opacity-60'}`}
                  >
                    <p className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-foreground">{gate.name}</span>
                      <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                        {active ? copy.gateActive : copy.gateIdle}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground leading-snug">{gate.description}</p>
                  </li>
                );
              })}
            </ul>
            <p className="sr-only">
              {gates.length
                ? copy.gateLive.replace('{count}', String(gates.length))
                : copy.gateNone}
              {idleGates.length ? ` ${idleGates.map((gate) => gate.name).join(', ')}` : ''}
            </p>
          </aside>
        </div>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-border bg-card">
          {pipelines.rails.map((rail) => (
            <div key={rail.label} className="px-4 py-3 border-b md:border-b-0 md:border-r border-border last:border-0">
              <dt className="text-[10px] tracking-widest uppercase text-muted-foreground">{rail.label}</dt>
              <dd className="mt-1 text-sm text-foreground">{rail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Workbench;
