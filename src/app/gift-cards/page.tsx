import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_INFO } from '@/lib/tokens';

export const metadata: Metadata = {
  title: 'Gift Cards',
  description:
    'Send a Phoenix Woodworking gift card to friends and family or buy it now for your future use.',
};

export default function GiftCardsPage() {
  return (
    <section className="bg-white py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-12 text-center">
          <h1 className="text-[31px] font-bold leading-tight text-[#1b1b1b] md:text-[36px] xl:text-[42px]">
            Gift Cards
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
        </div>

        <div className="mx-auto grid max-w-[984px] grid-cols-1 items-center gap-10 bg-[#f6f6f6] p-8 md:grid-cols-2 lg:p-12">
          <div className="relative mx-auto aspect-[1.08/1] w-full max-w-[380px] bg-white p-4 shadow-sm">
            <Image
              src="/images/Untitled.png"
              alt="Phoenix Woodworking e-Gift Card"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-contain p-4"
            />
          </div>

          <div className="space-y-5 text-center md:text-left">
            <h2 className="text-[26px] font-bold leading-snug text-[#1b1b1b]">
              E-Gift Cards
            </h2>
            <p className="text-[16px] leading-relaxed text-[#5e5e5e]">
              Send a gift card to friends and family or buy it now for your future use.
            </p>
            <p className="text-sm leading-relaxed text-[#5e5e5e]">
              Can&apos;t decide on the right wood species or pen hardware, or running short on time
              for a custom order? Our digital gift cards let your recipient design their own
              one-of-a-kind handcrafted pen whenever they are ready.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2 md:justify-start">
              <a
                href={SITE_INFO.squareGiftCardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pw-btn-primary pw-btn-light-shadow text-xs"
              >
                Buy Now
              </a>
              <Link
                href="/#contact"
                className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] px-8 text-xs font-bold uppercase tracking-[0.063em] text-[#02537e] transition-colors hover:bg-[#02537e] hover:text-white"
              >
                Ask a Question
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
