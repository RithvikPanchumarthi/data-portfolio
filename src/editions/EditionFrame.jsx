import React from 'react';
import { showcaseLabel } from './data.js';
import './editions.css';

const EditionFrame = ({ meta, children }) => (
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
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>
    <main id="main-content">{children}</main>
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
