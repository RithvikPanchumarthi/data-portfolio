// Canonical directory pills. Raw `meta.industry` strings stay on cards.
// New editions inherit a bucket from industry keywords when the slug is unknown.

export const CATEGORY_ORDER = [
  'Healthcare & MedTech',
  'Data & AI',
  'Automotive & Mobility',
  'Retail & Consumer',
  'Financial Services',
  'Industrial & Logistics',
  'Enterprise Tech',
];

const SLUG_CATEGORY = {
  'unitedhealth-group': 'Healthcare & MedTech',
  medtronic: 'Healthcare & MedTech',
  abbott: 'Healthcare & MedTech',
  medline: 'Healthcare & MedTech',
  solventum: 'Healthcare & MedTech',
  'mayo-clinic': 'Healthcare & MedTech',
  'boston-scientific': 'Healthcare & MedTech',
  'cvs-health': 'Healthcare & MedTech',
  cigna: 'Healthcare & MedTech',
  'patterson-companies': 'Healthcare & MedTech',
  databricks: 'Data & AI',
  snowflake: 'Data & AI',
  nvidia: 'Data & AI',
  xai: 'Data & AI',
  openai: 'Data & AI',
  anthropic: 'Data & AI',
  palantir: 'Data & AI',
  google: 'Data & AI',
  microsoft: 'Data & AI',
  meta: 'Data & AI',
  tesla: 'Automotive & Mobility',
  carvana: 'Automotive & Mobility',
  'mercedes-benz': 'Automotive & Mobility',
  rivian: 'Automotive & Mobility',
  ford: 'Automotive & Mobility',
  'general-motors': 'Automotive & Mobility',
  waymo: 'Automotive & Mobility',
  polaris: 'Automotive & Mobility',
  target: 'Retail & Consumer',
  'best-buy': 'Retail & Consumer',
  walmart: 'Retail & Consumer',
  amazon: 'Retail & Consumer',
  'sleep-number': 'Retail & Consumer',
  'general-mills': 'Retail & Consumer',
  'land-olakes': 'Retail & Consumer',
  'hormel-foods': 'Retail & Consumer',
  apple: 'Retail & Consumer',
  'us-bancorp': 'Financial Services',
  'ameriprise-financial': 'Financial Services',
  thrivent: 'Financial Services',
  'securian-financial': 'Financial Services',
  stripe: 'Financial Services',
  'jpmorgan-chase': 'Financial Services',
  'capital-one': 'Financial Services',
  'allianz-life': 'Financial Services',
  '3m': 'Industrial & Logistics',
  'xcel-energy': 'Industrial & Logistics',
  ecolab: 'Industrial & Logistics',
  'ch-robinson': 'Industrial & Logistics',
  chs: 'Industrial & Logistics',
  cargill: 'Industrial & Logistics',
  fastenal: 'Industrial & Logistics',
  'api-group': 'Industrial & Logistics',
  'john-deere': 'Industrial & Logistics',
  caterpillar: 'Industrial & Logistics',
  toro: 'Industrial & Logistics',
  graco: 'Industrial & Logistics',
  donaldson: 'Industrial & Logistics',
  'sps-commerce': 'Enterprise Tech',
  jamf: 'Enterprise Tech',
};

const KEYWORD_BUCKETS = [
  { category: 'Healthcare & MedTech', re: /health|medtech|clinic|pharm|dental|diagnos|hospital|care|life science/i },
  { category: 'Data & AI', re: /\bai\b|data cloud|ontology|machine learning|lakehouse/i },
  { category: 'Automotive & Mobility', re: /auto|vehicle|mobility|driving|powersport|ev platform/i },
  { category: 'Financial Services', re: /bank|financ|wealth|insur|retirement|asset management/i },
  { category: 'Retail & Consumer', re: /retail|consumer|omnichannel|food|cpg|packaged|wellness/i },
  { category: 'Enterprise Tech', re: /saas|enterprise|security telemetry|cloud retail/i },
  { category: 'Industrial & Logistics', re: /industrial|logistics|freight|ag(?:riculture|-tech)?|manufactur|filtration|energy|utilit|supply/i },
];

export const editionCategory = (meta) => {
  if (!meta) return CATEGORY_ORDER[0];
  if (SLUG_CATEGORY[meta.slug]) return SLUG_CATEGORY[meta.slug];
  const hay = `${meta.industry ?? ''} ${meta.tagline ?? ''}`;
  const hit = KEYWORD_BUCKETS.find((item) => item.re.test(hay));
  return hit?.category ?? 'Enterprise Tech';
};

export const groupEditions = (editions) =>
  CATEGORY_ORDER.map((label) => ({
    label,
    items: editions.filter((item) => editionCategory(item) === label),
  })).filter((group) => group.items.length > 0);
