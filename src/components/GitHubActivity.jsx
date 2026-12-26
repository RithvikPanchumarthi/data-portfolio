import React, { useCallback, useState } from 'react';
import github from '../data/github.json';
import { portfolioData } from '../data/portfolioData.js';
import { formatDate, relativeTime } from '../utils/format.js';
import DetailModal from './DetailModal';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const copy = portfolioData.site.github;
const INITIAL_COUNT = 6;
const ownRepos = github.repos.filter((repo) => !repo.fork);
const languages = [copy.allLabel, ...new Set(ownRepos.map((repo) => repo.language).filter(Boolean))];

const toModalItem = (repo) => ({
  title: repo.name,
  subtitle: `${repo.language ?? copy.noLanguage} · ${copy.pushedLabel} ${formatDate(repo.pushedAt)}`,
  body: repo.excerpt || repo.description || copy.emptyReadme,
  tags: repo.topics,
  links: [
    { label: copy.viewGithub, href: repo.htmlUrl, kind: 'github' },
    ...(repo.homepage ? [{ label: copy.liveSite, href: repo.homepage, kind: 'demo' }] : []),
  ],
});

const RepoList = ({ language, setLanguage, showAll, setShowAll, setSelected }) => {
  const filtered = language === copy.allLabel ? ownRepos : ownRepos.filter((repo) => repo.language === language);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <>
      <div className="flex flex-wrap gap-6 py-8" role="group" aria-label={copy.filterLabel}>
        {languages.map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={language === lang}
            className={`text-sm tracking-widest uppercase transition-colors ${
              language === lang
                ? 'text-foreground underline decoration-accent underline-offset-8'
                : 'text-muted-foreground hover:text-accent'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <div className="space-y-0">
        {visible.map((repo, index) => (
          <Reveal
            key={repo.name}
            delay={index * 0.05}
            className="border-t border-border py-6 group hover:bg-secondary transition-colors px-4 -mx-4"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              <button
                type="button"
                onClick={() => setSelected(toModalItem(repo))}
                className="text-left"
              >
                <h3 className="text-lg md:text-xl text-foreground font-light break-all group-hover:text-accent transition-colors">
                  {repo.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 md:mt-2">
                  {repo.language ?? copy.noLanguage}
                  {' · '}
                  <time dateTime={repo.pushedAt} title={formatDate(repo.pushedAt)}>
                    {relativeTime(repo.pushedAt)}
                  </time>
                </p>
              </button>
              <div className="flex items-center gap-6 shrink-0 text-sm tracking-widest uppercase text-muted-foreground">
                <button
                  type="button"
                  onClick={() => setSelected(toModalItem(repo))}
                  className="hover:text-accent transition-colors"
                >
                  {copy.detailsLabel}
                </button>
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {copy.repoLabel}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-border" />
      </div>

      <div className="mt-8 flex flex-col items-start gap-3">
        {filtered.length > INITIAL_COUNT && (
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="text-sm tracking-widest uppercase text-foreground hover:text-accent transition-colors underline underline-offset-4"
          >
            {showAll ? copy.showFewer : copy.showAll.replace('{count}', String(filtered.length))}
          </button>
        )}
        <p className="text-xs text-muted-foreground">
          {copy.syncedLabel} {formatDate(github.syncedAt)} {copy.syncedFrom}{' '}
          <a
            href={github.user.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent"
          >
            github.com/{github.user.login}
          </a>
        </p>
      </div>
    </>
  );
};

const GitHubActivity = ({ drawer = false }) => {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState(copy.allLabel);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const listProps = { language, setLanguage, showAll, setShowAll, setSelected };

  return (
    <section id="github" className="section-padding-tight">
      <div className="container-max">
        {drawer && <h2 className="sr-only">{copy.title}</h2>}
        {drawer ? (
          <details
            className="github-drawer border border-border bg-card"
            open={open}
            onToggle={(event) => setOpen(event.currentTarget.open)}
          >
            <summary className="cursor-pointer list-none px-4 md:px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <span>
                <span className="block text-[11px] tracking-widest uppercase text-muted-foreground">{copy.label}</span>
                <span className="block mt-1 text-lg md:text-xl text-foreground font-light">{copy.title}</span>
                <span className="block mt-1 text-sm text-muted-foreground">{copy.subtitle}</span>
              </span>
              <span className="text-xs tracking-widest uppercase text-muted-foreground">
                {open ? copy.collapseLabel : copy.expandLabel}
              </span>
            </summary>
            <div className="px-4 md:px-6 pb-8 border-t border-border">
              <RepoList {...listProps} />
            </div>
          </details>
        ) : (
          <>
            <SectionHeader label={copy.label} title={copy.title} subtitle={copy.subtitle} />
            <RepoList {...listProps} />
          </>
        )}
      </div>

      <DetailModal item={selected} onClose={closeModal} />
    </section>
  );
};

export default GitHubActivity;
