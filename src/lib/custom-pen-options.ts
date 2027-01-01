export type WoodCategory = 'Domestic Classics' | 'Exotic & Figured' | 'Specialty & Alternative';

export interface WoodOption {
  id: string;
  name: string;
  category: WoodCategory;
  originNote: string;
  grainNote: string;
  swatchGradient: string;
  priceAdderCents: number;
  heavilyFigured?: boolean;
}

export interface FinishOption {
  id: 'ca-gloss' | 'ca-satin' | 'pen-oil' | 'friction-polish' | 'paste-wax';
  name: string;
  sheen: string;
  durability: 'Extreme' | 'Moderate' | 'Low–Moderate' | 'Low';
  durabilityScore: number; // 1-5
  handFeel: string;
  bestFor: string;
  description: string;
  priceAdderCents: number;
  recommended?: boolean;
}

export interface PenStyleOption {
  id: string;
  name: string;
  description: string;
  basePriceCents: number;
}

export interface PlatingOption {
  id: string;
  name: string;
  swatchColor: string;
  priceAdderCents: number;
}

export interface GiftBoxOption {
  id: 'velvet-sleeve' | 'single-wood-box' | 'double-wood-box' | 'display-window-box';
  name: string;
  description: string;
  priceAdderCents: number;
}

export const WOOD_CATEGORIES: WoodCategory[] = [
  'Domestic Classics',
  'Exotic & Figured',
  'Specialty & Alternative',
];

