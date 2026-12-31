'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GlobeIcon, SearchIcon, ZapIcon } from '@nftr/icons';
import { Button, PillBadge } from '@/components/nftr';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/docs/installation', matchPrefix: '/docs', label: 'Docs' },
  { href: '/components', matchPrefix: '/components', label: 'Components' },
  { href: '/icons', matchPrefix: '/icons', label: 'Icons' },
  { href: '/blocks', matchPrefix: '/blocks', label: 'Blocks' },
  { href: '/pricing', matchPrefix: '/pricing', label: 'Pricing' }
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useNftr();

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 text-[var(--nftr-text-strong)] no-underline">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]">
              <ZapIcon size={15} />
            </span>
            <span className="whitespace-nowrap text-[16px] font-medium leading-5 tracking-[-0.01em]">NFTR UI</span>
          </Link>
          <PillBadge tone="purple" showDot>
            v0.1 Beta
          </PillBadge>
        </div>

        {/* Center: Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map(item => {
            const active = item.matchPrefix === '/docs'
              ? pathname.startsWith('/docs')
              : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-[14px] font-medium leading-4 transition-colors no-underline',
                  active
                    ? 'text-[var(--nftr-brand-primary)]'
                    : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search + Theme Toggle + CTA */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/components"
            className="hidden h-9 items-center justify-between gap-6 whitespace-nowrap rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] px-3 text-[13px] text-[var(--nftr-text-muted)] transition-colors hover:border-[var(--nftr-border-focus)] xl:inline-flex no-underline"
          >
            <span className="inline-flex items-center gap-2">
              <SearchIcon size={14} />
              <span>Search components...</span>
            </span>
            <kbd className="rounded-[5px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-canvas)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--nftr-text-secondary)]">
              ⌘K
            </kbd>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] transition-colors hover:bg-[var(--nftr-surface-subtle)]"
          >
            <GlobeIcon size={16} />
          </button>

          <Link href="/docs/installation" className="no-underline">
            <Button variant="primary" size="md" density="relaxed">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
