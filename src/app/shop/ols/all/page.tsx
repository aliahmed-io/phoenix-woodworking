import type { Metadata } from 'next';
import { ShopCatalogView } from '@/components/ShopCatalogView';

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse all handcrafted pens, fountain pens, and pen kits from Phoenix Woodworking.',
};

export default async function ShopAllPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; sortOption?: string }>;
}) {
  const params = await searchParams;
  return (
    <ShopCatalogView
      initialCategory="all"
      initialSearch={params.search ?? ''}
      initialSort={params.sortOption ?? 'descend_by_created_at'}
      heading="All Products"
      description="Explore our full collection of custom turned pens, fountain pens, hardware kits, and commission fees."
    />
  );
}
