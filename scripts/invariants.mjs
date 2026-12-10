// Requires the site running on :3000 and `npm i -D puppeteer-core`.
// Usage: node scripts/invariants.mjs
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = process.env.OUT || 'shots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-device-scale-factor=1'],
});

const report = {};

for (const width of [375, 768, 1440]) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('pageerror: ' + err.message));
  page.on('requestfailed', (req) => errors.push('requestfailed: ' + req.url()));

  await page.setViewport({ width, height: width === 1440 ? 900 : 812, deviceScaleFactor: 1 });
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 700));

  // walk the page so every whileInView reveal has fired
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await new Promise((r) => setTimeout(r, 90));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 500));

  const invariants = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    const vw = window.innerWidth;
    const wide = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > vw + 1 || r.left < -1);
      })
      .slice(0, 8)
      .map((el) => ({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), right: Math.round(el.getBoundingClientRect().right) }));
    const tall = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const parent = el.parentElement?.getBoundingClientRect();
        const style = getComputedStyle(el);
        return parent && r.height > parent.height + 2 && r.height > 40 && style.position !== 'fixed' && style.position !== 'absolute' && style.display !== 'inline';
      })
      .slice(0, 6)
      .map((el) => ({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), h: Math.round(el.getBoundingClientRect().height) }));
    return {
      docScrollWidth: document.documentElement.scrollWidth,
      innerWidth: vw,
      duplicateIds: [...new Set(dupes)],
      overflowing: wide,
      tallerThanParent: tall,
      height: document.body.scrollHeight,
      fonts: document.fonts.status,
    };
  });

  const file = `${OUT}/pulse-${width}.png`;
  await page.screenshot({ path: file, fullPage: true });

  // detail crops at desktop width
  if (width === 1440) {
    for (const [name, selector] of [['demo', '#demo'], ['workflow', '#workflow'], ['features', '#features'], ['pricing', '#pricing'], ['changelog', '#changelog']]) {
      const el = await page.$(selector);
      if (el) await el.screenshot({ path: `${OUT}/detail-${name}.png` });
    }
    await page.screenshot({ path: `${OUT}/hero-1440.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  }

  report[width] = { errors, invariants, file };
  await page.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
