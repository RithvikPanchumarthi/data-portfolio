import React, { useState } from 'react';
import EditionSwitcherBar from '../EditionSwitcherBar.jsx';
import {
  affiliationNote,
  featuredCerts,
  formatPeriod,
  showcaseLabel,
  snowflakeProject,
  visibleJobs,
} from '../fromPortfolio.js';
import './edition.css';

export default function MicrosoftEdition({ data, meta }) {
  const certs = featuredCerts(data);
  const jobs = visibleJobs(data);
  const midtownEngineer = jobs.find((job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Engineer');
  const midtownAnalyst = jobs.find((job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Analyst');
  const curi = jobs.find((job) => job.company === 'Curi');
  const snowflake = snowflakeProject(data);

  const blades = [
    {
      id: 'migration',
      label: 'Cloud Migration',
      title: 'Azure pipelines, Midtown Consulting Group',
      intro: midtownEngineer
        ? `${midtownEngineer.role}, ${formatPeriod(midtownEngineer.start, midtownEngineer.end)}.`
        : '',
      points: midtownEngineer?.highlights ?? [],
    },
    {
      id: 'lakehouse',
      label: 'Lakehouse Analytics',
      title: data.pipelines.context.role,
      intro: data.pipelines.context.summary,
      points: curi?.highlights ?? [],
    },
    {
      id: 'governance',
      label: 'Governance',
      title: 'Purview, masking, and RBAC',
      intro: midtownAnalyst?.highlights?.[1] ?? '',
      points: [
        ...(midtownAnalyst?.highlights ?? []),
        ...(snowflake?.architecture?.controls ?? []).map((row) => `${row.label}: ${row.note}`),
      ],
    },
  ];

  const [bladeId, setBladeId] = useState(blades[0].id);
  const blade = blades.find((item) => item.id === bladeId) ?? blades[0];

  return (
    <div className="msft">
      <EditionSwitcherBar currentSlug={meta.slug} companyName={meta.name} />
      <main id="main-content" className="msft-wrap">
        <svg className="msft-fluent" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="2" y="10" width="28" height="8" fill="#0078D4" />
          <rect x="18" y="22" width="28" height="8" fill="#117865" />
          <rect x="2" y="34" width="20" height="4" fill="#201F1E" />
        </svg>
        <p className="msft-kicker">{showcaseLabel(meta.name)}</p>
        <h1>Azure & Microsoft Fabric Capability Hub</h1>
        <p className="msft-lead">
          {data.profile.headline}. Featured Microsoft certifications from the LinkedIn export
          plus owner-verified Microsoft DP-600, with Azure workload blades drawn only from
          verified roles.
        </p>

        <section className="msft-certs" aria-label="Featured Microsoft certifications">
          {certs.map((cert) => (
            <article
              key={cert.name}
              className="msft-cert"
              data-tone={cert.name.includes('DP-600') ? 'fabric' : 'azure'}
            >
              <h2>{cert.name}</h2>
              <p>{cert.issuer}</p>
            </article>
          ))}
        </section>

        <section className="msft-blades" aria-label="Workload blades">
          <nav className="msft-nav">
            <h2>Workloads</h2>
            {blades.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === bladeId ? 'is-on' : ''}
                aria-current={item.id === bladeId ? 'true' : undefined}
                onClick={() => setBladeId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="msft-panel">
            <h2>{blade.title}</h2>
            <p>{blade.intro}</p>
            <ul>
              {blade.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="msft-edu" aria-label="Education">
          {data.profile.education.map((item) => (
            <article key={item.school}>
              <h2>{item.school}</h2>
              <p>{item.degree}</p>
              <p>{formatPeriod(item.start, item.end)}</p>
            </article>
          ))}
        </section>

        <footer className="ed-foot">
          <p className="ed-note">{affiliationNote(meta.name)}</p>
        </footer>
      </main>
    </div>
  );
}
