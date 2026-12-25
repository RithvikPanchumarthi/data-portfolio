#!/usr/bin/env node
// Scaffold a company recruiter edition: src/editions/<slug>/{meta.js,index.jsx}.
// Vite's import.meta.glob registry picks it up. Do not list slugs in portfolioData.js
// (that would fight later company batches). Copy strings live in site.editions.

import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const EDITIONS_DIR = join(ROOT, 'src', 'editions');
const RESERVED = new Set(['all', 'default', 'none']);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const HELP = `Usage: npm run new:edition -- --slug <slug> [options]

Required (or inferred):
  --slug       kebab-case folder name (letters, numbers, hyphens)
  --name       Display name (default: title-cased slug)

Optional:
  --hq         Headquarters (default: Minneapolis, MN)
  --industry   Industry label (default: Technology)
  --accent     Hex color, e.g. #cc0000 (default: #1c1915)
  --tagline    Switcher line (default: Custom recruiter showcase for <name>)
  --bg         Page background hex (default: derived from accent)
  --fg         Page foreground hex (default: cream or charcoal from contrast)
  --layout     layoutStyle string (default: recruiter dossier)
  --pitch      Directory card sentence (verified facts only; a safe default is used)
  --dry-run    Print files without writing
  --force      Overwrite an existing edition folder
  --help       Show this help

Examples:
  npm run new:edition -- --slug acme --name Acme --hq "Minneapolis, MN" --industry Retail --accent "#cc0000"
  npm run new:edition -- --slug acme --dry-run
`;

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--dry-run' || token === '-n') {
      args.dryRun = true;
      continue;
    }
    if (token === '--force' || token === '-f') {
      args.force = true;
      continue;
    }
    if (token === '--help' || token === '-h') {
      args.help = true;
      continue;
    }
    if (!token.startsWith('--')) {
      throw new Error(`Unexpected argument: ${token}`);
    }
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      throw new Error(`Missing value for --${key}`);
    }
    args[key] = next;
    i += 1;
  }
  return args;
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function expandHex(hex) {
  const raw = hex.replace('#', '');
  const full = raw.length === 3 ? raw.split('').map((ch) => ch + ch).join('') : raw;
  return full.toLowerCase();
}

