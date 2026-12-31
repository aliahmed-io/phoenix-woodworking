'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/AppProviders';
import type { PublicUser } from '@/lib/types';

export default function CreateAccountPage() {
  const router = useRouter();
  const { setUser } = useApp();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, phone, password }),
      });
      const data = (await res.json()) as { error?: string; user?: PublicUser };
      if (!res.ok || !data.user) {
        setError(data.error ?? 'Could not create account.');
        return;
      }
      setUser(data.user);
      router.push('/m/account');
    } catch {
      setError('Network error while creating account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-md px-6">
        <div className="mb-8 text-center">
          <h1 className="text-[31px] font-bold text-[#1b1b1b]">Create Account</h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          <p className="mt-4 text-sm text-[#5e5e5e]">
            Create an account to learn about upcoming specials, fundraisers, and track your orders.
          </p>
        </div>

        <div className="bg-[#f6f6f6] p-8">
          {error && (
            <div
              role="alert"
              className="mb-5 border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-900"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-first" className="mb-1 block text-xs font-bold text-[#474747]">
                  First Name*
                </label>
                <input
                  id="reg-first"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-last" className="mb-1 block text-xs font-bold text-[#474747]">
                  Last Name*
                </label>
                <input
                  id="reg-last"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1 block text-xs font-bold text-[#474747]">
                Email*
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-phone" className="mb-1 block text-xs font-bold text-[#474747]">
                Phone (Optional)
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1 block text-xs font-bold text-[#474747]">
                Password* (min 8 characters)
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="pw-btn-primary pw-btn-light-shadow mt-2 w-full text-xs disabled:opacity-60"
            >
              {submitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5e5e5e]">
            Already have an account?{' '}
            <Link href="/m/login" className="font-bold text-[#02537e] hover:underline">
              Sign in.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
