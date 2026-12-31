'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/AppProviders';
import type { PublicUser } from '@/lib/types';

function AccountForm({ user }: { user: PublicUser }) {
  const { setUser, logout } = useApp();
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [phone, setPhone] = useState(user.phone ?? '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, phone }),
      });
      const data = (await res.json()) as { error?: string; user?: PublicUser };
      if (!res.ok || !data.user) {
        setError(data.error ?? 'Could not update profile.');
        return;
      }
      setUser(data.user);
      setMessage('Profile updated successfully.');
    } catch {
      setError('Network error while saving profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-xl px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[31px] font-bold text-[#1b1b1b]">My Account</h1>
            <p className="mt-1 text-sm text-[#5e5e5e]">Signed in as {user.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/m/orders"
              className="text-xs font-bold uppercase tracking-wider text-[#02537e] underline"
            >
              Orders
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="text-xs font-bold uppercase tracking-wider text-[#5e5e5e] hover:text-[#1b1b1b]"
            >
              Sign out
            </button>
          </div>
        </div>

        <div className="bg-[#f6f6f6] p-8">
          {message && (
            <div className="mb-5 border-l-4 border-[#02537e] bg-white p-3 text-sm text-[#1b1b1b]">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-5 border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-900">
              {error}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="acc-first" className="mb-1 block text-xs font-bold text-[#474747]">
                  First Name
                </label>
                <input
                  id="acc-first"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-last" className="mb-1 block text-xs font-bold text-[#474747]">
                  Last Name
                </label>
                <input
                  id="acc-last"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="acc-phone" className="mb-1 block text-xs font-bold text-[#474747]">
                Phone
              </label>
              <input
                id="acc-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="pw-btn-primary pw-btn-light-shadow text-xs disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function AccountPage() {
  const { user, authLoading } = useApp();

  if (authLoading) {
    return (
      <section className="py-20 text-center text-sm text-[#5e5e5e]">Loading account...</section>
    );
  }

  if (!user) {
    return (
      <section className="bg-white py-20 text-center">
        <div className="mx-auto max-w-md px-6">
          <h1 className="text-[29px] font-bold text-[#1b1b1b]">My Account</h1>
          <p className="mt-3 text-sm text-[#5e5e5e]">
            Please sign in to manage your Phoenix Woodworking account and view your orders.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/m/login" className="pw-btn-primary pw-btn-light-shadow text-xs">
              Sign In
            </Link>
            <Link
              href="/m/create-account"
              className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] px-6 text-xs font-bold uppercase tracking-[0.063em] text-[#02537e] hover:bg-[#02537e] hover:text-white"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <AccountForm key={user.id} user={user} />;
}
