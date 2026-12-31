import { NextResponse } from 'next/server';
import { CATEGORIES, filterProducts } from '@/lib/catalog';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') ?? undefined;
  const search = searchParams.get('search') ?? undefined;
  const sort = searchParams.get('sort') ?? undefined;

  const products = filterProducts({ category, search, sort });

  return NextResponse.json(
    {
      categories: CATEGORIES,
      products,
      total: products.length,
    },
    { status: 200 },
  );
}
