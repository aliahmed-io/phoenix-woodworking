import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const OUT_DIR = path.resolve('public/images/custom-icons');
fs.mkdirSync(OUT_DIR, { recursive: true });

// First copy the 2 photorealistic AI-generated wood macro photos
const ARTIFACT_DIR = 'C:/Users/aliha/.gemini/antigravity/brain/d17811e8-40a4-4171-9db3-4c6ca7d66d1e';
const aiCopies = [
  ['wood_curly_maple_1798766645645.jpg', 'wood-curly-maple.jpg'],
  ['wood_black_walnut_1798766652527.jpg', 'wood-black-walnut.jpg'],
];
for (const [srcName, dstName] of aiCopies) {
  const srcPath = path.join(ARTIFACT_DIR, srcName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(OUT_DIR, dstName));
  }
}

const WOOD_PARAMS = {
  'american-cherry': {
    baseHex: '#a65a38', grainHex: '#6e331b', accentHex: '#c77a53', poreHex: '#4f2210',
    ringFreq: 11, warp: 1.4,
  },
  padauk: {
    baseHex: '#9e3116', grainHex: '#5c1707', accentHex: '#c94c26', poreHex: '#3b0d03',
    ringFreq: 14, warp: 1.1,
  },
  zebrawood: {
    baseHex: '#cca05e', grainHex: '#2e1b0d', accentHex: '#e4c287', poreHex: '#1d1007',
    ringFreq: 16, warp: 0.9, stripes: true,
  },
  purpleheart: {
    baseHex: '#602b50', grainHex: '#34132a', accentHex: '#82426e', poreHex: '#210a1a',
    ringFreq: 13, warp: 1.1,
  },
  'box-elder-burl': {
    baseHex: '#be8e61', grainHex: '#68311a', accentHex: '#a33a22', poreHex: '#3e1a0c',
    ringFreq: 9, warp: 4.2, burl: true,
  },
  'deer-antler': {
    baseHex: '#eee7d9', grainHex: '#bfb096', accentHex: '#8d7d65', poreHex: '#6d5e48',
    ringFreq: 9, warp: 2.6, antler: true,
  },
  'acrylic-swirl': {
    baseHex: '#0a8e9f', grainHex: '#024d76', accentHex: '#44d4cf', poreHex: '#023c5c',
    ringFreq: 6, warp: 4.8, acrylic: true,
  },
  'whiskey-barrel': {
    baseHex: '#6d4d35', grainHex: '#2c1c12', accentHex: '#916a4c', poreHex: '#1b100a',
    ringFreq: 16, warp: 1.7,
  },
};

const PLATINGS = [
  { id: '24k-gold', hi: '#fff7d6', mid: '#e0b84c', deep: '#8f6916', rim: '#f8e18e', env: '#fff3c4' },
  { id: 'antique-gold', hi: '#f2e4bd', mid: '#b09144', deep: '#4f3f19', rim: '#cbb067', env: '#e8d8ad' },
  { id: 'antique-brass', hi: '#e8d6b0', mid: '#927542', deep: '#3f3017', rim: '#b89b66', env: '#dfd0b0' },
  { id: 'chrome', hi: '#ffffff', mid: '#c6cdd4', deep: '#49525a', rim: '#eef2f5', env: '#dce5ec' },
  { id: 'gunmetal', hi: '#b4bcc2', mid: '#565d63', deep: '#1e2226', rim: '#889199', env: '#9aa3aa' },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 640, height: 480 } });

