'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '@/lib/catalog';

export function HomeGalleryCarousel() {
  const slides = GALLERY_ITEMS.slice(0, 12);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = slides[activeIndex] ?? slides[0];
  if (!activeSlide) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="gallery-carousel" className="bg-white py-14 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-8 text-center">
          <h2 className="text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[31px] xl:text-[34px]">
            Photo Gallery
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
        </div>

        {/* Main Carousel Stage */}
        <div className="relative mx-auto max-w-[984px] overflow-hidden bg-[#161616]">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={activeSlide.image}
              alt={activeSlide.title}
              fill
              sizes="(max-width: 1024px) 100vw, 984px"
              className="object-contain"
              priority={activeIndex === 0}
            />
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous gallery photo"
            className="absolute left-0 top-1/2 flex h-[70px] w-[50px] -translate-y-1/2 items-center justify-center bg-black/50 text-white transition-colors hover:bg-black/75"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next gallery photo"
            className="absolute right-0 top-1/2 flex h-[70px] w-[50px] -translate-y-1/2 items-center justify-center bg-black/50 text-white transition-colors hover:bg-black/75"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>

        {/* Caption */}
        <div className="mx-auto max-w-[700px] pt-4 text-center">
          <p className="text-[16px] leading-relaxed text-[#5e5e5e]">{activeSlide.caption}</p>
          <p className="mt-1 text-xs text-[#919191]">
            {activeIndex + 1} / {slides.length}
          </p>
        </div>

        {/* Thumbnail Strip */}
        <div className="mx-auto mt-6 flex max-w-[984px] items-center justify-center gap-2 overflow-x-auto pb-2">
          {slides.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title}`}
                className={`relative h-14 w-14 shrink-0 overflow-hidden border-2 transition-all sm:h-16 sm:w-16 ${
                  isSelected
                    ? 'border-[#02537e] opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-90'
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/gallery"
            className="inline-block text-xs font-bold uppercase tracking-[0.063em] text-[#02537e] underline underline-offset-4 transition-colors hover:text-[#036ca2]"
          >
            View Full Photo Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
