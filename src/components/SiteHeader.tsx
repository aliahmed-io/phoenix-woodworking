'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useApp } from './AppProviders';
import { CATEGORIES } from '@/lib/catalog';
import { SITE_INFO } from '@/lib/tokens';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/gift-cards', label: 'Gift Cards' },
  { href: '/shop', label: 'Shop' },
  { href: '/custom-order', label: 'Custom Order' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, openCart, user, logout } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (q) {
      router.push(`/shop/ols/all?search=${encodeURIComponent(q)}`);
    } else {
      router.push('/shop/ols/all');
    }
  };

  const handleSignOut = async () => {
    await logout();
    setAccountOpen(false);
    setMobileOpen(false);
    router.push('/');
  };

  return (
    <>
      {/* Top Promotional Shipping Bar with Original Botanical Leaf Accents */}
      <div className="w-full bg-[#02537e] px-6 py-2.5 text-center text-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 46 26"
            className="hidden h-5 w-9 shrink-0 text-white/90 sm:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 22 C8 14, 15 9, 21 7 C19 15, 14 21, 4 22 Z" />
            <path d="M4 22 C10 17, 15 12, 20 8" />
            <path d="M16 19 C22 17, 27 12, 31 6 C26 7, 21 11, 16 19 Z" />
            <path d="M34 14 C37 11, 41 7, 43 3 C39 4, 36 8, 34 14 Z" />
          </svg>
          <p className="text-[13px] font-normal leading-snug tracking-normal">
            {SITE_INFO.promoBar}
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 46 26"
            className="hidden h-5 w-9 shrink-0 -scale-x-100 text-white/90 sm:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 22 C8 14, 15 9, 21 7 C19 15, 14 21, 4 22 Z" />
            <path d="M4 22 C10 17, 15 12, 20 8" />
            <path d="M16 19 C22 17, 27 12, 31 6 C26 7, 21 11, 16 19 Z" />
            <path d="M34 14 C37 11, 41 7, 43 3 C39 4, 36 8, 34 14 Z" />
          </svg>
        </div>
      </div>

      {/* Main Sticky Header Row */}
      <header className="sticky top-0 z-40 w-full border-b border-[#e2e2e2] bg-white/95 backdrop-blur-sm shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <div className="relative">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-3 lg:px-6 lg:py-4">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center text-[#1b1b1b] lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center justify-center focus:outline-none"
            aria-label="Phoenix Woodworking Home"
          >
            <div className="relative h-[64px] w-[184px] sm:h-[76px] sm:w-[219px] lg:h-[96px] lg:w-[277px]">
              <Image
                src={SITE_INFO.logoPath}
                alt={SITE_INFO.name}
                fill
                priority
                sizes="(max-width: 768px) 184px, (max-width: 1024px) 219px, 277px"
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden flex-1 items-center justify-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              if (link.href === '/shop') {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setShopOpen(true)}
                    onMouseLeave={() => setShopOpen(false)}
                  >
                    <Link
                      href="/shop"
                      className={`inline-flex items-center gap-1 py-2 text-[12px] font-bold uppercase tracking-[0.063em] transition-colors ${
                        isActive
                          ? 'border-b border-[#02537e] text-[#02537e]'
                          : 'text-[#1b1b1b] hover:text-[#02537e]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </Link>
                    {shopOpen && (
                      <div className="absolute left-0 top-full z-[1003] w-56 rounded-[4px] bg-white py-2 shadow-[0_3px_6px_3px_rgba(0,0,0,0.24)]">
                        <Link
                          href="/shop/ols/all"
                          className="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1b1b1b] hover:bg-[#f6f6f6] hover:text-[#02537e]"
                        >
                          All Products
                        </Link>
                        <div className="my-1 border-t border-[#e2e2e2]" />
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/shop/ols/categories/${cat.slug}`}
                            className="block px-4 py-2 text-xs text-[#474747] hover:bg-[#f6f6f6] hover:text-[#02537e]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-2 text-[12px] font-bold uppercase tracking-[0.063em] transition-colors ${
                    isActive
                      ? 'border-b border-[#02537e] text-[#02537e]'
                      : 'text-[#1b1b1b] hover:text-[#02537e]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Toggle (Desktop) */}
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle product search"
              className="hidden h-9 w-9 items-center justify-center text-[#1b1b1b] transition-colors hover:text-[#02537e] sm:flex"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${cart.itemCount} items`}
              className="relative flex h-9 items-center justify-center gap-1 px-2 text-[#1b1b1b] transition-colors hover:text-[#02537e]"
            >
              <ShoppingCart className="h-5 w-5" />
              {cart.itemCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#02537e] px-1 text-[10px] font-bold text-white">
                  {cart.itemCount}
                </span>
              )}
            </button>

            {/* Divider */}
            <span className="hidden h-5 w-[1px] bg-[#1b1b1b]/20 sm:block" aria-hidden="true" />

            {/* Account Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                aria-expanded={accountOpen}
                aria-label="Account menu"
                className="flex h-9 w-9 items-center justify-center text-[#1b1b1b] transition-colors hover:text-[#02537e]"
              >
                <User className="h-5 w-5" />
              </button>

              {accountOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close account menu"
                    onClick={() => setAccountOpen(false)}
                    className="fixed inset-0 z-[1002] cursor-default"
                  />
                  <div className="absolute right-0 top-full z-[1003] mt-2 w-60 rounded-[4px] bg-white p-4 shadow-[0_3px_6px_3px_rgba(0,0,0,0.24)]">
                    {user ? (
                      <div className="space-y-2 text-left text-sm">
                        <p className="text-xs text-[#5e5e5e]">Signed in as:</p>
                        <p className="truncate font-bold text-[#1b1b1b]">{user.email}</p>
                        <div className="my-2 border-t border-[#e2e2e2]" />
                        <Link
                          href="/m/orders"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 text-[#1b1b1b] hover:text-[#02537e]"
                        >
                          Orders
                        </Link>
                        <Link
                          href="/m/account"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 text-[#1b1b1b] hover:text-[#02537e]"
                        >
                          My Account
                        </Link>
                        <button
                          type="button"
                          onClick={() => void handleSignOut()}
                          className="block w-full py-1 text-left font-bold text-[#02537e] hover:text-[#036ca2]"
                        >
                          Sign out
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 text-left text-sm">
                        <Link
                          href="/m/login"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 font-bold text-[#1b1b1b] hover:text-[#02537e]"
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/m/create-account"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 text-[#1b1b1b] hover:text-[#02537e]"
                        >
                          Create Account
                        </Link>
                        <div className="my-2 border-t border-[#e2e2e2]" />
                        <Link
                          href="/m/orders"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 text-[#5e5e5e] hover:text-[#02537e]"
                        >
                          Orders
                        </Link>
                        <Link
                          href="/m/account"
                          onClick={() => setAccountOpen(false)}
                          className="block py-1 text-[#5e5e5e] hover:text-[#02537e]"
                        >
                          My Account
                        </Link>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#e2e2e2] bg-[#f6f6f6] px-6 py-3">
            <form onSubmit={handleSearch} className="mx-auto flex max-w-xl items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5e5e5e]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search handcrafted pens, wood types, kits..."
                  aria-label="Search products"
                  className="w-full border border-[#dadada] bg-white py-2 pl-10 pr-4 text-sm text-[#1b1b1b] placeholder:text-[#919191] focus:border-[#02537e] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[#02537e] px-5 py-2 text-xs font-bold uppercase tracking-[0.063em] text-white hover:bg-[#036ca2]"
              >
                Search
              </button>
            </form>
          </div>
        )}
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[10002] flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="relative flex h-full w-full max-w-xs flex-col overflow-y-auto bg-[#161616] px-6 py-8 text-[#f7f7f7] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-4 top-4 p-2 text-[#a4a4a4] hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>

            <p className="mb-6 font-['Kaushan_Script',sans-serif] text-xl text-white">
              {SITE_INFO.name}
            </p>

            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ababab]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  className="w-full bg-white/15 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[#ababab] focus:outline-none focus:ring-1 focus:ring-white"
                />
              </div>
            </form>

            <nav aria-label="Mobile menu links" className="divide-y divide-[#4c4c4c]/50">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-[20px] font-normal text-[#f7f7f7] hover:text-[#87c4ff]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="py-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#a4a4a4]">
                  Account
                </p>
                {user ? (
                  <div className="space-y-2 text-base">
                    <p className="truncate text-xs text-[#ababab]">Signed in as: {user.email}</p>
                    <Link
                      href="/m/orders"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-[#f7f7f7] hover:text-[#87c4ff]"
                    >
                      Orders
                    </Link>
                    <Link
                      href="/m/account"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-[#f7f7f7] hover:text-[#87c4ff]"
                    >
                      My Account
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleSignOut()}
                      className="block py-1 font-bold text-[#87c4ff]"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 text-base">
                    <Link
                      href="/m/login"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-[#f7f7f7] hover:text-[#87c4ff]"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/m/create-account"
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-[#f7f7f7] hover:text-[#87c4ff]"
                    >
                      Create Account
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
          <button
            type="button"
            aria-label="Close mobile drawer overlay"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/50"
          />
        </div>
      )}
    </>
  );
}
