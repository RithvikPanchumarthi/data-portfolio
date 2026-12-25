import React, { useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';

const project = portfolioData.projects.find((item) => item.id === 9);
const copy = portfolioData.site.martian;

const toneFor = (label) => {
  const key = String(label).toLowerCase();
  if (key.includes('bronze')) return 'bronze';
  if (key.includes('silver')) return 'silver';
  if (key.includes('gold')) return 'gold';
  return 'neutral';
};

const toneBar = {
  neutral: 'bg-muted',
  bronze: 'bg-bronze',
  silver: 'bg-silver',
  gold: 'bg-gold',
};

const MartianWalkthrough = () => {
  if (!project?.architecture) return null;

  const steps = project.architecture.flow;
  const [active, setActive] = useState(0);
  const tabRefs = useRef({});
  const step = steps[active];
  const tone = toneFor(step.label);

  const select = (index, { focus = false } = {}) => {
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event) => {
    const last = steps.length - 1;
    const moves = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key], { focus: true });
  };

  return (
    <section id="martian" className="martian-section" aria-labelledby="martian-title">
      <div className="container-max px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <p className="text-[11px] tracking-widest uppercase text-muted-foreground mb-2">{copy.kicker}</p>
        <h2 id="martian-title" className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
          {project.title}
        </h2>
        <p className="mt-4 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        {project.highlights?.length > 0 && (
          <ul className="mt-4 max-w-3xl space-y-2 text-sm text-muted-foreground leading-relaxed">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-accent"
              >
                {point}
              </li>
            ))}
          </ul>
        )}
        {copy.privateNote && (
          <p className="mt-3 text-xs text-muted-foreground">{copy.privateNote}</p>
        )}

        <div className="mt-8 border border-border bg-card">
          <ol
            role="tablist"
            aria-label={copy.tablistLabel}
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-border"
          >
            {steps.map((item, index) => {
              const selected = index === active;
              const itemTone = toneFor(item.label);
              return (
                <li key={item.label} role="presentation" className="border-r border-border last:border-r-0">
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`martian-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="martian-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    className={`stage-tab w-full h-full text-left px-4 py-4 ${selected ? '' : 'bg-background'}`}
                  >
                    <span aria-hidden="true" className={`block h-1 w-8 mb-3 ${toneBar[itemTone]}`} />
                    <span className="block font-mono text-xs tracking-wide text-foreground">{item.label}</span>
                    <span className="block mt-1 text-xs text-muted-foreground leading-snug">{item.note}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div
            role="tabpanel"
            id="martian-panel"
            aria-labelledby={`martian-tab-${active}`}
            className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5">
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-2">{copy.stepLabel}</p>
              <p className="font-display text-4xl text-foreground">{step.label}</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{step.note}</p>
              <span aria-hidden="true" className={`mt-6 block h-1 w-16 ${toneBar[tone]}`} />
            </div>
            <div className="lg:col-span-7">
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-3">{copy.controlsLabel}</p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.architecture.controls.map((control) => (
                  <div key={control.label} className="border border-border px-3 py-3 bg-background">
                    <dt className="text-xs tracking-widest uppercase text-foreground">{control.label}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground leading-snug">{control.note}</dd>
                  </div>
                ))}
              </dl>
              <ul className="flex flex-wrap gap-1.5 mt-6" aria-label={copy.techLabel}>
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-2.5 py-0.5 text-[11px] tracking-wide text-muted-foreground bg-secondary border border-border"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MartianWalkthrough;
