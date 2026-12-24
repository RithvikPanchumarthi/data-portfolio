// Read-only selectors over portfolioData. Editions must not invent metrics.

export const withoutEmDash = (text) =>
  String(text ?? '').replace(/\s*\u2014\s*/g, ', ');

export const projectById = (data, id) =>
  data.projects.find((project) => project.id === id) ?? null;

export const featuredProjects = (data) =>
  data.projects.filter((project) => project.featured);

export const jobsWithHighlights = (data) =>
  data.profile.experience.filter((job) => (job.highlights?.length ?? 0) > 0);

export const featuredCertifications = (data) =>
  data.profile.certifications.filter((cert) => cert.featured && !cert.hidden);

export const silverEntities = (data) =>
  data.pipelines.stages.find((stage) => stage.key === 'silver')?.entities ?? [];

export const stageByKey = (data, key) =>
  data.pipelines.stages.find((stage) => stage.key === key) ?? null;

export const jobPeriod = (job, presentLabel = 'present') =>
  `${job.start} – ${job.end ?? presentLabel}`;
