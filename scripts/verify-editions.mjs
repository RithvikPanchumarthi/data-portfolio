#!/usr/bin/env node
// Automated QA for company recruiter editions.
// Requires a production build (`npm run build`) and headless Chrome.

import { spawn } from 'node:child_process';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { portfolioData } from '../src/data/portfolioData.js';
import { stubTelemetry } from './qa-telemetry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const BASE = '/data-portfolio/';
const HOST = '127.0.0.1';
const PORT = Number(process.env.EDITIONS_QA_PORT || 4179);
const ORIGIN = `http://${HOST}:${PORT}`;
const PAGE = `${ORIGIN}${BASE}`;
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const IGNORE_ERROR = /google-analytics|googletagmanager|clarity\.ms|gtag\/js|doubleclick|chrome-extension/i;
const REQUIRED_META = ['slug', 'name', 'hq', 'industry', 'accent', 'tagline'];
const CANONICAL = portfolioData.site.editions.liveUrl;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome-stable',
  '/usr/bin/google-chrome',
  '/usr/local/bin/google-chrome',
  '/opt/google/chrome/chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

function findPlaywrightChromium() {
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    join(homedir(), '.cache', 'ms-playwright'),
    '/ms-playwright',
  ].filter(Boolean);

  for (const root of roots) {
    if (!existsSync(root)) continue;
    const names = readdirSync(root)
      .filter((name) => name.startsWith('chromium') && !name.includes('headless-shell'))
      .sort();
    for (const name of names.reverse()) {
      const candidates = [
        join(root, name, 'chrome-linux64', 'chrome'),
        join(root, name, 'chrome-linux', 'chrome'),
        join(root, name, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        join(root, name, 'chrome-mac-arm64', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        join(root, name, 'chrome-win64', 'chrome.exe'),
      ];
      const found = candidates.find((path) => existsSync(path));
      if (found) return found;
    }
  }
  return null;
}

function chromePath() {
  return findPlaywrightChromium() || CHROME_CANDIDATES.find((path) => existsSync(path));
}

async function loadPuppeteer() {
  try {
    return await import('puppeteer-core');
  } catch {
    const cache = join('/tmp', 'editions-qa-modules');
    const entry = join(cache, 'node_modules', 'puppeteer-core', 'lib', 'esm', 'puppeteer', 'puppeteer-core.js');
    if (!existsSync(entry)) {
      console.log('Installing puppeteer-core into', cache);
      await run('npm', ['install', 'puppeteer-core@23.11.1', '--prefix', cache, '--no-fund', '--no-audit']);
    }
    return import(pathToFileURL(entry).href);
  }
}

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: opts.stdio ?? 'inherit', cwd: opts.cwd ?? ROOT, ...opts });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`));
    });
  });
}

function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(url, { redirect: 'manual' });
        if (res.status < 500) {
          resolve();
          return;
        }
      } catch {
        // still booting
      }
      if (Date.now() - start > timeoutMs) {
        reject(new Error(`Timed out waiting for ${url}`));
        return;
      }
      setTimeout(tick, 200);
    };
    tick();
  });
}

function startPreview() {
  const child = spawn(
    join(ROOT, 'node_modules', '.bin', 'vite'),
    ['preview', '--host', HOST, '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  child.stdout.on('data', (buf) => process.stdout.write(buf));
  child.stderr.on('data', (buf) => process.stderr.write(buf));
  return child;
}

function attachPage(page, bucket) {
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (IGNORE_ERROR.test(text)) return;
    bucket.console.push(text);
  });
  page.on('pageerror', (err) => {
    const text = String(err?.message || err);
    if (IGNORE_ERROR.test(text)) return;
    bucket.page.push(text);
  });
}

async function gotoReady(page, pathAndQuery) {
  const url = pathAndQuery.startsWith('http') ? pathAndQuery : `${PAGE}${pathAndQuery.replace(/^\//, '')}`;
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('h1', { timeout: 20000 });
}

async function snapshot(page) {
  return page.evaluate(() => {
    const h1 = document.querySelectorAll('h1').length;
    const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(
      (heading) => heading.getClientRects().length && !heading.closest('[aria-hidden="true"], [inert]'),
    );
    const skippedHeadings = headings.filter((heading, i) =>
      Number(heading.tagName[1]) > (i ? Number(headings[i - 1].tagName[1]) : 0) + 1,
    ).map((heading) => heading.textContent.trim());
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const banner = /Custom Recruiter Edition/i.test(document.body?.innerText || '');
    const cards = document.querySelectorAll('.ed-dir-card').length;
    const landmark = document.querySelector(
      'main, [role="main"], [role="banner"], header, nav, [role="navigation"], [role="contentinfo"], footer, aside, [role="complementary"]',
    );
    const main = document.querySelector('main, [role="main"]');
    const editorialHeader = document.querySelector('.editorial-chrome');
    const headerInner = editorialHeader?.querySelector('.portfolio-header-inner');
    const headerWordmark = headerInner?.querySelector('.editorial-chrome-brand');
    const wordmarkText = headerWordmark;
    const wordmarkFirstName = wordmarkText?.firstElementChild;
    const cursorFor = (element) => element ? getComputedStyle(element).cursor : '';
    const imgs = [...document.querySelectorAll('img')];
    const brokenImgs = imgs
      .filter((img) => {
        const src = img.getAttribute('src');
        if (!src) return true;
        if (img.complete && img.naturalWidth === 0) return true;
        return false;
      })
      .map((img) => img.getAttribute('src') || '(missing src)');
    const missingAlt = imgs
      .filter((img) => img.getAttribute('alt') === null && img.getAttribute('role') !== 'presentation')
      .map((img) => img.getAttribute('src') || '(no src)');
    return {
      canonical: [...document.head.querySelectorAll('link[rel="canonical"]')].map((tag) => tag.getAttribute('href')),
      robots: [...document.head.querySelectorAll('meta[name="robots"]')].map((tag) => tag.content),
      h1,
      skippedHeadings,
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      banner,
      cards,
      hasEditorialWordmark: Boolean(headerWordmark),
      stickyEditorialHeader: editorialHeader && getComputedStyle(editorialHeader).position === 'sticky',
      hasHeroNav: Boolean(document.querySelector('.ea-hero nav')),
      hasHeroSplash: Boolean(document.querySelector('.ea-splash')),
      wordmarkWeight: headerWordmark && getComputedStyle(headerWordmark).fontWeight,
      wordmarkTargetsTop: headerWordmark?.hash === '#top' && document.querySelectorAll('#top').length === 1,
      wordmarkFirstName: wordmarkFirstName?.textContent,
      wordmarkText: wordmarkText?.textContent,
      wordmarkFirstColor: wordmarkFirstName && getComputedStyle(wordmarkFirstName).color,
      wordmarkLastColor: wordmarkText && getComputedStyle(wordmarkText).color,
      wordmarkAtStart: headerWordmark
        ? Math.abs(headerWordmark.getBoundingClientRect().left - headerInner.getBoundingClientRect().left
          - parseFloat(getComputedStyle(headerInner).paddingLeft)) <= 1
        : false,
      heroCursor: cursorFor(document.querySelector('.ea-hero h1')),
      heroLinkCursor: cursorFor(headerWordmark),
      textCursor: cursorFor(document.querySelector('textarea')),
      title: document.querySelector('h1')?.textContent?.trim() || '',
      hasLandmark: Boolean(landmark),
      hasMain: Boolean(main),
      brokenImgs,
      missingAlt,
    };
  });
}

async function viewToggleLayout(page) {
  return page.evaluate(() => {
    const header = document.querySelector('.portfolio-header-inner');
    const toggle = header.querySelector('[role="radiogroup"]');
    const bounds = (element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    };
    const horizontalBounds = (element) => {
      const { x, width } = bounds(element);
      return { x, width };
    };
    return {
      header: horizontalBounds(header),
      main: horizontalBounds(document.querySelector('#main-content')),
      toggle: bounds(toggle),
      rightInset: header.getBoundingClientRect().right - toggle.getBoundingClientRect().right,
      rightPadding: parseFloat(getComputedStyle(header).paddingRight),
      labels: [...toggle.querySelectorAll('[role="radio"]')].map((radio) => radio.textContent),
      gutter: getComputedStyle(document.documentElement).scrollbarGutter,
    };
  });
}

async function viewToggleIssues(page, viewport) {
  await page.setViewport(viewport);
  await gotoReady(page, '?view=editorial');
  await page.evaluate(() => document.fonts.ready.then(() => null));
  const editorial = await viewToggleLayout(page);
  await page.click('.view-toggle button:last-child');
  await page.waitForSelector('#workbench');
  const workbench = await viewToggleLayout(page);
  const issues = [];
  for (const layout of [editorial, workbench]) {
    const { labels, rightInset, rightPadding, gutter } = layout;
    if (labels.join(' | ') !== 'Editorial | Workbench') issues.push(`unexpected toggle labels: ${labels}`);
    if (rightInset !== rightPadding) issues.push(`toggle right inset ${rightInset}, expected ${rightPadding}`);
    if (gutter !== 'stable') issues.push(`scrollbar gutter is ${gutter}`);
  }
  for (const element of ['header', 'main', 'toggle']) {
    if (JSON.stringify(editorial[element]) !== JSON.stringify(workbench[element])) {
      issues.push(`${element} shifted: ${JSON.stringify(editorial[element])} to ${JSON.stringify(workbench[element])}`);
    }
  }
  await page.focus('.view-toggle [aria-checked="true"]');
  await page.keyboard.press('ArrowLeft');
  const focused = await page.$eval('.view-toggle [aria-checked="true"]', (radio) =>
    radio.textContent === 'Editorial' && document.activeElement === radio);
  if (!focused) issues.push('keyboard switch did not focus the selected Editorial radio');
  return issues;
}

async function skipToContentIssues(page) {
  const issues = [];
  for (const width of [320, 390]) {
    await page.setViewport({ width, height: 844 });
    await gotoReady(page, '?view=editorial');
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.evaluate(() => document.fonts.ready.then(() => null));
    await page.focus('.skip-link');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => location.hash === '#main-content');
    const overlap = await page.evaluate(() =>
      document.querySelector('.portfolio-header').getBoundingClientRect().bottom -
      document.querySelector('#main-content').getBoundingClientRect().top);
    if (overlap > 1) issues.push(`${width}px: sticky header covers ${overlap}px of main content`);
  }
  return issues;
}

