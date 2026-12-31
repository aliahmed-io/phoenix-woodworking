import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const baseUrl = 'http://127.0.0.1:3005';
const outDir = 'd:/Phoenix Woodworking/inspect_replica';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const consoleErrors = [];
const pageErrors = [];
const failedRequests = [];

page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => pageErrors.push(err.message));
page.on('response', (res) => {
  if (res.status() >= 400 && !res.url().includes('/api/auth/me')) {
    failedRequests.push({ url: res.url(), status: res.status() });
  }
});

// 1. Homepage multi-scroll captures
await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

// Dismiss cookie banner for clean section shots after capturing initial
await page.screenshot({ path: path.join(outDir, 'home_00_hero.png') });
const acceptBtn = page.getByRole('button', { name: 'Accept' });
if (await acceptBtn.isVisible().catch(() => false)) {
  await acceptBtn.click();
  await page.waitForTimeout(200);
}

const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
console.log('Replica home scrollHeight:', scrollHeight);

for (let i = 0; i <= 5; i++) {
  const pct = i / 5;
  await page.evaluate(
    (y) => window.scrollTo({ top: y, behavior: 'instant' }),
    Math.floor(scrollHeight * pct),
  );
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(outDir, `home_${String(i).padStart(2, '0')}_${Math.round(pct * 100)}pct.png`),
  });
}

// Check all images loaded cleanly
const imgAudit = await page.evaluate(() =>
  [...document.querySelectorAll('img')].map((img) => ({
    src: img.getAttribute('src'),
    complete: img.complete,
    naturalWidth: img.naturalWidth,
  })),
);
const brokenImgs = imgAudit.filter((i) => !i.complete || i.naturalWidth === 0);

// Mobile hero
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'mobile_home_00.png') });

// Subpages at desktop
await page.setViewportSize({ width: 1440, height: 900 });
for (const [name, route] of [
  ['gallery', '/gallery'],
  ['gift_cards', '/gift-cards'],
  ['shop', '/shop'],
  ['product_detail', '/shop/ols/products/antique-gold-dragon-pen-zebrawood'],
  ['privacy_policy', '/privacy-policy'],
  ['login', '/m/login'],
]) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(outDir, `${name}.png`) });
}

const summary = {
  scrollHeight,
  consoleErrors,
  pageErrors,
  failedRequests,
  totalHomeImages: imgAudit.length,
  brokenImages: brokenImgs,
};

fs.writeFileSync(path.join(outDir, 'audit_report.json'), JSON.stringify(summary, null, 2));
console.log('AUDIT SUMMARY:', JSON.stringify(summary, null, 2));
await browser.close();
process.exit(0);
