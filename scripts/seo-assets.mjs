import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { portfolioData } from '../src/data/portfolioData.js';

const knowledgeFile = new URL('../src/data/knowledge.json', import.meta.url);
const githubFile = new URL('../src/data/github.json', import.meta.url);
const questions = {
  intro: 'Who is Rithvik Panchumarthi?',
  'current-role': 'What is Rithvik’s current role?',
  projects: 'What projects are in Rithvik’s portfolio?',
  education: 'What is Rithvik’s educational background?',
};

export const recruiterFaqIds = [
  'aeo-databricks-medallion',
  'aeo-insurance-modeling',
  'aeo-cloud-stack',
  'aeo-location-contact',
  'aeo-microsoft-certifications',
  'aeo-agentic-engineering',
];

const copy = (value) => value.replaceAll('\u2014', '–');
const json = (value) => copy(JSON.stringify(value, null, 2));
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value) => copy(String(value)).replace(/[&<>"']/g, (char) => entities[char]);
const escapeMarkdown = (value) => copy(String(value))
  .replace(/[<>]/g, (char) => entities[char])
  .replace(/[\\`*_\[\]]/g, '\\$&');

const projectId = ({ id }) => `project-${id}`;
const organization = (name, type = 'Organization') => ({ '@type': type, name });
const link = (label, href) => ({ label, href });
const dateRange = ({ start, end }) => [start, end ?? 'Present'].filter(Boolean).join(' – ');

function projectLinks({ repository, demo }) {
  return [...(repository ? [link('Source code', repository)] : []), ...(demo ? [link('Demo', demo)] : [])];
}

function readGitHub() {
  try {
    return JSON.parse(readFileSync(githubFile, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

export function createProfile({ profile, projects, pipelines, site } = portfolioData, github = readGitHub()) {
  const portfolio = site.editions.liveUrl;
  return {
    name: site.header.name,
    headline: profile.headline,
    location: site.about.location,
    summary: site.about.paragraphs.join(' '),
    asOf: profile.asOf,
    links: { portfolio, ...site.links, linkedin: profile.linkedinUrl ?? site.links.linkedin },
    ...(github?.user && {
      github: {
        syncedAt: github.syncedAt,
        publicRepos: Array.isArray(github.repos) ? github.repos.filter((repo) => !repo.fork).length : github.user.publicRepos,
        followers: github.user.followers,
      },
    }),
    currentRole: profile.experience.find(({ end }) => end === null) ?? null,
    experience: profile.experience,
    education: profile.education,
    certifications: profile.certifications.filter(({ hidden }) => !hidden)
      .map(({ name, issuer, date, featured }) => ({ name, issuer, date, featured: featured === true })),
    skills: site.about.skills.map(({ name }) => name),
    domains: site.about.focus,
    medallionArchitecture: {
      context: pipelines.context,
      stages: pipelines.stages.map(({ key, name, summary, entities, points, tech }) => ({
        key, name, summary, entities, points, technologies: tech,
      })),
      rails: pipelines.rails,
    },
    projects: projects.map(({ id, title, description, highlights, technologies, github, demo, featured, architecture }) => {
      // A project can carry a demo in the UI's github field (e.g. Tableau Public).
      const repository = github && new URL(github).hostname === 'github.com' ? github : undefined;
      return {
        id, title, description, highlights, technologies, featured, architecture, repository,
        demo: demo ?? (repository ? undefined : github),
      };
    }),
    contact: {
      email: site.links.email,
      location: site.contact.rows.find(({ label }) => label === 'Location')?.value,
      links: site.contact.rows.filter(({ href }) => href).map(({ label, href }) => link(label, href)),
    },
  };
}

const readKnowledge = () => JSON.parse(readFileSync(knowledgeFile, 'utf8'));
const sourceDate = (timestamp) => typeof timestamp === 'string' ? timestamp.slice(0, 10) : undefined;

function gitHubStats({ github }) {
  if (!github) return [];
  const stats = [
    Number.isInteger(github.publicRepos) && `Public repositories: ${github.publicRepos}`,
    Number.isInteger(github.followers) && `Followers: ${github.followers}`,
  ].filter(Boolean);
  const date = sourceDate(github.syncedAt);
  return stats.length && isValidDate(date) ? [...stats, `Snapshot date: ${date}`] : stats;
}

export function createFaq(entries = readKnowledge().entries) {
  return [...Object.keys(questions), ...recruiterFaqIds].flatMap((id) => {
    const entry = entries.find((candidate) => candidate.id === id);
    return entry?.answer ? [{ question: questions[id] ?? entry.topic, answer: entry.answer }] : [];
  });
}

function mailto(email) {
  if (!email) return undefined;
  return email.startsWith('mailto:') ? email : `mailto:${email}`;
}

function postalAddress(location) {
  const parts = String(location || '').split(',').map((part) => part.trim()).filter(Boolean);
  if (!parts.length) return undefined;
  const country = parts.find((part) => /^(USA|US|United States)$/i.test(part));
  const region = parts.find((part) => /^[A-Z]{2}$/.test(part));
  const locality = parts.find((part) => part !== country && part !== region);
  return {
    '@type': 'PostalAddress',
    addressLocality: locality,
    addressRegion: region,
    addressCountry: country ? 'US' : undefined,
  };
}

export function createSchema(profile, faq) {
  const { currentRole, links, contact } = profile;
  const url = links.portfolio;
  const person = { '@id': `${url}#person` };
  const website = { '@id': `${url}#website` };
  const pageName = `${profile.name} | ${currentRole?.role ?? profile.headline}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        ...person,
        name: profile.name,
        description: profile.summary,
        jobTitle: currentRole?.role,
        url,
        email: mailto(contact.email),
        address: postalAddress(contact.location || profile.location),
        sameAs: [links.github, links.linkedin, links.linktree, links.tableau].filter(Boolean),
        knowsAbout: profile.skills,
        worksFor: currentRole ? organization(currentRole.company) : undefined,
        hasOccupation: currentRole ? { '@type': 'Occupation', name: currentRole.role } : undefined,
        hasCredential: profile.certifications.map(({ name, issuer }) => ({
          '@type': 'EducationalOccupationalCredential',
          name,
          creator: issuer ? organization(issuer) : undefined,
        })),
        alumniOf: profile.education.map(({ school }) => organization(school, 'EducationalOrganization')),
      },
      {
        '@type': 'WebSite',
        ...website,
        url,
        name: pageName,
        description: profile.headline,
        inLanguage: 'en-US',
        publisher: person,
        about: person,
      },
      {
        '@type': 'ProfilePage',
        '@id': url,
        url,
        name: pageName,
        inLanguage: 'en-US',
        isPartOf: website,
        mainEntity: person,
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#projects`,
        name: 'Projects',
        itemListElement: profile.projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            '@id': `${url}#${projectId(project)}`,
            name: project.title,
            description: project.description,
            keywords: project.technologies,
            author: person,
            codeRepository: project.repository,
            url: project.demo ?? project.repository,
          },
        })),
      },
      ...(faq.length ? [{
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      }] : []),
    ],
  };
}

