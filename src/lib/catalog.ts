import type { Category, GalleryItem, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    slug: 'pens',
    name: 'Pens',
    description:
      'Handcrafted quality pens at affordable prices. Sure to be a conversation piece and beloved writing instrument for years to come.',
  },
  {
    slug: 'fountain-pen',
    name: 'FOUNTAIN PEN',
    description:
      'Classic turned fountain pens featuring balanced weight, refined plating, and smooth writing performance.',
  },
  {
    slug: 'pen-kits',
    name: 'Pen Kits',
    description:
      'Curated pen hardware kits and specialty turning sets for custom orders and fellow makers.',
  },
  {
    slug: 'fee',
    name: 'Fee',
    description:
      'Custom turning consultation, engraving, rush turnaround, and specialty commission fees.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    image: '/images/20210122_073059.jpg',
    title: 'Amber Swirl Fountain Pen',
    caption: 'Amber swirl fountain pen with matte black hardware and gold nib.',
    category: 'Fountain Pens',
  },
  {
    id: 'gal-02',
    image: '/images/20200925_093601.jpg',
    title: 'Classic Elite 2 Gold in Padauk',
    caption: 'Classic Elite 2 gold in Pauduk.',
    category: 'Pens',
  },
  {
    id: 'gal-03',
    image: '/images/20201112_154331.jpg',
    title: 'Turquoise Swirl Crystal Twist Pen',
    caption: 'Hand-turned turquoise swirl twist pen with chrome crystal-accented clip.',
    category: 'Pens',
  },
  {
    id: 'gal-04',
    image: '/images/20201211_120554.jpg',
    title: 'Handcrafted Exotic Hardwood Series',
    caption: 'Handcrafted two-tone hardwood pen turned and finished to a mirror gloss.',
    category: 'Pens',
  },
  {
    id: 'gal-05',
    image: '/images/20201223_201739.jpg',
    title: 'Signature Custom Turned Pen',
    caption: 'Hand-turned in Burgaw, North Carolina with guaranteed craftsmanship.',
    category: 'Pens',
  },
  {
    id: 'gal-06',
    image: '/images/20201230_091248.jpg',
    title: 'Custom Commission Showcase',
    caption: 'Custom pen turning tailored to your choice of wood and plating.',
    category: 'Specialty',
  },
  {
    id: 'gal-07',
    image: '/images/20201026_202539.jpg',
    title: 'Heirloom Presentation Pen',
    caption: 'A unique, timeless gift built to be cherished for years to come.',
    category: 'Fountain Pens',
  },
  {
    id: 'gal-08',
    image: '/images/20201016_002127.jpg',
    title: 'Turned Grain Study I',
    caption: 'Natural figured grain sealed with a durable multi-coat finish.',
    category: 'Pens',
  },
  {
    id: 'gal-09',
    image: '/images/20201025_130730.jpg',
    title: 'Satin Accent Executive Pen',
    caption: 'Precision-turned executive barrel with balanced writing weight.',
    category: 'Pens',
  },
  {
    id: 'gal-10',
    image: '/images/20201025_135829.jpg',
    title: 'Warm Timber Rollerball',
    caption: 'Rich warm timber paired with classic metallic accents.',
    category: 'Fountain Pens',
  },
  {
    id: 'gal-11',
    image: '/images/20201026_202520.jpg',
    title: 'Workshop Turned Collection',
    caption: 'Finished individually on the lathe for crisp fit and balance.',
    category: 'Specialty',
  },
  {
    id: 'gal-12',
    image: '/images/20201006_194839.jpg',
    title: 'Deep Grain Custom Twist',
    caption: 'Hand-selected blank turned smooth for an effortless daily writer.',
    category: 'Pens',
  },
  {
    id: 'gal-13',
    image: '/images/20201112_154610.jpg',
    title: 'Antler & Brass Study',
    caption: 'Organic antler texture paired with bold brass hardware.',
    category: 'Bolt Action',
  },
  {
    id: 'gal-14',
    image: '/images/20201112_154505.jpg',
    title: 'Bolt Action Field Pen',
    caption: 'Tactile bolt-action mechanism designed for smooth everyday use.',
    category: 'Bolt Action',
  },
  {
    id: 'gal-15',
    image: '/images/20201112_154826.jpg',
    title: 'Turned Artisan Barrel',
    caption: 'Unique grain character ensures no two pens are ever alike.',
    category: 'Pens',
  },
  {
    id: 'gal-16',
    image: '/images/20201029_232613.jpg',
    title: 'Evening Studio Turn',
    caption: 'Polished through fine micro-mesh grades for a lasting sheen.',
    category: 'Pens',
  },
  {
    id: 'gal-17',
    image: '/images/20201112_154253.jpg',
    title: 'Hunter Heritage Series',
    caption: 'Handcrafted bolt-action styling built for outdoors enthusiasts.',
    category: 'Bolt Action',
  },
  {
    id: 'gal-18',
    image: '/images/20201107_195039.jpg',
    title: 'Classic Gold Trim Turn',
    caption: 'Warm wood tones complemented by traditional gold plating.',
    category: 'Fountain Pens',
  },
  {
    id: 'gal-19',
    image: '/images/20201107_194857.jpg',
    title: 'Heritage Workshop Edition',
    caption: 'One-of-a-kind turned profile with smooth ergonomic taper.',
    category: 'Pens',
  },
  {
    id: 'gal-20',
    image: '/images/20201112_154423.jpg',
    title: 'Natural Antler Profile',
    caption: 'Individually stabilized and finished for enduring durability.',
    category: 'Bolt Action',
  },
  {
    id: 'gal-21',
    image: '/images/20201022_222122.jpg',
    title: 'Figured Hardwood Classic',
    caption: 'Deep natural figure highlighted by high-gloss hand finishing.',
    category: 'Pens',
  },
  {
    id: 'gal-22',
    image: '/images/20201022_190455.jpg',
    title: 'Custom Turned Gift Pen',
    caption: 'Ready for gift presentation, desk display, or daily carry.',
    category: 'Specialty',
  },
  {
    id: 'gal-23',
    image: '/images/20201107_194948.jpg',
    title: 'Artisan Desk Fountain Pen',
    caption: 'Balanced cap-off feel designed for comfortable writing.',
    category: 'Fountain Pens',
  },
  {
    id: 'gal-24',
    image: '/images/20200920_153807.jpg',
    title: 'Early Studio Classic',
    caption: 'One of the original handcrafted pieces from our 2020 workshop launch.',
    category: 'Pens',
  },
  {
    id: 'gal-25',
    image: '/images/20200926_212457.jpg',
    title: 'Hand-Finished Taper Pen',
    caption: 'Sleek profile highlighting rich natural hardwood grain.',
    category: 'Pens',
  },
  {
    id: 'gal-26',
    image: '/images/20200922_224436.jpg',
    title: 'Signature Grain Pair',
    caption: 'Crafted by Chuck Marino at Phoenix Woodworking in Burgaw, NC.',
    category: 'Specialty',
  },
];

