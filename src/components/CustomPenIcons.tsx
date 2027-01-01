import Image from 'next/image';

const WOOD_SWATCH_MAP: Record<string, { src: string; alt: string }> = {
  'curly-maple': {
    src: '/images/custom-icons/wood-curly-maple.jpg',
    alt: 'Polished Curly Maple hardwood grain',
  },
  'black-walnut': {
    src: '/images/custom-icons/wood-black-walnut.jpg',
    alt: 'Polished Black Walnut hardwood grain',
  },
  'american-cherry': {
    src: '/images/custom-icons/wood-american-cherry.jpg',
    alt: 'Polished American Cherry hardwood grain',
  },
  padauk: {
    src: '/images/custom-icons/wood-padauk.jpg',
    alt: 'Polished African Padauk crimson hardwood grain',
  },
  zebrawood: {
    src: '/images/custom-icons/wood-zebrawood.jpg',
    alt: 'Polished African Zebrawood striped hardwood grain',
  },
  purpleheart: {
    src: '/images/custom-icons/wood-purpleheart.jpg',
    alt: 'Polished Purpleheart exotic violet hardwood grain',
  },
  'box-elder-burl': {
    src: '/images/custom-icons/wood-box-elder-burl.jpg',
    alt: 'Stabilized Box Elder Burl figured flame grain',
  },
  'deer-antler': {
    src: '/images/custom-icons/wood-deer-antler.jpg',
    alt: 'Stabilized Natural Deer Antler ivory texture',
  },
  'acrylic-swirl': {
    src: '/images/custom-icons/wood-acrylic-swirl.jpg',
    alt: 'Hand-poured turquoise and cobalt Acrylic Swirl resin',
  },
  'whiskey-barrel': {
    src: '/images/custom-icons/wood-whiskey-barrel.jpg',
    alt: 'Reclaimed charred Whiskey Barrel Oak grain',
  },
};

const PLATING_ICON_MAP: Record<string, { src: string; alt: string }> = {
  '24k-gold': {
    src: '/images/custom-icons/plating-24k-gold.jpg',
    alt: '24k Gold metallic hardware plating swatch',
  },
  'antique-gold': {
    src: '/images/custom-icons/plating-antique-gold.jpg',
    alt: 'Antique Gold metallic hardware plating swatch',
  },
  'antique-brass': {
    src: '/images/custom-icons/plating-antique-brass.jpg',
    alt: 'Antique Brass metallic hardware plating swatch',
  },
  chrome: {
    src: '/images/custom-icons/plating-chrome.jpg',
    alt: 'Chrome metallic hardware plating swatch',
  },
  gunmetal: {
    src: '/images/custom-icons/plating-gunmetal.jpg',
    alt: 'Gunmetal metallic hardware plating swatch',
  },
};

const TIP_ICON_MAP: Record<string, { src: string; alt: string }> = {
  'tapered-ballpoint': {
    src: '/images/custom-icons/tip-tapered-ballpoint.jpg',
    alt: 'Classic tapered gold ballpoint pen tip',
  },
  'threaded-fountain': {
    src: '/images/custom-icons/tip-threaded-fountain.jpg',
    alt: 'Threaded 18k gold fountain pen nib',
  },
  'two-tone-fountain': {
    src: '/images/custom-icons/tip-two-tone-fountain.jpg',
    alt: 'Two-tone rhodium and gold filigree fountain nib',
  },
  'bullet-cone': {
    src: '/images/custom-icons/tip-bullet-cone.jpg',
    alt: 'Machined brass cartridge bullet cone pen tip',
  },
  'stylus-tip': {
    src: '/images/custom-icons/tip-stylus-tip.jpg',
    alt: 'Dual precision stylus pen tip',
  },
};

const JEWELRY_ICON_MAP: Record<string, { src: string; alt: string }> = {
  'classic-enamel': {
    src: '/images/custom-icons/accent-classic-enamel.jpg',
    alt: 'Gold and black enamel center band',
  },
  'pave-crystals': {
    src: '/images/custom-icons/accent-pave-crystals.jpg',
    alt: 'Pave crystal set rhodium center band',
  },
  'filigree-engraved': {
    src: '/images/custom-icons/accent-filigree-engraved.jpg',
    alt: 'Antique gold engraved filigree center band',
  },
  'ruby-cabochon': {
    src: '/images/custom-icons/accent-ruby-cabochon.jpg',
    alt: 'Bezel-set crimson ruby crown finial',
  },
  'sapphire-cabochon': {
    src: '/images/custom-icons/accent-sapphire-cabochon.jpg',
    alt: 'Bezel-set royal blue sapphire crown finial',
  },
};

export function WoodSwatchImage({
  woodId,
  selected,
}: {
  woodId: string;
  selected: boolean;
}) {
  const swatch =
    WOOD_SWATCH_MAP[woodId] ?? {
      src: '/images/custom-icons/wood-padauk.jpg',
      alt: 'Hardwood swatch',
    };

  return (
    <div className="relative h-14 w-full overflow-hidden bg-[#f4f1ec]">
      <Image
        src={swatch.src}
        alt={swatch.alt}
        fill
        sizes="160px"
        className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
          selected ? 'scale-105' : ''
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10"
      />
    </div>
  );
}

export function PlatingSwatchIcon({
  platingId,
  selected,
}: {
  platingId: string;
  selected: boolean;
}) {
  const icon =
    PLATING_ICON_MAP[platingId] ?? {
      src: '/images/custom-icons/plating-antique-gold.jpg',
      alt: 'Hardware plating swatch',
    };

  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
      <Image
        src={icon.src}
        alt={icon.alt}
        fill
        sizes="48px"
        className={`object-contain mix-blend-multiply transition-transform duration-300 ${
          selected ? 'scale-105' : ''
        }`}
      />
    </div>
  );
}

export function TipPreviewIcon({
  tipId,
  selected,
}: {
  tipId: string;
  selected: boolean;
}) {
  const icon =
    TIP_ICON_MAP[tipId] ?? {
      src: '/images/custom-icons/tip-tapered-ballpoint.jpg',
      alt: 'Pen tip option',
    };

  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
      <Image
        src={icon.src}
        alt={icon.alt}
        fill
        sizes="64px"
        className={`object-contain mix-blend-multiply transition-transform duration-300 ${
          selected ? 'scale-105' : ''
        }`}
      />
    </div>
  );
}

export function JewelryPreviewIcon({
  accentId,
  selected,
}: {
  accentId: string;
  selected: boolean;
}) {
  const icon =
    JEWELRY_ICON_MAP[accentId] ?? {
      src: '/images/custom-icons/accent-classic-enamel.jpg',
      alt: 'Pen jewelry accent option',
    };

  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
      <Image
        src={icon.src}
        alt={icon.alt}
        fill
        sizes="64px"
        className={`object-contain mix-blend-multiply transition-transform duration-300 ${
          selected ? 'scale-105' : ''
        }`}
      />
    </div>
  );
}
