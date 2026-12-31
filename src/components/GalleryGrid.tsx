'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '@/lib/catalog';

const FILTER_CATEGORIES = ['All', 'Pens', 'Fountain Pens', 'Bolt Action', 'Specialty'] as const;
const INITIAL_VISIBLE = 12;

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof FILTER_CATEGORIES)[number]>('All');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE && !showAll;

  const activeLightbox = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') setLightboxIndex(null);
    if (e.key === 'ArrowRight') setLightboxIndex((lightboxIndex + 1) % filtered.length);
    if (e.key === 'ArrowLeft')
      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {FILTER_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setShowAll(false);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.063em] transition-colors ${
                active
                  ? 'bg-[#02537e] text-white'
                  : 'border border-[#dadada] bg-white text-[#474747] hover:border-[#02537e] hover:text-[#02537e]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative flex flex-col overflow-hidden bg-[#f6f6f6] text-left focus:outline-none focus:ring-2 focus:ring-[#02537e]"
          >
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-bold text-[#1b1b1b]">{item.title}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-[#5e5e5e]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Show More Button */}
      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="pw-btn-primary pw-btn-light-shadow text-xs"
          >
            Show More
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onKeyDown={handleKeyDown}
          tabIndex={-1}
          className="fixed inset-0 z-[10005] flex flex-col items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-6 top-6 p-2 text-white/80 hover:text-white"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
            }
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 text-white hover:bg-black/80"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <div className="relative h-[70vh] w-full max-w-4xl">
            <Image
              src={activeLightbox.image}
              alt={activeLightbox.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 text-white hover:bg-black/80"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <div className="mt-4 max-w-xl text-center text-white">
            <p className="text-lg font-bold">{activeLightbox.title}</p>
            <p className="mt-1 text-sm text-[#a9a9a9]">{activeLightbox.caption}</p>
            <p className="mt-2 text-xs text-[#919191]">
              {lightboxIndex + 1} / {filtered.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
