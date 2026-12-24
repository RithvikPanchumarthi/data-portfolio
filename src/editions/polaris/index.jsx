import React, { useState } from 'react';
import { CertRow, EditionContact, RecruiterBanner, Wordmark, factsFromPortfolio, stripEmDash } from '../kit';
import './styles.css';

export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  const facts = factsFromPortfolio(data);
  const martian = facts.martian;
  const rows = [
    {
      id: 'team',
      spec: 'Crew',
      value: '8-agent Git-backed team',
      detail: martian ? stripEmDash(martian.architecture.flow[0].note) : '',
    },
    {
      id: 'bronze',
      spec: 'Bronze / Silver chassis',
      value: 'PostgreSQL 17 / Supabase',
      detail: martian ? stripEmDash(martian.architecture.flow[1].note) : '',
    },
    {
      id: 'gold',
      spec: 'Gold drivetrain',
      value: 'DuckDB / MotherDuck',
      detail: martian ? stripEmDash(martian.architecture.flow[3].note) : '',
    },
    {
      id: 'lakehouse',
      spec: 'Lakehouse',
      value: 'Databricks / AWS',
      detail: facts.pipelines?.context?.summary || '',
    },
    {
      id: 'forecast',
      spec: 'Demand signal',
      value: 'Forecasting + KPI layer',
      detail: 'Gold star schema powers BI marts, a KPI semantic layer, and demand forecasting and churn models. No invented churn score.',
    },
    {
      id: 'qa',
      spec: 'Trail QA',
      value: '46/46 on 653 demo orders',
      detail: martian ? stripEmDash(martian.architecture.controls[2].note) : '',
    },
  ];
  const [open, setOpen] = useState('forecast');
  const selected = rows.find((row) => row.id === open) || rows[0];

  return (
    <div className="polaris" style={{ background: meta.bg, color: meta.fg }}>
      <header className="polaris-hero">
        <div className="polaris-brand">
          <Wordmark letters="P" label="Geometric Polaris mark" />
          <p className="polaris-kicker">{meta.hq} · {meta.industry}</p>
        </div>
        <h1>
          <span>Rithvik</span>
          <span>Panchumarthi</span>
        </h1>
        <p className="polaris-lede">{meta.tagline}</p>
        <RecruiterBanner company={meta.name} />
      </header>

      <main id="main-content" className="polaris-main">
        <section className="polaris-sheet" aria-labelledby="polaris-spec-title">
          <div className="polaris-sheet__head">
            <h2 id="polaris-spec-title">Performance spec sheet</h2>
            <p>Verified facts only. Mapped to connected-vehicle telemetry language. Not Polaris product data.</p>
          </div>
          <table>
            <caption className="sr-only">Verified engineering specifications</caption>
            <thead>
              <tr>
                <th scope="col">Spec</th>
                <th scope="col">Rating</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    <button
                      type="button"
                      className={open === row.id ? 'is-on' : undefined}
                      onClick={() => setOpen(row.id)}
                      aria-pressed={open === row.id}
                    >
                      {row.spec}
                    </button>
                  </th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <aside className="polaris-callout">
            <p className="polaris-kicker">Selected spec</p>
            <h3>{selected.spec}</h3>
            <p>{selected.detail}</p>
          </aside>
        </section>

        <section className="polaris-split">
          <article>
            <h3>Manufacturing analytics (Curi lakehouse)</h3>
            <p>{facts.aboutCurrent}</p>
            <ul>
              {facts.rails.map((rail) => (
                <li key={rail.label}>
                  {rail.label}: {rail.value}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Rugged telemetry (Martian Dynamics)</h3>
            <p>
              Domain is FSB / Jade Kitchen, with companion storefront FSB-User (19 merged PRs) and
              Data-Software (177 PRs, 164 merged).
            </p>
            <p>{martian ? stripEmDash(martian.architecture.controls[0].note) : ''}</p>
            <CertRow certs={facts.featuredCerts} />
          </article>
        </section>

        <EditionContact facts={facts} />
      </main>
    </div>
  );
}
