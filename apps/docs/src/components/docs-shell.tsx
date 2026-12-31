'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2Icon,
  CheckIcon,
  CommandIcon,
  GlobeIcon,
  HomeIcon,
  LayoutGridIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  ZapIcon
} from '@nftr/icons';
import { Button, PillBadge } from '@/components/nftr';
import { cn } from '@/lib/utils';

const SIDEBAR_GROUPS = [
  {
    title: 'GETTING STARTED',
    items: [
      { label: 'Introduction', href: '/', icon: HomeIcon },
      { label: 'Installation', href: '/docs/installation', icon: CommandIcon },
      { label: 'Core Icons (57)', href: '/icons', icon: SparklesIcon },
      { label: 'Catalog (65)', href: '/components', icon: SettingsIcon }
    ]
  },
  {
    title: 'CORE CONTROLS (15)',
    items: [
      { label: 'Button', href: '/docs/components/button', icon: ZapIcon, badge: '75' },
      { label: 'Icon Button', href: '/components', icon: LayoutGridIcon },
      { label: 'Input Field', href: '/components', icon: SearchIcon },
      { label: 'Pill Badge', href: '/components', icon: CheckIcon }
    ]
  },
  {
    title: 'PRO BLOCKS (@nftr-pro)',
    items: [
      { label: 'Step-Line Chart', href: '/#showcase', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'PulseGrid Templates', href: '/#showcase', icon: GlobeIcon, badge: 'Pro' }
    ]
  }
];

export function DocsShell({
  toc,
  children
}: {
  toc: { id: string; label: string }[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1440px] grid-cols-1 lg:grid-cols-[264px_1fr_232px]">
      {/* Left Sidebar */}
      <aside className="hidden border-r border-[var(--nftr-sidebar-border)] bg-[var(--nftr-sidebar-bg)] px-4 py-6 lg:block">
        <div className="sticky top-22 flex flex-col gap-5">
          {SIDEBAR_GROUPS.map(group => (
            <div key={group.title} className="flex flex-col gap-1">
              <div className="px-2.5 pb-1 text-[11px] font-medium tracking-[0.04em] text-[var(--nftr-text-muted)]">
                {group.title}
              </div>
              {group.items.map(item => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'flex h-10 items-center justify-between rounded-[8px] px-2.5 text-[14px] transition-colors no-underline',
                      active
                        ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-sidebar-item-active-text)]'
                        : 'text-[var(--nftr-sidebar-text)] hover:bg-[var(--nftr-sidebar-item-hover)]'
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon
                        size={16}
                        className={
                          active
                            ? 'text-[var(--nftr-brand-primary)]'
                            : 'text-[var(--nftr-sidebar-text-muted)]'
                        }
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[var(--nftr-surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--nftr-text-secondary)]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 px-6 py-8 lg:px-14">{children}</main>

      {/* Right TOC */}
      <aside className="hidden px-6 py-8 xl:block">
        <div className="sticky top-22 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-medium tracking-[0.04em] text-[var(--nftr-text-muted)]">
              ON THIS PAGE
            </span>
            {toc.map((entry, idx) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                className={cn(
                  'text-[13px] transition-colors no-underline',
                  idx === 0
                    ? 'font-medium text-[var(--nftr-brand-primary)]'
                    : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {entry.label}
              </a>
            ))}
          </div>

          <div className="nftr-surface-flat flex flex-col gap-2.5 rounded-[12px] p-4">
            <PillBadge tone="purple" showDot className="w-fit">
              @nftr-pro
            </PillBadge>
            <h4 className="text-[14px] font-medium text-[var(--nftr-text-strong)]">
              Charts &amp; PulseGrid
            </h4>
            <p className="text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
              Unlock 8 chart cards, advanced Data Table, and 3 full PulseGrid screens in v1.0.
            </p>
            <Link href="/#showcase" className="mt-1 no-underline">
              <Button variant="secondary" size="sm" density="relaxed" className="w-full">
                Preview Showcase
              </Button>
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
