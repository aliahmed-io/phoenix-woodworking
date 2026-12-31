'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from './AppProviders';
import { formatCurrency } from '@/lib/format';
import { SITE_INFO } from '@/lib/tokens';

export function CartDrawer() {
  const { cart, isCartOpen, closeCart, updateCartQuantity } = useApp();

  if (!isCartOpen) return null;

  const freeShippingProgress = Math.min(
    100,
    Math.round((cart.subtotalCents / SITE_INFO.freeShippingThresholdCents) * 100),
  );

  return (
    <div className="fixed inset-0 z-[10002] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        aria-label="Close cart overlay"
        onClick={closeCart}
        className="fixed inset-0 bg-black/50 transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e2e2e2] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#02537e]" />
            <h2 className="text-lg font-bold tracking-wide text-[#1b1b1b]">
              Your Cart ({cart.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 text-[#5e5e5e] transition-colors hover:text-[#1b1b1b]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping threshold bar */}
        <div className="border-b border-[#e2e2e2] bg-[#f6f6f6] px-6 py-3">
          {cart.freeShippingRemainingCents > 0 ? (
            <p className="text-xs text-[#474747]">
              Add <span className="font-bold text-[#02537e]">{formatCurrency(cart.freeShippingRemainingCents)}</span> more for complimentary standard shipping!
            </p>
          ) : (
            <p className="text-xs font-bold text-[#02537e]">
              You&apos;ve unlocked complimentary standard shipping!
            </p>
          )}
          <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#dadada]">
            <div
              className="h-full bg-[#02537e] transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-12 w-12 text-[#dadada]" />
              <p className="text-base font-bold text-[#1b1b1b]">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-sm text-[#5e5e5e]">
                Explore our handcrafted wooden pens, fountain pens, and custom kits.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="pw-btn-primary pw-btn-light-shadow mt-6 text-xs"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#e2e2e2]">
              {cart.items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-4">
                  <Link
                    href={`/shop/ols/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#f6f6f6]"
                  >
                    <Image
                      src={item.product.images[0] ?? '/images/logo_white_background.jpg'}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/ols/products/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-bold leading-snug text-[#1b1b1b] hover:text-[#02537e]"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => void updateCartQuantity(item.productId, 0)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#919191] transition-colors hover:text-[#1b1b1b]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#dadada]">
                        <button
                          type="button"
                          onClick={() => void updateCartQuantity(item.productId, Math.max(0, item.quantity - 1))}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#474747] hover:bg-[#f6f6f6]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-xs font-bold text-[#1b1b1b]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => void updateCartQuantity(item.productId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#474747] hover:bg-[#f6f6f6]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#1b1b1b]">
                        {formatCurrency(item.lineTotalCents)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.items.length > 0 && (
          <div className="border-t border-[#e2e2e2] bg-[#f6f6f6] px-6 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5e5e5e]">
                <span>Subtotal</span>
                <span className="font-bold text-[#1b1b1b]">{formatCurrency(cart.subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-[#5e5e5e]">
                <span>Estimated Shipping</span>
                <span>{cart.shippingCents === 0 ? 'FREE' : formatCurrency(cart.shippingCents)}</span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/cart"
                onClick={closeCart}
                className="pw-btn-primary pw-btn-light-shadow w-full text-xs"
              >
                View Cart &amp; Checkout
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="w-full py-2 text-center text-xs font-bold uppercase tracking-wider text-[#5e5e5e] hover:text-[#1b1b1b]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
