import * as THREE from 'three';

export interface WoodPbrParams {
  baseHex: string;
  grainHex: string;
  accentHex: string;
  poreHex: string;
  ringFreq: number;
  warp: number;
  stripes?: boolean;
  burl?: boolean;
  antler?: boolean;
  acrylic?: boolean;
  curly?: boolean;
}

const WOOD_PBR_MAP: Record<string, WoodPbrParams> = {
  'curly-maple': {
    baseHex: '#e7cfa6',
    grainHex: '#c3975d',
    accentHex: '#f6e8cb',
    poreHex: '#a57b46',
    ringFreq: 14,
    warp: 1.5,
    curly: true,
  },
  'black-walnut': {
    baseHex: '#523623',
    grainHex: '#28170d',
    accentHex: '#6e4b32',
    poreHex: '#1b0f08',
    ringFreq: 12,
    warp: 2.0,
  },
  'american-cherry': {
    baseHex: '#a65a38',
    grainHex: '#6e331b',
    accentHex: '#c77a53',
    poreHex: '#4f2210',
    ringFreq: 11,
    warp: 1.4,
  },
  padauk: {
    baseHex: '#9e3116',
    grainHex: '#5c1707',
    accentHex: '#c94c26',
    poreHex: '#3b0d03',
    ringFreq: 14,
    warp: 1.1,
  },
  zebrawood: {
    baseHex: '#cca05e',
    grainHex: '#2e1b0d',
    accentHex: '#e4c287',
    poreHex: '#1d1007',
    ringFreq: 20,
    warp: 0.85,
    stripes: true,
  },
  purpleheart: {
    baseHex: '#602b50',
    grainHex: '#34132a',
    accentHex: '#82426e',
    poreHex: '#210a1a',
    ringFreq: 13,
    warp: 1.1,
  },
  'box-elder-burl': {
    baseHex: '#be8e61',
    grainHex: '#68311a',
    accentHex: '#a33a22',
    poreHex: '#3e1a0c',
    ringFreq: 9,
    warp: 4.2,
    burl: true,
  },
  'deer-antler': {
    baseHex: '#eee7d9',
    grainHex: '#bfb096',
    accentHex: '#8d7d65',
    poreHex: '#6d5e48',
    ringFreq: 9,
    warp: 2.6,
    antler: true,
  },
  'acrylic-swirl': {
    baseHex: '#0a8e9f',
    grainHex: '#024d76',
    accentHex: '#44d4cf',
    poreHex: '#023c5c',
    ringFreq: 6,
    warp: 4.8,
    acrylic: true,
  },
  'whiskey-barrel': {
    baseHex: '#6d4d35',
    grainHex: '#2c1c12',
    accentHex: '#916a4c',
    poreHex: '#1b100a',
    ringFreq: 16,
    warp: 1.7,
  },
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = Number.parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy);
  const b = hash2d(ix + 1, iy);
  const c = hash2d(ix, iy + 1);
  const d = hash2d(ix + 1, iy + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

function fbm(x: number, y: number): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    value += amp * valueNoise(x * freq, y * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return value;
}

function resolveFontFamily(fontId: string): string {
  switch (fontId) {
    case 'cursive-script':
      return "'Kaushan Script', Georgia, serif";
    case 'modern-sans':
      return "'Lato', Arial, sans-serif";
    case 'classic-serif':
    default:
      return "Georgia, 'Times New Roman', serif";
  }
}

export interface WoodTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createWoodTextureSet(options: {
  woodId: string;
  engravingText?: { line1: string; line2: string; font: string; fill?: 'natural-burn' | 'gold-fill' | 'silver-fill' };
}): WoodTextureSet {
  const width = 512;
  const height = 512;
  const params = WOOD_PBR_MAP[options.woodId] ?? WOOD_PBR_MAP.padauk!;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  const colorImg = cCtx.createImageData(width, height);
  const bumpImg = bCtx.createImageData(width, height);

  const baseRgb = hexToRgb(params.baseHex);
  const grainRgb = hexToRgb(params.grainHex);
  const accentRgb = hexToRgb(params.accentHex);
  const poreRgb = hexToRgb(params.poreHex);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const angle = nx * Math.PI * 2;
      const cx = Math.cos(angle) * 1.35 + 2.5;
      const cz = Math.sin(angle) * 1.35 + 2.5;

      const n = fbm(cx * 2.1, ny * 1.6 + cz * 0.45);
      const fiber = valueNoise(cx * 26, ny * 7.5 + cz * 2.0);
      const microPore = valueNoise(cx * 48, ny * 18);

      let grainVal = 0;
      let accentVal = 0;

      if (params.acrylic) {
        const swirl = Math.sin((cx * 1.4 + ny * params.ringFreq + n * params.warp) * Math.PI);
        grainVal = 0.5 + 0.5 * swirl;
        accentVal = Math.max(0, Math.sin((nx * 4 + ny * 6 + n * 4.5) * Math.PI)) * 0.7;
      } else if (params.burl) {
        const clusters = fbm(cx * 3.8 + n * 2.0, ny * 4.5 + cz * 1.8);
        grainVal = 0.5 + 0.5 * Math.sin(clusters * params.ringFreq * Math.PI);
        accentVal = Math.max(0, (n - 0.5) * 2.0);
      } else if (params.antler) {
        grainVal = n * 0.65 + fiber * 0.35;
        accentVal = microPore > 0.72 ? 0.55 : 0;
      } else if (params.stripes) {
        const wave = Math.sin((cx * params.ringFreq * 0.45 + ny * 0.8 + n * params.warp) * Math.PI);
        grainVal = wave > 0.05 ? Math.min(1, wave * 1.55) : 0;
        accentVal = 0.22 * (1 - grainVal) + fiber * 0.12;
      } else {
        const ring = Math.sin((cx * params.ringFreq * 0.32 + ny * 1.2 + n * params.warp) * Math.PI);
        grainVal = 0.5 + 0.5 * ring;
        if (params.curly) {
          const curl = 0.5 + 0.5 * Math.sin((ny * 26 + n * 2.2) * Math.PI);
          accentVal = curl * 0.6;
        } else {
          accentVal = fiber * 0.24;
        }
      }

      const idx = (y * width + x) * 4;
      let r = lerp(baseRgb[0], grainRgb[0], grainVal);
      let g = lerp(baseRgb[1], grainRgb[1], grainVal);
      let b = lerp(baseRgb[2], grainRgb[2], grainVal);

      r = lerp(r, accentRgb[0], accentVal);
      g = lerp(g, accentRgb[1], accentVal);
      b = lerp(b, accentRgb[2], accentVal);

      let poreDip = 0;
      if (!params.acrylic && microPore > 0.83) {
        poreDip = (microPore - 0.83) * 3.8;
        r = lerp(r, poreRgb[0], poreDip * 0.55);
        g = lerp(g, poreRgb[1], poreDip * 0.55);
        b = lerp(b, poreRgb[2], poreDip * 0.55);
      }

      colorImg.data[idx] = Math.max(0, Math.min(255, Math.round(r)));
      colorImg.data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      colorImg.data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      colorImg.data[idx + 3] = 255;

      const bumpLevel = params.acrylic
        ? 128
        : Math.max(
            0,
            Math.min(
              255,
              Math.round(128 + (grainVal - 0.5) * 65 + (fiber - 0.5) * 55 - poreDip * 75),
            ),
          );
      bumpImg.data[idx] = bumpLevel;
      bumpImg.data[idx + 1] = bumpLevel;
      bumpImg.data[idx + 2] = bumpLevel;
      bumpImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(colorImg, 0, 0);
  bCtx.putImageData(bumpImg, 0, 0);

  if (options.engravingText && (options.engravingText.line1 || options.engravingText.line2)) {
    const fontCss = resolveFontFamily(options.engravingText.font);
    const lines = [options.engravingText.line1, options.engravingText.line2].filter(Boolean);

    const drawText = (ctx: CanvasRenderingContext2D, fill: string, shadow?: string) => {
      ctx.save();
      ctx.translate(width * 0.25, height * 0.5);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = fill;
      if (shadow) {
        ctx.shadowColor = shadow;
        ctx.shadowBlur = 1.5;
      }
      if (lines.length === 1) {
        ctx.font = `700 24px ${fontCss}`;
        ctx.fillText(lines[0] ?? '', 0, 0, 320);
      } else {
        ctx.font = `700 21px ${fontCss}`;
        ctx.fillText(lines[0] ?? '', 0, -14, 320);
        ctx.font = `400 16px ${fontCss}`;
        ctx.fillText(lines[1] ?? '', 0, 14, 320);
      }
      ctx.restore();
    };

    const isDark =
      options.woodId === 'black-walnut' ||
      options.woodId === 'purpleheart' ||
      options.woodId === 'whiskey-barrel';

    let fillCss = isDark ? 'rgba(232, 206, 160, 0.92)' : 'rgba(26, 13, 5, 0.90)';
    if (options.engravingText.fill === 'gold-fill') {
      fillCss = '#f4d372';
    } else if (options.engravingText.fill === 'silver-fill') {
      fillCss = '#e6edf2';
    }

    drawText(cCtx, fillCss, 'rgba(0,0,0,0.35)');
    drawText(bCtx, 'rgba(20, 20, 20, 1.0)');
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createWalnutBoxTexture(engraving?: {
  line1: string;
  line2: string;
  font: string;
  fill?: 'natural-burn' | 'gold-fill' | 'silver-fill';
}): THREE.CanvasTexture {
  const width = 512;
  const height = 200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#4c3220');
  grad.addColorStop(0.5, '#3e2718');
  grad.addColorStop(1, '#49301e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * height;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,215,170,0.035)' : 'rgba(12,6,2,0.095)';
    ctx.fillRect(0, y, width, 1.5 + (i % 4));
  }

  ctx.strokeStyle = 'rgba(218, 184, 134, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 14, width - 32, height - 28);

  if (engraving && (engraving.line1 || engraving.line2)) {
    const fontCss = resolveFontFamily(engraving.font);
    const lines = [engraving.line1, engraving.line2].filter(Boolean);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (engraving.fill === 'gold-fill') {
      ctx.fillStyle = '#f5d472';
    } else if (engraving.fill === 'silver-fill') {
      ctx.fillStyle = '#e7eef4';
    } else {
      ctx.fillStyle = 'rgba(238, 214, 172, 0.94)';
    }

    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 2;

    if (lines.length === 1) {
      ctx.font = `700 34px ${fontCss}`;
      ctx.fillText(lines[0] ?? '', width / 2, height / 2, 440);
    } else if (lines.length >= 2) {
      ctx.font = `700 30px ${fontCss}`;
      ctx.fillText(lines[0] ?? '', width / 2, height / 2 - 20, 440);
      ctx.font = `400 22px ${fontCss}`;
      ctx.fillText(lines[1] ?? '', width / 2, height / 2 + 21, 440);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createFiligreeBandTexture(baseHex: string): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
} {
  const width = 512;
  const height = 128;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  cCtx.fillStyle = baseHex;
  cCtx.fillRect(0, 0, width, height);
  bCtx.fillStyle = '#c8c8c8';
  bCtx.fillRect(0, 0, width, height);

  const drawPattern = (ctx: CanvasRenderingContext2D, stroke: string, lw: number) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    // Top & bottom border fillets
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(width, 14);
    ctx.moveTo(0, height - 14);
    ctx.lineTo(width, height - 14);
    ctx.stroke();

    // Repeating diamond + scroll filigree motif around band
    const repeats = 16;
    const step = width / repeats;
    for (let i = 0; i < repeats; i++) {
      const cx = (i + 0.5) * step;
      const cy = height / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 30);
      ctx.lineTo(cx + step * 0.42, cy);
      ctx.lineTo(cx, cy + 30);
      ctx.lineTo(cx - step * 0.42, cy);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  drawPattern(cCtx, 'rgba(20, 15, 8, 0.72)', 3);
  drawPattern(bCtx, '#202020', 4);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createFountainNibTexture(twoTone: boolean): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e8c45e';
  ctx.fillRect(0, 0, size, size);

  if (twoTone) {
    // Rhodium silver center panel framed by 24k gold borders
    ctx.fillStyle = '#dce3e8';
    ctx.beginPath();
    ctx.moveTo(size * 0.25, size * 0.12);
    ctx.lineTo(size * 0.75, size * 0.12);
    ctx.lineTo(size * 0.62, size * 0.85);
    ctx.lineTo(size * 0.38, size * 0.85);
    ctx.closePath();
    ctx.fill();
  }

  // Ornate filigree border lines & scrollwork
  ctx.strokeStyle = 'rgba(72, 48, 12, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(size * 0.22, size * 0.1);
  ctx.quadraticCurveTo(size * 0.18, size * 0.5, size * 0.42, size * 0.82);
  ctx.moveTo(size * 0.78, size * 0.1);
  ctx.quadraticCurveTo(size * 0.82, size * 0.5, size * 0.58, size * 0.82);
  ctx.stroke();

  // Central ink slit
  ctx.strokeStyle = '#1b1408';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.42);
  ctx.lineTo(size * 0.5, size * 0.98);
  ctx.stroke();

  // Fine nib stamp text
  ctx.fillStyle = 'rgba(65, 42, 10, 0.75)';
  ctx.font = '700 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('IRIDIUM', size * 0.5, size * 0.32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
