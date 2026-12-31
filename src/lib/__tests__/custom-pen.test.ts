import { describe, expect, it } from 'vitest';
import { calculateCustomPenEstimate } from '@/lib/custom-pen-options';
import { customPenInquirySchema } from '@/lib/validation';

describe('Custom pen price estimator', () => {
  it('computes base + wood + finish + gift box + engraving + rush total accurately', () => {
    const est = calculateCustomPenEstimate({
      penStyleId: 'fountain-pen',
      woodId: 'box-elder-burl',
      finishId: 'ca-satin',
      platingId: '24k-gold',
      giftBoxId: 'single-wood-box',
      engravingEnabled: true,
      engravingPlacement: 'both',
      giftWrap: true,
      rushOrder: true,
      quantity: 2,
    });

    expect(est.unitBaseCents).toBe(7500);
    expect(est.unitExtrasCents).toBe(7000);
    expect(est.unitTotalCents).toBe(14500);
    expect(est.orderRushFeeCents).toBe(2000);
    expect(est.estimatedTotalCents).toBe(14500 * 2 + 2000);
  });
});

describe('Custom pen inquiry validation', () => {
  it('requires engraving text when engravingEnabled is true', () => {
    const result = customPenInquirySchema.safeParse({
      penStyleId: 'classic-twist',
      woodId: 'padauk',
      finishId: 'ca-gloss',
      platingId: 'antique-gold',
      giftBoxId: 'single-wood-box',
      engravingEnabled: true,
      engravingPlacement: 'box-lid',
      engravingLine1: '',
      engravingLine2: '',
      giftOccasion: 'Birthday',
      giftWrap: false,
      rushOrder: false,
      quantity: 1,
      customerName: 'Alex Tester',
      customerEmail: 'alex@example.com',
    });
    expect(result.success).toBe(false);
  });

  it('accepts valid custom pen inquiry with engraving text', () => {
    const result = customPenInquirySchema.safeParse({
      penStyleId: 'bolt-action',
      woodId: 'zebrawood',
      finishId: 'ca-satin',
      platingId: 'antique-brass',
      giftBoxId: 'display-window-box',
      engravingEnabled: true,
      engravingPlacement: 'box-lid',
      engravingLine1: 'Chuck Marino',
      engravingLine2: '2027',
      engravingFont: 'classic-serif',
      giftOccasion: 'Retirement / Appreciation',
      giftWrap: true,
      giftMessage: 'Enjoy this handcrafted gift!',
      rushOrder: false,
      quantity: 1,
      customerName: 'Alex Tester',
      customerEmail: 'alex@example.com',
    });
    expect(result.success).toBe(true);
  });
});
