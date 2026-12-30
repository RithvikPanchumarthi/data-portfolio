import React, { useState } from 'react';
import { useViewMode } from '../hooks/useViewMode';
import ViewToggle from './ViewToggle';
import EditionsEntryButton from '../editions/EditionsEntryButton.jsx';
import { portfolioData } from '../data/portfolioData.js';

const { site } = portfolioData;
const copy = site.header;
const resume = site.hero.resume;
const { first, last } = site.eliasHero.name;

const WorkbenchNavigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="workbench-header-links flex items-center justify-between flex-wrap gap-x-4">
        <nav className="hidden lg:flex items-center gap-6" aria-label={copy.navLabel}>
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center flex-wrap gap-x-3 md:gap-x-4 sm:ml-auto">
          <a
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest uppercase text-foreground hover:text-accent underline underline-offset-4"
          >
            {resume.label}
          </a>
          {copy.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer me' }
                : {})}
              className="hidden sm:inline text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="lg:hidden inline-flex min-h-11 items-center px-2 text-xs tracking-widest uppercase text-muted-foreground"
            aria-expanded={open}
            aria-controls="workbench-mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? copy.menuClose : copy.menuOpen}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="workbench-mobile-nav"
          className="col-span-full lg:hidden border-t border-border py-1 flex flex-wrap gap-x-1"
          aria-label={copy.navLabel}
        >
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center px-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
};

const PortfolioHeader = () => {
  const { mode } = useViewMode();
  const isWorkbench = mode === 'workbench';

  return (
    <header className={`portfolio-header ${isWorkbench ? 'workbench-header' : 'editorial-chrome'}`}>
      <div className="portfolio-header-inner">
        {isWorkbench ? (
          <a href="#workbench" className="portfolio-header-brand">
            <h1 className="text-sm md:text-base font-medium text-foreground tracking-tight">
              {copy.name}
            </h1>
            <p className="text-[11px] md:text-xs text-muted-foreground tracking-widest uppercase">
              {copy.role}
            </p>
          </a>
        ) : (
          <a href="#top" className="portfolio-header-brand editorial-chrome-brand">
            <span>{first}</span>{' '}{last}
          </a>
        )}
        <div className="portfolio-header-editions">
          <EditionsEntryButton short />
        </div>
        <ViewToggle />
        {isWorkbench && <WorkbenchNavigation />}
      </div>
    </header>
  );
};

export default PortfolioHeader;