// Render remaining 8 wood/material macro swatches with domain-warped FBM PBR grain + studio sheen
for (const [id, p] of Object.entries(WOOD_PARAMS)) {
  const dataUrl = await page.evaluate((cfg) => {
    const W = 512, H = 384;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(W, H);

    const hexToRgb = (h) => {
      const n = parseInt(h.replace('#', ''), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const lerp = (a, b, t) => a + (b - a) * t;
    const hash = (x, y) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };
    const noise = (x, y) => {
      const ix = Math.floor(x), iy = Math.floor(y);
      const fx = x - ix, fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      return lerp(
        lerp(hash(ix, iy), hash(ix + 1, iy), ux),
        lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), ux),
        uy
      );
    };
    const fbm = (x, y) => {
      let v = 0, a = 0.5, f = 1;
      for (let i = 0; i < 5; i++) {
        v += a * noise(x * f, y * f);
        f *= 2.02; a *= 0.5;
      }
      return v;
    };

    const base = hexToRgb(cfg.baseHex);
    const grain = hexToRgb(cfg.grainHex);
    const accent = hexToRgb(cfg.accentHex);
    const pore = hexToRgb(cfg.poreHex);

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const v = y / H;
        const n1 = fbm(u * 4.5, v * 12.0);
        const n2 = fbm(u * 10.0 + n1 * cfg.warp * 0.45, v * 18.0 + n1 * 0.9);
        const fine = fbm(u * 90.0, v * 6.0);

        let t = 0;
        let a = 0;
        if (cfg.stripes) {
          const band = Math.sin((u * 0.35 + v * 1.1) * Math.PI * cfg.ringFreq + n1 * 2.8);
          t = Math.pow(0.5 + 0.5 * band, 2.2);
          a = Math.max(0, Math.sin((u * 0.35 + v * 1.1) * Math.PI * cfg.ringFreq * 0.5 + n2) * 0.35);
        } else if (cfg.burl) {
          const dx = u - 0.32, dy = v - 0.45;
          const r = Math.sqrt(dx * dx + dy * dy);
          const swirl = fbm(u * 8.0 + Math.sin(r * 14.0) * 0.8, v * 8.0 + Math.cos(r * 12.0) * 0.8);
          t = Math.max(0, Math.min(1, swirl * 1.25 - 0.15));
          a = Math.max(0, Math.sin(swirl * 16.0) * 0.45);
        } else if (cfg.acrylic) {
          const w1 = fbm(u * 3.5 + n1 * 2.2, v * 3.5 + n2 * 2.0);
          const w2 = Math.sin((u * 4.2 + v * 3.0 + w1 * 4.0) * Math.PI);
          t = 0.5 + 0.5 * w2;
          a = Math.pow(Math.max(0, Math.sin((u * 2.6 - v * 3.4 + w1 * 3.2) * Math.PI)), 2.5) * 0.85;
        } else if (cfg.antler) {
          const streaks = fbm(u * 2.5, v * 16.0 + n1 * 1.8);
          t = Math.pow(streaks, 1.45);
          a = Math.max(0, (noise(u * 40.0, v * 40.0) - 0.55) * 0.9);
        } else {
          const ring = Math.sin((v * cfg.ringFreq + n1 * cfg.warp * 2.1 + n2 * 0.6) * Math.PI);
          t = Math.pow(0.5 + 0.5 * ring, 1.8) * 0.85 + fine * 0.15;
          a = Math.pow(Math.max(0, ring), 3.0) * 0.4;
        }

        let r = lerp(base[0], grain[0], t);
        let g = lerp(base[1], grain[1], t);
        let b = lerp(base[2], grain[2], t);

        r = lerp(r, accent[0], a);
        g = lerp(g, accent[1], a);
        b = lerp(b, accent[2], a);

        // Fine open wood pore micro-streaks (skip for acrylic)
        if (!cfg.acrylic) {
          const poreMask = Math.max(0, fine - 0.68) * (cfg.antler ? 0.55 : 0.95);
          r = lerp(r, pore[0], poreMask);
          g = lerp(g, pore[1], poreMask);
          b = lerp(b, pore[2], poreMask);
        }

        // Subtle overhead diagonal studio sheen & soft edge vignette
        const sheen = Math.exp(-Math.pow((u * 0.75 + v * 0.55 - 0.45), 2) / 0.18) * (cfg.acrylic ? 24 : 16);
        const vig = 1 - Math.pow((u - 0.5) * 1.15, 2) * 0.12 - Math.pow((v - 0.5) * 1.15, 2) * 0.12;

        const idx = (y * W + x) * 4;
        img.data[idx] = Math.max(0, Math.min(255, r * vig + sheen));
        img.data[idx + 1] = Math.max(0, Math.min(255, g * vig + sheen));
        img.data[idx + 2] = Math.max(0, Math.min(255, b * vig + sheen));
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.92);
  }, p);

  fs.writeFileSync(
    path.join(OUT_DIR, `wood-${id}.jpg`),
    Buffer.from(dataUrl.split(',')[1], 'base64')
  );
}

