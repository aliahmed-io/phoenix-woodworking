'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/AppProviders';
import type { PublicUser } from '@/lib/types';

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string; user?: PublicUser };
      if (!res.ok || !data.user) {
        setError(data.error ?? 'Invalid email or password.');
        return;
      }
      setUser(data.user);
      router.push('/m/account');
    } catch {
      setError('Network error while signing in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-md px-6">
        <div className="mb-8 text-center">
          <h1 className="text-[31px] font-bold text-[#1b1b1b]">Sign In</h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          <p className="mt-4 text-sm text-[#5e5e5e]">
            Sign in to view your orders and manage your Phoenix Woodworking account.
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
            <div>
              <label htmlFor="login-email" className="mb-1 block text-xs font-bold text-[#474747]">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1 block text-xs font-bold text-[#474747]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="pw-btn-primary pw-btn-light-shadow mt-2 w-full text-xs disabled:opacity-60"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 space-y-2 text-center text-sm text-[#5e5e5e]">
            <p>
              <Link href="/m/reset" className="text-[#02537e] hover:underline">
                Reset password
              </Link>
            </p>
            <p>
              Not a member?{' '}
              <Link href="/m/create-account" className="font-bold text-[#02537e] hover:underline">
                Create account.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