export const WOOD_OPTIONS: WoodOption[] = [
  {
    id: 'curly-maple',
    name: 'Curly Maple',
    category: 'Domestic Classics',
    originNote: 'North America · Light Tone',
    grainNote: 'Bright creamy tone with rippling chatoyant curl. Cleanest wood for laser engraving.',
    swatchGradient: 'linear-gradient(135deg, #e7d0a7 0%, #d4b27d 45%, #f0deb9 70%, #c9a36a 100%)',
    priceAdderCents: 0,
  },
  {
    id: 'black-walnut',
    name: 'Black Walnut',
    category: 'Domestic Classics',
    originNote: 'North America · Dark Tone',
    grainNote: 'Rich chocolate brown with straight, refined grain. Classic executive favorite.',
    swatchGradient: 'linear-gradient(135deg, #4b3322 0%, #3a2618 50%, #61432d 100%)',
    priceAdderCents: 0,
  },
  {
    id: 'american-cherry',
    name: 'American Cherry',
    category: 'Domestic Classics',
    originNote: 'North America · Warm Tone',
    grainNote: 'Smooth satin grain that deepens to a warm reddish amber over years of handling.',
    swatchGradient: 'linear-gradient(135deg, #a45a3a 0%, #8c482c 50%, #b86c48 100%)',
    priceAdderCents: 0,
  },
  {
    id: 'padauk',
    name: 'Padauk',
    category: 'Exotic & Figured',
    originNote: 'West Africa · Crimson Tone',
    grainNote: 'Vibrant vermilion-red timber featured in our signature Classic Elite 2 pen.',
    swatchGradient: 'linear-gradient(135deg, #9c3318 0%, #7c2410 50%, #b84220 100%)',
    priceAdderCents: 1000,
  },
  {
    id: 'zebrawood',
    name: 'Zebrawood',
    category: 'Exotic & Figured',
    originNote: 'Central Africa · Striped Grain',
    grainNote: 'Bold contrasting golden-tan and dark espresso stripes. Unmistakable visual impact.',
    swatchGradient: 'repeating-linear-gradient(115deg, #c79a58 0px, #c79a58 8px, #3b2615 8px, #3b2615 13px)',
    priceAdderCents: 1500,
    heavilyFigured: true,
  },
  {
    id: 'purpleheart',
    name: 'Purpleheart',
    category: 'Exotic & Figured',
    originNote: 'Central & South America · Violet',
    grainNote: 'Dense, naturally deep-purple exotic hardwood that turns to a glass-like polish.',
    swatchGradient: 'linear-gradient(135deg, #5d2d4e 0%, #441f38 50%, #723960 100%)',
    priceAdderCents: 1200,
  },
  {
    id: 'box-elder-burl',
    name: 'Box Elder Burl',
    category: 'Exotic & Figured',
    originNote: 'Stabilized Burl · Figured',
    grainNote: 'Swirling one-of-a-kind burl figure with vivid flame streaks. Collector grade.',
    swatchGradient: 'radial-gradient(circle at 30% 35%, #d6b68a 0%, #9b5130 45%, #5b301c 100%)',
    priceAdderCents: 2500,
    heavilyFigured: true,
  },
  {
    id: 'deer-antler',
    name: 'Natural Deer Antler',
    category: 'Specialty & Alternative',
    originNote: 'Stabilized Natural Material',
    grainNote: 'Authentic shed antler with organic ivory, tan, and bone texture. Outdoors favorite.',
    swatchGradient: 'linear-gradient(135deg, #eae4d6 0%, #c9bca4 50%, #9c8d75 100%)',
    priceAdderCents: 2500,
    heavilyFigured: true,
  },
  {
    id: 'acrylic-swirl',
    name: 'Acrylic Swirl Resin',
    category: 'Specialty & Alternative',
    originNote: 'Hand-Poured Polymer · Vibrant',
    grainNote: 'Luminous marbled colors (turquoise, amber, cobalt) with effortless moisture resistance.',
    swatchGradient: 'linear-gradient(135deg, #0b8a9b 0%, #10a5a8 45%, #02537e 100%)',
    priceAdderCents: 1000,
  },
  {
    id: 'whiskey-barrel',
    name: 'Whiskey Barrel Oak',
    category: 'Specialty & Alternative',
    originNote: 'Reclaimed Charred White Oak',
    grainNote: 'Authentic retired bourbon barrel stave wood — a story-rich gift for collectors.',
    swatchGradient: 'linear-gradient(135deg, #6e4f37 0%, #3d2a1c 60%, #866247 100%)',
    priceAdderCents: 2000,
  },
];

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'ca-gloss',
    name: 'CA Glue — High Gloss',
    sheen: 'Mirror Gloss',
    durability: 'Extreme',
    durabilityScore: 5,
    handFeel: 'Glass-smooth sealed shell',
    bestFor: 'Daily carry, gifts & heavy use',
    description:
      'Multiple cured layers of cyanoacrylate wet-sanded and micro-mesh buffed for maximum moisture and wear resistance.',
    priceAdderCents: 0,
    recommended: true,
  },
  {
    id: 'ca-satin',
    name: 'CA Glue — Satin / Matte',
    sheen: 'Low-Glare Satin',
    durability: 'Extreme',
    durabilityScore: 5,
    handFeel: 'Silky smooth, hides fingerprints',
    bestFor: 'Modern executive & daily carry',
    description:
      'All the waterproof durability of a cured CA barrier with an understated, refined satin sheen that resists scuffs.',
    priceAdderCents: 500,
  },
  {
    id: 'pen-oil',
    name: 'Natural Pen Oil',
    sheen: 'Warm Natural Satin',
    durability: 'Moderate',
    durabilityScore: 3,
    handFeel: 'Warm, tactile bare wood',
    bestFor: 'Desk display & collector pieces',
    description:
      'Penetrating oil rubbed into the fibers to highlight grain depth while keeping the unmistakable feel of real wood.',
    priceAdderCents: 0,
  },
  {
    id: 'friction-polish',
    name: 'Friction Polish (Shellac)',
    sheen: 'Soft Classic Gloss',
    durability: 'Low–Moderate',
    durabilityScore: 2,
    handFeel: 'Warm, classic smooth polish',
    bestFor: 'Light use & presentation pens',
    description:
      'Traditional heat-cured shellac blend producing a warm classic luster. Develops a subtle patina with age.',
    priceAdderCents: 0,
  },
  {
    id: 'paste-wax',
    name: 'Renaissance / Paste Wax',
    sheen: 'Velvety Soft Sheen',
    durability: 'Low',
    durabilityScore: 1,
    handFeel: 'Velvety heirloom wood feel',
    bestFor: 'Low-use keepsakes & showcases',
    description:
      'Buffed microcrystalline wax over sealer for collectors who prefer organic touch over a glossy surface film.',
    priceAdderCents: 0,
  },
];

export const PEN_STYLE_OPTIONS: PenStyleOption[] = [
  {
    id: 'classic-twist',
    name: 'Classic Twist Ballpoint',
    description: 'Smooth everyday twist mechanism using Parker-style refills.',
    basePriceCents: 5500,
  },
  {
    id: 'bolt-action',
    name: 'Bolt Action Pen',
    description: 'Tactile bolt-action retracting clip, popular for outdoors & gifts.',
    basePriceCents: 6800,
  },
  {
    id: 'fountain-pen',
    name: 'Classic Fountain Pen',
    description: 'Balanced threaded cap with smooth fountain nib and ink cartridge.',
    basePriceCents: 7500,
  },
  {
    id: 'dragon-specialty',
    name: 'Specialty / Dragon Series',
    description: 'Intricate sculpted themed hardware for standout heirloom gifts.',
    basePriceCents: 8500,
  },
];

