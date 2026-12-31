import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ShopCatalogView } from '@/components/ShopCatalogView';

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Shop handcrafted wooden pens, fountain pens, pen kits, and custom order deposits at Phoenix Woodworking.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ olsPage?: string; search?: string; sortOption?: string }>;
}) {
  const params = await searchParams;
  if (params.olsPage === 'cart') {
    redirect('/cart');
  }

  return (
    <ShopCatalogView
      initialCategory="all"
      initialSearch={params.search ?? ''}
      initialSort={params.sortOption ?? 'descend_by_created_at'}
      heading="Shop Handcrafted Pens"
      description="Handcrafted quality pens at affordable prices. Sure to be a conversation piece and beloved writing instrument for years to come."
    />
  );
}
