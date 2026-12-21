import React, { useCallback, useState } from 'react';
import github from '../data/github.json';
import { portfolioData } from '../data/portfolioData.js';
import { formatDate, relativeTime } from '../utils/format.js';
import SectionHeader from './SectionHeader';
import DetailModal from './DetailModal';
import Reveal from './Reveal';

const copy = portfolioData.site.github;
const INITIAL_COUNT = 6;
const ownRepos = github.repos.filter((repo) => !repo.fork);
const languages = [copy.allLanguages, ...new Set(ownRepos.map((repo) => repo.language).filter(Boolean))];

const toModalItem = (repo) => ({
  title: repo.name,
  subtitle: `${repo.language ?? copy.noLanguage} · ${copy.pushedPrefix} ${formatDate(repo.pushedAt)}`,
  body: repo.excerpt || repo.description || copy.noReadme,
  tags: repo.topics,
  links: [
    { label: copy.viewOnGitHub, href: repo.htmlUrl, kind: 'github' },
    ...(repo.homepage ? [{ label: copy.liveSite, href: repo.homepage, kind: 'demo' }] : []),
  ],
});

const GitHubActivity = () => {
  const [language, setLanguage] = useState(copy.allLanguages);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const filtered = language === copy.allLanguages ? ownRepos : ownRepos.filter((repo) => repo.language === language);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="github" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label={copy.label}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="flex flex-wrap gap-6 mb-16" role="group" aria-label={copy.filterAria}>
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
              className="border-t border-border py-6 md:py-8 group hover:bg-secondary transition-colors px-4 -mx-4"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                <button
                  type="button"
                  onClick={() => setSelected(toModalItem(repo))}
                  className="text-left"
                >
                  <h3 className="text-lg md:text-xl lg:text-2xl text-foreground font-light break-all group-hover:text-accent transition-colors">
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
                    {copy.repoLabel} ↗
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-border" />
        </div>

        <div className="mt-10 flex flex-col items-start gap-3">
          {filtered.length > INITIAL_COUNT && (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="text-sm tracking-widest uppercase text-foreground hover:text-accent transition-colors underline underline-offset-4"
            >
              {showAll ? copy.showFewer : copy.showAll.replace('{count}', filtered.length)}
            </button>
          )}
          <p className="text-xs text-muted-foreground">
            {copy.syncedPrefix} {formatDate(github.syncedAt)} {copy.syncedFrom}{' '}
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
      </div>

      <DetailModal item={selected} onClose={closeModal} />
    </section>
  );
};

export default GitHubActivity;
