#!/usr/bin/env node
// Automated QA for company recruiter editions.
// Requires a production build (`npm run build`) and headless Chrome.

import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome-stable',
  '/usr/bin/google-chrome',
  '/usr/local/bin/google-chrome',
  '/opt/google/chrome/chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

function chromePath() {
  return CHROME_CANDIDATES.find((path) => existsSync(path));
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
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('h1', { timeout: 20000 });
}

async function snapshot(page) {
  return page.evaluate(() => {
    const h1 = document.querySelectorAll('h1').length;
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const banner = /Custom Recruiter Edition/i.test(document.body?.innerText || '');
    const cards = document.querySelectorAll('.ed-dir-card').length;
    return {
      h1,
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      banner,
      cards,
      title: document.querySelector('h1')?.textContent?.trim() || '',
    };
  });
}

function failLine(label, issues) {
  return `FAIL ${label}: ${issues.join('; ')}`;
}

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('dist/ is missing. Run `npm run build` first.');
    process.exit(1);
  }

  const editionsDir = join(ROOT, 'src', 'editions');
  const editions = readdirSync(editionsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const file = join(editionsDir, entry.name, 'meta.js');
      if (!existsSync(file)) return null;
      const text = readFileSync(file, 'utf8');
      const slug = text.match(/slug:\s*['"]([^'"]+)['"]/)?.[1];
      const name = text.match(/name:\s*['"]([^'"]+)['"]/)?.[1];
      const hq = text.match(/hq:\s*['"]([^'"]+)['"]/)?.[1] || '';
      if (!slug) return null;
      return { slug, name: name || slug, hq };
    })
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name));
  const isMinnesotaHq = (hq = '') => /\bMN\b|Minnesota/i.test(String(hq));
  if (editions.length !== 60) {
    console.error(`Expected 60 editions, registry has ${editions.length}`);
    process.exit(1);
  }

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
      const page = await browser.newPage();
      const bucket = { console: [], page: [] };
      attachPage(page, bucket);
      await page.setViewport(viewport);
      await gotoReady(page, path);
      const snap = await snapshot(page);
      const issues = [];
      if (bucket.console.length) issues.push(`console: ${bucket.console.join(' | ')}`);
      if (bucket.page.length) issues.push(`pageerror: ${bucket.page.join(' | ')}`);
      checks(snap, issues, page);
      await page.close();
      if (issues.length) failures.push(failLine(label, issues));
      else process.stdout.write('.');
    };

    console.log(`Registry: ${editions.length} editions`);
    console.log('Checking default portfolio and unknown-slug fallback...');

    for (const vp of [{ name: 'desktop', width: 1440, height: 900 }]) {
      await runPage(`default ${vp.name}`, '', vp, (snap, issues) => {
        if (snap.h1 < 1) issues.push('missing h1');
      });
      await runPage(`unknown ${vp.name}`, '?company=nonexistent-test', vp, (snap, issues) => {
        if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
      });
    }

    console.log('\nChecking directory...');
    await runPage('directory desktop', '?company=all', VIEWPORTS[0], (snap, issues) => {
      if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
      if (snap.cards !== 60) issues.push(`cards ${snap.cards}, expected 60`);
      if (snap.overflow) issues.push(`overflow ${snap.scrollWidth}>${snap.innerWidth}`);
    });

    const dirPage = await browser.newPage();
    attachPage(dirPage, { console: [], page: [] });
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
    await dirPage.close();

    console.log(`\nChecking ${editions.length} editions × ${VIEWPORTS.length} viewports...`);
    for (const edition of editions) {
      for (const vp of VIEWPORTS) {
        await runPage(`${edition.slug} ${vp.name}`, `?company=${edition.slug}`, vp, (snap, issues) => {
          if (snap.h1 !== 1) issues.push(`h1 count ${snap.h1}`);
          if (snap.overflow) issues.push(`overflow ${snap.scrollWidth}>${snap.innerWidth}`);
          if (!snap.banner) issues.push('missing Custom Recruiter Edition banner');
        });
      }
    }

    console.log('');
    if (failures.length) {
      console.error(`\n${failures.length} check(s) failed:\n${failures.join('\n')}`);
      await shutdown();
      process.exit(1);
    }

    console.log(`PASS 60/60 editions clean at 1440 and 390. Directory, MN HQ, and search OK.`);
    await shutdown();
  } catch (err) {
    console.error(err);
    await shutdown();
    process.exit(1);
  }
}

main();
