'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Gift,
  ImagePlus,
  Info,
  Sparkles,
  X,
} from 'lucide-react';

const CustomPen3DViewer = dynamic(() => import('./three/CustomPen3DViewer'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] w-full items-center justify-center border border-[#e2e2e2] bg-[#161616] text-xs uppercase tracking-wider text-[#a9a9a9]">
      Loading Interactive 3D Pen Studio...
    </div>
  ),
});
import {
  calculateCustomPenEstimate,
  ENGRAVING_FEE_CENTS,
  ENGRAVING_FILL_OPTIONS,
  ENGRAVING_FONTS,
  ENGRAVING_PLACEMENTS,
  FINISH_OPTIONS,
  GIFT_BOX_OPTIONS,
  GIFT_OCCASIONS,
  GIFT_WRAP_FEE_CENTS,
  JEWELRY_ACCENT_OPTIONS,
  PEN_STYLE_OPTIONS,
  PLATING_OPTIONS,
  RUSH_ORDER_FEE_CENTS,
  TIP_STYLE_OPTIONS,
  WOOD_CATEGORIES,
  WOOD_OPTIONS,
  type WoodCategory,
} from '@/lib/custom-pen-options';
import { formatCurrency } from '@/lib/format';
import { useApp } from './AppProviders';
import {
  JewelryPreviewIcon,
  PlatingSwatchIcon,
  TipPreviewIcon,
  WoodSwatchImage,
} from './CustomPenIcons';
import type { CustomPenInquiry, ReferenceImageAttachment } from '@/lib/types';

