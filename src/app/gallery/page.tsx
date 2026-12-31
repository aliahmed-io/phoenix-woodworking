import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description:
    'Browse handcrafted custom pens, fountain pens, and bolt action pens turned by Phoenix Woodworking.',
};

export default function GalleryPage() {
  return (
    <section className="bg-white py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-10 text-center">
          <h1 className="text-[31px] font-bold leading-tight text-[#1b1b1b] md:text-[36px] xl:text-[42px]">
            Photo Gallery
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-[16px] text-[#5e5e5e]">
            Examples of custom turned pens, exotic hardwoods, and natural deer antler pieces
            handcrafted by Chuck Marino.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </section>
  );
}
