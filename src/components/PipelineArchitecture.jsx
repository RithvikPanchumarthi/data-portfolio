import React, { useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const { context: pipelineContext, stages: pipelineStages, rails: pipelineRails, defaultStageKey } =
  portfolioData.pipelines;
const copy = portfolioData.site.pipelines;
const silverEntities = pipelineStages.find((stage) => stage.key === 'silver')?.entities ?? [];

const toneBar = {
  neutral: 'bg-muted',
  bronze: 'bg-bronze',
  silver: 'bg-silver',
  gold: 'bg-gold',
};

const tabId = (key) => `pipeline-tab-${key}`;
const panelId = (key) => `pipeline-panel-${key}`;

const Connector = () => (
  <li role="presentation" aria-hidden="true" className="flex items-center justify-center text-muted-foreground/70 text-lg lg:px-1">
    <span className="lg:hidden">↓</span>
    <span className="hidden lg:inline">→</span>
  </li>
);

/**
 * The medallion layers are an ARIA tabs widget (Modern Web Guidance: tabs): one Tab stop, arrow keys /
 * Home / End move between layers and selection follows focus. All panels share one grid cell, so the
 * detail box keeps the tallest panel's height and switching layers never moves the page.
 */
const PipelineArchitecture = () => {
  const [activeKey, setActiveKey] = useState(defaultStageKey);
  const [direction, setDirection] = useState(1);
  const tabRefs = useRef({});
  const activeIndex = Math.max(0, pipelineStages.findIndex((stage) => stage.key === activeKey));
  const active = pipelineStages[activeIndex];

  const select = (index, { focus = false } = {}) => {
    const stage = pipelineStages[index];
    if (!stage) return;
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveKey(stage.key);
    if (focus) tabRefs.current[stage.key]?.focus();
  };

  const onKeyDown = (e) => {
    const last = pipelineStages.length - 1;
    const moves = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowDown: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      ArrowUp: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select(moves[e.key], { focus: true });
  };

  return (
    <section id="pipelines" className="pipelines-section section-padding">
      <div className="container-max">
        <SectionHeader
          label={copy.label}
          title={copy.title}
          subtitle={pipelineContext.summary}
        />

        <Reveal>
          <p className="text-xs text-muted-foreground tracking-widest uppercase mb-6">
            {copy.caseLabel} · {pipelineContext.role} · {copy.selectHint}
          </p>

          {silverEntities.length > 0 && (
              <div className="entity-schema mb-8">
                <p className="text-xs text-muted-foreground tracking-widest uppercase mb-3">
                  {copy.entitiesLabel}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label={copy.entitiesLabel}>
                  {silverEntities.map((name) => (
                    <li
                      key={name}
                      className="entity-chip px-3 py-1 text-xs tracking-wide text-foreground bg-secondary border border-border rounded-full"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
                {copy.entitiesHint && (
                  <p className="mt-3 text-sm text-muted-foreground">{copy.entitiesHint}</p>
                )}
              </div>
          )}

          <ol
            role="tablist"
            aria-label={copy.tablistLabel}
            onKeyDown={onKeyDown}
            className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-2"
          >
            {pipelineStages.map((stage, index) => {
              const selected = stage.key === active.key;
              return (
                <React.Fragment key={stage.key}>
                  {index > 0 && <Connector />}
                  <li role="presentation" className="lg:flex-1">
                    <button
                      ref={(el) => { tabRefs.current[stage.key] = el; }}
                      type="button"
                      role="tab"
                      id={tabId(stage.key)}
                      aria-selected={selected}
                      aria-labelledby={`${tabId(stage.key)}-name`}
                      aria-describedby={`${tabId(stage.key)}-summary`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(index)}
                      className="stage-tab w-full h-full text-left border p-5"
                    >
                      <span aria-hidden="true" className={`block h-1 w-10 mb-4 ${toneBar[stage.tone]}`} />
                      <span id={`${tabId(stage.key)}-name`} className="block font-display text-3xl md:text-4xl text-foreground">
                        {stage.name}
                      </span>
                      <span id={`${tabId(stage.key)}-summary`} className="block mt-2 text-sm text-muted-foreground leading-relaxed">
                        {stage.summary}
                      </span>
                    </button>
                  </li>
                </React.Fragment>
              );
            })}
          </ol>

          <div className="stage-panels mt-6 border border-border bg-card" style={{ '--stage-dir': direction }}>
            {pipelineStages.map((stage) => {
              const selected = stage.key === active.key;
              return (
                <div
                  key={stage.key}
                  role="tabpanel"
                  id={panelId(stage.key)}
                  aria-labelledby={tabId(stage.key)}
                  tabIndex={selected ? 0 : undefined}
                  data-active={selected}
                  inert={selected ? undefined : ''}
                  className="stage-panel p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs text-muted-foreground tracking-widest uppercase mb-3">{copy.layerLabel}</p>
                    <p className="font-display text-5xl text-foreground">{stage.name}</p>
                    <ul className="flex flex-wrap gap-1.5 mt-6" aria-label={copy.techAria ?? copy.layerLabel}>
                      {stage.tech.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-0.5 text-[11px] tracking-wide text-muted-foreground bg-secondary border border-border rounded-full"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="lg:col-span-8 space-y-4 text-sm lg:text-base text-muted-foreground leading-relaxed">
                    {stage.points.map((point) => (
                      <li key={point} className="flex gap-4">
                        <span aria-hidden="true" className={`mt-2.5 h-px w-4 shrink-0 ${toneBar[stage.tone]}`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <dl className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-border">
            {pipelineRails.map((rail) => (
              <div key={rail.label} className="py-6 md:pr-8 border-b border-border md:border-b-0">
                <dt className="text-xs text-muted-foreground tracking-widest uppercase">{rail.label}</dt>
                <dd className="mt-2 text-foreground">{rail.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

export default PipelineArchitecture;
