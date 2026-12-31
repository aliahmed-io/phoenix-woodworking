import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { AppProviders } from '@/components/AppProviders';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CartDrawer } from '@/components/CartDrawer';
import { CookieBanner } from '@/components/CookieBanner';

export const viewport: Viewport = {
  themeColor: '#02537E',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://phoenix-woodworking.com'),
  title: {
    default: 'Phoenix Woodworking - Home',
    template: '%s | Phoenix Woodworking',
  },
  description:
    'BEAUTIFUL, CLASSIC AND UNIQUE! Handmade and custom made pens crafted with you in mind. Pen turning since 2020!',
  manifest: '/manifest.webmanifest',
  openGraph: {
    siteName: 'Phoenix Woodworking',
    title: 'Phoenix Woodworking',
    description:
      'Our pens are hand crafted with you in mind. Contact us for your custom order today!',
    type: 'website',
    locale: 'en_US',
    images: ['/images/20200925_093601.jpg'],
  },
  icons: {
    apple: '/images/logo_white_background.jpg',
    icon: '/images/logo_white_background.jpg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <body className="flex min-h-screen flex-col bg-white text-[#1b1b1b]">
        <AppProviders>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <CookieBanner />
        </AppProviders>
      </body>
    </html>
  );
}
