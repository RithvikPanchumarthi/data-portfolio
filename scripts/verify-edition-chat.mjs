#!/usr/bin/env node
// Headless check: edition-aware chat on five recruiter pages, plus default chat.
// Requires `npm run build` and Chrome. Logic checks run first (no browser).

import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  editionSuggestions,
  formatEditionFitAnswer,
  isEditionFitQuestion,
} from '../src/utils/editionChat.js';
import { stubTelemetry } from './qa-telemetry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const BASE = '/data-portfolio/';
const HOST = '127.0.0.1';
const PORT = Number(process.env.EDITION_CHAT_QA_PORT || 4180);
const PAGE = `http://${HOST}:${PORT}${BASE}`;
const SAMPLE = ['tesla', 'medtronic', 'databricks', 'target', 'xai'];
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

async function loadMetas() {
  const dir = join(ROOT, 'src', 'editions');
  const metas = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = join(dir, entry.name, 'meta.js');
    if (!existsSync(file)) continue;
    const mod = await import(pathToFileURL(file).href);
    const meta = mod.meta ?? mod.default;
    if (meta?.slug) metas.push(meta);
  }
  return metas.sort((a, b) => a.name.localeCompare(b.name));
}

function assertLogic(metas) {
  const failures = [];
  const knowledge = JSON.parse(readFileSync(join(ROOT, 'src/data/knowledge.json'), 'utf8'));
  const chatSuggestions = knowledge.suggestions;
  if (metas.length !== 60) failures.push(`expected 60 metas, got ${metas.length}`);
  if (JSON.stringify(chatSuggestions) !== JSON.stringify(['Current role', 'Projects', 'Skills', 'Certifications', 'Contact'])) {
    failures.push(`default suggestions changed: ${chatSuggestions.join(', ')}`);
  }
  const defaultFit = knowledge.entries.find((entry) => entry.id === 'current-role');
  if (!defaultFit || !/Curi/i.test(defaultFit.answer) || /Tesla|Medtronic|xAI/i.test(defaultFit.answer)) {
    failures.push('default Current role answer is not the Curi knowledge entry');
  }

  for (const meta of metas) {
    const chips = editionSuggestions(meta);
    if (chips.length !== 3) failures.push(`${meta.slug}: ${chips.length} chips`);
    if (chips.some((chip) => !chip.includes(meta.name) && !chip.toLowerCase().includes((meta.industry || '').split(',')[0].toLowerCase()))) {
      failures.push(`${meta.slug}: a chip is missing company/industry`);
    }
    const fitQ = chips[0];
    if (!isEditionFitQuestion(fitQ, meta)) failures.push(`${meta.slug}: chip 0 is not a fit question`);
    const fit = formatEditionFitAnswer(meta, knowledge);
    const text = fit.text;
    if (!new RegExp(meta.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text)) {
      failures.push(`${meta.slug}: fit answer missing company name`);
    }
    if (!/not (an employee|affiliated)|not employment|not an employee/i.test(text)) {
      failures.push(`${meta.slug}: fit answer missing non-employment disclaimer`);
    }
    if (new RegExp(`\\b(employee|employed|contractor) of ${meta.name}\\b(?!.*not)`, 'i').test(text) && !/not an employee/i.test(text)) {
      failures.push(`${meta.slug}: fit answer looks like an employment claim`);
    }
    if (!/Curi|Databricks|Martian|DP-203|DP-600|DP-900|Snowflake/i.test(text)) {
      failures.push(`${meta.slug}: fit answer missing verified portfolio facts`);
    }
    if (!/not an employee/i.test(fit.text) && !/Independent recruiter showcase/i.test(fit.text)) {
      failures.push(`${meta.slug}: fit answer missing disclaimer`);
    }
  }
  return failures;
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

async function main() {
  const metas = await loadMetas();
  const logic = assertLogic(metas);
  if (logic.length) {
    console.error(`Logic checks failed:\n${logic.join('\n')}`);
    process.exit(1);
  }
  console.log('Logic: 60/60 edition chip + fit-answer checks passed. Default retrieval intact.');

  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('dist/ is missing. Run `npm run build` first.');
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

    const sampleMetas = SAMPLE.map((slug) => metas.find((item) => item.slug === slug));
    if (sampleMetas.some((item) => !item)) {
      throw new Error(`Missing sample meta for ${SAMPLE.join(', ')}`);
    }

    for (const meta of sampleMetas) {
      for (const vp of VIEWPORTS) {
        const label = `${meta.slug} ${vp.name}`;
        const page = await browser.newPage();
        const bucket = { console: [], page: [] };
        attachPage(page, bucket);
        await stubTelemetry(page);
        await page.setViewport(vp);
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
        await page.goto(`${PAGE}?company=${meta.slug}`, { waitUntil: 'load', timeout: 60000 });
        await page.waitForSelector('[data-chat-widget]', { timeout: 20000 });

        const issues = [];
        const widget = await page.$eval('[data-chat-widget]', (el) => el.getAttribute('data-chat-widget'));
        if (widget !== meta.slug) issues.push(`widget slug ${widget}`);

        const launcherAria = await page.$eval(
          '[data-chat-widget] button[aria-expanded="false"]',
          (el) => el.getAttribute('aria-label') || '',
        );
        await page.click('[data-chat-widget] button[aria-expanded="false"]');
        await page.waitForSelector('[role="dialog"]', { timeout: 10000 });

        const ui = await page.evaluate((company) => {
          const dialog = document.querySelector('[role="dialog"]');
          if (!dialog) return { chipCount: 0, chips: [], title: '', overflow: false, aria: '', companyInAria: false };
          const launcher = document.querySelector('[data-chat-widget] button[aria-expanded]');
          const chips = [...dialog.querySelectorAll('button')].filter(
            (btn) => btn.getAttribute('aria-label') !== 'Close chat' && btn.getAttribute('type') !== 'submit',
          );
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          const label = launcher?.getAttribute('aria-label') || '';
          return {
            chipCount: chips.length,
            chips: chips.map((btn) => (btn.textContent || '').trim()),
            title: dialog.querySelector('#ask-rithvik-title')?.textContent?.trim() || '',
            overflow,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            aria: label,
            companyInAria: label.includes(company),
          };
        }, meta.name);

        if (ui.chipCount !== 3) issues.push(`chips ${ui.chipCount}: ${ui.chips.join(' | ')}`);
        if (!ui.chips[0]?.includes(meta.name)) issues.push(`fit chip missing ${meta.name}`);
        if (!ui.title.includes(meta.name)) issues.push(`title missing company: ${ui.title}`);
        if (!launcherAria.includes(meta.name)) issues.push(`launcher aria missing company: ${launcherAria}`);
        if (ui.overflow) issues.push(`overflow ${ui.scrollWidth}>${ui.innerWidth}`);

        await page.evaluate(() => {
          const dialog = document.querySelector('[role="dialog"]');
          const chips = [...dialog.querySelectorAll('button')].filter(
            (btn) => btn.getAttribute('aria-label') !== 'Close chat' && btn.getAttribute('type') !== 'submit',
          );
          chips[0]?.click();
        });

        await page.waitForFunction(() => {
          const dialog = document.querySelector('[role="dialog"]');
          const bots = [...dialog.querySelectorAll('p')].map((p) => p.textContent || '');
          return bots.some((text) => /Independent recruiter showcase/i.test(text) && /not an employee/i.test(text));
        }, { timeout: 15000 });

        const answer = await page.evaluate(() => {
          const dialog = document.querySelector('[role="dialog"]');
          const texts = [...dialog.querySelectorAll('p')].map((p) => p.textContent || '');
          return texts.join('\n');
        });
        if (!new RegExp(meta.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(answer)) {
          issues.push('answer missing company name');
        }
        if (!/Curi|Databricks|Martian|DP-203|Snowflake/i.test(answer)) {
          issues.push('answer missing verified facts');
        }
        if (/I work at |employed by (?!them)/i.test(answer) && !/not an employee/i.test(answer)) {
          issues.push('answer looks like an employment claim');
        }

        const after = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        if (after.overflow) issues.push(`post-answer overflow ${after.scrollWidth}>${after.innerWidth}`);
        if (bucket.console.length) issues.push(`console: ${bucket.console.join(' | ')}`);
        if (bucket.page.length) issues.push(`pageerror: ${bucket.page.join(' | ')}`);

        await page.close();
        if (issues.length) failures.push(`FAIL ${label}: ${issues.join('; ')}`);
        else process.stdout.write('.');
      }
    }

    const defPage = await browser.newPage();
    const defBucket = { console: [], page: [] };
    attachPage(defPage, defBucket);
    await stubTelemetry(defPage);
    await defPage.setViewport(VIEWPORTS[0]);
    await defPage.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await defPage.goto(PAGE, { waitUntil: 'load', timeout: 60000 });
    await defPage.waitForSelector('[data-chat-widget="default"]', { timeout: 20000 });
    const defAria = await defPage.$eval(
      '[data-chat-widget] button[aria-expanded="false"]',
      (el) => el.getAttribute('aria-label') || '',
    );
    await defPage.click('[data-chat-widget] button[aria-expanded="false"]');
    await defPage.waitForSelector('[role="dialog"]', { timeout: 10000 });
    const defUi = await defPage.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      const chips = [...dialog.querySelectorAll('button')].filter(
        (btn) => btn.getAttribute('aria-label') !== 'Close chat' && btn.getAttribute('type') !== 'submit',
      );
      return {
        title: dialog.querySelector('#ask-rithvik-title')?.textContent?.trim() || '',
        chips: chips.map((btn) => (btn.textContent || '').trim()),
        aria: document.querySelector('[data-chat-widget] button[aria-expanded]')?.getAttribute('aria-label') || '',
      };
    });
    if (defUi.title !== 'Ask about Rithvik') failures.push(`FAIL default title: ${defUi.title}`);
    const { suggestions: expectedChips, entries } = JSON.parse(
      readFileSync(join(ROOT, 'src/data/knowledge.json'), 'utf8'),
    );
    if (defUi.chips.join(',') !== expectedChips.join(',')) {
      failures.push(`FAIL default chips: ${defUi.chips.join(', ')}`);
    }
    if (!/Ask about Rithvik/.test(defAria)) failures.push(`FAIL default launcher: ${defAria}`);
    for (const [question, id] of [
      ['What certifications does he list?', 'certifications'],
      ['What Microsoft certifications does Rithvik have?', 'aeo-microsoft-certifications'],
    ]) {
      await defPage.type('#ask-rithvik-input', question);
      await defPage.click('[role="dialog"] button[type="submit"]');
      const expected = entries.find((entry) => entry.id === id).answer;
      await defPage.waitForFunction((answer) =>
        [...document.querySelectorAll('[role="dialog"] p')].some((message) => message.textContent === answer),
      { timeout: 5000 }, expected);
    }
    if (!(await defPage.$('[role="dialog"] a[href$="#education"]')) || !(await defPage.$('#education'))) {
      failures.push('FAIL default certifications: missing link to the Education section');
    }
    if (defBucket.console.length) failures.push(`FAIL default console: ${defBucket.console.join(' | ')}`);
    await defPage.close();
    process.stdout.write('.');

    console.log('');
    if (failures.length) {
      console.error(`\n${failures.length} check(s) failed:\n${failures.join('\n')}`);
      await shutdown();
      process.exit(1);
    }
    console.log('PASS edition-aware chat on tesla, medtronic, databricks, target, xai at 1440 and 390. Default chat unchanged.');
    await shutdown();
  } catch (err) {
    console.error(err);
    await shutdown();
    process.exit(1);
  }
}

main();
