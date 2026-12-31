'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '@/components/AppProviders';
import { formatCurrency } from '@/lib/format';
import type { Order } from '@/lib/types';

export default function CartPage() {
  const { cart, cartLoading, updateCartQuantity, refreshCart, user } = useApp();

  const [fullName, setFullName] = useState(
    user ? `${user.firstName} ${user.lastName}`.trim() : '',
  );
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('NC');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName || (user ? `${user.firstName} ${user.lastName}`.trim() : ''),
          email: email || user?.email || '',
          phone,
          addressLine1,
          addressLine2,
          city,
          state,
          postalCode,
          country: 'United States',
          notes,
        }),
      });
      const data = (await res.json()) as { error?: string; order?: Order };
      if (!res.ok || !data.order) {
        setError(data.error ?? 'Could not place your order. Please check your details.');
        return;
      }
      setConfirmedOrder(data.order);
      await refreshCart();
    } catch {
      setError('Network error while submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#02537e]" />
          <h1 className="mt-4 text-[31px] font-bold text-[#1b1b1b]">Thank You for Your Order!</h1>
          <p className="mt-2 text-sm text-[#5e5e5e]">
            Order Number:{' '}
            <span className="font-bold text-[#1b1b1b]">{confirmedOrder.orderNumber}</span>
          </p>
          <p className="mt-3 text-[15px] text-[#5e5e5e]">
            Chuck Marino has received your order request and will follow up at{' '}
            <span className="font-bold text-[#1b1b1b]">{confirmedOrder.shippingAddress.email}</span>{' '}
            with crafting status and shipping details.
          </p>

          <div className="mt-8 border border-[#e2e2e2] bg-[#f6f6f6] p-6 text-left">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#1b1b1b]">
              Order Summary
            </h2>
            <ul className="divide-y divide-[#dadada] text-sm">
              {confirmedOrder.items.map((item) => (
                <li key={item.productId} className="flex justify-between py-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-bold">{formatCurrency(item.lineTotalCents)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-[#dadada] pt-3 text-sm">
              <div className="flex justify-between text-[#5e5e5e]">
                <span>Subtotal</span>
                <span>{formatCurrency(confirmedOrder.subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-[#5e5e5e]">
                <span>Shipping</span>
                <span>
                  {confirmedOrder.shippingCents === 0
                    ? 'FREE'
                    : formatCurrency(confirmedOrder.shippingCents)}
                </span>
              </div>
              <div className="flex justify-between text-[#5e5e5e]">
                <span>Estimated Tax</span>
                <span>{formatCurrency(confirmedOrder.taxCents)}</span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-[#1b1b1b]">
                <span>Total</span>
                <span>{formatCurrency(confirmedOrder.totalCents)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="pw-btn-primary pw-btn-light-shadow text-xs">
              Continue Shopping
            </Link>
            <Link
              href="/m/orders"
              className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] px-8 text-xs font-bold uppercase tracking-[0.063em] text-[#02537e] hover:bg-[#02537e] hover:text-white"
            >
              View Orders
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-10 text-center">
          <h1 className="text-[31px] font-bold text-[#1b1b1b] md:text-[36px]">
            Your Cart &amp; Checkout
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
        </div>

        {cartLoading ? (
          <p className="py-16 text-center text-sm text-[#5e5e5e]">Loading your cart...</p>
        ) : cart.items.length === 0 ? (
          <div className="mx-auto max-w-md bg-[#f6f6f6] py-16 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-[#919191]" />
            <p className="mt-4 text-lg font-bold text-[#1b1b1b]">Your cart is empty</p>
            <p className="mt-2 text-sm text-[#5e5e5e]">
              Add a handcrafted pen or kit to begin checkout.
            </p>
            <Link href="/shop" className="pw-btn-primary pw-btn-light-shadow mt-6 text-xs">
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#e2e2e2] border-y border-[#e2e2e2]">
                {cart.items.map((item) => (
                  <li key={item.productId} className="flex gap-4 py-5">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#f6f6f6]">
                      <Image
                        src={item.product.images[0] ?? '/images/logo_white_background.jpg'}
                        alt={item.product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/shop/ols/products/${item.product.slug}`}
                            className="text-base font-bold text-[#1b1b1b] hover:text-[#02537e]"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-[#5e5e5e]">
                            {item.product.woodType} · {item.product.plating}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void updateCartQuantity(item.productId, 0)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-[#919191] hover:text-[#1b1b1b]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#dadada]">
                          <button
                            type="button"
                            onClick={() =>
                              void updateCartQuantity(item.productId, Math.max(0, item.quantity - 1))
                            }
                            aria-label="Decrease quantity"
                            className="p-2 hover:bg-[#f6f6f6]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[32px] text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => void updateCartQuantity(item.productId, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-2 hover:bg-[#f6f6f6]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-base font-bold text-[#1b1b1b]">
                          {formatCurrency(item.lineTotalCents)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-5">
              <div className="bg-[#f6f6f6] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-[#1b1b1b]">Shipping &amp; Order Summary</h2>

                <div className="mt-4 space-y-2 border-b border-[#dadada] pb-4 text-sm">
                  <div className="flex justify-between text-[#5e5e5e]">
                    <span>Subtotal</span>
                    <span className="font-bold text-[#1b1b1b]">
                      {formatCurrency(cart.subtotalCents)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5e5e5e]">
                    <span>Standard Shipping</span>
                    <span>
                      {cart.shippingCents === 0 ? 'FREE' : formatCurrency(cart.shippingCents)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5e5e5e]">
                    <span>Estimated Tax (6.75%)</span>
                    <span>{formatCurrency(cart.taxCents)}</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-bold text-[#1b1b1b]">
                    <span>Total</span>
                    <span>{formatCurrency(cart.totalCents)}</span>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mt-4 border-l-4 border-red-600 bg-red-50 p-3 text-xs text-red-900"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleCheckout} className="mt-5 space-y-3">
                  <div>
                    <label htmlFor="chk-name" className="mb-1 block text-xs font-bold text-[#474747]">
                      Full Name*
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="chk-email" className="mb-1 block text-xs font-bold text-[#474747]">
                        Email*
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="mb-1 block text-xs font-bold text-[#474747]">
                        Phone
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="chk-addr1" className="mb-1 block text-xs font-bold text-[#474747]">
                      Street Address*
                    </label>
                    <input
                      id="chk-addr1"
                      type="text"
                      required
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-addr2" className="mb-1 block text-xs font-bold text-[#474747]">
                      Apt / Suite (Optional)
                    </label>
                    <input
                      id="chk-addr2"
                      type="text"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-1">
                      <label htmlFor="chk-city" className="mb-1 block text-xs font-bold text-[#474747]">
                        City*
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-state" className="mb-1 block text-xs font-bold text-[#474747]">
                        State*
                      </label>
                      <input
                        id="chk-state"
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-zip" className="mb-1 block text-xs font-bold text-[#474747]">
                        ZIP*
                      </label>
                      <input
                        id="chk-zip"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="chk-notes" className="mb-1 block text-xs font-bold text-[#474747]">
                      Custom Wood / Engraving Notes
                    </label>
                    <textarea
                      id="chk-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional custom requests for your pen..."
                      className="w-full border border-[#dadada] bg-white px-3 py-2 text-sm focus:border-[#02537e] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="pw-btn-primary pw-btn-light-shadow mt-2 w-full text-xs disabled:opacity-60"
                  >
                    {submitting ? 'Placing Order...' : 'Place Order'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
