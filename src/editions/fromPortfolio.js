import {
  affiliationNote,
  featuredCerts,
  formatPeriod,
  martianProject,
  plainText,
  projectById,
  showcaseLabel,
  snowflakeProject,
  stripEmDash,
  visibleJobs,
} from './data.js';

export {
  affiliationNote,
  featuredCerts,
  formatPeriod,
  martianProject,
  projectById,
  showcaseLabel,
  snowflakeProject,
  stripEmDash,
  visibleJobs,
};

const jobByCompany = (data, company) =>
  (data.profile.experience || []).find((job) => job.company === company) || null;

export function factsFromPortfolio(data) {
  const curi = jobByCompany(data, 'Curi');
  const onDemand = jobByCompany(data, 'On-Demand Group');
  const martian = martianProject(data);
  const snowflake = snowflakeProject(data);
  const silver = (data.pipelines?.stages || []).find((stage) => stage.key === 'silver');
  const quality = (data.pipelines?.stages || []).find((stage) => stage.key === 'quality');
  const featured = featuredCerts(data);
  const jobs = visibleJobs(data);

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
    jobs,
    education: data.profile.education || [],
    featuredCerts: featured,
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
    strip: plainText,
  };
}
