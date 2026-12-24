import React from 'react';
import EditionBar, { showcaseLabel } from './EditionBar';
import './editions.css';

const EditionFrame = ({
  meta,
  editions,
  onBackToDefault,
  onSwitchEdition,
  children,
}) => (
  <div
    className="edition-root"
    data-edition={meta.slug}
    data-layout={meta.layoutStyle}
    style={{
      '--ed-accent': meta.accent,
      '--ed-bg': meta.bg,
      '--ed-fg': meta.fg,
    }}
  >
    <a href="#edition-main" className="skip-link">
      Skip to content
    </a>
    <EditionBar
      meta={meta}
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    />
    <main id="edition-main">{children}</main>
    <footer className="px-4 md:px-8 lg:px-12 py-8 border-t border-current/20 text-xs leading-relaxed opacity-80">
      <p>{showcaseLabel(meta)}</p>
      <p className="mt-2">
        Unofficial recruiter showcase. Rithvik Panchumarthi is not employed by {meta.name}.
        Wordmarks and geometric marks on this page are original. They are not {meta.name} trademarks
        or official brand assets. All metrics and roles come from the verified portfolio data
        module. No invented revenue, churn scores, or employment history.
      </p>
    </footer>
  </div>
);

export default EditionFrame;
