import Link from 'next/link';
import { SITE_INFO } from '@/lib/tokens';

export function SiteFooter() {
  return (
    <footer className="bg-black py-10 text-[#919191]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="space-y-1">
            <p className="text-xs leading-relaxed text-[#919191]">{SITE_INFO.copyright}</p>
            <p className="text-xs leading-relaxed text-[#919191]">{SITE_INFO.storeHours}</p>
          </div>
          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <Link
              href="/custom-order"
              className="text-xs font-bold uppercase tracking-[0.063em] text-[#e2e2e2] transition-colors hover:text-[#49b3fe]"
            >
              Custom Order
            </Link>
            <Link
              href="/gallery"
              className="text-xs font-bold uppercase tracking-[0.063em] text-[#e2e2e2] transition-colors hover:text-[#49b3fe]"
            >
              Gallery
            </Link>
            <Link
              href="/privacy-policy"
              className="text-xs font-bold uppercase tracking-[0.063em] text-[#e2e2e2] transition-colors hover:text-[#49b3fe]"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