export function CustomPenInquiryForm() {
  const { user } = useApp();

  // Wood & Hardware
  const [woodCategoryFilter, setWoodCategoryFilter] = useState<'All' | WoodCategory>('All');
  const [woodId, setWoodId] = useState<string>('padauk');
  const [penStyleId, setPenStyleId] = useState<string>('classic-twist');
  const [platingId, setPlatingId] = useState<string>('antique-gold');
  const [tipStyleId, setTipStyleId] = useState<
    'tapered-ballpoint' | 'threaded-fountain' | 'two-tone-fountain' | 'bullet-cone' | 'stylus-tip'
  >('tapered-ballpoint');
  const [jewelryAccentId, setJewelryAccentId] = useState<
    'classic-enamel' | 'pave-crystals' | 'filigree-engraved' | 'ruby-cabochon' | 'sapphire-cabochon'
  >('classic-enamel');

  // Finish
  const [finishId, setFinishId] = useState<
    'ca-gloss' | 'ca-satin' | 'pen-oil' | 'friction-polish' | 'paste-wax'
  >('ca-gloss');

  // Gift Preferences
  const [giftBoxId, setGiftBoxId] = useState<
    'velvet-sleeve' | 'single-wood-box' | 'double-wood-box' | 'display-window-box'
  >('single-wood-box');
  const [engravingEnabled, setEngravingEnabled] = useState(false);
  const [engravingPlacement, setEngravingPlacement] = useState<'box-lid' | 'pen-barrel' | 'both'>(
    'box-lid',
  );
  const [engravingLine1, setEngravingLine1] = useState('');
  const [engravingLine2, setEngravingLine2] = useState('');
  const [engravingFont, setEngravingFont] = useState<
    'classic-serif' | 'modern-sans' | 'cursive-script'
  >('classic-serif');
  const [engravingFillId, setEngravingFillId] = useState<
    'natural-burn' | 'gold-fill' | 'silver-fill'
  >('natural-burn');
  const [giftOccasion, setGiftOccasion] = useState<string>('Personal / Everyday Carry');
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [neededByDate, setNeededByDate] = useState('');
  const [rushOrder, setRushOrder] = useState(false);

  // Quantity & Customer
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState(
    user ? `${user.firstName} ${user.lastName}`.trim() : '',
  );
  const [customerEmail, setCustomerEmail] = useState(user?.email ?? '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone ?? '');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [referenceImages, setReferenceImages] = useState<ReferenceImageAttachment[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<CustomPenInquiry | null>(null);

  const handleReferenceFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const remainingSlots = 3 - referenceImages.length;
    if (remainingSlots <= 0) {
      setUploadError('You can attach up to 3 reference images.');
      return;
    }

    const batch = Array.from(files).slice(0, remainingSlots);
    setUploadingImage(true);

    try {
      for (const file of batch) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
          setUploadError('Only PNG, JPG, and WEBP images are supported.');
          continue;
        }
        if (file.size > 5 * 1024 * 1024) {
          setUploadError(`${file.name} exceeds the 5 MB limit.`);
          continue;
        }

        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/uploads/reference', {
          method: 'POST',
          body: fd,
        });
        const data = (await res.json()) as Partial<ReferenceImageAttachment> & { error?: string };
        if (!res.ok || !data.id || !data.url) {
          setUploadError(data.error ?? 'Could not upload reference image.');
          continue;
        }

        setReferenceImages((prev) => [
          ...prev,
          {
            id: data.id!,
            url: data.url!,
            originalName: data.originalName ?? file.name,
            sizeBytes: data.sizeBytes ?? file.size,
          },
        ]);
      }
    } catch {
      setUploadError('Network error while uploading image.');
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeReferenceImage = (id: string) => {
    setReferenceImages((prev) => prev.filter((img) => img.id !== id));
  };

  const selectedWood = useMemo(
    () => WOOD_OPTIONS.find((w) => w.id === woodId) ?? WOOD_OPTIONS[0],
    [woodId],
  );
  const selectedStyle = useMemo(
    () => PEN_STYLE_OPTIONS.find((s) => s.id === penStyleId) ?? PEN_STYLE_OPTIONS[0],
    [penStyleId],
  );
  const selectedPlating = useMemo(
    () => PLATING_OPTIONS.find((p) => p.id === platingId) ?? PLATING_OPTIONS[0],
    [platingId],
  );
  const selectedTip = useMemo(
    () => TIP_STYLE_OPTIONS.find((t) => t.id === tipStyleId) ?? TIP_STYLE_OPTIONS[0],
    [tipStyleId],
  );
  const selectedJewelry = useMemo(
    () => JEWELRY_ACCENT_OPTIONS.find((j) => j.id === jewelryAccentId) ?? JEWELRY_ACCENT_OPTIONS[0],
    [jewelryAccentId],
  );
  const selectedEngravingFill = useMemo(
    () => ENGRAVING_FILL_OPTIONS.find((f) => f.id === engravingFillId) ?? ENGRAVING_FILL_OPTIONS[0],
    [engravingFillId],
  );
  const selectedFinish = useMemo(
    () => FINISH_OPTIONS.find((f) => f.id === finishId) ?? FINISH_OPTIONS[0],
    [finishId],
  );
  const selectedBox = useMemo(
    () => GIFT_BOX_OPTIONS.find((b) => b.id === giftBoxId) ?? GIFT_BOX_OPTIONS[0],
    [giftBoxId],
  );

  const filteredWoods = useMemo(() => {
    if (woodCategoryFilter === 'All') return WOOD_OPTIONS;
    return WOOD_OPTIONS.filter((w) => w.category === woodCategoryFilter);
  }, [woodCategoryFilter]);

  const estimate = useMemo(
    () =>
      calculateCustomPenEstimate({
        penStyleId,
        woodId,
        finishId,
        platingId,
        tipStyleId,
        jewelryAccentId,
        giftBoxId,
        engravingEnabled,
        engravingPlacement,
        engravingFillId,
        giftWrap,
        rushOrder,
        quantity,
      }),
    [
      penStyleId,
      woodId,
      finishId,
      platingId,
      tipStyleId,
      jewelryAccentId,
      giftBoxId,
      engravingEnabled,
      engravingPlacement,
      engravingFillId,
      giftWrap,
      rushOrder,
      quantity,
    ],
  );

  const showBarrelEngravingWarning =
    engravingEnabled &&
    (engravingPlacement === 'pen-barrel' || engravingPlacement === 'both') &&
    Boolean(selectedWood?.heavilyFigured);

  const isBulkOrder = quantity >= 5;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/custom-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          penStyleId,
          woodId,
          finishId,
          platingId,
          tipStyleId,
          jewelryAccentId,
          giftBoxId,
          engravingEnabled,
          engravingPlacement: engravingEnabled ? engravingPlacement : undefined,
          engravingLine1: engravingEnabled ? engravingLine1 : undefined,
          engravingLine2: engravingEnabled ? engravingLine2 : undefined,
          engravingFont: engravingEnabled ? engravingFont : undefined,
          engravingFillId: engravingEnabled ? engravingFillId : 'natural-burn',
          giftOccasion,
          giftWrap,
          giftMessage: giftMessage || undefined,
          neededByDate: neededByDate || undefined,
          rushOrder,
          quantity,
          customerName: customerName || (user ? `${user.firstName} ${user.lastName}`.trim() : ''),
          customerEmail: customerEmail || user?.email || '',
          customerPhone: customerPhone || undefined,
          additionalNotes: additionalNotes || undefined,
          referenceImages: referenceImages.length > 0 ? referenceImages : undefined,
        }),
      });
      const data = (await res.json()) as { error?: string; inquiry?: CustomPenInquiry };
      if (!res.ok || !data.inquiry) {
        setError(data.error ?? 'Could not submit your inquiry. Please review the form.');
        return;
      }
      setConfirmation(data.inquiry);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('Network error while submitting your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl bg-[#f6f6f6] p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[#02537e]" />
        <h2 className="mt-4 text-[29px] font-bold text-[#1b1b1b]">
          Custom Pen Inquiry Received!
        </h2>
        <p className="mt-2 text-sm text-[#5e5e5e]">
          Reference Code:{' '}
          <span className="font-bold text-[#1b1b1b]">{confirmation.referenceCode}</span>
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-[#5e5e5e]">
          Thank you, <span className="font-bold text-[#1b1b1b]">{confirmation.customerName}</span>!
          Chuck Marino will review blank availability and email{' '}
          <span className="font-bold text-[#1b1b1b]">{confirmation.customerEmail}</span> with your
          crafting timeline, digital mockup/proof (if engraving is requested), and final quote.
        </p>

        <div className="mt-8 border border-[#e2e2e2] bg-white p-6 text-left text-sm">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#02537e]">
            Your Requested Specification
          </h3>
          <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-[#919191]">Pen Style</dt>
              <dd className="font-bold text-[#1b1b1b]">{selectedStyle?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#919191]">Hardware Plating</dt>
              <dd className="font-bold text-[#1b1b1b]">{selectedPlating?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#919191]">Wood / Blank</dt>
              <dd className="font-bold text-[#1b1b1b]">{selectedWood?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#919191]">Finish Preference</dt>
              <dd className="font-bold text-[#1b1b1b]">{selectedFinish?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#919191]">Gift Packaging</dt>
              <dd className="font-bold text-[#1b1b1b]">{selectedBox?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#919191]">Quantity</dt>
              <dd className="font-bold text-[#1b1b1b]">
                {confirmation.quantity} {confirmation.isBulkOrder ? '(Bulk Quote)' : ''}
              </dd>
            </div>
            {confirmation.engravingEnabled && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#919191]">Engraving</dt>
                <dd className="font-bold text-[#1b1b1b]">
                  {[confirmation.engravingLine1, confirmation.engravingLine2]
                    .filter(Boolean)
                    .join(' / ')}
                </dd>
              </div>
            )}
            {confirmation.referenceImages && confirmation.referenceImages.length > 0 && (
              <div className="sm:col-span-2">
                <dt className="mb-1.5 text-xs text-[#919191]">Attached Reference Images</dt>
                <dd className="flex flex-wrap gap-2">
                  {confirmation.referenceImages.map((img) => (
                    <div
                      key={img.id}
                      className="relative h-16 w-16 overflow-hidden border border-[#dadada]"
                    >
                      <Image
                        src={img.url}
                        alt={img.originalName}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-4 flex justify-between border-t border-[#e2e2e2] pt-3 text-base font-bold text-[#1b1b1b]">
            <span>Estimated Total</span>
            <span>{formatCurrency(confirmation.estimatedTotalCents)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="pw-btn-primary pw-btn-light-shadow text-xs"
          >
            Design Another Pen
          </button>
          <Link
            href="/shop"
            className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] px-8 text-xs font-bold uppercase tracking-[0.063em] text-[#02537e] hover:bg-[#02537e] hover:text-white"
          >
            Browse Ready-to-Ship
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Column: Structured 4-Step Builder */}
      <div className="order-2 space-y-10 lg:order-1 lg:col-span-8">
        {error && (
          <div
            role="alert"
            className="border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900"
          >
            {error}
          </div>
        )}

        {/* STEP 1: Wood, Style, Plating, Tip & Jewelry (Compact Visual Picker) */}
        <section aria-labelledby="step-wood" className="border border-[#e2e2e2] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[#e2e2e2] pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#02537e]">
                Step 1 of 4
              </p>
              <h2 id="step-wood" className="mt-0.5 text-[20px] font-bold text-[#1b1b1b]">
                Wood &amp; Hardware
              </h2>
            </div>
            <span className="text-xs font-bold text-[#02537e]">{selectedWood?.name}</span>
          </div>

          {/* Wood Category Filter */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {(['All', ...WOOD_CATEGORIES] as const).map((cat) => {
              const active = woodCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWoodCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#02537e] text-white'
                      : 'border border-[#dadada] bg-white text-[#474747] hover:border-[#02537e]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Refined Wood Swatch Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {filteredWoods.map((wood) => {
              const selected = woodId === wood.id;
              return (
                <button
                  key={wood.id}
                  type="button"
                  onClick={() => setWoodId(wood.id)}
                  aria-pressed={selected}
                  title={`${wood.name} — ${wood.originNote}`}
                  className={`group relative flex flex-col overflow-hidden text-left transition-all duration-200 ${
                    selected
                      ? 'bg-[#f2f8fb] ring-2 ring-[#02537e] shadow-[0_4px_14px_rgba(2,83,126,0.12)]'
                      : 'border border-[#e5e7eb] bg-white hover:-translate-y-0.5 hover:border-[#02537e]/45 hover:shadow-sm'
                  }`}
                >
                  <div className="relative w-full">
                    <WoodSwatchImage woodId={wood.id} selected={selected} />
                    {selected && (
                      <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#02537e] text-white shadow-sm">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="px-2.5 py-2">
                    <span className="block truncate text-[11px] font-bold text-[#1e293b]">
                      {wood.name}
                    </span>
                    <span className="mt-0.5 block text-[10px] font-medium text-[#64748b]">
                      {wood.priceAdderCents === 0
                        ? 'Included'
                        : `+${formatCurrency(wood.priceAdderCents)}`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#64748b]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#02537e]" />
            <span>
              <strong className="text-[#1e293b]">{selectedWood?.name}:</strong>{' '}
              {selectedWood?.originNote} — natural grain varies per pen.
            </span>
          </p>

          {/* Pen Style & Plating — Clean Light-Luxury Split */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#e5e7eb] pt-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748b]">
                Pen Style
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {PEN_STYLE_OPTIONS.map((style) => {
                  const selected = penStyleId === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setPenStyleId(style.id)}
                      aria-pressed={selected}
                      className={`relative flex flex-col justify-between px-3.5 py-3 text-left transition-all duration-200 ${
                        selected
                          ? 'bg-[#f2f8fb] ring-2 ring-[#02537e] shadow-[0_4px_12px_rgba(2,83,126,0.1)]'
                          : 'border border-[#e5e7eb] bg-white hover:border-[#02537e]/45 hover:bg-[#fafcfd]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold leading-snug text-[#1e293b]">
                          {style.name}
                        </span>
                        {selected && (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#02537e] text-white">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <span className="mt-1.5 text-[11px] font-bold text-[#02537e]">
                        {formatCurrency(style.basePriceCents)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748b]">
                Hardware Plating
              </h3>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-2">
                {PLATING_OPTIONS.map((plating) => {
                  const selected = platingId === plating.id;
                  return (
                    <button
                      key={plating.id}
                      type="button"
                      onClick={() => setPlatingId(plating.id)}
                      aria-pressed={selected}
                      className={`group flex flex-col items-center px-1.5 py-2 text-center transition-all duration-200 ${
                        selected
                          ? 'bg-[#f2f8fb] ring-2 ring-[#02537e] shadow-[0_4px_12px_rgba(2,83,126,0.1)]'
                          : 'border border-[#e5e7eb] bg-white hover:border-[#02537e]/45 hover:bg-[#fafcfd]'
                      }`}
                    >
                      <PlatingSwatchIcon platingId={plating.id} selected={selected} />
                      <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#1e293b]">
                        {plating.name}
                      </span>
                      <span className="mt-0.5 text-[9px] font-medium text-[#64748b]">
                        {plating.priceAdderCents > 0
                          ? `+${formatCurrency(plating.priceAdderCents)}`
                          : 'Incl.'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pen Tip & Nib Style — Refined Light Medallion Cards */}
          <div className="mt-6 border-t border-[#e5e7eb] pt-6">
            <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748b]">
              Pen Tip &amp; Nib Style
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {TIP_STYLE_OPTIONS.map((tip) => {
                const selected = tipStyleId === tip.id;
                return (
                  <button
                    key={tip.id}
                    type="button"
                    onClick={() => setTipStyleId(tip.id)}
                    aria-pressed={selected}
                    title={tip.description}
                    className={`group relative flex flex-col items-center px-2.5 py-4 text-center transition-all duration-200 ${
                      selected
                        ? 'bg-[#f2f8fb] ring-2 ring-[#02537e] shadow-[0_4px_14px_rgba(2,83,126,0.12)]'
                        : 'border border-[#e5e7eb] bg-white hover:-translate-y-0.5 hover:border-[#02537e]/45 hover:shadow-sm'
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#02537e] text-white">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                    )}
                    <TipPreviewIcon tipId={tip.id} selected={selected} />
                    <span className="mt-2.5 text-[11px] font-bold leading-tight text-[#1e293b]">
                      {tip.name}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold text-[#02537e]">
                      {tip.priceAdderCents === 0
                        ? 'Included'
                        : `+${formatCurrency(tip.priceAdderCents)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jewelry & Center Band Accents — Refined Light Medallion Cards */}
          <div className="mt-6 border-t border-[#e5e7eb] pt-6">
            <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748b]">
              Jewelry &amp; Center Band Accents
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {JEWELRY_ACCENT_OPTIONS.map((acc) => {
                const selected = jewelryAccentId === acc.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setJewelryAccentId(acc.id)}
                    aria-pressed={selected}
                    title={acc.description}
                    className={`group relative flex flex-col items-center px-2.5 py-4 text-center transition-all duration-200 ${
                      selected
                        ? 'bg-[#f2f8fb] ring-2 ring-[#02537e] shadow-[0_4px_14px_rgba(2,83,126,0.12)]'
                        : 'border border-[#e5e7eb] bg-white hover:-translate-y-0.5 hover:border-[#02537e]/45 hover:shadow-sm'
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#02537e] text-white">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                    )}
                    <JewelryPreviewIcon accentId={acc.id} selected={selected} />
                    <span className="mt-2.5 text-[11px] font-bold leading-tight text-[#1e293b]">
                      {acc.name}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold text-[#02537e]">
                      {acc.priceAdderCents === 0
                        ? 'Included'
                        : `+${formatCurrency(acc.priceAdderCents)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* STEP 2: Finish Preferences (Compact Cards) */}
        <section
          aria-labelledby="step-finish"
          className="border border-[#e2e2e2] bg-white p-5 sm:p-6"
        >
          <div className="mb-4 border-b border-[#e2e2e2] pb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#02537e]">
              Step 2 of 4
            </p>
            <h2 id="step-finish" className="mt-0.5 text-[20px] font-bold text-[#1b1b1b]">
              Finish Preferences
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {FINISH_OPTIONS.map((finish) => {
              const selected = finishId === finish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setFinishId(finish.id)}
                  aria-pressed={selected}
                  title={finish.description}
                  className={`flex flex-col justify-between border p-3 text-left transition-colors ${
                    selected
                      ? 'border-2 border-[#02537e] bg-[#f6f6f6]'
                      : 'border-[#e2e2e2] bg-white hover:border-[#02537e]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold leading-snug text-[#1b1b1b]">
                      {finish.name}
                    </span>
                    <span className="shrink-0 text-[11px] font-bold text-[#02537e]">
                      {finish.priceAdderCents === 0
                        ? 'Incl.'
                        : `+${formatCurrency(finish.priceAdderCents)}`}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px]">
                    <span className="text-[#5e5e5e]">{finish.sheen}</span>
                    <div className="flex items-center gap-0.5" title={`Durability: ${finish.durability}`}>
                      {[1, 2, 3, 4, 5].map((score) => (
                        <span
                          key={score}
                          className={`h-1.5 w-2.5 ${
                            score <= finish.durabilityScore ? 'bg-[#02537e]' : 'bg-[#dadada]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 3: Gift Preferences */}
        <section
          aria-labelledby="step-gift"
          className="border border-[#e2e2e2] bg-white p-5 sm:p-6"
        >
          <div className="mb-4 border-b border-[#e2e2e2] pb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#02537e]">
              Step 3 of 4
            </p>
            <h2
              id="step-gift"
              className="mt-0.5 flex items-center gap-2 text-[20px] font-bold text-[#1b1b1b]"
            >
              <Gift className="h-5 w-5 text-[#02537e]" />
              <span>Gift Preferences &amp; Engraving</span>
            </h2>
          </div>

          {/* Packaging — Compact 4-Col Row */}
          <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#1b1b1b]">
            Presentation Box
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GIFT_BOX_OPTIONS.map((box) => {
              const selected = giftBoxId === box.id;
              return (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => setGiftBoxId(box.id)}
                  aria-pressed={selected}
                  title={box.description}
                  className={`flex flex-col justify-between border p-3 text-left transition-colors ${
                    selected
                      ? 'border-2 border-[#02537e] bg-[#f6f6f6]'
                      : 'border-[#e2e2e2] hover:border-[#02537e]/60'
                  }`}
                >
                  <span className="text-xs font-bold leading-snug text-[#1b1b1b]">{box.name}</span>
                  <span className="mt-1.5 text-[11px] font-bold text-[#02537e]">
                    {box.priceAdderCents === 0
                      ? 'Incl.'
                      : `+${formatCurrency(box.priceAdderCents)}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Conditional Laser Engraving */}
          <div className="mt-6 border border-[#dadada] bg-[#f6f6f6] p-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={engravingEnabled}
                  onChange={(e) => setEngravingEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#02537e]"
                />
                <div>
                  <span className="block text-sm font-bold text-[#1b1b1b]">
                    Add Custom Laser Engraving
                  </span>
                  <span className="text-xs text-[#5e5e5e]">
                    Digital proof sent for approval before engraving begins.
                  </span>
                </div>
              </div>
              <span className="shrink-0 text-xs font-bold text-[#02537e]">
                +{formatCurrency(ENGRAVING_FEE_CENTS[engravingPlacement])}
              </span>
            </label>

            {engravingEnabled && (
              <div className="mt-4 space-y-4 border-t border-[#dadada] pt-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="eng-placement"
                      className="mb-1 block text-xs font-bold text-[#474747]"
                    >
                      Engraving Placement
                    </label>
                    <select
                      id="eng-placement"
                      value={engravingPlacement}
                      onChange={(e) =>
                        setEngravingPlacement(
                          e.target.value as 'box-lid' | 'pen-barrel' | 'both',
                        )
                      }
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    >
                      {ENGRAVING_PLACEMENTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="eng-font"
                      className="mb-1 block text-xs font-bold text-[#474747]"
                    >
                      Font Style
                    </label>
                    <select
                      id="eng-font"
                      value={engravingFont}
                      onChange={(e) =>
                        setEngravingFont(
                          e.target.value as 'classic-serif' | 'modern-sans' | 'cursive-script',
                        )
                      }
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    >
                      {ENGRAVING_FONTS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eng-fill"
                    className="mb-1 block text-xs font-bold text-[#474747]"
                  >
                    Engraving Color Fill
                  </label>
                  <select
                    id="eng-fill"
                    value={engravingFillId}
                    onChange={(e) =>
                      setEngravingFillId(
                        e.target.value as 'natural-burn' | 'gold-fill' | 'silver-fill',
                      )
                    }
                    className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                  >
                    {ENGRAVING_FILL_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                        {opt.priceAdderCents > 0 ? ` (+${formatCurrency(opt.priceAdderCents)})` : ' (Included)'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Smart conditional warning for heavily figured blanks */}
                {showBarrelEngravingWarning && (
                  <div
                    role="note"
                    className="flex items-start gap-2.5 border-l-4 border-amber-600 bg-amber-50 p-3 text-xs text-amber-950"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>
                      <strong>Heads up:</strong> Heavily figured materials like{' '}
                      <strong>{selectedWood?.name}</strong> can sometimes obscure fine barrel text.
                      Consider <em>Gift Box Lid Only</em> or a cleaner grain wood such as Curly
                      Maple or Black Walnut for maximum legibility.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <label htmlFor="eng-line1" className="font-bold text-[#474747]">
                        Engraving Line 1 (Name)
                      </label>
                      <span className="text-[#919191]">{engravingLine1.length} / 28</span>
                    </div>
                    <input
                      id="eng-line1"
                      type="text"
                      maxLength={28}
                      value={engravingLine1}
                      onChange={(e) => setEngravingLine1(e.target.value)}
                      placeholder="e.g. Chuck Marino"
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <label htmlFor="eng-line2" className="font-bold text-[#474747]">
                        Engraving Line 2 (Title / Date)
                      </label>
                      <span className="text-[#919191]">{engravingLine2.length} / 28</span>
                    </div>
                    <input
                      id="eng-line2"
                      type="text"
                      maxLength={28}
                      value={engravingLine2}
                      onChange={(e) => setEngravingLine2(e.target.value)}
                      placeholder="e.g. Class of 2027"
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Occasion, Wrap, Message, Date & Rush */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gift-occasion" className="mb-1 block text-xs font-bold text-[#474747]">
                Occasion
              </label>
              <select
                id="gift-occasion"
                value={giftOccasion}
                onChange={(e) => setGiftOccasion(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-3 py-2.5 text-sm focus:border-[#02537e] focus:outline-none"
              >
                {GIFT_OCCASIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="needed-date" className="mb-1 block text-xs font-bold text-[#474747]">
                Event / Needed-By Date (Optional)
              </label>
              <input
                id="needed-date"
                type="date"
                value={neededByDate}
                onChange={(e) => setNeededByDate(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 cursor-pointer items-center justify-between border border-[#dadada] px-3.5 py-2.5">
              <span className="flex items-center gap-2 text-sm text-[#1b1b1b]">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="h-4 w-4 accent-[#02537e]"
                />
                <span>Gift Wrap &amp; Card</span>
              </span>
              <span className="text-xs font-bold text-[#02537e]">
                +{formatCurrency(GIFT_WRAP_FEE_CENTS)}
              </span>
            </label>

            <label className="flex flex-1 cursor-pointer items-center justify-between border border-[#dadada] px-3.5 py-2.5">
              <span className="flex items-center gap-2 text-sm text-[#1b1b1b]">
                <input
                  type="checkbox"
                  checked={rushOrder}
                  onChange={(e) => setRushOrder(e.target.checked)}
                  className="h-4 w-4 accent-[#02537e]"
                />
                <span>Rush Turnaround Request</span>
              </span>
              <span className="text-xs font-bold text-[#02537e]">
                +{formatCurrency(RUSH_ORDER_FEE_CENTS)}
              </span>
            </label>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs">
              <label htmlFor="gift-message" className="font-bold text-[#474747]">
                Optional Gift Card Message
              </label>
              <span className="text-[#919191]">{giftMessage.length} / 240</span>
            </div>
            <textarea
              id="gift-message"
              rows={2}
              maxLength={240}
              value={giftMessage}
              onChange={(e) => setGiftMessage(e.target.value)}
              placeholder="Write a personal note to include with the gift..."
              className="w-full resize-y border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
            />
          </div>
        </section>

        {/* STEP 4: Quantity & Contact Details */}
        <section
          aria-labelledby="step-contact"
          className="border border-[#e2e2e2] bg-white p-6 sm:p-8"
        >
          <div className="mb-6 border-b border-[#e2e2e2] pb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.063em] text-[#02537e]">
              Step 4 of 4
            </p>
            <h2 id="step-contact" className="mt-1 text-[22px] font-bold text-[#1b1b1b]">
              Quantity &amp; Your Details
            </h2>
          </div>

          <div className="mb-4 max-w-[180px]">
            <label htmlFor="custom-qty" className="mb-1 block text-xs font-bold text-[#474747]">
              Quantity
            </label>
            <input
              id="custom-qty"
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
              className="w-full border border-[#dadada] bg-white px-3 py-2.5 text-sm font-bold text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
            />
          </div>

          {isBulkOrder && (
            <div className="mb-5 flex items-start gap-2.5 border-l-4 border-[#02537e] bg-[#f6f6f6] p-3 text-xs text-[#1b1b1b]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#02537e]" />
              <span>
                <strong>Bulk / Event Order Detected ({quantity} pens):</strong> Chuck will follow up
                with tiered pricing for wedding parties, fundraisers, or corporate gifts plus a
                digital proof before turning begins.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cust-name" className="mb-1 block text-xs font-bold text-[#474747]">
                Full Name*
              </label>
              <input
                id="cust-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-3 py-2.5 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cust-email" className="mb-1 block text-xs font-bold text-[#474747]">
                Email*
              </label>
              <input
                id="cust-email"
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-3 py-2.5 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="cust-phone" className="mb-1 block text-xs font-bold text-[#474747]">
              Phone (Optional)
            </label>
            <input
              id="cust-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full border border-[#dadada] bg-white px-3 py-2.5 text-sm focus:border-[#02537e] focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="cust-notes" className="mb-1 block text-xs font-bold text-[#474747]">
              Additional Ideas or Reference Notes
            </label>
            <textarea
              id="cust-notes"
              rows={3}
              maxLength={2000}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Share color preferences, wood figure notes, logo requests, or questions..."
              className="w-full resize-y border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
            />
          </div>

          {/* Reference Image Uploader */}
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="cust-ref-upload"
                className="block text-xs font-bold text-[#474747]"
              >
                Reference Images or Logo (Optional, up to 3)
              </label>
              <span className="shrink-0 whitespace-nowrap text-[11px] text-[#919191]">
                {referenceImages.length} / 3 attached
              </span>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                void handleReferenceFiles(e.dataTransfer.files);
              }}
              className="border border-dashed border-[#02537e]/50 bg-[#f6f6f6] p-5 text-center transition-colors hover:border-[#02537e]"
            >
              <input
                ref={fileInputRef}
                id="cust-ref-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                disabled={uploadingImage || referenceImages.length >= 3}
                onChange={(e) => void handleReferenceFiles(e.target.files)}
                className="sr-only"
              />
              <label
                htmlFor="cust-ref-upload"
                className={`flex flex-col items-center justify-center gap-2 ${
                  referenceImages.length >= 3 ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
                }`}
              >
                <ImagePlus className="h-7 w-7 text-[#02537e]" />
                <span className="text-sm font-bold text-[#1b1b1b]">
                  {uploadingImage
                    ? 'Uploading reference image...'
                    : referenceImages.length >= 3
                      ? 'Maximum 3 reference images attached'
                      : 'Click to upload or drag & drop reference photos'}
                </span>
                <span className="text-xs text-[#5e5e5e]">
                  Share pen inspiration, wood colors, or an engraving logo (PNG, JPG, WEBP · max 5 MB)
                </span>
              </label>
            </div>

            {uploadError && (
              <p role="alert" className="mt-2 text-xs font-bold text-red-700">
                {uploadError}
              </p>
            )}

            {referenceImages.length > 0 && (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {referenceImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative flex items-center gap-3 border border-[#e2e2e2] bg-white p-2"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#f6f6f6]">
                      <Image
                        src={img.url}
                        alt={img.originalName}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pr-5">
                      <p className="truncate text-xs font-bold text-[#1b1b1b]">
                        {img.originalName}
                      </p>
                      <p className="text-[11px] text-[#919191]">
                        {(img.sizeBytes / 1024).toFixed(0)} KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeReferenceImage(img.id)}
                      aria-label={`Remove ${img.originalName}`}
                      className="absolute right-1.5 top-1.5 p-1 text-[#919191] hover:text-[#1b1b1b]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e2e2] pt-6">
            <p className="text-xs text-[#5e5e5e]">
              No payment is charged today. Typical crafting time is 2–3 weeks.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="pw-btn-primary pw-btn-light-shadow w-full text-xs disabled:opacity-60 sm:w-auto"
            >
              {submitting ? 'Submitting Inquiry...' : 'Submit Custom Pen Inquiry'}
            </button>
          </div>
        </section>
      </div>

      {/* Right Column: Sticky Live 3D Studio & Build Summary */}
      <aside className="order-1 lg:order-2 lg:col-span-4">
        <div className="space-y-4 lg:sticky lg:top-[148px]">
          <CustomPen3DViewer
            penStyleId={penStyleId}
            woodId={woodId}
            finishId={finishId}
            platingId={platingId}
            tipStyleId={tipStyleId}
            jewelryAccentId={jewelryAccentId}
            giftBoxId={giftBoxId}
            engravingEnabled={engravingEnabled}
            engravingPlacement={engravingPlacement}
            engravingLine1={engravingLine1}
            engravingLine2={engravingLine2}
            engravingFont={engravingFont}
            engravingFillId={engravingFillId}
          />
          <div className="border border-[#e2e2e2] bg-[#f6f6f6] p-6">
          <h2 className="border-b border-[#dadada] pb-3 text-base font-bold text-[#1b1b1b]">
            Your Custom Pen Estimate
          </h2>

          {/* Selected Wood Swatch Preview */}
          <div className="mt-4 flex items-center gap-3 bg-white p-3">
            <span
              aria-hidden="true"
              className="h-12 w-12 shrink-0 border border-black/15"
              style={{ background: selectedWood?.swatchGradient }}
            />
            <div>
              <p className="text-sm font-bold text-[#1b1b1b]">{selectedWood?.name}</p>
              <p className="text-xs text-[#5e5e5e]">{selectedStyle?.name}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 border-b border-[#dadada] pb-4 text-xs text-[#474747]">
            <li className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#02537e]" />
                <span>Plating: {selectedPlating?.name}</span>
              </span>
              <span className="font-bold">
                {(selectedPlating?.priceAdderCents ?? 0) === 0
                  ? 'Incl.'
                  : `+${formatCurrency(selectedPlating?.priceAdderCents ?? 0)}`}
              </span>
            </li>
            <li className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#02537e]" />
                <span>Tip: {selectedTip?.name}</span>
              </span>
              <span className="font-bold">
                {(selectedTip?.priceAdderCents ?? 0) === 0
                  ? 'Incl.'
                  : `+${formatCurrency(selectedTip?.priceAdderCents ?? 0)}`}
              </span>
            </li>
            <li className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#02537e]" />
                <span>Accent: {selectedJewelry?.name}</span>
              </span>
              <span className="font-bold">
                {(selectedJewelry?.priceAdderCents ?? 0) === 0
                  ? 'Incl.'
                  : `+${formatCurrency(selectedJewelry?.priceAdderCents ?? 0)}`}
              </span>
            </li>
            <li className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#02537e]" />
                <span>Finish: {selectedFinish?.name}</span>
              </span>
              <span className="font-bold">
                {(selectedFinish?.priceAdderCents ?? 0) === 0
                  ? 'Incl.'
                  : `+${formatCurrency(selectedFinish?.priceAdderCents ?? 0)}`}
              </span>
            </li>
            <li className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#02537e]" />
                <span>Box: {selectedBox?.name}</span>
              </span>
              <span className="font-bold">
                {(selectedBox?.priceAdderCents ?? 0) === 0
                  ? 'Incl.'
                  : `+${formatCurrency(selectedBox?.priceAdderCents ?? 0)}`}
              </span>
            </li>
            {engravingEnabled && (
              <li className="flex items-start justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#02537e]" />
                  <span>
                    Engraving ({engravingPlacement}, {selectedEngravingFill?.name})
                  </span>
                </span>
                <span className="font-bold">
                  +
                  {formatCurrency(
                    ENGRAVING_FEE_CENTS[engravingPlacement] +
                      (selectedEngravingFill?.priceAdderCents ?? 0),
                  )}
                </span>
              </li>
            )}
            {giftWrap && (
              <li className="flex items-start justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#02537e]" />
                  <span>Gift Wrap &amp; Card</span>
                </span>
                <span className="font-bold">+{formatCurrency(GIFT_WRAP_FEE_CENTS)}</span>
              </li>
            )}
            {rushOrder && (
              <li className="flex items-start justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#02537e]" />
                  <span>Rush Order Fee</span>
                </span>
                <span className="font-bold">+{formatCurrency(RUSH_ORDER_FEE_CENTS)}</span>
              </li>
            )}
          </ul>

          <div className="mt-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-[#5e5e5e]">
              <span>Per Pen</span>
              <span className="font-bold text-[#1b1b1b]">
                {formatCurrency(estimate.unitTotalCents)}
              </span>
            </div>
            <div className="flex justify-between text-[#5e5e5e]">
              <span>Quantity</span>
              <span className="font-bold text-[#1b1b1b]">× {quantity}</span>
            </div>
            <div className="flex justify-between border-t border-[#dadada] pt-2 text-lg font-bold text-[#1b1b1b]">
              <span>Estimated Total</span>
              <span className="text-[#02537e]">
                {formatCurrency(estimate.estimatedTotalCents)}
              </span>
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#5e5e5e]">
            Final quote confirmed by Chuck Marino after verifying current blank stock. Orders over{' '}
            <strong>$100.00</strong> qualify for complimentary standard shipping.
          </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
