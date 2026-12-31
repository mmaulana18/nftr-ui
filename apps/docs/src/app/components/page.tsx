'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircleIcon,
  BarChart2Icon,
  BellIcon,
  CalendarIcon,
  CommandIcon,
  CopyIcon,
  CpuIcon,
  DownloadIcon,
  GlobeIcon,
  HomeIcon,
  LockIcon,
  SearchIcon,
  ServerIcon,
  SettingsIcon,
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon
} from '@nftr/icons';
import { Button, PillBadge } from '@/components/nftr';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type TierFilter = 'all' | 'free' | 'pro';

interface CatalogItem {
  slug: string;
  title: string;
  meta: string;
  tier: 'free' | 'pro';
  href: string;
  status: 'live' | 'wave-1' | 'wave-2' | 'wave-4';
}

const CATALOG_ITEMS: CatalogItem[] = [
  {
    slug: 'button',
    title: 'Button',
    meta: '75 variants · macOS & iOS',
    tier: 'free',
    href: '/docs/components/button',
    status: 'live'
  },
  {
    slug: 'pill-badge',
    title: 'Pill Badge',
    meta: '42 variants · Outline + Status Dot',
    tier: 'free',
    href: '/docs/installation',
    status: 'live'
  },
  {
    slug: 'input-field',
    title: 'Input Field',
    meta: '54 variants · Search & Composer',
    tier: 'free',
    href: '/docs/installation',
    status: 'wave-1'
  },
  {
    slug: 'kpi-card',
    title: 'KPI Card',
    meta: '12 variants · 3 Surface Looks',
    tier: 'free',
    href: '/#showcase',
    status: 'wave-2'
  },
  {
    slug: 'alert',
    title: 'Alert Banner & Card',
    meta: '12 variants · Warning & Critical',
    tier: 'free',
    href: '/#showcase',
    status: 'wave-2'
  },
  {
    slug: 'step-line-chart',
    title: 'Step-Line Chart Card',
    meta: '8 variants · 4 Horizons · Orthogonal 90°',
    tier: 'pro',
    href: '/#showcase',
    status: 'wave-4'
  }
];

const FEATURED_ICONS = [
  { name: 'globe', Icon: GlobeIcon },
  { name: 'cpu', Icon: CpuIcon },
  { name: 'server', Icon: ServerIcon },
  { name: 'zap', Icon: ZapIcon },
  { name: 'sparkles', Icon: SparklesIcon },
  { name: 'home', Icon: HomeIcon },
  { name: 'search', Icon: SearchIcon },
  { name: 'bell', Icon: BellIcon },
  { name: 'settings', Icon: SettingsIcon },
  { name: 'command', Icon: CommandIcon },
  { name: 'bar-chart-2', Icon: BarChart2Icon },
  { name: 'trending-up', Icon: TrendingUpIcon },
  { name: 'calendar', Icon: CalendarIcon },
  { name: 'lock', Icon: LockIcon },
  { name: 'copy', Icon: CopyIcon },
  { name: 'download', Icon: DownloadIcon }
];

