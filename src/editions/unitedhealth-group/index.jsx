import React from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio } from '../kit';
import './styles.css';

export default function Edition({ data, meta }) {
  const facts = factsFromPortfolio(data);
  const curi = facts.curi;
  const martian = facts.martian;
  const snowflake = facts.snowflake;
  const ia = facts.education[0];

  return (
    <div className="uhg" style={{ background: meta.bg, color: meta.fg }}>
      <div className="uhg-frame">
        <aside className="uhg-rail">
          <Wordmark letters="+" label="Geometric clinical mark" />
          <p className="uhg-kicker" style={{ color: '#9ec9ee' }}>{meta.hq}</p>
          <h1>Rithvik Panchumarthi</h1>
          <p>{facts.role}</p>
          <p>{facts.location}</p>
          <nav aria-label="Edition sections">
            <a href="#uhg-pillars">Pillars</a>
            <a href="#uhg-trust">Trust</a>
            <a href="#edition-contact">Contact</a>
          </nav>
        </aside>
        <main id="main-content" className="uhg-main">
          <RecruiterBanner company={meta.name} />
          <header className="uhg-hero">
            <p className="uhg-kicker">Clinical-scale data platform</p>
            <h2>{meta.tagline}</h2>
            <p>
              {curi
                ? `${curi.role} at ${curi.company} (${curi.start} to Present, ${curi.location}). ${curi.highlights[0]}`
                : facts.aboutCurrent}
            </p>
            <CertRow certs={facts.featuredCerts} />
          </header>

          <section id="uhg-trust" className="uhg-trust" aria-label="Trust metrics from verified work">
            <article>
              <strong>46/46</strong>
              <span>Product and QA checks on 653 demo orders over 90 days (Martian Dynamics demo window, not production traction).</span>
            </article>
            <article>
              <strong>4 gates</strong>
              <span>Primary-key uniqueness, NOT NULL, foreign-key orphan checks, and row-count reconciliation before gold.</span>
            </article>
            <article>
              <strong>7 entities</strong>
              <span>Silver Delta tables: {(facts.silverEntities || []).join(', ')}.</span>
            </article>
            <article>
              <strong>8 agents</strong>
              <span>Git-backed Martian Dynamics team with a human-in-the-loop merge gate.</span>
            </article>
          </section>

          <section id="uhg-pillars" className="uhg-pillars" aria-label="Optum-style pillars">
            <article>
              <h3>Data Platforms</h3>
              <ul>
                <li>
                  {curi
                    ? curi.highlights[0]
                    : 'Analytical platform on Databricks/AWS with Apache Spark and Airflow.'}
                </li>
                {facts.rails.map((rail) => (
                  <li key={rail.label}>
                    {rail.label}: {rail.value}
                  </li>
                ))}
                <li>
                  Featured credentials: {facts.featuredCerts.map((cert) => cert.name).join(', ')}.
                </li>
              </ul>
            </article>
            <article>
              <h3>Care Analytics</h3>
              <ul>
                <li>
                  Analytical platform on Databricks/AWS for Investment Management, Medical and Insurance
                  datasets (Curi).
                </li>
                <li>
                  10+ SQL conversion notebooks with DDL and INSERT pipelines populate silver-layer Delta
                  tables in a Databricks medallion architecture.
                </li>
                <li>
                  Anti-joins and ROW_NUMBER() partitioning prevent fan-out and duplicates in high-volume
                  insurance transformations.
                </li>
              </ul>
              <div className="uhg-entities" aria-label="Silver entities">
                {facts.silverEntities.map((entity) => (
                  <span key={entity}>{entity}</span>
                ))}
              </div>
            </article>
            <article>
              <h3>Governed AI</h3>
              <ul>
                {martian ? (
                  <>
                    <li>{martian.architecture.flow[0].note}.</li>
                    <li>{martian.architecture.controls[0].note}.</li>
                  </>
                ) : null}
                {snowflake ? (
                  <li>
                    Snowflake warehouse work includes RBAC, dynamic data masking, and tag-based
                    classification for PII (Tasty Bytes project, not a UnitedHealth system).
                  </li>
                ) : null}
              </ul>
            </article>
          </section>

          <aside className="uhg-hipaa">
            <strong>HIPAA-aware governance mindset. </strong>
            {ia
              ? `${ia.degree}, ${ia.school} (${ia.start} to ${ia.end}). `
              : null}
            This is not a HIPAA certification and not a claim of UnitedHealth or Curi program
            ownership. It is how uniqueness, orphan, and reconciliation checks, plus masking and RBAC
            practice, would be framed for regulated care data.
          </aside>

          <EditionContact facts={facts} />
        </main>
      </div>
    </div>
  );
}
