import React, { useMemo } from 'react';
import EditionChrome from '../EditionChrome.jsx';
import {
  featuredCertifications,
  jobsWithHighlights,
  jobPeriod,
  projectById,
  silverEntities,
  withoutEmDash,
} from '../facts.js';
import './edition.css';

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const martian = projectById(data, 9);
  const snowflake = projectById(data, 7);
  const certs = featuredCertifications(data);
  const jobs = jobsWithHighlights(data);
  const entities = silverEntities(data);

  const skus = [
    {
      sku: 'SKU 001',
      title: withoutEmDash(martian.title),
      stack: martian.technologies.join(', '),
      architecture: martian.architecture.flow.map((step) => step.label).join(' → '),
      qa: withoutEmDash(martian.architecture.controls.find((item) => item.label === 'QA window')?.note),
      domain: martian.architecture.controls.find((item) => item.label === 'Domain')?.note,
      link: martian.github,
    },
    {
      sku: 'SKU 002',
      title: 'Curi enterprise lakehouse',
      stack: data.pipelines.rails.map((rail) => `${rail.label}: ${rail.value}`).join(' · '),
      architecture: data.pipelines.stages.map((stage) => stage.name).join(' → '),
      qa: data.pipelines.stages.find((stage) => stage.key === 'quality')?.points.join(' '),
      domain: `Silver entities: ${entities.join(', ')}`,
    },
    {
      sku: 'SKU 003',
      title: withoutEmDash(snowflake.title),
      stack: snowflake.technologies.join(', '),
      architecture: snowflake.architecture.flow.map((step) => `${step.label}: ${step.note}`).join(' · '),
      qa: snowflake.architecture.controls.find((item) => item.label === 'Cost governance')?.note,
      domain: snowflake.architecture.controls.find((item) => item.label === 'Data masking')?.note,
      link: snowflake.github,
    },
  ];

  const stack = useMemo(() => {
    const values = new Set();
    data.projects.forEach((project) => {
      project.technologies.forEach((tech) => values.add(tech));
    });
    return [...values];
  }, [data.projects]);

  const rows = [
    { key: 'Stack', field: 'stack' },
    { key: 'Architecture', field: 'architecture' },
    { key: 'QA / controls', field: 'qa' },
    { key: 'Domain', field: 'domain' },
  ];

  return (
    <div className="bb-ed">
      <EditionChrome
        meta={meta}
        data={data}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      >
        <header className="bb-hero">
          <div className="bb-hero-inner">
            <p className="kicker">Tech Hub · Solutions Architect framing · {meta.hq}</p>
            <h1>Compare flagship data systems</h1>
            <p className="lead">
              {meta.recruiterPitch}
              {' '}
              Yellow tags are Microsoft credentials from the LinkedIn-backed profile, not prices.
            </p>
            <div className="bb-tags">
              {certs.map((cert) => (
                <span key={cert.name} className="bb-tag">{cert.name}</span>
              ))}
            </div>
          </div>
        </header>

        <section className="bb-compare" aria-label="Architecture spec sheets">
          <table className="bb-table">
            <thead>
              <tr>
                <th scope="col">Spec</th>
                {skus.map((sku) => (
                  <th key={sku.sku} scope="col">
                    <span className="sku">{sku.sku}</span>
                    {sku.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.key}</th>
                  {skus.map((sku) => (
                    <td key={sku.sku}>{sku[row.field]}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">Link</th>
                {skus.map((sku) => (
                  <td key={sku.sku}>
                    {sku.link ? (
                      <a href={sku.link} target="_blank" rel="noopener noreferrer">Open repo</a>
                    ) : (
                      'No public repo URL'
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </section>

        <section className="bb-hub">
          <article className="bb-panel">
            <h2>Solutions stack (from projects)</h2>
            <div className="bb-stack">
              {stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
          <article className="bb-panel">
            <h2>In-store specialist history</h2>
            <ul>
              {jobs.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  <strong>{job.role}</strong>
                  {' · '}
                  {job.company}
                  {' · '}
                  {jobPeriod(job, data.site.experience.presentLabel)}
                </li>
              ))}
            </ul>
          </article>
        </section>
      </EditionChrome>
    </div>
  );
}