export default function ComponentsCatalogPage() {
  const { density, strokeLabel } = useNftr();
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState<TierFilter>('all');

  const visibleItems = CATALOG_ITEMS.filter(item => {
    if (filter !== 'all' && item.tier !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
  });

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-6 py-10 lg:px-10">
      {/* Header + Filter Bar */}
      <header className="flex flex-col gap-5">
        <div>
          <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
            Components &amp; Core Icons
          </h1>
          <p className="mt-2 text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            65 multi-density masters and 57 stroke-only icons—browse, inspect, and install via
            @nftr.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex h-9 w-[290px] items-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]">
              <SearchIcon size={15} className="mr-2 text-[var(--nftr-text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search components & icons..."
                className="w-full border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
              />
            </label>

            <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
              {(
                [
                  ['all', 'All (65)'],
                  ['free', 'Free @nftr (53)'],
                  ['pro', 'Pro (12)']
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={cn(
                    'cursor-pointer rounded-[6px] px-3 py-1 text-[12px] font-medium transition-all',
                    filter === k
                      ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                      : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                  )}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <PillBadge tone="purple" showDot>
            Density: {density} · {strokeLabel}
          </PillBadge>
        </div>
      </header>

      {/* Featured 3x2 Components Grid */}
      <section className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map(item => (
          <Link
            key={item.slug}
            href={item.href}
            className="group flex flex-col gap-4 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-5 shadow-[var(--nftr-effect-card-elevated-soft)] transition-all hover:border-[var(--nftr-border-focus)] no-underline"
          >
            <div className="flex h-[176px] items-center justify-center rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] p-4">
              {item.slug === 'button' && (
                <div className="flex items-center gap-2.5">
                  <Button variant="primary" size="md" density={density}>
                    <SparklesIcon size={15} />
                    Deploy
                  </Button>
                  <Button variant="secondary" size="md" density={density}>
                    Secondary
                  </Button>
                </div>
              )}
              {item.slug === 'pill-badge' && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <PillBadge tone="green" showDot>
                    Healthy
                  </PillBadge>
                  <PillBadge tone="purple" showDot>
                    @nftr-pro
                  </PillBadge>
                  <PillBadge tone="yellow" showDot>
                    84% Quota
                  </PillBadge>
                </div>
              )}
              {item.slug === 'input-field' && (
                <div className="flex h-9 w-[240px] items-center gap-2 rounded-[8px] border border-[var(--nftr-border-focus)] bg-[var(--nftr-surface-canvas)] px-3 text-[13px] text-[var(--nftr-text-muted)] shadow-[var(--nftr-effect-macos-focus-ring)]">
                  <SearchIcon size={14} />
                  <span>Filter clusters...</span>
                </div>
              )}
              {item.slug === 'kpi-card' && (
                <div className="w-[230px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-4">
                  <span className="text-[12px] text-[var(--nftr-text-secondary)]">P95 Latency</span>
                  <div className="mt-1.5 text-[22px] font-semibold text-[var(--nftr-text-strong)]">
                    38 ms
                  </div>
                  <div className="mt-2">
                    <PillBadge tone="green" showDot>
                      +8.4%
                    </PillBadge>
                  </div>
                </div>
              )}
              {item.slug === 'alert' && (
                <div className="flex w-[260px] items-center gap-3 rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[var(--nftr-status-warning-subtle)] text-[var(--nftr-status-warning)]">
                    <AlertCircleIcon size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">
                      Quota at 84%
                    </div>
                    <div className="text-[12px] text-[var(--nftr-text-secondary)]">
                      4 burst nodes queued
                    </div>
                  </div>
                </div>
              )}
              {item.slug === 'step-line-chart' && (
                <div className="w-[260px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3.5">
                  <div className="flex items-center justify-between text-[12px] text-[var(--nftr-text-secondary)]">
                    <span>Inference Spend</span>
                    <PillBadge tone="purple" showDot>
                      +18.4%
                    </PillBadge>
                  </div>
                  <div className="mt-1 text-[20px] font-semibold text-[var(--nftr-text-strong)]">
                    $142,890
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--nftr-surface-control)]">
                      <div className="h-full w-[74%] rounded-full bg-[var(--nftr-status-positive)]" />
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[var(--nftr-text-strong)]">
                      74%
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-[14px] font-medium text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
                  {item.title}
                </h2>
                <p className="text-[12px] text-[var(--nftr-text-muted)]">{item.meta}</p>
              </div>
              <PillBadge tone={item.tier === 'pro' ? 'purple' : 'green'} showDot>
                {item.tier === 'pro' ? '@nftr-pro' : '@nftr · Free'}
              </PillBadge>
            </div>
          </Link>
        ))}
      </section>

      {/* 57 Core Icons Showcase Strip */}
      <section className="flex flex-col gap-5 rounded-[14px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-6 shadow-[var(--nftr-effect-card-elevated-soft)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                57 Stroke-Only Core Icons
              </h2>
              <PillBadge tone="neutral" showDot>
                Bound to --nftr-icon-stroke ({strokeLabel})
              </PillBadge>
            </div>
            <p className="mt-1 text-[14px] text-[var(--nftr-text-secondary)]">
              Zero filled blobs—auto-scales to 1px thin stroke at &lt;=14px and 1.25px at 16–24px in
              Relaxed mode.
            </p>
          </div>
          <Link href="/icons" className="no-underline">
            <Button variant="secondary" size="md" density={density}>
              View All 57 Icons
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {FEATURED_ICONS.map(({ name, Icon }) => (
            <Link
              key={name}
              href="/icons"
              className="flex flex-col items-center justify-center gap-2.5 rounded-[10px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] px-2.5 py-4 text-[var(--nftr-text-strong)] transition-colors hover:border-[var(--nftr-brand-primary)] no-underline"
            >
              <Icon size={20} />
              <span className="font-mono text-[11px] text-[var(--nftr-text-secondary)]">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
