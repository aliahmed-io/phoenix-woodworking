import type { Metadata } from 'next';
import { ShopCatalogView } from '@/components/ShopCatalogView';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse all Phoenix Woodworking products.',
};

export default function ShopProductsPage() {
  return (
    <ShopCatalogView
      initialCategory="all"
      heading="Products"
      description="Handcrafted quality pens at affordable prices. Sure to be a conversation piece and beloved writing instrument for years to come."
    />
  );
}
