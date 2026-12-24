import React from 'react';
import EditionBar from './EditionBar';

const EditionDirectory = ({
  editions,
  onBackToDefault,
  onSwitchEdition,
  unknownSlug = null,
}) => (
  <div
    className="edition-root"
    style={{
      '--ed-accent': '#c9a227',
      '--ed-bg': '#f4efe4',
      '--ed-fg': '#1c1916',
    }}
  >
    <a href="#edition-directory" className="skip-link">
      Skip to editions
    </a>
    <EditionBar
      directory
      editions={editions}
      onBackToDefault={onBackToDefault}
      onSwitchEdition={onSwitchEdition}
    />
    <main id="edition-directory" className="px-4 md:px-8 lg:px-12 py-12 md:py-20">
      <p className="edition-disclaimer mb-4">Minnesota recruiter showcases</p>
      <h1 className="font-display text-5xl md:text-7xl tracking-tight mb-6">
        Company editions
      </h1>
      <p className="max-w-2xl text-base md:text-lg mb-4 leading-relaxed">
        Unofficial custom recruiter editions of Rithvik Panchumarthi&apos;s data
        engineering portfolio. Each page remaps verified work from this site. None
        of these companies employed Rithvik, and none of these pages use official
        trademarks or logos.
      </p>
      {unknownSlug && (
        <p role="status" className="mb-8 text-sm">
          No edition named {unknownSlug}. Choose one below, or return to the default
          portfolio.
        </p>
      )}
      <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-10">
        {editions.map((item) => (
          <li key={item.slug}>
            <button
              type="button"
              onClick={() => onSwitchEdition(item.slug)}
              className="w-full h-full text-left p-5 md:p-6 border border-current/20 hover:border-current transition-colors"
              style={{ borderColor: item.accent, background: item.bg, color: item.fg }}
            >
              <p className="text-xs tracking-widest uppercase opacity-70 mb-2">{item.hq}</p>
              <h2 className="text-2xl mb-2">{item.name}</h2>
              <p className="text-sm opacity-80 mb-4">{item.industry}</p>
              <p className="text-sm leading-relaxed">{item.tagline}</p>
            </button>
          </li>
        ))}
      </ul>
    </main>
  </div>
);

export default EditionDirectory;
