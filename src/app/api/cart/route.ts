import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getProductById, PRODUCTS } from '@/lib/catalog';
import {
  calculateCartSummary,
  clearCart,
  getCartItems,
  setCartItems,
} from '@/lib/db';
import { CART_COOKIE_NAME, generateId, getCartCookieOptions } from '@/lib/auth';
import { cartMutationSchema, cartUpdateSchema } from '@/lib/validation';

async function resolveCartId(): Promise<{ cartId: string; isNew: boolean }> {
  const store = await cookies();
  const existing = store.get(CART_COOKIE_NAME)?.value;
  if (existing) return { cartId: existing, isNew: false };
  return { cartId: generateId('cart'), isNew: true };
}

function attachCartCookie(response: NextResponse, cartId: string, isNew: boolean): NextResponse {
  if (isNew) {
    response.cookies.set(CART_COOKIE_NAME, cartId, getCartCookieOptions());
  }
  return response;
}

export async function GET() {
  const { cartId, isNew } = await resolveCartId();
  const items = getCartItems(cartId);
  const summary = calculateCartSummary(items, PRODUCTS);
  const response = NextResponse.json(summary, { status: 200 });
  return attachCartCookie(response, cartId, isNew);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = cartMutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid cart item.' },
      { status: 400 },
    );
  }

  const product = getProductById(parsed.data.productId);
  if (!product || !product.inStock) {
    return NextResponse.json({ error: 'This product is currently unavailable.' }, { status: 404 });
  }

  const { cartId, isNew } = await resolveCartId();
  const items = getCartItems(cartId);
  const existing = items.find((i) => i.productId === parsed.data.productId);

  if (existing) {
    existing.quantity = Math.min(25, existing.quantity + parsed.data.quantity);
  } else {
    items.push({ productId: parsed.data.productId, quantity: parsed.data.quantity });
  }

  setCartItems(cartId, items);
  const summary = calculateCartSummary(items, PRODUCTS);
  const response = NextResponse.json(summary, { status: 200 });
  return attachCartCookie(response, cartId, isNew);
}

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = cartUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid cart update.' },
      { status: 400 },
    );
  }

  const { cartId, isNew } = await resolveCartId();
  const items = getCartItems(cartId);

  const nextItems =
    parsed.data.quantity === 0
      ? items.filter((i) => i.productId !== parsed.data.productId)
      : items.map((i) =>
          i.productId === parsed.data.productId
            ? { ...i, quantity: parsed.data.quantity }
            : i,
        );

  setCartItems(cartId, nextItems);
  const summary = calculateCartSummary(nextItems, PRODUCTS);
  const response = NextResponse.json(summary, { status: 200 });
  return attachCartCookie(response, cartId, isNew);
}

export async function DELETE() {
  const { cartId, isNew } = await resolveCartId();
  clearCart(cartId);
  const summary = calculateCartSummary([], PRODUCTS);
  const response = NextResponse.json(summary, { status: 200 });
  return attachCartCookie(response, cartId, isNew);
}