function sections(profile) {
  const { currentRole, medallionArchitecture: pipeline } = profile;
  const stats = gitHubStats(profile);
  const role = (entry) => ({
    heading: `${entry.role} at ${entry.company}`,
    paragraphs: [[dateRange(entry), entry.location].filter(Boolean).join(' · ')],
    items: entry.highlights,
  });

  return [
    {
      id: 'about', heading: 'About',
      paragraphs: [profile.summary, profile.location],
      items: profile.domains.map(({ title, text }) => `${title}: ${text}`),
    },
    ...(currentRole ? [{
      id: 'current-role', heading: 'Current role', groups: [role(currentRole)],
    }] : []),
    { id: 'experience', heading: 'Experience', groups: profile.experience.map(role) },
    {
      id: 'pipelines', heading: 'Medallion architecture',
      paragraphs: [pipeline.context.role, pipeline.context.summary],
      groups: pipeline.stages.map(({ name, summary, points, entities, technologies }) => ({
        heading: name,
        paragraphs: [
          summary,
          ...(entities?.length ? [`Entities: ${entities.join(', ')}`] : []),
          ...(technologies?.length ? [`Technologies: ${technologies.join(', ')}`] : []),
        ],
        items: points,
      })),
      items: pipeline.rails.map(({ label, value }) => `${label}: ${value}`),
    },
    {
      id: 'projects', heading: 'Projects',
      groups: profile.projects.map((project) => ({
        id: projectId(project),
        heading: project.title,
        paragraphs: [project.description, `Technologies: ${project.technologies.join(', ')}`],
        items: project.highlights,
        links: projectLinks(project),
      })),
    },
    { id: 'skills', heading: 'Skills', items: profile.skills },
    ...(stats.length ? [{
      id: 'github-activity', heading: 'GitHub activity', items: stats,
      links: [link('GitHub', profile.links.github)],
    }] : []),
    {
      id: 'certifications', heading: 'Certifications',
      items: profile.certifications.map(({ name, issuer, date }) => [name, issuer, date].filter(Boolean).join(' · ')),
    },
    {
      id: 'education', heading: 'Education',
      items: profile.education.map((entry) => `${entry.degree}, ${entry.school} (${dateRange(entry)})`),
    },
    { id: 'contact', heading: 'Contact', links: profile.contact.links },
  ];
}

function safeHref(href, base) {
  const url = new URL(href, base);
  if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) {
    throw new Error(`Unsupported discovery link protocol: ${url.protocol}`);
  }
  return url.href;
}

function htmlList(items) {
  return items.length ? `<ul>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</ul>` : '';
}

