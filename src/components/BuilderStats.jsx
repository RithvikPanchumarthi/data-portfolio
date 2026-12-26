import React from 'react';
import { portfolioData } from '../data/portfolioData.js';
import github from '../data/github.json';
import { formatCompact, formatDate } from '../utils/format.js';
import Reveal from './Reveal';

const { aiStats, site } = portfolioData;
const { cursor } = aiStats;
const copy = site.builder;

const tileValues = {
  tokens: cursor.tokens,
  agents: cursor.agents,
  longestRunningAgent: cursor.longestRunningAgent,
  publicRepos: github.repos.filter((repo) => !repo.fork).length,
};

const tiles = copy.tiles
  .map((tile) => ({ label: tile.label, value: tileValues[tile.key] }))
  .filter((tile) => tile.value !== null && tile.value !== undefined);

const BuilderStats = ({ compact = false }) => (
  <div className={compact ? 'px-4 md:px-6 lg:px-8 py-10 md:py-12' : 'px-4 sm:px-6 md:px-12 lg:px-16 pb-24 md:pb-32 lg:pb-40'}>
    <div className="container-max">
      <Reveal className={compact ? 'mb-6' : 'mb-12 lg:mb-16'}>
        <h2 className="inline text-sm text-muted-foreground tracking-widest uppercase">{copy.label}</h2>
        <div className="w-6 h-px bg-accent mt-2" />
        <p className={`mt-4 text-sm lg:text-base text-muted-foreground max-w-3xl leading-relaxed ${compact ? '' : 'mt-6 text-base lg:text-lg'}`}>
          {copy.intro}
        </p>
      </Reveal>

      <dl className={`grid grid-cols-2 lg:grid-cols-4 gap-6 ${compact ? 'mb-8' : 'gap-8 lg:gap-12 mb-16 lg:mb-24'}`}>
        {tiles.map((tile, index) => (
          <Reveal key={tile.label} delay={index * 0.08}>
            <dt className="text-xs text-muted-foreground tracking-widest uppercase">{tile.label}</dt>
            <dd
              className={
                compact
                  ? 'mt-2 font-display text-4xl md:text-5xl leading-none tracking-tight text-accent'
                  : 'mt-3 font-display text-[12vw] lg:text-large leading-none tracking-tight text-accent'
              }
            >
              {formatCompact(tile.value)}
            </dd>
          </Reveal>
        ))}
      </dl>

      {cursor.models?.length > 0 && (
        <Reveal className={`flex flex-wrap items-center gap-3 ${compact ? 'mb-8' : 'mb-16 lg:mb-24'}`}>
          <span className="text-sm text-muted-foreground tracking-widest uppercase">{copy.modelsLabel}</span>
          {cursor.models.map((model) => (
            <span
              key={model}
              className="px-3 py-1 text-xs text-muted-foreground border border-border rounded-full"
            >
              {model}
            </span>
          ))}
        </Reveal>
      )}

      {!compact && (
        <div className="space-y-0">
          {aiStats.workflow.map((step, index) => (
            <Reveal
              key={step.tool}
              delay={index * 0.08}
              className="border-t border-border py-8 md:py-10"
            >
              <h3 className="text-xl md:text-2xl font-light text-foreground mb-3">{step.tool}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm lg:text-base max-w-3xl">{step.text}</p>
            </Reveal>
          ))}
          <div className="border-t border-border" />
        </div>
      )}

      {compact && (
        <ul className="space-y-2 mb-6">
          {aiStats.workflow.map((step) => (
            <li key={step.tool} className="text-sm text-muted-foreground">
              <span className="text-foreground">{step.tool}.</span> {step.text}
            </li>
          ))}
        </ul>
      )}

      {cursor.asOf && (
        <p className="mt-4 text-xs text-muted-foreground">
          {copy.asOfLabel} {formatDate(cursor.asOf)} ·{' '}
          <a
            href={cursor.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent"
          >
            {copy.profileLinkLabel}
          </a>
        </p>
      )}
    </div>
  </div>
);

export default BuilderStats;
