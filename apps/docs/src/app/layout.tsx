import type { Metadata } from 'next';
import { NftrProvider } from '@/components/nftr-provider';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://nftr-ui.emwaiem18.workers.dev'),
  title: {
    default: 'NFTR UI — Multi-Density Open-Code Design System',
    template: '%s · NFTR UI'
  },
  description:
    '65 multi-density React components, 541 Figma variables, and 57 stroke-only icons calibrated for Tailwind CSS v4, shadcn CLI, and AI coding agents.',
  openGraph: {
    type: 'website',
    url: 'https://nftr-ui.emwaiem18.workers.dev',
    siteName: 'NFTR UI',
    title: 'NFTR UI — Multi-Density Open-Code Design System',
    description:
      '65 multi-density React components, 541 Figma variables, and 57 stroke-only icons calibrated for Tailwind CSS v4, shadcn CLI, and AI coding agents.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NFTR UI — Multi-Density Open-Code Design System'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NFTR UI — Multi-Density Open-Code Design System',
    description:
      '65 multi-density React components, 541 Figma variables, and 57 stroke-only icons for Tailwind CSS v4 & shadcn CLI.',
    images: ['/og-image.png']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-density="relaxed" data-theme="light">
      <body className="min-h-screen bg-[var(--nftr-surface-canvas)] text-[var(--nftr-text-primary)] antialiased">
        <NftrProvider>
          <SiteHeader />
          {children}
        </NftrProvider>
      </body>
    </html>
  );
}
