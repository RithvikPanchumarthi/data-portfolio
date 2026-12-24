// Company-edition chat helpers. Answers restate edition meta plus verified
// portfolioData / knowledge.json facts. Never invent employment or metrics.
import { portfolioData } from '../data/portfolioData.js';
import { affiliationNote, interpolate } from '../editions/data.js';
import { factsFromPortfolio } from '../editions/fromPortfolio.js';

const copy = portfolioData.site.chat;
const editionCopy = copy.edition;

const FACTS = factsFromPortfolio(portfolioData);

const THEMES = [
  {
    id: 'health',
    test: /health|medtech|medical|clinical|device|pharma|hospital|insurance|claim/,
    ids: ['current-role', 'pipelines', 'certifications'],
    chipKey: 'chipHealth',
  },
  {
    id: 'retail',
    test: /retail|omnichannel|consumer|merchandis|store|grocery|food/,
    ids: ['project-7', 'project-4', 'project-9'],
    chipKey: 'chipRetail',
  },
  {
    id: 'auto',
    test: /auto|vehicle|telemetry|mobility|\bev\b|autonomy/,
    ids: ['pipelines', 'project-9', 'current-role'],
    chipKey: 'chipAuto',
  },
  {
    id: 'lakehouse',
    test: /lakehouse|databricks|snowflake|data platform|data & ai|data and ai/,
    ids: ['current-role', 'pipelines', 'project-7'],
    chipKey: 'chipLakehouse',
  },
  {
    id: 'ai',
    test: /frontier ai|\bai\b|llm|openai|anthropic|agent|machine learning/,
    ids: ['project-9', 'ai', 'current-role'],
    chipKey: 'chipAgents',
  },
  {
    id: 'finance',
    test: /financ|bank|capital|payment|credit|invest/,
    ids: ['certifications', 'project-7', 'pipelines'],
    chipKey: 'chipFinance',
  },
  {
    id: 'industrial',
    test: /industrial|logistics|manufactur|energy|agri|supply/,
    ids: ['pipelines', 'project-7', 'current-role'],
    chipKey: 'chipIndustrial',
  },
];

const FIT_RE =
  /\b(fit|hire|hiring|recruit|recruiter|join|joining|employ(?:ed|ment)?|contractor|affiliate|affiliated|good for|work(?:s|ing)? at|role at)\b/i;

const stripEm = (value) =>
  String(value ?? '')
    .replace(/\u2014/g, ': ')
    .replace(/\s+:/g, ':');

export const editionFields = (meta) => {
  if (!meta) return null;
  return {
    slug: meta.slug || '',
    name: meta.name || '',
    shortName: meta.shortName || meta.name || '',
    hq: meta.hq || '',
    industry: meta.industry || '',
    tagline: meta.tagline || '',
    description: meta.description || meta.recruiterPitch || '',
    highlights: Array.isArray(meta.highlights) ? meta.highlights.filter(Boolean) : [],
    accent: meta.accent || '',
  };
};

const varsFor = (meta) => {
  const fields = editionFields(meta);
  const highlight = fields.highlights[0] || FACTS.martian?.title || 'Martian Dynamics';
  return {
    company: fields.name,
    short: fields.shortName,
    hq: fields.hq,
    industry: fields.industry || 'this domain',
    tagline: fields.tagline,
    highlight,
  };
};

const haystack = (meta) => {
  const fields = editionFields(meta);
  return [
    fields.industry,
    fields.tagline,
    fields.description,
    fields.highlights.join(' '),
    fields.slug.replace(/-/g, ' '),
  ]
    .join(' ')
    .toLowerCase();
};

export const themeForEdition = (meta) => THEMES.find((theme) => theme.test.test(haystack(meta))) || THEMES.find((t) => t.id === 'industrial');

const firstSentences = (text, count = 2) => {
  const clean = stripEm(text);
  const parts = clean.split(/(?<=\.)\s+/).filter(Boolean);
  return parts.slice(0, count).join(' ');
};

export const relatedKnowledge = (meta, kb) => {
  const theme = themeForEdition(meta);
  const entries = kb?.entries || [];
  return (theme?.ids || ['current-role', 'pipelines', 'project-9'])
    .map((id) => entries.find((entry) => entry.id === id))
    .filter(Boolean);
};

const companyTokens = (meta) => {
  const fields = editionFields(meta);
  const raw = `${fields.name} ${fields.shortName} ${fields.slug}`.toLowerCase();
  return new Set(
    (raw.match(/[a-z0-9]+/g) || []).filter((token) => token.length > 2 && token !== 'the' && token !== 'and'),
  );
};

export const mentionsEdition = (question, meta) => {
  if (!meta || !question) return false;
  const q = question.toLowerCase();
  const fields = editionFields(meta);
  if (fields.name && q.includes(fields.name.toLowerCase())) return true;
  if (fields.shortName && q.includes(fields.shortName.toLowerCase())) return true;
  if (fields.slug && q.includes(fields.slug.replace(/-/g, ' '))) return true;
  return [...companyTokens(meta)].some((token) => token.length > 3 && new RegExp(`\\b${token}\\b`, 'i').test(question));
};

