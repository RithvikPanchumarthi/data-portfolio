import React, { useMemo, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const sections = [
  { id: 'reliability', label: '01 Reliability' },
  { id: 'stewardship', label: '02 Data stewardship' },
  { id: 'assurance', label: '03 Information assurance' },
  { id: 'gates', label: '04 QA validation gates' },
];

const Mark = () => (
  <svg className="cvs__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="4" y="8" width="40" height="32" rx="2" fill="#fff" stroke="#cc0000" strokeWidth="3" />
    <path d="M24 14v20M14 24h20" stroke="#cc0000" strokeWidth="4" />
  </svg>
);

export default function CvsHealthEdition({ meta }) {
  const [active, setActive] = useState('reliability');
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const education = portfolioData.profile.education[0];
  const certs = portfolioData.profile.certifications.filter((item) => item.featured);
  const gates = portfolioData.workbench.qualityGates;
  const silver = portfolioData.pipelines.stages.find((stage) => stage.key === 'silver');

  const body = useMemo(() => {
    if (active === 'stewardship') {
      return (
        <>
          <h2>Healthcare data stewardship at Curi</h2>
          <p>
            {curi.role}, {curi.company} ({curi.start} to present, {curi.location}).{' '}
            {portfolioData.pipelines.context.summary}
          </p>
          <p>{silver.points[0]}</p>
          <div className="cvs__cards">
            {silver.entities.map((entity) => (
              <div className="cvs__card" key={entity}>
                <strong>Silver entity</strong>
                {entity}
              </div>
            ))}
          </div>
        </>
      );
    }
    if (active === 'assurance') {
      return (
        <>
          <h2>Information Assurance education</h2>
          <p>
            {education.degree} at {education.school} ({education.start} to {education.end}).
          </p>
          <div className="cvs__cards">
            {certs.map((cert) => (
              <div className="cvs__card" key={cert.name}>
                <strong>{cert.issuer}</strong>
                {cert.name}
              </div>
            ))}
          </div>
        </>
      );
    }
    if (active === 'gates') {
      return (
        <>
          <h2>Automated QA validation gates</h2>
          <p>{portfolioData.pipelines.stages.find((stage) => stage.key === 'quality').summary}</p>
          <div className="cvs__cards">
            {gates.map((gate) => (
              <div className="cvs__card" key={gate.key}>
                <strong>{gate.name}</strong>
                {gate.description}
              </div>
            ))}
          </div>
        </>
      );
    }
    return (
      <>
        <h2>Care-scale reliability brief</h2>
        <p>
          {portfolioData.site.header.name} is a {portfolioData.site.header.role} building
          analytical platforms that only promote silver insurance entities after explicit checks.
        </p>
        <ul>
          {curi.highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </>
    );
  }, [active, certs, curi, education, gates, silver]);

  return (
    <div className="cvs">
      <main id="main-content">
        <header className="cvs__mast">
          <Mark />
          <p className="cvs__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <h1>Care-Scale Data Platform Brief</h1>
          <p>{meta.tagline} Woonsocket-inspired clinical white, crimson, and slate. Geometric plus mark only.</p>
        </header>
        <div className="cvs__grid">
          <nav aria-label="Brief sections">
            <p>Brief index</p>
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                aria-current={active === section.id}
                onClick={() => setActive(section.id)}
              >
                {section.label}
              </button>
            ))}
          </nav>
          <article>{body}</article>
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by CVS Health. Facts are taken from the public portfolio data module only.
        </footer>
      </main>
    </div>
  );
}
