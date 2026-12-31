import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = 'd:/Phoenix Woodworking/inspect_ref';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});
const page = await context.newPage();

const report = {
  home: {},
  gallery: {},
  shop: {},
  giftCards: {},
  privacy: {},
  apiCalls: [],
};

page.on('response', async (res) => {
  const url = res.url();
  if (
    url.includes('ols') ||
    url.includes('onlinestore') ||
    url.includes('commerce') ||
    url.includes('catalog') ||
    url.includes('products') ||
    url.includes('storefront')
  ) {
    const ct = res.headers()['content-type'] || '';
    let preview = '';
    if (ct.includes('json')) {
      try {
        preview = (await res.text()).slice(0, 1500);
      } catch {
        // ignore
      }
    }
    report.apiCalls.push({ url, status: res.status(), contentType: ct, preview });
  }
});

// 1. Homepage
console.log('Inspecting / ...');
await page.goto('https://phoenix-woodworking.com/', { waitUntil: 'domcontentloaded', timeout: 45000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: path.join(outDir, 'home_00_initial.png') });

const homeScrollHeight = await page.evaluate(() => document.body.scrollHeight);
console.log('Home scrollHeight:', homeScrollHeight);
report.home.scrollHeight = homeScrollHeight;

const steps = 6;
for (let i = 0; i <= steps; i++) {
  const pct = i / steps;
  await page.evaluate(
    (y) => window.scrollTo({ top: y, behavior: 'instant' }),
    Math.floor(homeScrollHeight * pct),
  );
  await page.waitForTimeout(900);
  const name = `home_${String(i).padStart(2, '0')}_${Math.round(pct * 100)}pct.png`;
  await page.screenshot({ path: path.join(outDir, name) });
}

report.home.dom = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('img')].map((img) => ({
    src: img.currentSrc || img.getAttribute('src') || img.getAttribute('data-srclazy') || '',
    alt: img.alt || '',
    w: img.naturalWidth,
    h: img.naturalHeight,
  }));
  const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => ({
    tag: h.tagName,
    text: h.textContent?.trim(),
  }));
  const captions = [...document.querySelectorAll('[data-aid="GALLERY_CAPTION_RENDERED"]')].map(
    (c) => c.textContent?.trim(),
  );
  return { imgs, headings, captions };
});

// Mobile home
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, 'mobile_home_00.png') });

await page.setViewportSize({ width: 1440, height: 900 });

// 2. Gallery
console.log('Inspecting /gallery ...');
await page.goto('https://phoenix-woodworking.com/gallery', { waitUntil: 'domcontentloaded', timeout: 45000 });
await page.waitForTimeout(2000);
await page.screenshot({ path: path.join(outDir, 'gallery_00_top.png') });
const galHeight = await page.evaluate(() => document.body.scrollHeight);
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight * 0.5, behavior: 'instant' }));
await page.waitForTimeout(1000);
await page.screenshot({ path: path.join(outDir, 'gallery_01_mid.png') });
report.gallery = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('img')].map((img) => ({
    src: img.currentSrc || img.getAttribute('src') || '',
    alt: img.alt || '',
  }));
  return { scrollHeight: document.body.scrollHeight, count: imgs.length, imgs };
});
console.log('Gallery scrollHeight:', galHeight, 'imgs:', report.gallery.count);

// 3. Gift Cards
console.log('Inspecting /gift-cards ...');
await page.goto('https://phoenix-woodworking.com/gift-cards', { waitUntil: 'domcontentloaded', timeout: 45000 });
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(outDir, 'gift_cards.png') });
report.giftCards.scrollHeight = await page.evaluate(() => document.body.scrollHeight);

// 4. Shop & Products
console.log('Inspecting /shop ...');
await page.goto('https://phoenix-woodworking.com/shop', { waitUntil: 'domcontentloaded', timeout: 45000 });
await page.waitForTimeout(4000);
await page.screenshot({ path: path.join(outDir, 'shop_00_top.png') });
report.shop.scrollHeight = await page.evaluate(() => document.body.scrollHeight);
report.shop.text = await page.evaluate(() => document.body.innerText.slice(0, 4000));
report.shop.imgs = await page.evaluate(() =>
  [...document.querySelectorAll('img')].map((img) => ({
    src: img.currentSrc || img.getAttribute('src') || '',
    alt: img.alt || '',
  })),
);

console.log('Inspecting /shop/ols/all ...');
await page.goto('https://phoenix-woodworking.com/shop/ols/all', { waitUntil: 'domcontentloaded', timeout: 45000 });
await page.waitForTimeout(4000);
await page.screenshot({ path: path.join(outDir, 'shop_all.png') });
report.shop.allText = await page.evaluate(() => document.body.innerText.slice(0, 4000));

// 5. Privacy Policy
console.log('Inspecting /privacy-policy ...');
await page.goto('https://phoenix-woodworking.com/privacy-policy', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, 'privacy_policy.png') });
report.privacy.fullText = await page.evaluate(() => document.body.innerText);

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log('Done! Saved screenshots & report.json to', outDir);
await browser.close();
process.exit(0);