export const isEditionFitQuestion = (question, meta) => {
  if (!meta || !question) return false;
  if (FIT_RE.test(question)) return true;
  if (!mentionsEdition(question, meta)) return false;
  return /\bwhy\b/i.test(question);
};

export const editionSuggestions = (meta) => {
  const fields = editionFields(meta);
  const vars = varsFor(meta);
  const theme = themeForEdition(meta);
  const chip2 = interpolate(editionCopy[theme.chipKey] || editionCopy.chipIndustry, vars);
  let chip3;
  if (fields.highlights[0]) {
    const raw = stripEm(fields.highlights[0]);
    const highlight = raw.length > 52 ? `${raw.slice(0, 49)}...` : raw;
    chip3 = interpolate(editionCopy.chipHighlight, { ...vars, highlight });
  } else {
    chip3 = interpolate(editionCopy.chipCerts, vars);
  }
  const chips = [interpolate(editionCopy.chipFit, vars), chip2, chip3];
  const unique = [];
  for (const chip of chips) {
    if (!unique.includes(chip)) unique.push(chip);
  }
  while (unique.length < 3) {
    const fallback = interpolate(editionCopy.chipCerts, vars);
    if (!unique.includes(fallback)) unique.push(fallback);
    else unique.push(interpolate(editionCopy.chipIndustry, vars));
  }
  return unique.slice(0, 3);
};

export const editionGreeting = (meta) => interpolate(editionCopy.greeting, varsFor(meta));

export const editionLabels = (meta) => {
  const vars = varsFor(meta);
  return {
    openLabel: interpolate(editionCopy.openLabel, vars),
    openShort: interpolate(editionCopy.openShort, vars),
    title: interpolate(editionCopy.title, vars),
    subtitle: interpolate(editionCopy.subtitle, vars),
    placeholder: interpolate(editionCopy.placeholder, vars),
  };
};

const certLine = () => {
  const names = FACTS.featuredCerts.map((item) => item.name).filter(Boolean);
  return names.length ? interpolate(editionCopy.certsLine, { certs: names.join(', ') }) : '';
};

const curiLine = () => {
  const job = FACTS.curi;
  if (!job) return '';
  const point = job.highlights?.[0] || '';
  return interpolate(editionCopy.curiLine, {
    role: job.role,
    employer: job.company,
    start: job.start,
    highlight: point,
  });
};

export const formatEditionFitAnswer = (meta, kb) => {
  const fields = editionFields(meta);
  const vars = varsFor(meta);
  const lines = [
    affiliationNote(fields.name),
    interpolate(editionCopy.fitLead, vars),
  ];
  if (fields.tagline) lines.push(interpolate(editionCopy.fitTagline, vars));
  if (fields.description && fields.description !== fields.tagline) {
    lines.push(stripEm(fields.description));
  }
  if (fields.highlights.length) {
    lines.push(editionCopy.highlightsLabel);
    fields.highlights.forEach((item) => lines.push(`• ${stripEm(item)}`));
  }
  const verified = curiLine();
  if (verified) lines.push(verified);
  const related = relatedKnowledge(meta, kb);
  if (related.length) {
    lines.push(editionCopy.evidenceLabel);
    related.forEach((entry) => {
      lines.push(`${stripEm(entry.topic)}: ${firstSentences(entry.answer, 2)}`);
    });
  }
  const certs = certLine();
  if (certs) lines.push(certs);
  lines.push(interpolate(editionCopy.noEmployment, vars));

  const links = [
    { label: 'Contact form', href: '#contact' },
    ...(FACTS.links?.github ? [{ label: 'GitHub', href: FACTS.links.github }] : []),
  ];
  related.forEach((entry) => {
    (entry.links || []).forEach((link) => {
      if (!links.some((item) => item.href === link.href)) links.push(link);
    });
  });

  return { text: lines.filter(Boolean).join('\n\n'), links };
};

export const editionFooter = (meta) => {
  const fields = editionFields(meta);
  const vars = varsFor(meta);
  const bits = [affiliationNote(fields.name)];
  if (fields.highlights.length) {
    bits.push(
      interpolate(editionCopy.footerHighlights, {
        company: fields.name,
        highlights: fields.highlights.map(stripEm).join('; '),
      }),
    );
  }
  bits.push(interpolate(editionCopy.noEmployment, vars));
  return bits.join(' ');
};

export const stripEditionTokens = (question, meta) => {
  if (!meta) return question;
  const tokens = companyTokens(meta);
  return question
    .split(/(\b)/)
    .map((part) => (tokens.has(part.toLowerCase()) ? ' ' : part))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
};

export const boostTokensForEdition = (meta, kb) => {
  const theme = themeForEdition(meta);
  const extra = [];
  const entries = kb?.entries || [];
  (theme?.ids || []).forEach((id) => {
    const entry = entries.find((item) => item.id === id);
    (entry?.keywords || []).slice(0, 8).forEach((word) => extra.push(word));
  });
  haystack(meta)
    .split(/[^a-z0-9+#]+/)
    .filter((token) => token.length > 3)
    .forEach((token) => extra.push(token));
  return extra;
};