export const PLATING_OPTIONS: PlatingOption[] = [
  { id: '24k-gold', name: '24k Gold', swatchColor: '#d4af37', priceAdderCents: 500 },
  { id: 'antique-gold', name: 'Antique Gold', swatchColor: '#a6893e', priceAdderCents: 0 },
  { id: 'antique-brass', name: 'Antique Brass', swatchColor: '#8d7344', priceAdderCents: 0 },
  { id: 'chrome', name: 'Chrome', swatchColor: '#cfd4d8', priceAdderCents: 0 },
  { id: 'gunmetal', name: 'Gunmetal', swatchColor: '#4e5459', priceAdderCents: 0 },
];

export interface TipStyleOption {
  id: 'tapered-ballpoint' | 'threaded-fountain' | 'two-tone-fountain' | 'bullet-cone' | 'stylus-tip';
  name: string;
  description: string;
  priceAdderCents: number;
}

export const TIP_STYLE_OPTIONS: TipStyleOption[] = [
  {
    id: 'tapered-ballpoint',
    name: 'Classic Tapered Ballpoint',
    description: 'Mirror-turned nose cone with subtle grip ring & smooth Parker-style ballpoint.',
    priceAdderCents: 0,
  },
  {
    id: 'threaded-fountain',
    name: 'Threaded Gold Fountain Nib',
    description: 'Machined threaded coupler, slender grip, black pinstripe ring & engraved gold nib.',
    priceAdderCents: 1500,
  },
  {
    id: 'two-tone-fountain',
    name: 'Two-Tone Filigree Fountain Nib',
    description: 'Gold-and-rhodium engraved scrollwork nib with threaded brass coupler & ebonite feed.',
    priceAdderCents: 2200,
  },
  {
    id: 'bullet-cone',
    name: 'Cartridge Bullet Cone',
    description: 'Stepped brass-cartridge inspired tapered cone with bold collar bevel.',
    priceAdderCents: 600,
  },
  {
    id: 'stylus-tip',
    name: 'Dual Stylus / Precision Tip',
    description: 'Precision tapered cone finished with a soft capacitive touchscreen dome.',
    priceAdderCents: 800,
  },
];

export interface JewelryAccentOption {
  id: 'classic-enamel' | 'pave-crystals' | 'filigree-engraved' | 'ruby-cabochon' | 'sapphire-cabochon';
  name: string;
  description: string;
  swatchColor: string;
  priceAdderCents: number;
}

export const JEWELRY_ACCENT_OPTIONS: JewelryAccentOption[] = [
  {
    id: 'classic-enamel',
    name: 'Classic Black Enamel Band',
    description: 'Stepped metallic center band with a sleek black enamel inlay ring.',
    swatchColor: '#1a1a1a',
    priceAdderCents: 0,
  },
  {
    id: 'pave-crystals',
    name: 'Pavé Crystal Clip & Band',
    description: 'Sparkling faceted crystals inlaid down the clip spine and twin center-band rows.',
    swatchColor: '#e6f4ff',
    priceAdderCents: 1800,
  },
  {
    id: 'filigree-engraved',
    name: 'Engraved Filigree Scroll Band',
    description: 'Ornate laser-etched metallic scrollwork wrapping the center band and collar.',
    swatchColor: '#c9a959',
    priceAdderCents: 1200,
  },
  {
    id: 'ruby-cabochon',
    name: 'Bezel-Set Ruby Crown',
    description: 'Polished deep-crimson cabochon nestled in a metallic crown bezel.',
    swatchColor: '#991b1b',
    priceAdderCents: 1400,
  },
  {
    id: 'sapphire-cabochon',
    name: 'Bezel-Set Sapphire Crown',
    description: 'Phoenix-blue cabochon set in a metallic finial bezel with matching accent ring.',
    swatchColor: '#02537e',
    priceAdderCents: 1400,
  },
];

export const ENGRAVING_FILL_OPTIONS = [
  { id: 'natural-burn', name: 'Natural Laser Burn', priceAdderCents: 0 },
  { id: 'gold-fill', name: '24k Gold Color-Fill', priceAdderCents: 800 },
  { id: 'silver-fill', name: 'Silver Metallic Fill', priceAdderCents: 800 },
] as const;

export const GIFT_BOX_OPTIONS: GiftBoxOption[] = [
  {
    id: 'velvet-sleeve',
    name: 'Standard Velvet Sleeve',
    description: 'Soft protective drawstring pouch included with every pen.',
    priceAdderCents: 0,
  },
  {
    id: 'single-wood-box',
    name: 'Single Wooden Gift Box',
    description: 'Classic hinged maple or rosewood presentation box with foam insert.',
    priceAdderCents: 1200,
  },
  {
    id: 'double-wood-box',
    name: 'Double Presentation Box',
    description: 'Spacious wooden keepsake box sized for a pen & pencil or fountain pair.',
    priceAdderCents: 1800,
  },
  {
    id: 'display-window-box',
    name: 'Display Window Box',
    description: 'Clear acrylic-top wooden showcase box ready for desk display.',
    priceAdderCents: 1600,
  },
];

