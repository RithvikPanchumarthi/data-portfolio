import React, { useCallback, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { portfolioData } from '../data/portfolioData.js';
import { trackEvent } from '../utils/track.js';
import { logos } from '../data/logos.js';
import DetailModal from './DetailModal';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const { projects, site } = portfolioData;
const copy = site.projects;

const monogram = (title) =>
  title
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word))
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const ProjectImage = ({ project }) => {
  const [failed, setFailed] = useState(false);

  const projectLogos = (project.logos ?? []).map((key) => logos[key]).filter(Boolean);

  if ((!project.image || failed) && projectLogos.length > 0) {
    const single = projectLogos.length === 1;
    const logoSize = single ? 96 : 48;
    return (
      <div
        role="img"
        aria-label={project.title}
        className="img-plate w-full aspect-[16/10] flex items-center justify-center"
      >
        <div className={`flex items-center justify-center ${single ? '' : 'flex-wrap gap-6 md:gap-10 px-8'}`}>
          {projectLogos.map((src) => (
            <span
              key={src}
              className={`flex items-center justify-center rounded-full border border-border bg-card ${
                single ? 'h-32 w-32 md:h-44 md:w-44' : 'h-16 w-16 md:h-24 md:w-24'
              }`}
            >
              <img
                src={src}
                alt=""
                width={logoSize}
                height={logoSize}
                loading="lazy"
                decoding="async"
                className={single ? 'h-16 w-16 md:h-24 md:w-24' : 'h-8 w-8 md:h-12 md:w-12'}
              />
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (!project.image || failed) {
    return (
      <div
        role="img"
        aria-label={project.title}
        className="img-plate w-full aspect-[16/10] flex items-center justify-center text-muted-foreground/50 font-display text-6xl md:text-8xl tracking-tight"
      >
        {monogram(project.title)}
      </div>
    );
  }

  return (
    <div className="img-plate">
      <img
        src={project.image}
        alt={project.imageAlt || `${project.title} preview`}
        width={project.imageSize?.width}
        height={project.imageSize?.height}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-auto img-editorial"
      />
    </div>
  );
};

const projectLinks = (project) => [
  ...(project.github ? [{ label: copy.viewCodeLabel, href: project.github, kind: 'github' }] : []),
  ...(project.demo ? [{ label: copy.liveDemoLabel, href: project.demo, kind: 'demo' }] : []),
];

const toModalItem = (project) => ({
  title: project.title,
  body: project.description,
  highlights: project.highlights,
  tags: project.technologies,
  links: projectLinks(project),
  architecture: project.architecture,
});

const ProjectHighlights = ({ project, className = '' }) => {
  if (!project.highlights?.length) return null;
  return (
    <ul className={`space-y-2 text-muted-foreground leading-relaxed text-sm ${className}`} aria-label={copy.highlightsAria}>
      {project.highlights.map((point) => (
        <li key={point} className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-accent">
          {point}
        </li>
      ))}
    </ul>
  );
};

const filters = copy.filters.map((filter) => {
  if (filter.key === 'featured') {
    return { ...filter, match: (project) => project.featured };
  }
  if (filter.pattern) {
    const pattern = new RegExp(filter.pattern, 'i');
    return {
      ...filter,
      match: (project) => project.technologies.some((tech) => pattern.test(tech)),
    };
  }
  return { ...filter, match: () => true };
});

const filterCounts = Object.fromEntries(
  filters.map((option) => [option.key, projects.filter(option.match).length])
);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Runs a state update inside a view transition: scoped to the section where supported, then document-level, then plain. */
const withViewTransition = (scope, update) => {
  if (prefersReducedMotion()) {
    update();
    return;
  }
  const run = () => flushSync(update);
  if (scope?.startViewTransition) {
    scope.startViewTransition(run);
  } else if (document.startViewTransition) {
    document.startViewTransition(run);
  } else {
    update();
  }
};

const ExternalLink = ({ href, children, className = '' }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
    <span aria-hidden="true"> ↗</span>
    <span className="sr-only"> {copy.newTabLabel}</span>
  </a>
);

const Projects = () => {
  const [filter, setFilter] = useState('all');
  // After the first filter change, cards enter through the view transition instead of the scroll reveal.
  const [filtered, setFiltered] = useState(false);
  const [selected, setSelected] = useState(null);
  const sectionRef = useRef(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const activeFilter = filters.find((option) => option.key === filter) ?? filters[0];
  const filteredProjects = projects.filter(activeFilter.match);

  const featured = filteredProjects.filter((project) => project.featured);
  const rest = filteredProjects.filter((project) => !project.featured);

  const changeFilter = (key) => {
    if (key === filter) return;
    withViewTransition(sectionRef.current, () => {
      setFilter(key);
      setFiltered(true);
    });
  };

  const status = copy.resultsLabel
    .replace('{count}', filteredProjects.length)
    .replace('{total}', projects.length);

  return (
    <section id="projects" ref={sectionRef} className="projects-section section-padding">
      <div className="container-max">
        <SectionHeader
          label={copy.label}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div
          className="filter-scroller flex gap-3 mb-12 lg:mb-20 -mx-2 px-2 py-2 overflow-x-auto md:flex-wrap md:overflow-visible"
          role="group"
          aria-label={copy.filterAria}
        >
          {filters.map((option) => {
            const active = filter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => changeFilter(option.key)}
                aria-pressed={active}
                className={`filter-chip shrink-0 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-widest uppercase whitespace-nowrap ${
                  active
                    ? 'border-accent/70 bg-accent/15 text-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground hover:border-muted'
                }`}
              >
                {option.label}
                <span className={`tabular-nums ${active ? 'text-foreground/70' : 'text-muted-foreground/70'}`}>
                  {filterCounts[option.key]}
                </span>
              </button>
            );
          })}
        </div>
        <p role="status" className="sr-only">{status}</p>

        {filteredProjects.length === 0 && (
          <p className="project-card text-muted-foreground" style={{ viewTransitionName: 'projects-empty' }}>
            {copy.emptyLabel}
          </p>
        )}

        <div className="space-y-24 lg:space-y-32">
          {featured.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              still={filtered}
              style={{ viewTransitionName: `project-${project.id}` }}
              className="project-card grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <ProjectImage project={project} />
              </div>
              <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs text-muted-foreground tracking-widest uppercase mb-3">{copy.featuredLabel}</p>
                <h3 className="text-2xl md:text-3xl font-light text-foreground mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('project_open', {
                        event_category: 'Projects',
                        event_label: project.title,
                        project_id: project.id,
                      });
                      setSelected(toModalItem(project));
                    }}
                    className="card-link text-left"
                  >
                    <span className="card-title">{project.title}</span>
                  </button>
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm lg:text-base mb-4">
                  {project.description}
                </p>
                <ProjectHighlights project={project} className="mb-5" />
                <ul className="flex flex-wrap gap-1.5 mb-7" aria-label={copy.techAria}>
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-2.5 py-0.5 text-[11px] tracking-wide text-muted-foreground bg-secondary border border-border rounded-full"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-6 text-sm tracking-widest uppercase">
                  <span aria-hidden="true" className="card-hint text-foreground underline decoration-accent underline-offset-4">
                    {copy.detailsLabel} <span className="card-arrow inline-block">→</span>
                  </span>
                  {project.github && (
                    <ExternalLink href={project.github} className="text-muted-foreground hover:text-accent transition-colors">
                      {copy.viewCodeLabel}
                    </ExternalLink>
                  )}
                  {project.demo && (
                    <ExternalLink href={project.demo} className="text-muted-foreground hover:text-accent transition-colors">
                      {copy.liveDemoLabel}
                    </ExternalLink>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <div className={featured.length > 0 ? 'mt-24 lg:mt-32' : ''}>
            {rest.map((project, index) => (
              <Reveal
                as="article"
                key={project.id}
                still={filtered}
                delay={index * 0.06}
                style={{ viewTransitionName: `project-${project.id}` }}
                className="project-card project-row border-t border-border py-6 md:py-8 px-4 -mx-4"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-lg md:text-xl lg:text-2xl text-foreground font-light">
                      <button
                        type="button"
                        onClick={() => {
                      trackEvent('project_open', {
                        event_category: 'Projects',
                        event_label: project.title,
                        project_id: project.id,
                      });
                      setSelected(toModalItem(project));
                    }}
                        className="card-link text-left"
                      >
                        <span className="card-title">{project.title}</span>
                      </button>
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 md:mt-2 line-clamp-2">
                      {project.description}
                    </p>
                    {project.highlights?.length > 0 && (
                      <p className="sr-only">{project.highlights.join(' ')}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-6 shrink-0 text-sm text-muted-foreground">
                    <span aria-hidden="true" className="card-hint tracking-widest uppercase">
                      {copy.detailsLabel} <span className="card-arrow inline-block">→</span>
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub ${copy.newTabLabel}`}
                        className="hover:text-accent transition-colors"
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-border" style={{ viewTransitionName: 'projects-rule' }} />
          </div>
        )}

        <div className="mt-16 lg:mt-24" style={{ viewTransitionName: 'projects-more' }}>
          <p className="text-muted-foreground mb-6">
            {copy.morePrompt}
          </p>
          <ExternalLink
            href={site.links.github}
            className="text-sm tracking-widest uppercase text-foreground hover:text-accent transition-colors underline underline-offset-4"
          >
            {copy.githubCta}
          </ExternalLink>
        </div>
      </div>

      <DetailModal item={selected} onClose={closeModal} />
    </section>
  );
};

export default Projects;