function hexToRgb(hex) {
  const full = expandHex(hex);
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function mixToward(hex, toward, amount) {
  const a = hexToRgb(hex);
  const b = hexToRgb(toward);
  const ch = (x, y) => Math.round(x + (y - x) * amount);
  return `#${[ch(a.r, b.r), ch(a.g, b.g), ch(a.b, b.b)]
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')}`;
}

function derivePalette(accent) {
  const lum = luminance(accent);
  if (lum > 0.62) {
    return { bg: '#111111', fg: '#f4f1ea' };
  }
  return { bg: mixToward(accent, '#000000', 0.82), fg: '#f4f1ea' };
}

function jsString(value) {
  return JSON.stringify(value);
}

function buildMetaSource(meta) {
  return `export const meta = {
  slug: ${jsString(meta.slug)},
  name: ${jsString(meta.name)},
  hq: ${jsString(meta.hq)},
  industry: ${jsString(meta.industry)},
  tagline: ${jsString(meta.tagline)},
  accent: ${jsString(meta.accent)},
  bg: ${jsString(meta.bg)},
  fg: ${jsString(meta.fg)},
  layoutStyle: ${jsString(meta.layoutStyle)},
  recruiterPitch: ${jsString(meta.recruiterPitch)},
};
`;
}

function buildIndexSource(meta) {
  const component = `${titleFromSlug(meta.slug).replace(/\s+/g, '')}Edition`;
  return `import React from 'react';
import EditionChrome from '../EditionChrome.jsx';
import EditionContact from '../EditionContact.jsx';
import { featuredCerts, interpolate, plainText, visibleJobs } from '../data.js';
import { portfolioData } from '../../data/portfolioData.js';
import '../scaffold-edition.css';

const copy = portfolioData.site.editions;

const ${component} = ({ data, meta, onBackToDefault, onSwitchEdition, editions }) => {
  const jobs = visibleJobs(data);
  const current = jobs[0];
  const featured = data.projects.filter((project) => project.featured);
  const certs = featuredCerts(data);
  const pipeline = data.pipelines;

  return (
    <div
      className="ed-scaffold"
      style={{
        '--ed-bg': meta.bg,
        '--ed-fg': meta.fg,
        '--ed-accent': meta.accent,
        '--ed-on-accent': meta.bg,
        '--ed-line': 'color-mix(in srgb, var(--ed-fg) 18%, transparent)',
      }}
    >
      <EditionChrome
        meta={meta}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
      />
      <main id="main-content">
        <section className="ed-sc-hero">
          <p className="ed-sc-kicker">{interpolate(copy.disclaimer, { company: meta.name })}</p>
          <h1>{meta.name} recruiter dossier</h1>
          <p className="ed-sc-lede">
            {meta.recruiterPitch} {interpolate(copy.unofficial, { company: meta.name })}
          </p>
          <p className="ed-sc-meta">
            {meta.industry} · {meta.hq} · {data.profile.location}
          </p>
        </section>

        {current ? (
          <section className="ed-sc-section">
            <h2>Current role</h2>
            <p>
              {current.role} at {current.company}
              {current.start ? \`, from \${current.start}\` : ''}
            </p>
            <ul>
              {current.highlights.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="ed-sc-section">
          <h2>Featured systems</h2>
          <div className="ed-sc-grid">
            {featured.map((project) => (
              <article key={project.id}>
                <h3>{plainText(project.title)}</h3>
                <p>{plainText(project.description).slice(0, 220)}{plainText(project.description).length > 220 ? '…' : ''}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ed-sc-section">
          <h2>{pipeline.context.role} medallion</h2>
          <p>{pipeline.context.summary}</p>
          <ol className="ed-sc-stages">
            {pipeline.stages.map((stage) => (
              <li key={stage.key}>
                <h3>{stage.name}</h3>
                <p>{stage.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ed-sc-section">
          <h2>Verified exams</h2>
          <ul className="ed-sc-certs">
            {certs.map((cert) => (
              <li key={cert.name}>{cert.name}{cert.issuer ? \` · \${cert.issuer}\` : ''}</li>
            ))}
          </ul>
        </section>
        <EditionContact />
      </main>
    </div>
  );
};

export default ${component};
`;
}

async function existingSlugs() {
  const names = await readdir(EDITIONS_DIR);
  const slugs = [];
  for (const name of names) {
    try {
      const metaPath = join(EDITIONS_DIR, name, 'meta.js');
      const info = await stat(metaPath);
      if (info.isFile()) slugs.push(name);
    } catch {
      // not an edition folder
    }
  }
  return slugs;
}

function normalizeMeta(args) {
  const slug = String(args.slug ?? '').trim();
  if (!slug) throw new Error('Provide --slug (kebab-case).');
  if (!SLUG_RE.test(slug)) {
    throw new Error(`Invalid --slug "${slug}". Use kebab-case like mercedes-benz.`);
  }
  if (RESERVED.has(slug)) {
    throw new Error(`Slug "${slug}" is reserved.`);
  }

  const name = String(args.name ?? titleFromSlug(slug)).trim();
  if (!name) throw new Error('--name cannot be empty.');

  const accentRaw = String(args.accent ?? '#1c1915').trim();
  if (!HEX_RE.test(accentRaw)) {
    throw new Error(`Invalid --accent "${accentRaw}". Use #rgb or #rrggbb.`);
  }
  const accent = `#${expandHex(accentRaw)}`;
  const derived = derivePalette(accent);

  const bgRaw = args.bg ? String(args.bg).trim() : derived.bg;
  const fgRaw = args.fg ? String(args.fg).trim() : derived.fg;
  if (!HEX_RE.test(bgRaw)) throw new Error(`Invalid --bg "${bgRaw}".`);
  if (!HEX_RE.test(fgRaw)) throw new Error(`Invalid --fg "${fgRaw}".`);

  const hq = String(args.hq ?? 'Minneapolis, MN').trim();
  const industry = String(args.industry ?? 'Technology').trim();
  const tagline = String(args.tagline ?? `Custom recruiter showcase for ${name}`).trim();
  const layoutStyle = String(args.layout ?? 'recruiter dossier').trim();
  const recruiterPitch = String(
    args.pitch
      ?? `Unofficial ${name} recruiter layout mapped to verified Curi Databricks medallion work, Snowflake, and Martian Dynamics. Not an affiliation or employment claim.`,
  ).trim();

  if ([hq, industry, tagline, layoutStyle, recruiterPitch].some((value) => !value)) {
    throw new Error('hq, industry, tagline, layout, and pitch cannot be empty.');
  }

  return {
    slug,
    name,
    hq,
    industry,
    tagline,
    accent,
    bg: `#${expandHex(bgRaw)}`,
    fg: `#${expandHex(fgRaw)}`,
    layoutStyle,
    recruiterPitch,
  };
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  if (args.help || process.argv.length <= 2) {
    process.stdout.write(HELP);
    return;
  }

  let meta;
  try {
    meta = normalizeMeta(args);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  const taken = await existingSlugs();
  const dest = join(EDITIONS_DIR, meta.slug);
  if (taken.includes(meta.slug) && !args.force) {
    console.error(`Edition "${meta.slug}" already exists. Pass --force to overwrite, or pick another slug.`);
    process.exitCode = 1;
    return;
  }

  const files = {
    [join(dest, 'meta.js')]: buildMetaSource(meta),
    [join(dest, 'index.jsx')]: buildIndexSource(meta),
  };

  if (args.dryRun) {
    console.log(`Dry run: would write ${Object.keys(files).length} files for ${meta.slug}`);
    for (const [path, source] of Object.entries(files)) {
      console.log(`\n--- ${path.replace(`${ROOT}/`, '')} ---`);
      process.stdout.write(source);
    }
    return;
  }

  await mkdir(dest, { recursive: true });
  for (const [path, source] of Object.entries(files)) {
    await writeFile(path, source, 'utf8');
    console.log(`Wrote ${path.replace(`${ROOT}/`, '')}`);
  }

  // Touch portfolioData only to confirm the content module still parses; slugs stay glob-registered.
  const dataPath = join(ROOT, 'src', 'data', 'portfolioData.js');
  await readFile(dataPath, 'utf8');
  console.log(`Registered via import.meta.glob (./*/meta.js, ./*/index.jsx). Share ?company=${meta.slug}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
