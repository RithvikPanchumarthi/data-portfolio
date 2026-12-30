import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { transformWithEsbuild } from 'vite';
import { createFaq, createProfile, recruiterFaqIds, renderPublicFiles } from './seo-assets.mjs';

const canonical = 'https://rithvikpanchumarthi.github.io/data-portfolio/';

function read(path) {
  const content = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  assert.ok(content.trim(), `${path} is empty`);
  assert.ok(!content.includes('\u2014'), `${path} contains an em dash`);
  return content;
}

function parseJson(content, label) {
  try {
    const data = JSON.parse(content);
    assert.ok(!JSON.stringify(data).includes('\u2014'), `${label} contains an escaped em dash`);
    return data;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw new Error(`${label}: ${error.message}`);
  }
}

const nonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;
const nonEmptyArray = (value) => Array.isArray(value) && value.length > 0;

const knowledge = parseJson(read('src/data/knowledge.json'), 'knowledge.json');
assert.ok(nonEmptyArray(knowledge?.entries), 'knowledge.json needs entries');
assert.equal(new Set(knowledge.entries.map(({ id }) => id)).size, knowledge.entries.length,
  'knowledge.json contains duplicate entry IDs');
for (const id of recruiterFaqIds) {
  const entry = knowledge.entries.find((candidate) => candidate.id === id);
  assert.ok(entry && nonEmptyString(entry.topic) && entry.topic.endsWith('?')
    && nonEmptyString(entry.answer) && nonEmptyArray(entry.keywords) && nonEmptyArray(entry.links),
  `knowledge.json needs a complete recruiter Q&A entry for ${id}`);
}

const files = renderPublicFiles(createProfile(), knowledge);
for (const name of ['llms.txt', 'llms-full.txt', 'profile.json', 'sitemap.xml', 'robots.txt']) {
  const source = read(`public/${name}`);
  const built = read(`dist/${name}`);
  assert.ok(source === files[name], `public/${name} is stale; run npm run build:seo`);
  assert.ok(built === source, `dist/${name} differs from public/${name}; run npm run build`);
}

const profile = parseJson(files['profile.json'], 'profile.json');
for (const field of ['name', 'headline']) {
  assert.ok(nonEmptyString(profile?.[field]), `profile.json needs ${field}`);
}
for (const field of ['skills', 'projects', 'experience', 'certifications']) {
  assert.ok(nonEmptyArray(profile?.[field]), `profile.json needs a non-empty ${field} array`);
}
assert.equal(profile.links?.portfolio, canonical, 'profile.json has the wrong portfolio URL');

const sitemapUrl = new URL('sitemap.xml', canonical).href;
assert.ok(files['robots.txt'].split(/\r?\n/).includes(`Sitemap: ${sitemapUrl}`),
  `robots.txt must declare ${sitemapUrl}`);
const sitemapLocations = JSON.parse(execFileSync('python3', ['-c', `
import json, sys
from xml.etree import ElementTree

ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
root = ElementTree.parse(sys.stdin).getroot()
if root.tag != ns + "urlset":
    sys.exit("sitemap.xml must have a sitemap urlset root")
print(json.dumps([node.text for node in root.findall(f"{ns}url/{ns}loc")]))
`], { input: files['sitemap.xml'], encoding: 'utf8' }));
assert.ok(sitemapLocations.includes(canonical), 'sitemap.xml is missing the canonical portfolio URL');
assert.ok(sitemapLocations.every((location) =>
  !new URL(location).searchParams.has('company')), 'sitemap.xml must not list company URLs');