function renderHtmlSection({ id, heading, paragraphs = [], items = [], links = [], groups = [] }, base, level = 2) {
  return [
    id ? `<section id="${escapeHtml(id)}">` : '<section>',
    `<h${level}>${escapeHtml(heading)}</h${level}>`,
    ...paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`),
    htmlList(items.map(escapeHtml)),
    htmlList(links.map(({ label, href }) => `<a href="${escapeHtml(safeHref(href, base))}">${escapeHtml(label)}</a>`)),
    ...groups.map((group) => renderHtmlSection(group, base, level + 1)),
    '</section>',
  ].filter(Boolean).join('\n');
}

export function renderFallback(profile, faq) {
  return [
    '<main id="portfolio-fallback">',
    `<h1>${escapeHtml(profile.name)}</h1>`,
    `<p>${escapeHtml(profile.headline)}</p>`,
    ...sections(profile).map((section) => renderHtmlSection(section, profile.links.portfolio)),
    ...(faq.length ? [
      '<section id="faq">\n<h2>Frequently asked questions</h2>',
      ...faq.map(({ question, answer }) =>
        `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`),
      '</section>',
    ] : []),
    '</main>',
  ].join('\n');
}

function markdownLink({ label, href }, base) {
  const destination = safeHref(href, base).replace(/[()]/g, (char) => char === '(' ? '%28' : '%29');
  return `[${escapeMarkdown(label)}](${destination})`;
}

function renderMarkdownSection({ heading, paragraphs = [], items = [], links = [], groups = [] }, base, level = 2) {
  return [
    `${'#'.repeat(level)} ${escapeMarkdown(heading)}`,
    ...paragraphs.map(escapeMarkdown),
    [...items.map(escapeMarkdown), ...links.map((entry) => markdownLink(entry, base))]
      .map((entry) => `- ${entry}`).join('\n'),
    ...groups.map((group) => renderMarkdownSection(group, base, level + 1)),
  ].filter(Boolean).join('\n\n');
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}

export function renderPublicFiles(profile, knowledge = readKnowledge()) {
  const base = profile.links.portfolio;
  const href = (path) => new URL(path, base).href;
  const sitemap = href('sitemap.xml');
  const stats = gitHubStats(profile);
  const lastmod = [profile.asOf, sourceDate(knowledge.generatedAt), sourceDate(profile.github?.syncedAt)]
    .filter(isValidDate).sort().at(-1) ?? new Date().toISOString().slice(0, 10);
  const llms = [
    `# ${escapeMarkdown(profile.name)}`,
    `> ${escapeMarkdown(profile.headline)}. ${escapeMarkdown(profile.location)}.`,
    renderMarkdownSection({
      heading: 'Portfolio and agent resources',
      links: [
        link('Live portfolio', base),
        link('Full portfolio dossier', href('llms-full.txt')),
        link('Machine-readable profile', href('profile.json')),
        link('Sitemap', sitemap),
        link('GitHub', profile.links.github),
        link('LinkedIn', profile.links.linkedin),
      ],
    }, base),
    renderMarkdownSection({
      heading: 'Featured projects',
      links: profile.projects.filter(({ featured }) => featured).map((project) =>
        link(project.title, project.repository ?? project.demo ?? href('#projects'))),
    }, base),
    ...(stats.length ? [
      renderMarkdownSection({ heading: 'GitHub activity', items: stats }, base),
    ] : []),
  ].join('\n\n');

  return {
    'sitemap.xml': [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <url>',
      `    <loc>${escapeHtml(base)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '  </url>',
      '</urlset>',
    ].join('\n') + '\n',
    'robots.txt': [
      '# Company edition URLs (?company=) stay noindex, follow in the app.',
      '# The sitemap lists only the canonical portfolio URL.',
      'User-agent: *',
      'Allow: /',
      `Sitemap: ${sitemap}`,
      '',
    ].join('\n'),
    'llms.txt': llms + '\n',
    'llms-full.txt': [
      `# ${escapeMarkdown(profile.name)}`,
      escapeMarkdown(profile.headline),
      markdownLink(link('Live portfolio', base), base),
      ...sections(profile).map((section) => renderMarkdownSection(section, base)),
    ].join('\n\n') + '\n',
    'profile.json': json(profile) + '\n',
  };
}

export function seoAssets() {
  return {
    name: 'portfolio-seo-assets',
    apply: 'build',
    transformIndexHtml(html) {
      const profile = createProfile();
      const faq = createFaq();
      const schema = json(createSchema(profile, faq)).replace(/</g, '\\u003c');
      return html
        .replace('<div id="root"></div>', () => `<div id="root">\n${renderFallback(profile, faq)}\n</div>`)
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,
          () => `<script type="application/ld+json">\n${schema}\n    </script>`);
    },
    closeBundle() {
      const index = resolve('dist/index.html');
      if (existsSync(index)) copyFileSync(index, resolve('dist/404.html'));
    },
  };
}
