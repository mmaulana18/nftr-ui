import type { Metadata } from 'next';
import { NftrProvider } from '@/components/nftr-provider';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

export const metadata: Metadata = {
  title: 'NFTR UI — Multi-Density Open-Code Design System',
  description:
    '65 multi-density React components, 541 Figma variables, and 57 stroke-only icons calibrated for Tailwind CSS v4, shadcn CLI, and AI coding agents.'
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
