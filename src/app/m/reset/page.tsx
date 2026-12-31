'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setError(data.error ?? 'Could not process reset request.');
        return;
      }
      setMessage(
        data.message ??
          'If an account exists for that email address, password reset instructions have been queued.',
      );
      setEmail('');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-md px-6">
        <div className="mb-8 text-center">
          <h1 className="text-[31px] font-bold text-[#1b1b1b]">Reset Password</h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          <p className="mt-4 text-sm text-[#5e5e5e]">
            Please enter your email address. We&apos;ll send you instructions to reset your
            password.
          </p>
        </div>

        <div className="bg-[#f6f6f6] p-8">
          {message && (
            <div
              role="status"
              className="mb-5 border-l-4 border-[#02537e] bg-white p-3 text-sm text-[#1b1b1b]"
            >
              {message}
            </div>
          )}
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
              <label htmlFor="reset-email" className="mb-1 block text-xs font-bold text-[#474747]">
                Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#dadada] bg-white px-4 py-3 text-sm focus:border-[#02537e] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="pw-btn-primary pw-btn-light-shadow w-full text-xs disabled:opacity-60"
            >
              {submitting ? 'Sending...' : 'Reset Password'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5e5e5e]">
            <Link href="/m/login" className="text-[#02537e] hover:underline">
              Cancel and return to Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
