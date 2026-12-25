import React from 'react';
import { EditionContact, RecruiterBanner, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

export default function Edition({ data, meta }) {
  const facts = factsFromPortfolio(data);
  const martian = facts.martian;
  const curi = facts.curi;
  const jobs = facts.jobs;

  return (
    <div className="mdl" style={{ background: meta.bg, color: meta.fg }}>
      <main id="main-content" className="mdl-wrap">
        <RecruiterBanner company={meta.name} />
        <header className="mdl-head">
          <span className="ed-mark" aria-hidden="true" title="Custom stacked-crate mark">
            <i /><i /><i />
          </span>
          <div>
            <p className="mdl-kicker">Operations console · {meta.industry}</p>
            <h1>{facts.name} · {facts.role}</h1>
            <p>{meta.tagline} {facts.location}.</p>
          </div>
        </header>

        <section className="mdl-flow" aria-label="End-to-end operational path">
          <article>
            <h2>01 Operational app</h2>
            <p>
              FSB / Jade Kitchen domain. Companion storefront FSB-User: 19 merged PRs. This is the
              order-capture analog, a demo storefront, not a hospital inventory system.
            </p>
          </article>
          <article>
            <h2>02 Medallion warehouse</h2>
            <p>
              {curi
                ? curi.highlights[1]
                : 'Silver-layer Delta tables in a Databricks medallion architecture.'}{' '}
              Martian Dynamics Bronze and Silver run on PostgreSQL 17 / Supabase.
            </p>
          </article>
          <article>
            <h2>03 Demand forecasting</h2>
            <p>
              Gold is a DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer,
              and demand forecasting and churn models. Demo domain only; no revenue or production
              volume is claimed.
            </p>
          </article>
        </section>

        <div className="mdl-table-wrap">
          <table>
            <caption>Verified operational proof points (Martian Dynamics / FSB Jade Kitchen)</caption>
            <thead>
              <tr>
                <th scope="col">Lane</th>
                <th scope="col">System</th>
                <th scope="col">Verified fact</th>
                <th scope="col">Caveat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>App</td>
                <td>FSB-User</td>
                <td>19 merged PRs</td>
                <td>Companion storefront, not Medline software</td>
              </tr>
              <tr>
                <td>Engineering</td>
                <td>Data-Software</td>
                <td>177 PRs, 164 merged</td>
                <td>Companion repo counts</td>
              </tr>
              <tr>
                <td>Warehouse</td>
                <td>PostgreSQL 17 / Supabase</td>
                <td>Bronze and Silver layers</td>
                <td>Frontier I platform</td>
              </tr>
              <tr>
                <td>Gold / forecast</td>
                <td>DuckDB / MotherDuck</td>
                <td>Star schema, BI marts, demand forecasting and churn models</td>
                <td>No churn-model score published</td>
              </tr>
              <tr>
                <td>QA</td>
                <td>Product and QA checks</td>
                <td>46/46 passed on 653 demo orders over 90 days</td>
                <td>Demo window, not production traction</td>
              </tr>
              <tr>
                <td>Team</td>
                <td>Git-backed agents</td>
                <td>8-agent team; human merges PRs</td>
                <td>No public Martian Dynamics repo URL</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mdl-table-wrap">
          <table>
            <caption>Career lanes that map to distribution-scale data work</caption>
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Organization</th>
                <th scope="col">Dates</th>
                <th scope="col">What shipped</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={`${job.company}-${job.role}`}>
                  <td>{job.role}</td>
                  <td>{job.company}</td>
                  <td>
                    {job.start} to {job.end || 'Present'}
                  </td>
                  <td>{job.highlights[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {martian ? (
          <p>
            {stripEmDash(martian.architecture.controls[1].note)}. {stripEmDash(martian.architecture.controls[2].note)}.
          </p>
        ) : null}

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
