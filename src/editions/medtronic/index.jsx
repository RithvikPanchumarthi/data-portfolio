import React from 'react';
import { EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio } from '../kit';
import './styles.css';

const wavePoints = Array.from({ length: 20 }, (_, i) => {
  const x = i * 80;
  return `${x},40 ${x + 24},40 ${x + 32},16 ${x + 40},64 ${x + 48},40 ${x + 72},40`;
}).join(' ');

export default function Edition({ data, meta }) {
  const facts = factsFromPortfolio(data);
  const curi = facts.curi;
  const stages = facts.pipelines?.stages || [];

  return (
    <div className="mdt" style={{ background: meta.bg, color: meta.fg }}>
      <header className="mdt-hero">
        <RecruiterBanner company={meta.name} />
        <div className="mdt-brand">
          <Wordmark letters="∿" label="Custom telemetry mark" />
          <div>
            <p className="mdt-kicker">{meta.hq}</p>
            <h1>Engineering dossier · {facts.name}</h1>
          </div>
        </div>
        <p>{facts.role} · {facts.location}</p>
        <div className="mdt-tele" aria-hidden="true">
          <svg viewBox="0 0 1600 80" preserveAspectRatio="none">
            <polyline className="mdt-wave" points={wavePoints} />
          </svg>
        </div>
        <p className="mdt-tele-caption">
          Decorative telemetry strip. Quality labels below are the four verified silver-to-gold checks
          from the Curi Databricks medallion, not device waveforms.
        </p>
      </header>

      <div className="mdt-dossier">
        <nav className="mdt-index" aria-label="Dossier index">
          <p className="mdt-kicker">Contents</p>
          <ol>
            <li><a href="#mdt-spec">Spec</a></li>
            <li><a href="#mdt-path">Path</a></li>
            <li><a href="#mdt-qa">QA</a></li>
            <li><a href="#edition-contact">Contact</a></li>
          </ol>
        </nav>

        <main id="main-content" className="mdt-pages">
          <article className="mdt-page" id="mdt-spec">
            <header>01 Spec</header>
            <div className="mdt-body">
              <h2>Clinical precision, data-engineering analog</h2>
              <p>
                {curi
                  ? `${curi.role}, ${curi.company}, ${curi.start} to Present. ${curi.highlights[0]}`
                  : facts.aboutCurrent}
              </p>
              <p>
                This page is a recruiter dossier, not a Medtronic product file. Layout borrows the
                discipline of an engineering notebook: numbered sections, live check labels, and a
                read-only path from sources to gold.
              </p>
            </div>
          </article>

          <article className="mdt-page" id="mdt-path">
            <header>02 Path</header>
            <div className="mdt-body">
              <h2>Medallion pipeline path</h2>
              <ul>
                {stages.map((stage) => (
                  <li key={stage.key}>
                    <strong>{stage.name}. </strong>
                    {stage.summary} {stage.points?.[0] || ''}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="mdt-page" id="mdt-qa">
            <header>03 QA</header>
            <div className="mdt-body">
              <h2>Real-time quality validation</h2>
              <p>
                Gates that apply before gold-layer pipelines. Labels are the verified Curi checks.
                Martian Dynamics adds QA validation reports that include failed_layer, plus a human
                merge gate.
              </p>
              <div className="mdt-gates">
                {facts.qualityGates.map((gate) => (
                  <article key={gate.key}>
                    <strong>{gate.name}</strong>
                    <p>{gate.description}</p>
                  </article>
                ))}
              </div>
              <div className="mdt-live" aria-label="Live check legend">
                {facts.qualityGates.map((gate) => (
                  <span key={gate.key}>LIVE · {gate.key}</span>
                ))}
                <span>DEMO · 46/46 on 653 orders / 90 days</span>
              </div>
            </div>
          </article>

          <EditionContact facts={facts} />
        </main>
      </div>
    </div>
  );
}
