'use client';

import { useState } from 'react';
import { Facebook, Mail, MapPin } from 'lucide-react';
import { SITE_INFO } from '@/lib/tokens';

export function HomeContactSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setError(data.error ?? 'Could not send your message. Please try again.');
        return;
      }
      setSuccessMessage(
        data.message ?? 'Thank you for your inquiry! We will get back to you within 48 hours.',
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mx-auto max-w-[700px] text-center">
          <h2 className="text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[31px] xl:text-[34px]">
            Questions or Concerns?
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />

          <p className="mt-6 text-[16px] leading-relaxed text-[#5e5e5e]">
            Need help selecting a product or looking for something specific? Having an issue with
            something you&apos;ve purchased? Send us a message!
          </p>

          <div className="mt-8 space-y-2 text-[16px] text-[#1b1b1b]">
            <h3 className="text-lg font-bold text-[#1b1b1b]">{SITE_INFO.name}</h3>
            <p className="flex items-center justify-center gap-2 text-[#5e5e5e]">
              <MapPin className="h-4 w-4 shrink-0 text-[#02537e]" />
              <span>{SITE_INFO.address}</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#02537e]" />
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-[#02537e] hover:text-[#036ca2] hover:underline"
              >
                {SITE_INFO.email}
              </a>
            </p>
            <div className="pt-2">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Phoenix Woodworking on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#02537e] text-white transition-colors hover:bg-[#036ca2]"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Expandable Drop Us a Line Form */}
          <div className="mt-10">
            {!formOpen ? (
              <button
                type="button"
                onClick={() => {
                  setFormOpen(true);
                  setSuccessMessage(null);
                }}
                className="pw-btn-primary pw-btn-light-shadow text-xs"
              >
                Drop us a line!
              </button>
            ) : (
              <div className="mx-auto max-w-[600px] bg-[#f6f6f6] p-6 text-left sm:p-8">
                <h3 className="mb-6 text-center text-xl font-bold text-[#1b1b1b]">
                  Drop us a line!
                </h3>

                {successMessage && (
                  <div
                    role="status"
                    className="mb-6 border-l-4 border-[#02537e] bg-white p-4 text-sm text-[#1b1b1b]"
                  >
                    {successMessage}
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="mb-6 border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder=" "
                      className="pw-floating-input w-full border-b-4 border-[#dadada] bg-white px-4 pb-2 pt-6 text-sm text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
                    />
                    <label
                      htmlFor="contact-name"
                      className="pw-floating-label pointer-events-none absolute left-4 top-4 text-sm text-[#474747] transition-all duration-150"
                    >
                      Name
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=" "
                      className="pw-floating-input w-full border-b-4 border-[#dadada] bg-white px-4 pb-2 pt-6 text-sm text-[#1b1b1b] focus:border-[#02537e] focus:outline-none"
                    />
                    <label
                      htmlFor="contact-email"
                      className="pw-floating-label pointer-events-none absolute left-4 top-4 text-sm text-[#474747] transition-all duration-150"
                    >
                      Email*
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#474747]"
                    >
                      Message*
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your custom pen idea or question..."
                      className="w-full resize-y border-b-4 border-[#dadada] bg-white px-4 py-3 text-sm text-[#1b1b1b] placeholder:text-[#919191] focus:border-[#02537e] focus:outline-none"
                    />
                  </div>

                  <p className="text-center text-xs leading-relaxed text-[#595959]">
                    This site is protected by reCAPTCHA and the Google{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#02537e] underline hover:text-[#036ca2]"
                    >
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#02537e] underline hover:text-[#036ca2]"
                    >
                      Terms of Service
                    </a>{' '}
                    apply.
                  </p>

                  <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="pw-btn-primary pw-btn-light-shadow w-full text-xs disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? 'Sending...' : 'Send'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFormOpen(false);
                        setError(null);
                      }}
                      className="text-xs font-bold uppercase tracking-[0.063em] text-[#5e5e5e] hover:text-[#1b1b1b]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