export const HOME_QUALITY_CARDS = [
  {
    title: 'Handcrafted',
    description:
      'Everything here is proudly handcrafted using high quality materials. Woodworking and pen turning online store.',
    image: '/images/20201211_120554.jpg',
    alt: 'Handcrafted custom turned pen by Phoenix Woodworking',
  },
  {
    title: 'Guaranteed!',
    description:
      'All work is guaranteed against defects in workmanship. Many pens are guaranteed from the pen kit manufacturer. Have an issue contact us below.',
    image: '/images/20201223_201739.jpg',
    alt: 'Guaranteed workmanship handcrafted pen',
  },
  {
    title: 'Have an Idea?',
    description:
      'We would love to hear your ideas! Custom pen turning orders are available. Contact us below!!',
    image: '/images/20201230_091248.jpg',
    alt: 'Custom pen turning design options',
  },
  {
    title: 'Unique',
    description:
      'Looking for the gift for that person who has everything? Let us create that special unique gift they will cherish and show off for years to come.',
    image: '/images/20201026_202539.jpg',
    alt: 'Unique handcrafted wooden gift pen',
  },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'prod-dragon-zebrawood',
    slug: 'antique-gold-dragon-pen-zebrawood',
    name: 'Antique Gold Dragon Pen in Zebrawood',
    categorySlug: 'pens',
    priceCents: 8500,
    sku: 'PW-DRG-ZBW-01',
    woodType: 'Zebrawood',
    plating: 'Antique Gold',
    description:
      'A bold, conversation-starting writing instrument featuring intricate antique gold dragon hardware paired with dramatically striped Zebrawood.',
    details: [
      'Hand-turned and polished in Burgaw, North Carolina',
      'Uses standard Parker-style ballpoint refill',
      'Multi-coat durable high-gloss finish',
      'Guaranteed against defects in workmanship',
    ],
    images: ['/images/20210122_073059.jpg', '/images/20201211_120554.jpg'],
    inStock: true,
    inventoryCount: 3,
    featured: true,
    createdAt: '2026-10-15T12:00:00Z',
  },
  {
    id: 'prod-classic-elite-padauk',
    slug: 'classic-elite-2-gold-padauk',
    name: 'Classic Elite 2 Gold in Padauk',
    categorySlug: 'fountain-pen',
    priceCents: 7500,
    sku: 'PW-CE2-PDK-02',
    woodType: 'Padauk',
    plating: 'Gold',
    description:
      'Timeless fountain pen profile turned from rich crimson-orange Padauk hardwood and accented with bright gold Classic Elite 2 hardware.',
    details: [
      'Smooth writing fountain nib with ink cartridge included',
      'Balanced threaded cap for comfortable long sessions',
      'Hand-sanded through fine micro-mesh grades',
      'Arrives gift-ready in protective sleeve',
    ],
    images: ['/images/20200925_093601.jpg', '/images/20201107_194948.jpg'],
    inStock: true,
    inventoryCount: 2,
    featured: true,
    createdAt: '2026-10-12T12:00:00Z',
  },
  {
    id: 'prod-deer-hunter-antler',
    slug: 'deer-hunter-bolt-action-deer-antler',
    name: 'Deer Hunter Bolt Action in Deer Antler',
    categorySlug: 'pens',
    priceCents: 9500,
    sku: 'PW-DHB-ANT-03',
    woodType: 'Natural Deer Antler',
    plating: 'Antique Brass',
    description:
      'Our signature outdoorsman pen crafted from genuine deer antler with a smooth bolt-action mechanism and detailed hunting-inspired trim.',
    details: [
      'One-of-a-kind natural antler patterning',
      'Satisfying bolt-action retracting clip',
      'Parker-style ink refill included',
      'Guaranteed craftsmanship by Chuck Marino',
    ],
    images: ['/images/20201112_154331.jpg', '/images/20201112_154610.jpg'],
    inStock: true,
    inventoryCount: 2,
    featured: true,
    createdAt: '2026-10-10T12:00:00Z',
  },
  {
    id: 'prod-artisan-hardwood-twist',
    slug: 'handcrafted-exotic-hardwood-twist-pen',
    name: 'Handcrafted Exotic Hardwood Twist Pen',
    categorySlug: 'pens',
    priceCents: 5500,
    sku: 'PW-HWT-EXO-04',
    woodType: 'Exotic Hardwood',
    plating: 'Chrome / Gold Accent',
    description:
      'An everyday classic featuring striking natural grain and comfortable balance, handcrafted in small batches at Phoenix Woodworking.',
    details: [
      'Smooth twist-action mechanism',
      'Unique wood grain — no two pens are identical',
      'Protected by clear multi-layer gloss finish',
      'Ships free on orders over $100.00',
    ],
    images: ['/images/20201211_120554.jpg', '/images/20201223_201739.jpg'],
    inStock: true,
    inventoryCount: 5,
    featured: true,
    createdAt: '2026-10-08T12:00:00Z',
  },
  {
    id: 'prod-heritage-fountain',
    slug: 'heritage-gold-trim-fountain-pen',
    name: 'Heritage Gold Trim Fountain Pen',
    categorySlug: 'fountain-pen',
    priceCents: 11000,
    sku: 'PW-HGT-FPN-05',
    woodType: 'Figured Walnut',
    plating: '24k Gold Trim',
    description:
      'Heirloom-grade fountain pen designed for collectors and writers who value warmth, weight, and expressive ink flow.',
    details: [
      'Includes converter for bottled fountain pen ink',
      'Individually turned and inspected',
      'Qualifies for complimentary standard shipping',
      'Crafted with lifetime workmanship guarantee',
    ],
    images: ['/images/20201026_202539.jpg', '/images/20201107_195039.jpg'],
    inStock: true,
    inventoryCount: 2,
    featured: true,
    createdAt: '2026-10-05T12:00:00Z',
  },
  {
    id: 'prod-bolt-action-field',
    slug: 'bolt-action-field-series-pen',
    name: 'Bolt Action Field Series Pen',
    categorySlug: 'pens',
    priceCents: 6800,
    sku: 'PW-BAF-06',
    woodType: 'Stabilized Antler / Timber',
    plating: 'Brushed Brass',
    description:
      'Rugged bolt-action daily writer built with precision tolerances and a tactile hand-turned barrel.',
    details: [
      'Reliable bolt-action mechanism',
      'Comfortable mid-weight profile',
      'Refillable with standard Parker cartridges',
    ],
    images: ['/images/20201112_154505.jpg', '/images/20201112_154253.jpg'],
    inStock: true,
    inventoryCount: 4,
    featured: false,
    createdAt: '2026-10-01T12:00:00Z',
  },
  {
    id: 'prod-custom-pen-kit-starter',
    slug: 'classic-twist-pen-kit-hardware-set',
    name: 'Classic Twist Pen Kit Hardware Set',
    categorySlug: 'pen-kits',
    priceCents: 2400,
    sku: 'PW-KIT-01',
    woodType: 'Hardware Kit (Blank Optional)',
    plating: 'Antique Gold / Chrome',
    description:
      'Precision-machined pen hardware kit ideal for specifying your custom commission or turning your own heirloom pen.',
    details: [
      'Includes brass tube, clip, tip, and transmission',
      'Compatible with standard pen mandrels',
      'Available in custom plating finishes on request',
    ],
    images: ['/images/20201026_202520.jpg', '/images/20201006_194839.jpg'],
    inStock: true,
    inventoryCount: 10,
    featured: false,
    createdAt: '2026-09-25T12:00:00Z',
  },
  {
    id: 'prod-custom-turn-fee',
    slug: 'custom-order-design-deposit-fee',
    name: 'Custom Order Design Deposit / Fee',
    categorySlug: 'fee',
    priceCents: 2500,
    sku: 'PW-FEE-01',
    woodType: 'Custom Specification',
    plating: 'Custom Selection',
    description:
      'Reserve your spot in the workshop queue for a bespoke pen turning commission. Applied directly toward your final custom order balance.',
    details: [
      'Dedicated email consultation with Chuck Marino',
      'Custom blank sourcing and plating selection',
      'Typical turnaround is a few weeks depending on materials',
    ],
    images: ['/images/20201230_091248.jpg', '/images/20200922_224436.jpg'],
    inStock: true,
    inventoryCount: 99,
    featured: false,
    createdAt: '2026-09-20T12:00:00Z',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function filterProducts(options?: {
  category?: string;
  search?: string;
  sort?: string;
}): Product[] {
  let list = [...PRODUCTS];

  if (options?.category && options.category !== 'all') {
    list = list.filter((p) => p.categorySlug === options.category);
  }

  if (options?.search?.trim()) {
    const q = options.search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.woodType.toLowerCase().includes(q) ||
        p.plating.toLowerCase().includes(q),
    );
  }

  switch (options?.sort) {
    case 'ascend_by_price':
      list.sort((a, b) => a.priceCents - b.priceCents);
      break;
    case 'descend_by_price':
      list.sort((a, b) => b.priceCents - a.priceCents);
      break;
    case 'ascend_by_name':
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'descend_by_created_at':
    default:
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  return list;
}
