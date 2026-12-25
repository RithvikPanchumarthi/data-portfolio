import React, { useState } from 'react';
import './edition.css';

const Mark = () => (
  <svg className="jpm__mark" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" fill="#111827" />
    <rect x="8" y="10" width="32" height="28" fill="none" stroke="#8B6F4E" strokeWidth="2" />
    <path d="M16 32V16h4v12h8V16h4v16H16z" fill="#8B6F4E" />
  </svg>
);

export default function JPMorganEdition({ data, meta }) {
  const ia = data.profile.education.find((item) =>
    item.degree.includes('Information Assurance')
  );
  const martian = data.projects.find((project) => project.id === 9);
  const quality = data.pipelines.stages.find((stage) => stage.key === 'quality');
  const curi = data.profile.experience.find((job) => job.company === 'Curi');
  const chapters = [
    {
      id: 'cover',
      roman: 'I',
      title: 'Cover brief',
      body: `${data.site.header.name}, ${data.site.header.role}. ${data.profile.headline}. Location: ${data.profile.location}.`,
    },
    {
      id: 'ia',
      roman: 'II',
      title: 'Information Assurance',
      body: `${ia.degree}, ${ia.school}, ${ia.start} to ${ia.end}.`,
    },
    {
      id: 'sql',
      roman: 'III',
      title: 'Deterministic SQL contracts',
      body: `${quality.summary} ${quality.points.join(' ')} ${curi.highlights[2]}`,
    },
    {
      id: 'lane',
      roman: 'IV',
      title: 'lane_check',
      body: martian.architecture.controls.find((item) => item.label === 'Governance').note,
    },
    {
      id: 'merge',
      roman: 'V',
      title: 'Human merge governance',
      body: `${martian.description.replace(/\u2014/g, ', ')} QA window: ${martian.architecture.controls.find((item) => item.label === 'QA window').note.replace(/\u2014/g, ', ')}`,
    },
  ];
  const [active, setActive] = useState('cover');
  const selected = chapters.find((chapter) => chapter.id === active);

  return (
    <div className="jpm">
      <main id="main-content">
        <p className="jpm__kicker">
          Custom Recruiter Edition · Rithvik Panchumarthi × {meta.name}
        </p>
        <header className="jpm__mast">
          <Mark />
          <div>
            <p className="jpm__class">Confidential to recruiters · unofficial homage</p>
            <h1>Enterprise Governance &amp; Data Risk Dossier</h1>
          </div>
        </header>

        <div className="jpm__layout">
          <nav aria-label="Dossier chapters">
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className={active === chapter.id ? 'is-on' : ''}
                aria-pressed={active === chapter.id}
                onClick={() => setActive(chapter.id)}
              >
                <span>{chapter.roman}</span>
                {chapter.title}
              </button>
            ))}
          </nav>
          <article>
            <p className="jpm__roman">Chapter {selected.roman}</p>
            <h2>{selected.title}</h2>
            <p>{selected.body}</p>
            <ul className="jpm__certs">
              {data.profile.certifications
                .filter((cert) => cert.featured && !cert.hidden)
                .map((cert) => (
                  <li key={cert.name}>{cert.name}</li>
                ))}
            </ul>
          </article>
        </div>

        <footer>
          Unofficial custom portfolio homage created for recruiters. Not affiliated with, employed
          by, or endorsed by JPMorgan Chase. The serif plate is typographic, not a trademarked logo.
        </footer>
      </main>
    </div>
  );
}