const html = read('dist/index.html');
const canonicalTags = (html.match(/<link\b[^>]*>/gi) ?? [])
  .filter((tag) => /\brel=["']canonical["']/i.test(tag));
assert.equal(canonicalTags.length, 1, 'dist/index.html must have exactly one canonical tag');
assert.equal(canonicalTags[0].match(/\bhref=["']([^"']+)["']/i)?.[1], canonical,
  'dist/index.html has the wrong canonical URL');
const robotsTags = (html.match(/<meta\b[^>]*>/gi) ?? [])
  .filter((tag) => /\bname=["'](?:robots|googlebot)["']/i.test(tag));
assert.ok(robotsTags.every((tag) =>
  !/\b(?:noindex|none)\b/i.test(tag.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? '')),
  'dist/index.html must not prevent indexing the default portfolio');

const rootFallback = html.match(/<div\b[^>]*\bid=["']root["'][^>]*>\s*<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
const noscriptFallback = html.match(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/i)?.[1];
assert.ok([rootFallback, noscriptFallback].some((content) =>
  content && /<h1\b[^>]*>\s*[^<\s]/i.test(content)),
  'dist/index.html is missing prerendered portfolio content');

const schemas = [...html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  .map(([, content]) => parseJson(content, 'dist/index.html JSON-LD'));
const graph = schemas.flatMap((schema) => Array.isArray(schema?.['@graph']) ? schema['@graph'] : []);
for (const type of ['Person', 'WebSite', 'ProfilePage', 'ItemList', 'FAQPage']) {
  assert.ok(graph.some((node) => node?.['@type'] === type), `JSON-LD @graph is missing ${type}`);
}
const person = graph.find((node) => node?.['@type'] === 'Person');
assert.equal(person?.address?.['@type'], 'PostalAddress', 'Person.address should be a PostalAddress');
assert.equal(person?.address?.addressLocality, 'Minneapolis', 'Person.address is missing Minneapolis');
assert.ok(String(person?.email ?? '').startsWith('mailto:'), 'Person.email should use a mailto: URL');
assert.ok(html.includes('property="og:locale"'), 'dist/index.html is missing og:locale');
assert.ok(html.includes('name="theme-color"'), 'dist/index.html is missing theme-color');
assert.ok(/href="[^"]*llms\.txt"/.test(html), 'dist/index.html should advertise llms.txt');
const notFound = read('dist/404.html');
assert.equal(notFound, html, 'dist/404.html must match dist/index.html for GitHub Pages SPA fallback');
const faq = graph.find((node) => node?.['@type'] === 'FAQPage').mainEntity;
assert.ok(nonEmptyArray(faq), 'JSON-LD FAQPage needs a non-empty mainEntity array');
assert.deepEqual(faq, createFaq(knowledge.entries).map(({ question, answer }) => ({
  '@type': 'Question',
  name: question,
  acceptedAnswer: { '@type': 'Answer', text: answer },
})), 'JSON-LD FAQPage is out of sync with knowledge.json');

console.log(`PASS SEO assets, canonical URL, prerendered HTML, JSON-LD and ${recruiterFaqIds.length} recruiter Q&A entries.`);

const telemetry = read('src/utils/telemetry.js');
const gaId = 'G-TEST123456';
const clarityId = 'testclarity1';
const gaUrl = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
const clarityUrl = 'https://www.clarity.ms/tag/' + clarityId;

async function verifyTelemetry(ga, clarity, expected, readyState = 'loading', idleSupported = true) {
  const { code } = await transformWithEsbuild(telemetry, 'telemetry.js', {
    define: {
      'import.meta.env.VITE_GA4_ID': JSON.stringify(ga) ?? 'undefined',
      'import.meta.env.VITE_CLARITY_ID': JSON.stringify(clarity) ?? 'undefined',
    },
  });
  const scripts = [];
  const callbacks = [];
  const window = {
    addEventListener(event, callback, options) {
      assert.equal(event, 'load');
      assert.equal(options.once, true);
      callbacks.push(callback);
    },
  };
  if (idleSupported) window.requestIdleCallback = (callback) => callbacks.push(callback);
  const document = {
    readyState,
    createElement(tag) {
      assert.equal(tag, 'script');
      return {};
    },
    head: { appendChild: (script) => scripts.push(script) },
  };
  runInNewContext(code, { window, document });
  assert.equal(typeof window.gtag, expected.includes(gaUrl) ? 'function' : 'undefined');
  assert.equal(typeof window.clarity, expected.includes(clarityUrl) ? 'function' : 'undefined');
  if (window.gtag) assert.equal(window.dataLayer[1][1], gaId);
  assert.equal(callbacks.length, readyState === 'complete' ? 0 : expected.length);
  assert.equal(scripts.length, readyState === 'complete' ? expected.length : 0);
  callbacks.forEach((callback) => callback());
  assert.deepEqual(scripts.map(({ src, async }) => [src, async]), expected.map((url) => [url, true]));
}

await verifyTelemetry(undefined, undefined, []);
await verifyTelemetry('   ', '', []);
await verifyTelemetry(gaId, undefined, [gaUrl]);
await verifyTelemetry(undefined, clarityId, [clarityUrl], 'loading', false);
await verifyTelemetry(gaId, clarityId, [gaUrl, clarityUrl], 'complete', false);
console.log('PASS optional GA4 and Clarity setup, idle scheduling, and load fallback.');
