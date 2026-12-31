import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/catalog';
import {
  calculateCartSummary,
  clearCart,
  createOrder,
  getCartItems,
  getOrdersForUser,
} from '@/lib/db';
import {
  CART_COOKIE_NAME,
  generateId,
  generateOrderNumber,
  getSessionFromCookies,
} from '@/lib/auth';
import { checkoutSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Please sign in to view your orders.' }, { status: 401 });
  }
  const orders = getOrdersForUser(session.userId);
  return NextResponse.json({ orders }, { status: 200 });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`checkout:${ip}`, 10, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many checkout requests. Please wait a minute and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Please check your shipping information.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;
  if (!cartId) {
    return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
  }

  const rawItems = getCartItems(cartId);
  const summary = calculateCartSummary(rawItems, PRODUCTS);
  if (summary.items.length === 0) {
    return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
  }

  const session = await getSessionFromCookies();
  const order = createOrder({
    id: generateId('ord'),
    orderNumber: generateOrderNumber(),
    userId: session?.userId,
    status: 'pending',
    items: summary.items.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      sku: item.product.sku,
      image: item.product.images[0] ?? '/images/logo_white_background.jpg',
      unitPriceCents: item.product.priceCents,
      quantity: item.quantity,
      lineTotalCents: item.lineTotalCents,
    })),
    shippingAddress: parsed.data,
    subtotalCents: summary.subtotalCents,
    shippingCents: summary.shippingCents,
    taxCents: summary.taxCents,
    totalCents: summary.totalCents,
    createdAt: new Date().toISOString(),
  });

  clearCart(cartId);

  return NextResponse.json(
    {
      ok: true,
      order,
      message: `Order ${order.orderNumber} received! Chuck Marino will follow up at ${parsed.data.email} with crafting timeline and payment details.`,
    },
    { status: 201 },
  );
}