// Render 5 studio-lit luxury metallic hardware plating spheres/medallions on pure white #FFFFFF
for (const pl of PLATINGS) {
  const dataUrl = await page.evaluate((m) => {
    const S = 384;
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');

    // Pure solid white background for seamless mix-blend-multiply
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, S, S);

    const cx = S / 2;
    const cy = S / 2 - 6;
    const R = 118;

    // Soft natural studio contact shadow directly below
    const shadow = ctx.createRadialGradient(cx, cy + R + 12, 8, cx, cy + R + 12, 108);
    shadow.addColorStop(0, 'rgba(30, 35, 42, 0.28)');
    shadow.addColorStop(0.5, 'rgba(30, 35, 42, 0.08)');
    shadow.addColorStop(1, 'rgba(30, 35, 42, 0)');
    ctx.save();
    ctx.translate(cx, cy + R + 12);
    ctx.scale(1, 0.26);
    ctx.translate(-cx, -(cy + R + 12));
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(cx, cy + R + 12, 108, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Clip to polished metallic orb
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    // Base studio metallic body gradient
    const body = ctx.createRadialGradient(cx - R * 0.34, cy - R * 0.36, R * 0.06, cx, cy, R * 1.15);
    body.addColorStop(0, m.hi);
    body.addColorStop(0.32, m.rim);
    body.addColorStop(0.62, m.mid);
    body.addColorStop(0.88, m.deep);
    body.addColorStop(1, m.mid);
    ctx.fillStyle = body;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Subtle studio horizon band reflection across equator for true metallic feel
    const band = ctx.createLinearGradient(0, cy - R * 0.45, 0, cy + R * 0.5);
    band.addColorStop(0, 'rgba(255,255,255,0)');
    band.addColorStop(0.42, 'rgba(255,255,255,0.16)');
    band.addColorStop(0.5, 'rgba(0,0,0,0.22)');
    band.addColorStop(0.65, 'rgba(255,255,255,0.08)');
    band.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = band;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Softbox key specular highlight
    ctx.save();
    ctx.translate(cx - R * 0.36, cy - R * 0.38);
    ctx.rotate(-0.62);
    const spec = ctx.createRadialGradient(0, 0, 2, 0, 0, R * 0.44);
    spec.addColorStop(0, 'rgba(255,255,255,0.92)');
    spec.addColorStop(0.45, 'rgba(255,255,255,0.35)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.scale(1.15, 0.72);
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Lower bounce light rim (fresnel sheen)
    const rim = ctx.createRadialGradient(cx + R * 0.15, cy + R * 0.48, R * 0.1, cx, cy, R);
    rim.addColorStop(0, 'rgba(255,255,255,0)');
    rim.addColorStop(0.76, 'rgba(255,255,255,0)');
    rim.addColorStop(0.95, m.env);
    rim.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = rim;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.globalAlpha = 1;

    ctx.restore();

    // Crisp hairline bevel stroke around orb
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    return canvas.toDataURL('image/jpeg', 0.94);
  }, pl);

  fs.writeFileSync(
    path.join(OUT_DIR, `plating-${pl.id}.jpg`),
    Buffer.from(dataUrl.split(',')[1], 'base64')
  );
}

await browser.close();
console.log('Generated wood & plating swatches:', fs.readdirSync(OUT_DIR).filter((f) => f.startsWith('wood-') || f.startsWith('plating-')));
