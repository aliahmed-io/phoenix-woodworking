import { NextResponse } from 'next/server';
import { getOrderById } from '@/lib/db';
import { getSessionFromCookies } from '@/lib/auth';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const order = getOrderById(id);
  if (!order) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }

  const session = await getSessionFromCookies();
  if (order.userId && order.userId !== session?.userId) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  return NextResponse.json({ order }, { status: 200 });
}
