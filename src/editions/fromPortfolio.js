export const showcaseLabel = (company) =>
  `Custom Recruiter Edition · Rithvik Panchumarthi × ${company}`;

export const affiliationNote = (company) =>
  `Unofficial custom portfolio homage created for recruiters. Not affiliated with ${company}, and this page does not claim employment or official partnership.`;

export const formatPeriod = (start, end) =>
  end ? `${start} to ${end}` : `${start} to present`;

export const visibleJobs = (data) =>
  (data.profile.experience ?? []).filter((job) => (job.highlights ?? []).length > 0);

export const featuredCerts = (data) =>
  (data.profile.certifications ?? []).filter((cert) => cert.featured && !cert.hidden);

export const projectById = (data, id) =>
  (data.projects ?? []).find((project) => project.id === id) ?? null;

export const martianProject = (data) => projectById(data, 9);
export const snowflakeProject = (data) => projectById(data, 7);
