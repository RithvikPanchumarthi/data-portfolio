import React, { useMemo, useState } from 'react';
import './edition.css';

const TrackMark = () => (
  <svg className="cat__mark" viewBox="0 0 80 28" aria-hidden="true">
    <rect x="2" y="8" width="76" height="12" fill="none" stroke="#FFCD11" strokeWidth="2" />
    <circle cx="14" cy="14" r="6" fill="#FFCD11" />
    <circle cx="40" cy="14" r="6" fill="none" stroke="#FFCD11" strokeWidth="2" />
    <circle cx="66" cy="14" r="6" fill="#FFCD11" />
  </svg>
);

export default function CaterpillarEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const aarleo = data.profile.experience.find((job) => job.company === 'Aarleo technologies');
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const midtownEng = data.profile.experience.find(
    (job) => job.company === 'Midtown Consulting Group' && job.role === 'Data Engineer',
  );
  const snowflake = data.projects.find((project) => project.id === 7);
  const qa = martian.architecture.controls.find((item) => item.label === 'QA window');
  const featuredCerts = data.profile.certifications.filter((item) => item.featured);

  const strips = useMemo(
    () => [
      {
        id: 'tenure',
        code: 'SPEC-01',
        title: 'Production ETL / ELT on record',
        value: `${aarleo.start} to ${aarleo.end}, then ${midtownEng.start} to ${midtownEng.end}, then ${curi.start} to present`,
        body: `${aarleo.role} at ${aarleo.company}: ${aarleo.highlights.join(' ')} ${curi.role} at ${curi.company} from ${curi.start}.`,
      },
      {
        id: 'multicloud',
        code: 'SPEC-02',
        title: 'Multi-cloud platforms',
        value: data.profile.headline,
        body: `${midtownEng.highlights.join(' ')} Skills on record also include GCP (BigQuery, Cloud Storage) and AWS S3.`,
      },
      {
        id: 'lakehouse',
        code: 'SPEC-03',
        title: 'Curi lakehouse reliability',
        value: data.pipelines.context.summary,
        body: data.workbench.qualityGates.map((gate) => `${gate.name}: ${gate.description}`).join(' '),
      },
      {
        id: 'qa',
        code: 'SPEC-04',
        title: 'End-to-end QA validation',
        value: String(qa.note).replace(/\u2014/g, ', '),
        body: martian.architecture.controls.find((item) => item.label === 'Governance').note,
      },
      {
        id: 'warehouse',
        code: 'SPEC-05',
        title: 'Warehouse and cost controls',
        value: snowflake.title,
        body: snowflake.description,
      },
      {
        id: 'certs',
        code: 'SPEC-06',
        title: 'Featured certifications',
        value: featuredCerts.map((item) => item.name).join(', '),
        body: featuredCerts.map((item) => `${item.name}, ${item.issuer}`).join('. '),
      },
    ],
    [aarleo, curi, data, featuredCerts, martian, midtownEng, qa, snowflake],
  );

  const [openId, setOpenId] = useState('qa');
  const open = strips.find((item) => item.id === openId);

  return (
    <div className="cat">
      <main id="main-content">
        <header className="cat__hero">
          <div className="cat__hazard" aria-hidden="true" />
          <TrackMark />
          <p className="cat__kicker">
            Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
          </p>
          <p className="cat__meta">
            {meta.hq} · {meta.industry}
          </p>
          <h1>Heavy-Duty Pipeline Reliability Spec Sheet</h1>
          <p>
            Rugged telemetry for {data.site.header.name}. Open a spec strip for the verified
            evidence. Track mark is geometric, not a trademarked logo.
          </p>
        </header>

        <div className="cat__strips" role="list">
          {strips.map((item) => (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className={`cat__strip${openId === item.id ? ' is-on' : ''}`}
              aria-pressed={openId === item.id}
              onClick={() => setOpenId(item.id)}
            >
              <code>{item.code}</code>
              <strong>{item.title}</strong>
              <span>{item.value}</span>
            </button>
          ))}
        </div>

        <section className="cat__panel" aria-live="polite">
          <h2>
            {open.code} · {open.title}
          </h2>
          <p>{open.body}</p>
        </section>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by Caterpillar Inc. Geometric track mark only. 653 orders are a 90-day
          demo window, not production traction.
        </footer>
      </main>
    </div>
  );
}