export const ENGRAVING_PLACEMENTS = [
  { id: 'box-lid', name: 'Gift Box Lid Only (Recommended)' },
  { id: 'pen-barrel', name: 'Pen Barrel' },
  { id: 'both', name: 'Both Box Lid & Pen Barrel' },
] as const;

export const ENGRAVING_FONTS = [
  { id: 'classic-serif', name: 'Classic Serif' },
  { id: 'modern-sans', name: 'Modern Sans-Serif' },
  { id: 'cursive-script', name: 'Cursive / Script' },
] as const;

export const GIFT_OCCASIONS = [
  'Personal / Everyday Carry',
  'Birthday',
  'Wedding / Groomsmen',
  'Graduation',
  'Retirement / Appreciation',
  'Holiday Gift',
  'Corporate / Client Gift',
] as const;

export const ENGRAVING_FEE_CENTS: Record<'none' | 'box-lid' | 'pen-barrel' | 'both', number> = {
  none: 0,
  'box-lid': 1000,
  'pen-barrel': 1200,
  both: 1800,
};

export const GIFT_WRAP_FEE_CENTS = 500;
export const RUSH_ORDER_FEE_CENTS = 2000;

export interface EstimateInput {
  penStyleId: string;
  woodId: string;
  finishId: string;
  platingId: string;
  tipStyleId?: string;
  jewelryAccentId?: string;
  giftBoxId: string;
  engravingEnabled: boolean;
  engravingPlacement?: 'box-lid' | 'pen-barrel' | 'both';
  engravingFillId?: 'natural-burn' | 'gold-fill' | 'silver-fill';
  giftWrap: boolean;
  rushOrder: boolean;
  quantity: number;
}

export interface CustomPenEstimate {
  unitBaseCents: number;
  unitExtrasCents: number;
  unitTotalCents: number;
  orderRushFeeCents: number;
  estimatedTotalCents: number;
}

export function calculateCustomPenEstimate(input: EstimateInput): CustomPenEstimate {
  const style = PEN_STYLE_OPTIONS.find((s) => s.id === input.penStyleId) ?? PEN_STYLE_OPTIONS[0];
  const wood = WOOD_OPTIONS.find((w) => w.id === input.woodId) ?? WOOD_OPTIONS[0];
  const finish = FINISH_OPTIONS.find((f) => f.id === input.finishId) ?? FINISH_OPTIONS[0];
  const plating = PLATING_OPTIONS.find((p) => p.id === input.platingId) ?? PLATING_OPTIONS[0];
  const tip = TIP_STYLE_OPTIONS.find((t) => t.id === input.tipStyleId);
  const jewelry = JEWELRY_ACCENT_OPTIONS.find((j) => j.id === input.jewelryAccentId);
  const giftBox = GIFT_BOX_OPTIONS.find((b) => b.id === input.giftBoxId) ?? GIFT_BOX_OPTIONS[0];
  const fill = ENGRAVING_FILL_OPTIONS.find((e) => e.id === input.engravingFillId);

  const engravingKey =
    input.engravingEnabled && input.engravingPlacement ? input.engravingPlacement : 'none';
  const engravingFee =
    ENGRAVING_FEE_CENTS[engravingKey] + (input.engravingEnabled ? (fill?.priceAdderCents ?? 0) : 0);
  const giftWrapFee = input.giftWrap ? GIFT_WRAP_FEE_CENTS : 0;

  const unitBaseCents = style?.basePriceCents ?? 5500;
  const unitExtrasCents =
    (wood?.priceAdderCents ?? 0) +
    (finish?.priceAdderCents ?? 0) +
    (plating?.priceAdderCents ?? 0) +
    (tip?.priceAdderCents ?? 0) +
    (jewelry?.priceAdderCents ?? 0) +
    (giftBox?.priceAdderCents ?? 0) +
    engravingFee +
    giftWrapFee;

  const unitTotalCents = unitBaseCents + unitExtrasCents;
  const safeQty = Math.max(1, Math.min(100, Math.floor(input.quantity)));
  const orderRushFeeCents = input.rushOrder ? RUSH_ORDER_FEE_CENTS : 0;

  return {
    unitBaseCents,
    unitExtrasCents,
    unitTotalCents,
    orderRushFeeCents,
    estimatedTotalCents: unitTotalCents * safeQty + orderRushFeeCents,
  };
}
