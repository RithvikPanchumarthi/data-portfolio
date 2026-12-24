/** Helpers that only restate `portfolioData`. No invented metrics. */

export const visibleJobs = (data) =>
  (data.profile?.experience ?? []).filter((job) => (job.highlights?.length ?? 0) > 0);

export const visibleCerts = (data) =>
  (data.profile?.certifications ?? []).filter((cert) => !cert.hidden);

export const featuredCerts = (data) =>
  visibleCerts(data).filter((cert) => cert.featured);

export const martianProject = (data) =>
  (data.projects ?? []).find((project) => project.id === 9) ?? null;

export const featuredProjects = (data) =>
  (data.projects ?? []).filter((project) => project.featured);

export const formatPeriod = (start, end, present = 'Present') =>
  `${start} – ${end ?? present}`;

export const showcaseLabel = (companyName) =>
  `Custom Recruiter Edition · Rithvik Panchumarthi × ${companyName}`;

export const affiliationNote = (companyName) =>
  `Independent recruiter showcase. Not affiliated with ${companyName}, not an employee or contractor of ${companyName}, and not an official ${companyName} site.`;
