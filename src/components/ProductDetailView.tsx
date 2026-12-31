'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/format';
import { useApp } from './AppProviders';

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addToCart } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const mainImage = product.images[selectedImage] ?? product.images[0] ?? '/images/logo_white_background.jpg';

  const handleAdd = async () => {
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
    } finally {
      setAdding(false);
    }
  };

  return (
    <section className="bg-white py-10 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#5e5e5e]">
          <Link href="/shop" className="hover:text-[#02537e]">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/shop/ols/categories/${product.categorySlug}`}
            className="capitalize hover:text-[#02537e]"
          >
            {product.categorySlug.replace('-', ' ')}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#1b1b1b]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
              <Image
                src={mainImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`relative h-20 w-20 overflow-hidden border-2 ${
                      selectedImage === idx ? 'border-[#02537e]' : 'border-transparent opacity-70'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.063em] text-[#02537e]">
                SKU: {product.sku}
              </p>
              <h1 className="mt-2 text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[34px]">
                {product.name}
              </h1>
              <p className="mt-3 text-2xl font-bold text-[#1b1b1b]">
                {formatCurrency(product.priceCents)}
              </p>
            </div>

            <p className="text-[16px] leading-relaxed text-[#5e5e5e]">{product.description}</p>

            <dl className="grid grid-cols-2 gap-4 border-y border-[#e2e2e2] py-4 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[#919191]">
                  Material / Wood
                </dt>
                <dd className="mt-1 font-bold text-[#1b1b1b]">{product.woodType}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[#919191]">
                  Hardware / Plating
                </dt>
                <dd className="mt-1 font-bold text-[#1b1b1b]">{product.plating}</dd>
              </div>
            </dl>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center border border-[#dadada]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3.5 text-[#474747] hover:bg-[#f6f6f6]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center text-sm font-bold text-[#1b1b1b]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3.5 text-[#474747] hover:bg-[#f6f6f6]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={adding}
                onClick={() => void handleAdd()}
                className="pw-btn-primary pw-btn-light-shadow flex-1 gap-2 text-xs disabled:opacity-60"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{adding ? 'Adding to Cart...' : 'Add to Cart'}</span>
              </button>
            </div>

            <ul className="space-y-2 text-sm text-[#474747]">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#02537e]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 bg-[#f6f6f6] p-4 text-xs text-[#474747]">
              <p className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-[#02537e]" />
                <span>Complimentary standard shipping on all orders over $100.00.</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#02537e]" />
                <span>Guaranteed against defects in workmanship by Chuck Marino.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-[#e2e2e2] pt-12">
            <h2 className="mb-8 text-center text-[24px] font-bold text-[#1b1b1b]">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/shop/ols/products/${rel.slug}`}
                  className="group border border-[#e2e2e2] bg-white p-3 transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
                    <Image
                      src={rel.images[0] ?? '/images/logo_white_background.jpg'}
                      alt={rel.name}
                      fill
                      sizes="260px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#1b1b1b] group-hover:text-[#02537e]">
                    {rel.name}
                  </p>
                  <p className="mt-1 text-sm text-[#5e5e5e]">{formatCurrency(rel.priceCents)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
