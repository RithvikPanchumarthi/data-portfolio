import React from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { featuredCerts, interpolate, otherCerts, plainText, projectById } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import './best-buy.css';

const copy = portfolioData.site.editions;

const BestBuyEdition = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const martian = projectById(data, 9);
  const snowflake = projectById(data, 7);
  const pipeline = data.pipelines;
  const featured = featuredCerts(data);
  const more = otherCerts(data);
  const skills = data.site.about.skills.map((skill) => skill.name);

  const specRows = (project) => [
    { label: 'Product', value: plainText(project.title) },
    { label: 'Architecture', value: project.architecture.flow.map((step) => step.label).join(' / ') },
    { label: 'Controls', value: project.architecture.controls.map((step) => step.label).join(', ') },
    { label: 'Stack', value: project.technologies.join(', ') },
  ];

  return (
    <div className="ed-bb">
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      />
      <main id="main-content">
        <section className="bb-hero">
          <p>{interpolate(copy.disclaimer, { company: meta.name })}</p>
          <h1>Solutions Architect Tech Hub</h1>
          <p>
            Richfield / Minneapolis framing for a Minneapolis engineer. Compare architecture
            spec sheets the way a retail tech bay compares SKUs, using only verified portfolio facts.
            {` `}{interpolate(copy.unofficial, { company: meta.name })}
          </p>
          <div className="bb-tags">
            {featured.map((cert) => (
              <span className="bb-tag" key={cert.name}>{cert.name}</span>
            ))}
            <span className="bb-tag">{data.site.hero.location}</span>
          </div>
        </section>

        <section className="bb-compare">
          <h2>Side-by-side architecture spec sheets</h2>
        </section>

        <section className="bb-sheets">
          <article className="bb-sheet">
            <h2>Flagship: multi-agent platform</h2>
            {specRows(martian).map((row) => (
              <div className="bb-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <p>{plainText(martian.description)}</p>
            <p>{data.site.martian.privateNote}</p>
          </article>
          <article className="bb-sheet">
            <h2>Enterprise lakehouse</h2>
            {specRows(snowflake).map((row) => (
              <div className="bb-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <p>{plainText(snowflake.description)}</p>
          </article>
        </section>

        <section className="bb-sheets">
          <article className="bb-sheet">
            <h2>Curi medallion (in-store analog: live platform)</h2>
            <div className="bb-row">
              <dt>Role</dt>
              <dd>{pipeline.context.role}</dd>
            </div>
            <div className="bb-row">
              <dt>Summary</dt>
              <dd>{pipeline.context.summary}</dd>
            </div>
            {pipeline.rails.map((rail) => (
              <div className="bb-row" key={rail.label}>
                <dt>{rail.label}</dt>
                <dd>{rail.value}</dd>
              </div>
            ))}
            {pipeline.stages.find((stage) => stage.key === 'quality')?.points.map((point) => (
              <div className="bb-row" key={point}>
                <dt>QA</dt>
                <dd>{point}</dd>
              </div>
            ))}
          </article>
          <article className="bb-sheet">
            <h2>Verified certifications</h2>
            <div className="bb-certs">
              {[...featured, ...more].map((cert) => (
                <div className="bb-cert" key={cert.name}>
                  <strong>{cert.name}</strong>
                  {cert.issuer ? <span>{cert.issuer}</span> : null}
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="bb-skills" aria-label="Stack badges">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </section>
        <EditionContact />
      </main>
    </div>
  );
};

export default BestBuyEdition;