function metaIssues(meta, folderSlug) {
  const issues = [];
  if (!meta || typeof meta !== 'object') return ['meta export missing'];
  for (const field of REQUIRED_META) {
    const value = meta[field];
    if (typeof value !== 'string' || !value.trim()) {
      issues.push(`meta.${field} missing`);
    }
  }
  if (meta.slug && meta.slug !== folderSlug) {
    issues.push(`meta.slug ${meta.slug} != folder ${folderSlug}`);
  }
  return issues;
}

function failLine(label, issues) {
  return `FAIL ${label}: ${issues.join('; ')}`;
}

function seoIssues(snap, companyRoute) {
  const issues = [];
  if (snap.canonical.length !== 1 || snap.canonical[0] !== CANONICAL) {
    issues.push(`expected canonical ${CANONICAL}, got ${snap.canonical.join('; ') || '(missing)'}`);
  }
  if (companyRoute && (snap.robots.length !== 1 || snap.robots[0] !== 'noindex, follow')) {
    issues.push(`expected robots noindex, follow, got ${snap.robots.join('; ') || '(missing)'}`);
  }
  if (!companyRoute && snap.robots.some((value) => /\b(?:noindex|none)\b/i.test(value))) {
    issues.push(`default portfolio should be indexable, got robots ${snap.robots.join('; ')}`);
  }
  return issues;
}

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('dist/ is missing. Run `npm run build` first.');
    process.exit(1);
  }

  const editionsDir = join(ROOT, 'src', 'editions');
  const folders = readdirSync(editionsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  const editions = [];
  for (const entry of folders) {
    const file = join(editionsDir, entry.name, 'meta.js');
    if (!existsSync(file)) continue;
    const mod = await import(pathToFileURL(file).href);
    const meta = mod.meta ?? mod.default;
    const schema = metaIssues(meta, entry.name);
    if (schema.length) {
      console.error(`Invalid meta.js for ${entry.name}: ${schema.join('; ')}`);
      process.exit(1);
    }
    editions.push({
      slug: meta.slug,
      name: meta.name,
      hq: meta.hq,
      industry: meta.industry,
      accent: meta.accent,
      tagline: meta.tagline,
    });
  }
  editions.sort((a, b) => a.name.localeCompare(b.name));
  const isMinnesotaHq = (hq = '') => /\bMN\b|Minnesota/i.test(String(hq));
  if (editions.length !== 60) {
    console.error(`Expected 60 editions, registry has ${editions.length}`);
    process.exit(1);
  }
  console.log(`meta.js schema OK for ${editions.length} editions (${REQUIRED_META.join(', ')})`);

  const executablePath = chromePath();
  if (!executablePath) {
    console.error('No Chrome binary found. Set CHROME_PATH.');
    process.exit(1);
  }

  const puppeteerMod = await loadPuppeteer();
  const puppeteer = puppeteerMod.default ?? puppeteerMod;

  const preview = startPreview();
  const failures = [];
  let browser;

  const shutdown = async () => {
    try {
      await browser?.close();
    } catch {
      // ignore
    }
    if (preview.exitCode == null) preview.kill('SIGTERM');
  };

  process.on('SIGINT', () => {
    shutdown().finally(() => process.exit(1));
  });

  try {
    await waitForServer(`${PAGE}`);
    browser = await puppeteer.launch({
      executablePath,
      headless: 'new',
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    });

    const runPage = async (label, path, viewport, checks) => {
      const context = await browser.createBrowserContext();
      const page = await context.newPage();
      const bucket = { console: [], page: [] };
      attachPage(page, bucket);
      await stubTelemetry(page);
      await page.setViewport(viewport);
      await gotoReady(page, path);
      if (path === '?view=workbench') await page.waitForSelector('#workbench');
      const snap = await snapshot(page);
      const issues = seoIssues(snap, new URLSearchParams(path).has('company'));
      if (bucket.console.length) issues.push(`console: ${bucket.console.join(' | ')}`);
      if (bucket.page.length) issues.push(`pageerror: ${bucket.page.join(' | ')}`);
      checks(snap, issues, page);
      await context.close();
      if (issues.length) failures.push(failLine(label, issues));
      else process.stdout.write('.');
    };

    console.log(`Registry: ${editions.length} editions`);
    console.log('Checking Editorial, Workbench, and unknown-slug fallback...');

    for (const vp of VIEWPORTS) {
      await runPage(`default ${vp.name}`, '', vp, (snap, issues) => {
        if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
        if (snap.skippedHeadings.length) issues.push(`skipped heading levels: ${snap.skippedHeadings.join(', ')}`);
        if (!snap.hasEditorialWordmark) issues.push('missing default Editorial view');
        else if (!snap.wordmarkAtStart) issues.push('Editorial wordmark is not left-aligned');
        if (!snap.stickyEditorialHeader || snap.hasHeroNav) issues.push('expected one sticky Editorial header');
        if (snap.hasHeroSplash) issues.push('splash obscures the Editorial headline on entry');
        if (!snap.wordmarkTargetsTop) issues.push('Editorial wordmark does not link to the page top');
        if (snap.wordmarkWeight !== '900') issues.push('Editorial wordmark is not set in the bold display weight');
        if (snap.wordmarkFirstName !== 'Rithvik' || snap.wordmarkText !== 'Rithvik Panchumarthi') {
          issues.push('unexpected Editorial wordmark');
        }
        if (snap.wordmarkFirstColor !== 'rgb(255, 72, 41)' || snap.wordmarkLastColor !== 'rgb(23, 20, 18)') {
          issues.push('Editorial wordmark does not use orange for the first name and ink for the last name');
        }
        if (!snap.title.startsWith('Databricks medallion platforms,')) issues.push('missing Editorial headline as h1');
        if (!snap.heroCursor.includes(`${BASE}santa-hat-cursor.svg`)) issues.push('missing Editorial Santa hat cursor');
        if (!snap.heroLinkCursor.includes(`${BASE}santa-hat-pointer.svg`)) issues.push('missing Editorial Santa hat link cursor');
        if (snap.textCursor !== 'text') issues.push('missing text cursor on textarea');
        if (snap.overflow) issues.push(`overflow ${snap.scrollWidth}>${snap.innerWidth}`);
        if (!snap.hasMain && !snap.hasLandmark) issues.push('missing main/landmark');
        if (snap.brokenImgs.length) issues.push(`broken img: ${snap.brokenImgs.join(', ')}`);
        if (snap.missingAlt.length) issues.push(`img missing alt: ${snap.missingAlt.join(', ')}`);
      });
      await runPage(`workbench ${vp.name}`, '?view=workbench', vp, (snap, issues) => {
        if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
        if (snap.skippedHeadings.length) issues.push(`skipped heading levels: ${snap.skippedHeadings.join(', ')}`);
      });
      await runPage(`unknown ${vp.name}`, '?company=nonexistent-test', vp, (snap, issues) => {
        if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
        if (!snap.hasMain && !snap.hasLandmark) issues.push('missing main/landmark');
        if (snap.brokenImgs.length) issues.push(`broken img: ${snap.brokenImgs.join(', ')}`);
      });
      const togglePage = await browser.newPage();
      try {
        await stubTelemetry(togglePage);
        const issues = await viewToggleIssues(togglePage, vp);
        if (issues.length) failures.push(failLine(`view toggle ${vp.name}`, issues));
        else process.stdout.write('.');
      } finally {
        await togglePage.close();
      }
    }

    const skipPage = await browser.newPage();
    try {
      await stubTelemetry(skipPage);
      const issues = await skipToContentIssues(skipPage);
      if (issues.length) failures.push(failLine('Editorial skip to content', issues));
      else process.stdout.write('.');
    } finally {
      await skipPage.close();
    }

    console.log('\nChecking directory...');
    await runPage('directory desktop', '?company=all', VIEWPORTS[0], (snap, issues) => {
      if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
      if (snap.cards !== 60) issues.push(`cards ${snap.cards}, expected 60`);
      if (snap.overflow) issues.push(`overflow ${snap.scrollWidth}>${snap.innerWidth}`);
      if (!snap.hasMain) issues.push('missing main');
      if (snap.brokenImgs.length) issues.push(`broken img: ${snap.brokenImgs.join(', ')}`);
      if (snap.missingAlt.length) issues.push(`img missing alt: ${snap.missingAlt.join(', ')}`);
    });

    const dirPage = await browser.newPage();
    attachPage(dirPage, { console: [], page: [] });
    await stubTelemetry(dirPage);
    await dirPage.setViewport(VIEWPORTS[0]);
    await gotoReady(dirPage, '?company=all');
    const mnExpected = editions.filter((item) => isMinnesotaHq(item.hq)).length;
    await dirPage.click('.ed-dir-toggle');
    await dirPage.waitForFunction(
      (expected) => document.querySelectorAll('.ed-dir-card').length === expected,
      { timeout: 5000 },
      mnExpected,
    ).catch(() => {});
    const mnCount = await dirPage.evaluate(() => document.querySelectorAll('.ed-dir-card').length);
    if (mnCount !== mnExpected) {
      failures.push(failLine('directory MN HQ', [`cards ${mnCount}, expected ${mnExpected}`]));
    } else {
      process.stdout.write('.');
    }
    await dirPage.click('.ed-dir-toggle');
    await dirPage.focus('#ed-dir-search');
    await dirPage.evaluate(() => {
      const input = document.querySelector('#ed-dir-search');
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await dirPage.type('#ed-dir-search', 'tesla');
    await dirPage.waitForFunction(
      () => [...document.querySelectorAll('.ed-dir-card h2')].some((el) => /tesla/i.test(el.textContent || '')),
      { timeout: 5000 },
    ).catch(() => {});
    const teslaCards = await dirPage.evaluate(() =>
      [...document.querySelectorAll('.ed-dir-card h2')].map((el) => el.textContent.trim()),
    );
    if (!teslaCards.some((name) => /tesla/i.test(name))) {
      failures.push(failLine('directory search', [`no Tesla card, got ${teslaCards.join(', ')}`]));
    } else {
      process.stdout.write('.');
    }
    await dirPage.evaluate(() => document.head.querySelector('link[rel="canonical"]').remove());
    await dirPage.click('.ed-dir button[aria-label="Default portfolio"]');
    await dirPage.waitForSelector('.editorial-chrome');
    const restored = seoIssues(await snapshot(dirPage), false);
    if (restored.length) failures.push(failLine('directory to default SEO metadata', restored));
    else process.stdout.write('.');
    await dirPage.close();

    console.log(`\nChecking ${editions.length} editions × ${VIEWPORTS.length} viewports...`);
    for (const edition of editions) {
      for (const vp of VIEWPORTS) {
        await runPage(`${edition.slug} ${vp.name}`, `?company=${edition.slug}`, vp, (snap, issues) => {
          if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
          if (snap.skippedHeadings.length) issues.push(`skipped heading levels: ${snap.skippedHeadings.join(', ')}`);
          if (snap.overflow) issues.push(`overflow ${snap.scrollWidth}>${snap.innerWidth}`);
          if (!snap.banner) issues.push('missing Custom Recruiter Edition banner');
          if (!snap.hasMain && !snap.hasLandmark) issues.push('missing main/landmark');
          if (snap.brokenImgs.length) issues.push(`broken img: ${snap.brokenImgs.join(', ')}`);
          if (snap.missingAlt.length) issues.push(`img missing alt: ${snap.missingAlt.join(', ')}`);
        });
      }
    }

    console.log('');
    if (failures.length) {
      console.error(`\n${failures.length} check(s) failed:\n${failures.join('\n')}`);
      await shutdown();
      process.exit(1);
    }

    console.log(`PASS 60/60 editions clean at 1440 and 390. View toggle, skip link, directory, MN HQ, search, landmarks, images, meta schema, and SEO metadata OK.`);
    await shutdown();
  } catch (err) {
    console.error(err);
    await shutdown();
    process.exit(1);
  }
}

main();
