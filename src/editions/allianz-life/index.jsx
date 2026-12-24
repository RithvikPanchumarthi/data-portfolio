import React, { useId, useState } from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import './edition.css';

const VIEWS = [
  { id: 'assurance', label: 'Information Assurance' },
  { id: 'certs', label: 'Microsoft certifications' },
  { id: 'bi', label: 'BI modeling' },
  { id: 'hitl', label: 'Human-in-the-loop' },
];

const Mark = () => (
  <svg className="allianz__mark" viewBox="0 0 48 48" aria-hidden="true">
    <polygon points="24,4 44,40 4,40" fill="none" stroke="#003781" strokeWidth="3" />
    <circle cx="24" cy="28" r="4" fill="#003781" />
  </svg>
);

export default function AllianzLifeEdition({ meta }) {
  const [view, setView] = useState('certs');
  const baseId = useId();
  const ms = portfolioData.profile.education[0];
  const certs = portfolioData.profile.certifications.filter((item) => item.featured);
  const midtownDa = portfolioData.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Analyst',
  );
  const aarleo = portfolioData.profile.experience.find((job) => job.company === 'Aarleo technologies');
  const gra = portfolioData.profile.experience.find((job) => job.company === 'St. Cloud State University');
  const martian = portfolioData.projects.find((project) => project.id === 9);
  const curi = portfolioData.profile.experience.find((job) => job.company === 'Curi');
  const tableau = portfolioData.projects.find((project) => project.id === 4);
  const powerbi = portfolioData.projects.find((project) => project.id === 6);

  const onKey = (event) => {
    const index = VIEWS.findIndex((item) => item.id === view);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setView(VIEWS[(index + 1) % VIEWS.length].id);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setView(VIEWS[(index - 1 + VIEWS.length) % VIEWS.length].id);
    }
  };

  return (
    <div className="allianz">
      <main id="main-content">
        <Mark />
        <p className="allianz__kicker">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <h1>Enterprise data governance and actuarial readiness portal</h1>
        <p>
          Golden Valley financial-services framing. Structured cards for verified education,
          Microsoft data certifications, BI modeling, and human-in-the-loop warehouse controls.
          No invented risk scores, loss ratios, or actuarial exam numbers.
        </p>

        <div role="tablist" aria-label="Actuarial readiness views" onKeyDown={onKey}>
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-${item.id}`}
              aria-selected={view === item.id}
              aria-controls={`${baseId}-panel`}
              tabIndex={view === item.id ? 0 : -1}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${view}`}>
          <div className="allianz__cards">
            {view === 'assurance' && (
              <>
                <article className="allianz__card">
                  <h2>Graduate credential</h2>
                  <p>
                    {ms.degree}. {ms.school}, {ms.start} to {ms.end}.
                  </p>
                </article>
                <article className="allianz__card">
                  <h2>Minnesota research seat</h2>
                  <p>
                    {gra.role}, {gra.company} ({gra.start} to {gra.end}, {gra.location}). {gra.highlights.join(' ')}
                  </p>
                </article>
                <article className="allianz__card">
                  <h2>Insurance datasets on the job</h2>
                  <p>
                    {curi.role} at {curi.company}: {portfolioData.pipelines.context.summary}
                  </p>
                </article>
              </>
            )}
            {view === 'certs' &&
              certs.map((cert) => (
                <article className="allianz__card" key={cert.name}>
                  <h2>{cert.name}</h2>
                  <p>Issuer: {cert.issuer}. Featured on the verified profile.</p>
                </article>
              ))}
            {view === 'bi' && (
              <>
                <article className="allianz__card">
                  <h2>Leadership KPI models</h2>
                  <p>{midtownDa.highlights[0]} {midtownDa.highlights[1]}</p>
                </article>
                <article className="allianz__card">
                  <h2>Tableau campaign analytics</h2>
                  <p>{tableau.title}. {tableau.technologies.join(', ')}.</p>
                </article>
                <article className="allianz__card">
                  <h2>Power BI</h2>
                  <p>
                    {powerbi.title}. Also: {aarleo.highlights[3]}
                  </p>
                </article>
              </>
            )}
            {view === 'hitl' && (
              <>
                <article className="allianz__card">
                  <h2>Human merge gate</h2>
                  <p>{martian.architecture.controls[0].note}</p>
                </article>
                <article className="allianz__card">
                  <h2>QA window</h2>
                  <p>{martian.architecture.controls[2].note.replace(/\u2014/g, ', ')}</p>
                </article>
                <article className="allianz__card">
                  <h2>Medallion schema</h2>
                  <p>
                    Bronze and Silver on PostgreSQL 17 / Supabase. Gold on DuckDB / MotherDuck
                    star schema for BI marts and a KPI semantic layer.
                  </p>
                </article>
              </>
            )}
          </div>
        </div>
        <footer>
          Unofficial custom portfolio homage created for recruiters. Triangle mark is geometric, not
          a trademark. Not affiliated with, employed by, or endorsed by Allianz Life Insurance
          Company of North America or Allianz SE.
        </footer>
      </main>
    </div>
  );
}
