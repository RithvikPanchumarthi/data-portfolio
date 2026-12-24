import React from 'react';
import { showcaseLabel } from './kit';

export default function EditionDirectory({ editions, onSwitchEdition, onBackToDefault }) {
  return (
    <main id="main-content" className="min-h-screen bg-zinc-100 text-zinc-900">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
          Twin Cities Fortune 500 recruiter showcases
        </p>
        <h1 className="mt-3 font-display text-5xl text-zinc-900 sm:text-7xl">
          Company editions
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          Each edition restyles Rithvik Panchumarthi&apos;s verified portfolio for a Minneapolis–St. Paul
          headquarters. Facts come only from this site&apos;s data module. None of these pages are official
          company sites, and none claim employment at the named firm.
        </p>
        <button
          type="button"
          onClick={onBackToDefault}
          className="mt-6 text-sm underline decoration-zinc-400 underline-offset-4 hover:decoration-zinc-900"
        >
          Return to the default portfolio
        </button>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {editions.map((edition) => (
            <li key={edition.slug}>
              <button
                type="button"
                onClick={() => onSwitchEdition(edition.slug)}
                className="flex h-full w-full flex-col items-start rounded-md border border-zinc-300 bg-white p-5 text-left shadow-sm transition hover:border-zinc-800"
                style={{ borderTopWidth: 6, borderTopColor: edition.accent }}
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  {edition.industry}
                </span>
                <span className="mt-2 text-xl font-semibold">{edition.name}</span>
                <span className="mt-1 text-xs text-zinc-500">{edition.hq}</span>
                <span className="mt-3 text-sm leading-relaxed text-zinc-700">{edition.tagline}</span>
                <span className="mt-4 text-[11px] text-zinc-500">{showcaseLabel(edition.name)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
