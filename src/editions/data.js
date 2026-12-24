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

export const isMinnesotaHq = (hq = '') =>
  /\b(mn|minnesota|minneapolis|richfield|st\.?\s*cloud|saint cloud|st\.?\s*paul|saint paul|twin cities|bloomington|eden prairie|minnetonka|edina|eagan|maple grove|plymouth)\b/i.test(
    String(hq),
  );

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt('Copy', text);
    return false;
  }
};
