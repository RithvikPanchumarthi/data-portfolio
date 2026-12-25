import React, { useState } from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const facts = factsFromPortfolio(data);
  const curi = facts.curi;
  const ia = facts.education[0];
  const martian = facts.martian;
  const sections = [
    { id: 'mayo-abstract', label: 'Abstract' },
    { id: 'mayo-methods', label: 'Methods' },
    { id: 'mayo-review', label: 'Human review' },
    { id: 'edition-contact', label: 'Correspondence' },
  ];
  const [active, setActive] = useState(sections[0].id);

  return (
    <div className="mayo" style={{ background: meta.bg, color: meta.fg }}>
      <header className="mayo-masthead">
        <div className="mayo-masthead__row">
          <Wordmark letters="MC" label="Geometric Mayo Clinic wordmark" />
          <p className="mayo-kicker">{meta.hq} · {meta.industry}</p>
        </div>
        <p className="mayo-volume">Vol. 1 · Recruiter issue · Custom edition</p>
        <h1>Rithvik Panchumarthi</h1>
        <p className="mayo-sub">{facts.role} · {facts.location}</p>
        <RecruiterBanner company={meta.name} />
      </header>

      <div className="mayo-grid">
        <nav className="mayo-toc" aria-label="Journal contents">
          <p>Contents</p>
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <main id="main-content" className="mayo-body">
          <section id="mayo-abstract">
            <p className="mayo-kicker">Abstract</p>
            <h2>{meta.tagline}</h2>
            <p>
              {curi
                ? `${curi.role} at ${curi.company} (${curi.start} to Present, ${curi.location}). ${curi.highlights[0]}`
                : facts.aboutCurrent}
            </p>
            <p>
              {ia
                ? `${ia.degree}, ${ia.school} (${ia.start} to ${ia.end}).`
                : null}{' '}
              The degree supports a governance mindset for clinical data. It is not a Mayo Clinic
              credential and not a HIPAA certification.
            </p>
            <CertRow certs={facts.featuredCerts} />
          </section>

          <section id="mayo-methods" className="mayo-columns">
            <article>
              <h3>Databricks analytics (Curi)</h3>
              <ul>
                {(curi?.highlights || []).slice(0, 4).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="mayo-entities" aria-label="Silver entities">
                {facts.silverEntities.map((entity) => (
                  <span key={entity}>{entity}</span>
                ))}
              </div>
            </article>
            <article>
              <h3>Quality before gold</h3>
              <ul>
                {facts.qualityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
                {facts.rails.map((rail) => (
                  <li key={rail.label}>
                    {rail.label}: {rail.value}
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section id="mayo-review" className="mayo-review">
            <h3>Human-review gates</h3>
            <p>
              Clinical-research framing of verified checks. A human still reviews pull requests on
              Martian Dynamics. Demo orders are not production traction.
            </p>
            <ol>
              {facts.qualityGates.map((gate) => (
                <li key={gate.key}>
                  <strong>{gate.name}.</strong> {gate.description}
                </li>
              ))}
              {martian ? (
                <li>
                  <strong>Human merge gate.</strong> {stripEmDash(martian.architecture.controls[0].note)}.
                </li>
              ) : null}
            </ol>
          </section>

          <EditionContact facts={facts} />
        </main>
      </div>
    </div>
  );
}
