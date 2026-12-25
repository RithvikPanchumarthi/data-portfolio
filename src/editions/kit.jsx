import React from 'react';
import {
  affiliationNote,
  featuredCerts,
  featuredProjects,
  formatPeriod,
  martianProject,
  showcaseLabel,
  visibleJobs,
} from './data.js';
import { factsFromPortfolio, stripEmDash } from './fromPortfolio.js';
import './kit.css';

export {
  affiliationNote,
  factsFromPortfolio,
  featuredCerts,
  featuredProjects,
  formatPeriod,
  martianProject,
  showcaseLabel,
  stripEmDash,
  visibleJobs,
};

export function RecruiterBanner({ company }) {
  return (
    <p className="ed-banner">
      Custom Recruiter Edition · Rithvik Panchumarthi × {company}. Independent portfolio
      showcase. Not affiliated with, employed by, or endorsed by {company}.
    </p>
  );
}

export function Wordmark({ letters, label }) {
  return (
    <span className="ed-mark" aria-hidden="true" title={label}>
      {letters}
    </span>
  );
}

export function EditionContact({ facts }) {
  if (!facts?.links) return null;
  const { links, resume } = facts;
  return (
    <section className="ed-contact" aria-labelledby="edition-contact">
      <h2 id="edition-contact">Contact</h2>
      <p>Minneapolis-based Senior Data Engineer. Open to relocation.</p>
      <ul>
        <li>
          <a href={links.mailto}>{links.email}</a>
        </li>
        <li>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
        {resume ? (
          <li>
            <a href={resume.href} target="_blank" rel="noreferrer">
              {resume.label}
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

export function CertRow({ certs }) {
  if (!certs?.length) return null;
  return (
    <ul className="ed-certs">
      {certs.map((cert) => (
        <li key={cert.name}>{cert.name}</li>
      ))}
    </ul>
  );
}
