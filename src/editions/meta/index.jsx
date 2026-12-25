import React, { useMemo, useState } from 'react';
import './edition.css';

const TAGS = ['All', 'Orchestration', 'Lakehouse', 'Semantic'];

const Mark = () => (
  <svg className="mt__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="8" fill="#0668E1" />
    <path d="M10 30c4-10 8-14 10-14 3 0 4 8 7 8s4-12 8-12c3 0 3 6 3 10" fill="none" stroke="#fff" strokeWidth="3" />
  </svg>
);

export default function MetaEdition({ data, meta }) {
  const martian = data.projects.find((project) => project.id === 9);
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const snowflake = data.projects.find((project) => project.id === 7);
  const posts = useMemo(
    () => [
      {
        id: 'orch',
        tag: 'Orchestration',
        impact: 'System impact: stacked PRs, lane_check, human merge',
        title: 'Martian Dynamics 8-agent orchestration',
        body: martian.description.replace(/\u2014/g, ', '),
      },
      {
        id: 'lake',
        tag: 'Lakehouse',
        impact: 'System impact: medallion quality before gold',
        title: 'Curi Databricks medallion',
        body: `${data.pipelines.context.summary} ${curi.highlights[1]} ${curi.highlights[2]}`,
      },
      {
        id: 'sem',
        tag: 'Semantic',
        impact: 'System impact: Gold marts plus KPI layer',
        title: 'BI semantic layer on Gold',
        body: martian.architecture.flow.find((item) => item.label === 'GOLD').note,
      },
      {
        id: 'gov',
        tag: 'Orchestration',
        impact: 'System impact: Git-backed envelopes',
        title: 'Governance on the agent loop',
        body: martian.architecture.controls.find((item) => item.label === 'Governance').note,
      },
      {
        id: 'wh',
        tag: 'Semantic',
        impact: 'System impact: warehouse RBAC and masking',
        title: snowflake.title,
        body: snowflake.description,
      },
    ],
    [curi, data.pipelines.context.summary, martian, snowflake]
  );
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? posts : posts.filter((post) => post.tag === filter);

  return (
    <div className="mt">
      <main id="main-content">
      <header className="mt__blog">
        <Mark />
        <p className="mt__kicker">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <h1>Engineering-at-Scale Feed &amp; Architecture Cards</h1>
        <p>
          Filterable case studies from verified work only. {data.site.header.role} in the{' '}
          {data.profile.location}.
        </p>
      </header>

      <div className="mt__filters" role="toolbar" aria-label="Case study filters">
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className={filter === tag ? 'is-on' : ''}
            aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <p className="mt__count" role="status">
        {visible.length} {visible.length === 1 ? 'post' : 'posts'}
      </p>

      <ul className="mt__feed">
        {visible.map((post) => (
          <li key={post.id}>
            <article className="mt__card">
              <p className="mt__tag">{post.tag}</p>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
              <p className="mt__impact">{post.impact}</p>
            </article>
          </li>
        ))}
      </ul>

      <aside className="mt__arch">
        <h2>Architecture snapshot</h2>
        <ol>
          {data.pipelines.stages.map((stage) => (
            <li key={stage.key}>
              <strong>{stage.name}</strong>
              <span>{stage.summary}</span>
            </li>
          ))}
        </ol>
      </aside>

      <footer>
        Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed by,
        or endorsed by Meta. The mark is geometric, not a trademarked logo.
      </footer>
      </main>
    </div>
  );
}
