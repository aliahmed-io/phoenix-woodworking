import { describe, expect, it } from 'vitest';
import { filterProducts, getCategoryBySlug, getProductBySlug, PRODUCTS } from '@/lib/catalog';
import { calculateCartSummary } from '@/lib/db';
import {
  createSessionToken,
  hashPassword,
  verifyPassword,
  verifySessionToken,
} from '@/lib/auth';
import { contactSchema } from '@/lib/validation';

describe('Phoenix Woodworking catalog', () => {
  it('filters products by category slug', () => {
    const pens = filterProducts({ category: 'pens' });
    expect(pens.length).toBeGreaterThan(0);
    expect(pens.every((p) => p.categorySlug === 'pens')).toBe(true);
  });

  it('finds exact category and product by slug', () => {
    expect(getCategoryBySlug('fountain-pen')?.name).toBe('FOUNTAIN PEN');
    expect(getProductBySlug('classic-elite-2-gold-padauk')?.woodType).toBe('Padauk');
  });

  it('sorts products by ascending price', () => {
    const sorted = filterProducts({ sort: 'ascend_by_price' });
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    expect(first).toBeDefined();
    expect(last).toBeDefined();
    expect((first?.priceCents ?? 0) <= (last?.priceCents ?? 0)).toBe(true);
  });
});

describe('Cart pricing calculations', () => {
  it('charges standard shipping under $100 and free shipping at or over $100', () => {
    const pen = PRODUCTS.find((p) => p.priceCents === 5500);
    expect(pen).toBeDefined();
    if (!pen) return;

    const under = calculateCartSummary([{ productId: pen.id, quantity: 1 }], PRODUCTS);
    expect(under.subtotalCents).toBe(5500);
    expect(under.shippingCents).toBe(895);
    expect(under.freeShippingRemainingCents).toBe(4500);

    const over = calculateCartSummary([{ productId: pen.id, quantity: 2 }], PRODUCTS);
    expect(over.subtotalCents).toBe(11000);
    expect(over.shippingCents).toBe(0);
    expect(over.freeShippingRemainingCents).toBe(0);
  });
});

describe('Auth utilities', () => {
  it('hashes and verifies passwords with timing-safe scrypt', () => {
    const { hash, salt } = hashPassword('StrongPenTurn#2026');
    expect(verifyPassword('StrongPenTurn#2026', hash, salt)).toBe(true);
    expect(verifyPassword('wrong-password', hash, salt)).toBe(false);
  });

  it('creates and verifies signed session tokens and rejects tampering', () => {
    const token = createSessionToken('usr_123', 'chuck@example.com');
    const verified = verifySessionToken(token);
    expect(verified?.userId).toBe('usr_123');
    expect(verified?.email).toBe('chuck@example.com');
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });
});

describe('Contact validation', () => {
  it('accepts valid inquiry and rejects invalid email', () => {
    expect(
      contactSchema.safeParse({
        name: 'Chuck',
        email: 'chuck@example.com',
        message: 'Interested in a custom Zebrawood pen.',
      }).success,
    ).toBe(true);

    expect(
      contactSchema.safeParse({
        name: 'Chuck',
        email: 'not-an-email',
        message: 'Hi there',
      }).success,
    ).toBe(false);
  });
});
