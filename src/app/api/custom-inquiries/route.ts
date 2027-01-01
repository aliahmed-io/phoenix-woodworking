import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { customPenInquirySchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createCustomPenInquiry, getCustomPenInquiriesForUser } from '@/lib/db';
import { generateId, getSessionFromCookies } from '@/lib/auth';
import { calculateCustomPenEstimate } from '@/lib/custom-pen-options';

function generateReferenceCode(): string {
  return `PW-CUST-${crypto.randomInt(100000, 999999)}`;
}

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json(
      { error: 'Please sign in to view your custom pen inquiries.' },
      { status: 401 },
    );
  }
  const inquiries = getCustomPenInquiriesForUser(session.userId);
  return NextResponse.json({ inquiries }, { status: 200 });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`custom-inquiry:${ip}`, 10, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many custom inquiries sent. Please wait a minute and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = customPenInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Please check your custom pen selections.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const estimate = calculateCustomPenEstimate({
    penStyleId: data.penStyleId,
    woodId: data.woodId,
    finishId: data.finishId,
    platingId: data.platingId,
    tipStyleId: data.tipStyleId,
    jewelryAccentId: data.jewelryAccentId,
    giftBoxId: data.giftBoxId,
    engravingEnabled: data.engravingEnabled,
    engravingPlacement: data.engravingPlacement,
    engravingFillId: data.engravingFillId,
    giftWrap: data.giftWrap,
    rushOrder: data.rushOrder,
    quantity: data.quantity,
  });

  const session = await getSessionFromCookies();

  const record = createCustomPenInquiry({
    id: generateId('cst'),
    referenceCode: generateReferenceCode(),
    userId: session?.userId,
    status: 'new',
    penStyleId: data.penStyleId,
    woodId: data.woodId,
    finishId: data.finishId,
    platingId: data.platingId,
    tipStyleId: data.tipStyleId,
    jewelryAccentId: data.jewelryAccentId,
    giftBoxId: data.giftBoxId,
    engravingEnabled: data.engravingEnabled,
    engravingPlacement: data.engravingEnabled ? (data.engravingPlacement ?? 'box-lid') : undefined,
    engravingLine1: data.engravingEnabled ? data.engravingLine1 : undefined,
    engravingLine2: data.engravingEnabled ? data.engravingLine2 : undefined,
    engravingFont: data.engravingEnabled ? (data.engravingFont ?? 'classic-serif') : undefined,
    engravingFillId: data.engravingEnabled ? data.engravingFillId : undefined,
    giftOccasion: data.giftOccasion,
    giftWrap: data.giftWrap,
    giftMessage: data.giftMessage || undefined,
    neededByDate: data.neededByDate || undefined,
    rushOrder: data.rushOrder,
    quantity: data.quantity,
    isBulkOrder: data.quantity >= 5,
    customerName: data.customerName,
    customerEmail: data.customerEmail,
    customerPhone: data.customerPhone || undefined,
    additionalNotes: data.additionalNotes || undefined,
    referenceImages:
      data.referenceImages && data.referenceImages.length > 0 ? data.referenceImages : undefined,
    estimatedTotalCents: estimate.estimatedTotalCents,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      inquiry: record,
      message: `Custom pen inquiry ${record.referenceCode} received! Chuck Marino will email ${record.customerEmail} with blank availability, digital mockup/proof details, and final quote.`,
    },
    { status: 201 },
  );
}
