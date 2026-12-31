'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import { CATEGORIES, filterProducts } from '@/lib/catalog';
import { formatCurrency } from '@/lib/format';
import { useApp } from './AppProviders';

interface ShopCatalogViewProps {
  initialCategory?: string;
  initialSearch?: string;
  initialSort?: string;
  heading: string;
  description?: string;
}

export function ShopCatalogView({
  initialCategory = 'all',
  initialSearch = '',
  initialSort = 'descend_by_created_at',
  heading,
  description,
}: ShopCatalogViewProps) {
  const { addToCart } = useApp();
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState(initialSort);
  const [addingId, setAddingId] = useState<string | null>(null);

  const products = useMemo(
    () =>
      filterProducts({
        category: initialCategory,
        search,
        sort,
      }),
    [initialCategory, search, sort],
  );

  const handleAdd = async (productId: string) => {
    setAddingId(productId);
    try {
      await addToCart(productId, 1);
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className="bg-white py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-10 text-center">
          <h1 className="text-[31px] font-bold leading-tight text-[#1b1b1b] md:text-[36px] xl:text-[42px]">
            {heading}
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] text-[#5e5e5e]">{description}</p>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 border-b border-[#e2e2e2] pb-6">
          <Link
            href="/shop/ols/all"
            className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.063em] transition-colors ${
              initialCategory === 'all'
                ? 'bg-[#02537e] text-white'
                : 'border border-[#dadada] bg-white text-[#474747] hover:border-[#02537e] hover:text-[#02537e]'
            }`}
          >
            All Products
          </Link>
          {CATEGORIES.map((cat) => {
            const active = initialCategory === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={`/shop/ols/categories/${cat.slug}`}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.063em] transition-colors ${
                  active
                    ? 'bg-[#02537e] text-white'
                    : 'border border-[#dadada] bg-white text-[#474747] hover:border-[#02537e] hover:text-[#02537e]'
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="mb-8 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5e5e5e]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pens, wood species..."
              aria-label="Filter products"
              className="w-full border border-[#dadada] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1b1b1b] placeholder:text-[#919191] focus:border-[#02537e] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5e5e5e]">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
              className="border border-[#dadada] bg-white px-3 py-2.5 text-sm text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
            >
              <option value="descend_by_created_at">Sort: Newest</option>
              <option value="ascend_by_price">Price: Low to High</option>
              <option value="descend_by_price">Price: High to Low</option>
              <option value="ascend_by_name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="bg-[#f6f6f6] py-16 text-center">
            <p className="text-lg font-bold text-[#1b1b1b]">No products matched your search.</p>
            <button
              type="button"
              onClick={() => setSearch('')}
              className="mt-4 text-xs font-bold uppercase tracking-wider text-[#02537e] underline"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col border border-[#e2e2e2] bg-white transition-shadow hover:shadow-md"
              >
                <Link
                  href={`/shop/ols/products/${product.slug}`}
                  className="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]"
                >
                  <Image
                    src={product.images[0] ?? '/images/logo_white_background.jpg'}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#02537e]">
                    {product.woodType}
                  </p>
                  <Link
                    href={`/shop/ols/products/${product.slug}`}
                    className="mt-1 text-base font-bold leading-snug text-[#1b1b1b] hover:text-[#02537e]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#5e5e5e]">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#e2e2e2] pt-3">
                    <span className="text-lg font-bold text-[#1b1b1b]">
                      {formatCurrency(product.priceCents)}
                    </span>
                    <button
                      type="button"
                      disabled={addingId === product.id}
                      onClick={() => void handleAdd(product.id)}
                      className="inline-flex items-center gap-1.5 bg-[#02537e] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.063em] text-white transition-colors hover:bg-[#036ca2] disabled:opacity-60"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>{addingId === product.id ? 'Adding...' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
