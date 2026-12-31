'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { useApp } from '@/components/AppProviders';
import { formatCurrency, formatDate } from '@/lib/format';
import type { Order } from '@/lib/types';

export default function OrdersPage() {
  const { user, authLoading } = useApp();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetch('/api/orders', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { orders?: Order[] };
        if (active && Array.isArray(data.orders)) {
          setOrders(data.orders);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  if (authLoading || (user && loading)) {
    return (
      <section className="py-20 text-center text-sm text-[#5e5e5e]">Loading orders...</section>
    );
  }

  if (!user) {
    return (
      <section className="bg-white py-20 text-center">
        <div className="mx-auto max-w-md px-6">
          <h1 className="text-[29px] font-bold text-[#1b1b1b]">Orders</h1>
          <p className="mt-3 text-sm text-[#5e5e5e]">
            Sign in to view your order history and crafting status.
          </p>
          <div className="mt-6">
            <Link href="/m/login" className="pw-btn-primary pw-btn-light-shadow text-xs">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-[984px] px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-[31px] font-bold text-[#1b1b1b]">Your Orders</h1>
            <p className="mt-1 text-sm text-[#5e5e5e]">Order history for {user.email}</p>
          </div>
          <Link
            href="/m/account"
            className="text-xs font-bold uppercase tracking-wider text-[#02537e] underline"
          >
            Back to Account
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#f6f6f6] py-16 text-center">
            <Package className="mx-auto h-12 w-12 text-[#919191]" />
            <p className="mt-4 text-lg font-bold text-[#1b1b1b]">No orders yet</p>
            <p className="mt-1 text-sm text-[#5e5e5e]">
              Once you place an order, it will appear here with full summary details.
            </p>
            <Link href="/shop" className="pw-btn-primary pw-btn-light-shadow mt-6 text-xs">
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <article key={order.id} className="border border-[#e2e2e2] bg-[#f6f6f6] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dadada] pb-4">
                  <div>
                    <p className="text-sm font-bold text-[#1b1b1b]">{order.orderNumber}</p>
                    <p className="text-xs text-[#5e5e5e]">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-[#02537e] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {order.status}
                    </span>
                    <p className="mt-1 text-base font-bold text-[#1b1b1b]">
                      {formatCurrency(order.totalCents)}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-[#474747]">
                  {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-bold">{formatCurrency(item.lineTotalCents)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
