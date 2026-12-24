// Map verified portfolioData into edition-safe facts. Never invent metrics.

export const stripEmDash = (value) =>
  String(value ?? '')
    .replace(/\u2014/g, ': ')
    .replace(/\s+:/g, ':');

const jobByCompany = (data, company) =>
  (data.profile.experience || []).find((job) => job.company === company) || null;

export function factsFromPortfolio(data) {
  const curi = jobByCompany(data, 'Curi');
  const onDemand = jobByCompany(data, 'On-Demand Group');
  const martian = (data.projects || []).find((project) => project.id === 9) || null;
  const snowflake = (data.projects || []).find((project) => project.id === 7) || null;
  const silver = (data.pipelines?.stages || []).find((stage) => stage.key === 'silver');
  const quality = (data.pipelines?.stages || []).find((stage) => stage.key === 'quality');
  const featuredCerts = (data.profile.certifications || []).filter((cert) => cert.featured && !cert.hidden);
  const visibleJobs = (data.profile.experience || []).filter(
    (job) => Array.isArray(job.highlights) && job.highlights.length > 0,
  );

  return {
    name: data.site.header.name,
    identity: data.site.header.identity,
    role: data.site.header.role,
    headline: data.profile.headline,
    location: data.site.hero.location,
    links: data.site.links,
    aboutCurrent: data.site.about.current,
    aboutParagraphs: data.site.about.paragraphs,
    resume: data.site.hero.resume,
    curi,
    onDemand,
    jobs: visibleJobs,
    education: data.profile.education || [],
    featuredCerts,
    pipelines: data.pipelines,
    silverEntities: silver?.entities || [],
    qualityPoints: quality?.points || [],
    qualityGates: data.workbench?.qualityGates || [],
    workbench: data.workbench,
    rails: data.pipelines?.rails || [],
    martian,
    snowflake,
    featuredProjects: (data.projects || []).filter((project) => project.featured),
    contactRows: data.site.contact.rows,
  };
}
