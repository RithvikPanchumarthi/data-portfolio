import React from 'react';
import { EDITION_DIRECTORY_SLUG } from './registry';

export default function EditionBar({
  editions,
  currentSlug,
  onBackToDefault,
  onSwitchEdition,
}) {
  const options = editions ?? [];

  return (
    <div className="edition-bar sticky top-0 z-[60] border-b border-black/20 bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4">
        <p className="mr-auto text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px]">
          Recruiter editions
        </p>
        <label className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
          <span className="sr-only">Switch company edition</span>
          <select
            className="min-w-0 w-full max-w-full flex-1 rounded-sm border border-zinc-600 bg-zinc-900 px-2 py-1.5 text-xs text-zinc-50 sm:min-w-[16rem]"
            value={currentSlug ?? ''}
            onChange={(event) => {
              const next = event.target.value;
              if (!next) onBackToDefault();
              else onSwitchEdition(next);
            }}
          >
            <option value="">Default portfolio</option>
            <option value={EDITION_DIRECTORY_SLUG}>All Minnesota editions</option>
            {options.map((edition) => (
              <option key={edition.slug} value={edition.slug}>
                {edition.name} ({edition.hq})
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="rounded-sm border border-zinc-500 px-2.5 py-1.5 text-[11px] uppercase tracking-widest text-zinc-100 hover:bg-zinc-800"
          onClick={onBackToDefault}
        >
          Default portfolio
        </button>
      </div>
    </div>
  );
}
