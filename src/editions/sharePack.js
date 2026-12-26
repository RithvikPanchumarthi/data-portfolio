import { portfolioData } from '../data/portfolioData.js';
import { featuredCerts, interpolate } from './data.js';
import { editionCategory } from './categories.js';
import { recruiterHref, listEditions } from './registry.js';

const copy = () => portfolioData.site.editions;

export const DEFAULT_DOCUMENT_TITLE = 'Rithvik Panchumarthi | Senior Data Engineer';

export const DEFAULT_META_DESCRIPTION =
  'Senior Data Engineer in Minneapolis building data platforms with SQL, Azure, Databricks, Snowflake, Python and GCP, plus BI dashboards in Power BI and Tableau.';

const shortCerts = (data = portfolioData) => {
  const names = featuredCerts(data).map((item) => item.name);
  const codes = ['DP-203', 'DP-600', 'DP-900'].filter((code) =>
    names.some((name) => name.includes(code)),
  );
  return codes.join('/');
};

export const shareFacts = (meta, data = portfolioData) => {
  const job = (data.profile.experience || []).find((item) => item.company === 'Curi');
  return {
    company: meta.name,
    slug: meta.slug,
    url: recruiterHref(meta.slug),
    role: job?.role ?? 'Senior Data Engineer',
    employer: job?.company ?? 'Curi',
    certs: shortCerts(data),
    location: 'Minneapolis, MN',
  };
};

export const sharePackCopy = (meta, data = portfolioData) => {
  const facts = shareFacts(meta, data);
  const templates = copy();
  const linkedin = interpolate(templates.shareLinkedin, facts);
  return {
    ...facts,
    linkedin,
    emailSubject: interpolate(templates.shareEmailSubject, facts),
    emailBody: interpolate(templates.shareEmailBody, facts),
    linkedinOverLimit: linkedin.length > 300,
  };
};

export const editionDocumentTitle = (meta) =>
  interpolate(copy().editionDocumentTitle, { company: meta.name });

export const directoryDocumentTitle = (count) =>
  interpolate(copy().directoryDocumentTitle, { count: String(count) });

export const editionMetaDescription = (meta) =>
  interpolate(copy().editionMetaDescription, { company: meta.name });

export const directoryMetaDescription = (count) =>
  interpolate(copy().directoryMetaDescription, { count: String(count) });

export const applyDocumentMeta = ({ title, description, noindex = false }) => {
  if (typeof document === 'undefined') return;
  document.title = title;
  const tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute('content', description);

  const canonical = document.head.querySelector('link[rel="canonical"]') ?? document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = copy().liveUrl;
  if (!canonical.parentNode) document.head.append(canonical);

  const robots = document.head.querySelector('meta[name="robots"]');
  if (!noindex) {
    robots?.remove();
    return;
  }
  const robotsTag = robots ?? document.createElement('meta');
  robotsTag.name = 'robots';
  robotsTag.content = 'noindex, follow';
  if (!robots) document.head.append(robotsTag);
};

export const csvEscape = (value) => {
  const text = String(value ?? '');
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
};

export const editionsCsv = (editions = listEditions()) => {
  const header = ['Company', 'Slug', 'HQ', 'Category', 'Industry', 'Recruiter_URL', 'Tagline'];
  const rows = editions.map((item) => [
    item.name,
    item.slug,
    item.hq,
    editionCategory(item),
    item.industry,
    recruiterHref(item.slug),
    item.tagline,
  ]);
  return [header, ...rows].map((row) => row.map(csvEscape).join(',')).join('\n');
};

export const downloadTextFile = (filename, text, mime = 'text/csv;charset=utf-8') => {
  const blob = new Blob([text], { type: mime });
  const href = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
};
