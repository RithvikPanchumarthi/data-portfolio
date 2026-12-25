// Helpers for mapping verified portfolioData into recruiter editions.
// Do not invent metrics here. Framing labels belong in each edition.

export const plainText = (value) =>
  String(value ?? '')
    .replace(/\u2014/g, ': ')
    .replace(/\s+:/g, ':');

export const projectById = (data, id) => data.projects.find((project) => project.id === id);

export const featuredProjects = (data) => data.projects.filter((project) => project.featured);

export const visibleJobs = (data) =>
  data.profile.experience.filter((job) => (job.highlights?.length ?? 0) > 0);

export const featuredCerts = (data) =>
  data.profile.certifications.filter((cert) => cert.featured && !cert.hidden);

export const otherCerts = (data) =>
  data.profile.certifications.filter((cert) => !cert.featured && !cert.hidden);

export const formatPeriod = (start, end, presentLabel = 'Present') =>
  `${start} to ${end ?? presentLabel}`;

export const interpolate = (template, vars) =>
  Object.entries(vars).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, value),
    template,
  );

export const isMinnesotaHq = (hq = '') => /\bMN\b|Minnesota/i.test(String(hq));

export const stripEmDash = plainText;
export const cleanCopy = plainText;
export const jobsWithHighlights = visibleJobs;
export const featuredCertifications = featuredCerts;
export const visibleCertifications = (data) =>
  data.profile.certifications.filter((cert) => !cert.hidden);
export const visibleCerts = visibleCertifications;
export const period = formatPeriod;
export const martianProject = (data) => projectById(data, 9);
export const snowflakeProject = (data) => projectById(data, 7);

export const MARTIAN_ID = 9;
export const SNOWFLAKE_ID = 7;
export const TABLEAU_ID = 4;
export const SQL_ID = 2;
export const POWERBI_ID = 6;

export const showcaseLabel = (company) => {
  const name = typeof company === 'string' ? company : company?.name ?? '';
  return `Custom Recruiter Edition · Rithvik Panchumarthi × ${name}`;
};

export const affiliationNote = (company) => {
  const name = typeof company === 'string' ? company : company?.name ?? '';
  return `Independent recruiter showcase. Not affiliated with ${name}, not an employee or contractor of ${name}, and not an official ${name} site.`;
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt('Copy', text);
    return false;
  }
};
