import React, { useState } from 'react';
import ViewToggle from './ViewToggle';
import { portfolioData } from '../data/portfolioData.js';

const { site } = portfolioData;
const copy = site.header;
const resume = site.hero.resume;

const WorkbenchHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="workbench-header">
      <div className="workbench-header-inner">
        <div className="flex items-center gap-3 min-w-0">
          <a href="#workbench" className="workbench-brand min-w-0">
            <h1 className="text-sm md:text-base font-medium text-foreground tracking-tight">
              {copy.name}
            </h1>
            <p className="text-[11px] md:text-xs text-muted-foreground tracking-widest uppercase leading-snug">
              {copy.role}
            </p>
          </a>
          <ViewToggle />
        </div>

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

        <div className="flex items-center gap-3 md:gap-4 shrink-0">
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
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="hidden sm:inline text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="lg:hidden text-xs tracking-widest uppercase text-muted-foreground"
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
          className="lg:hidden border-t border-border px-4 py-3 flex flex-wrap gap-x-5 gap-y-2"
          aria-label={copy.navLabel}
        >
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          {copy.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="sm:hidden text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default WorkbenchHeader;
