/** Verified-data helpers for recruiter editions. Never invent metrics here. */

export const jobsWithHighlights = (data) =>
  (data?.profile?.experience ?? []).filter((job) => (job.highlights?.length ?? 0) > 0);

export const featuredCertifications = (data) =>
  (data?.profile?.certifications ?? []).filter((cert) => cert.featured && !cert.hidden);

export const visibleCertifications = (data) =>
  (data?.profile?.certifications ?? []).filter((cert) => !cert.hidden);

export const featuredProjects = (data) =>
  (data?.projects ?? []).filter((project) => project.featured);

export const projectById = (data, id) =>
  (data?.projects ?? []).find((project) => project.id === id);

export const period = (start, end, present = 'Present') => `${start} to ${end ?? present}`;

/** User-visible copy cannot use em dashes (U+2014). */
export const cleanCopy = (text) =>
  String(text ?? '')
    .replace(/\u2014/g, ': ')
    .replace(/\s+:/g, ':');

export const MARTIAN_ID = 9;
export const SNOWFLAKE_ID = 7;
export const TABLEAU_ID = 4;
export const SQL_ID = 2;
export const POWERBI_ID = 6;
