'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ActivityIcon,
  BarChart2Icon,
  CheckIcon,
  CommandIcon,
  Edit2Icon,
  FilterIcon,
  GlobeIcon,
  HomeIcon,
  KeyIcon,
  LayoutGridIcon,
  LoaderIcon,
  MinusIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  UserIcon,
  ZapIcon
} from '@nftr/icons';
import { Button, PillBadge } from '@/components/nftr';
import { cn } from '@/lib/utils';

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge?: string;
}

const SIDEBAR_GROUPS: { title: string; items: SidebarItem[] }[] = [
  {
    title: 'GETTING STARTED',
    items: [
      { label: 'Introduction', href: '/', icon: HomeIcon },
      { label: 'Installation', href: '/docs/installation', icon: CommandIcon },
      { label: 'AI Agent & MCP', href: '/docs/mcp', icon: SparklesIcon },
      { label: 'Core Icons (57)', href: '/icons', icon: GlobeIcon },
      { label: 'All Components (65)', href: '/components', icon: LayoutGridIcon },
      { label: 'PulseGrid Blocks', href: '/blocks', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Pricing', href: '/pricing', icon: KeyIcon }
    ]
  },
  {
    title: 'PURE ATOMS (7)',
    items: [
      { label: 'Avatar', href: '/docs/components/avatar', icon: UserIcon, badge: '13' },
      { label: 'Kbd', href: '/docs/components/kbd', icon: CommandIcon, badge: '3' },
      { label: 'Label', href: '/docs/components/label', icon: CheckIcon, badge: '4' },
      { label: 'Separator', href: '/docs/components/separator', icon: MinusIcon, badge: '3' },
      { label: 'Skeleton', href: '/docs/components/skeleton', icon: LayoutGridIcon, badge: '4' },
      { label: 'Slider', href: '/docs/components/slider', icon: SettingsIcon, badge: '4' },
      { label: 'Spinner', href: '/docs/components/spinner', icon: LoaderIcon, badge: '6' }
    ]
  },
  {
    title: 'CORE CONTROLS (6)',
    items: [
      { label: 'Button', href: '/docs/components/button', icon: ZapIcon, badge: '75' },
      { label: 'Icon Button', href: '/docs/components/icon-button', icon: SparklesIcon, badge: '36' },
      { label: 'Toggle', href: '/docs/components/toggle', icon: CheckIcon, badge: '12' },
      { label: 'Toggle Group', href: '/docs/components/toggle-group', icon: LayoutGridIcon, badge: '4' },
      { label: 'Button Group', href: '/docs/components/button-group', icon: CommandIcon, badge: '4' },
      { label: 'Pill Badge', href: '/docs/components/pill-badge', icon: ActivityIcon, badge: '42' }
    ]
  },
  {
    title: 'FORMS (9)',
    items: [
      { label: 'Input Field', href: '/docs/components/input-field', icon: SearchIcon, badge: '54' },
      { label: 'Select', href: '/docs/components/select', icon: FilterIcon, badge: '15' },
      { label: 'Textarea', href: '/docs/components/textarea', icon: Edit2Icon, badge: '21' },
      { label: 'Checkbox', href: '/docs/components/checkbox', icon: CheckIcon, badge: '15' },
      { label: 'Switch', href: '/docs/components/switch', icon: SettingsIcon, badge: '18' },
      { label: 'Radio', href: '/docs/components/radio', icon: ActivityIcon, badge: '36' },
      { label: 'Field', href: '/docs/components/field', icon: LayoutGridIcon, badge: '6' },
      { label: 'Input Group', href: '/docs/components/input-group', icon: CommandIcon, badge: '6' },
      { label: 'Input OTP', href: '/docs/components/input-otp', icon: KeyIcon, badge: '8' }
    ]
  },
  {
    title: 'NAVIGATION (5)',
    items: [
      { label: 'Sidebar Nav Item', href: '/docs/components/sidebar-nav-item', icon: HomeIcon, badge: '8' },
      { label: 'Top Rail Switcher', href: '/docs/components/top-rail-switcher', icon: LayoutGridIcon, badge: '6' },
      { label: 'Breadcrumb', href: '/docs/components/breadcrumb', icon: CommandIcon, badge: '4' },
      { label: 'Tabs & Segmented', href: '/docs/components/tabs', icon: ActivityIcon, badge: '8' },
      { label: 'Pagination', href: '/docs/components/pagination', icon: BarChart2Icon, badge: '4' }
    ]
  },
  {
    title: 'CARDS & CONTENT (9)',
    items: [
      { label: 'Card', href: '/docs/components/card', icon: LayoutGridIcon, badge: '12' },
      { label: 'KPI Card', href: '/docs/components/kpi-card', icon: BarChart2Icon, badge: '12' },
      { label: 'Alert', href: '/docs/components/alert', icon: ActivityIcon, badge: '12' },
      { label: 'Integration Card', href: '/docs/components/app-integration-card', icon: GlobeIcon, badge: '4' },
      { label: 'Info & Member Tile', href: '/docs/components/info-member-tile', icon: UserIcon, badge: '4' },
      { label: 'Accordion', href: '/docs/components/accordion', icon: CommandIcon, badge: '6' },
      { label: 'Collapsible', href: '/docs/components/collapsible', icon: MinusIcon, badge: '4' },
      { label: 'Empty State', href: '/docs/components/empty', icon: SparklesIcon, badge: '4' },
      { label: 'Onboarding Auth', href: '/docs/components/onboarding-auth-card', icon: KeyIcon, badge: '8' }
    ]
  },
  {
    title: 'OVERLAYS & FEEDBACK (7)',
    items: [
      { label: 'Modal & Dialog', href: '/docs/components/dialog', icon: LayoutGridIcon, badge: '10' },
      { label: 'Drawer', href: '/docs/components/drawer', icon: MinusIcon, badge: '4' },
      { label: 'Sheet', href: '/docs/components/sheet', icon: CommandIcon, badge: '4' },
      { label: 'Toast', href: '/docs/components/toast', icon: ActivityIcon, badge: '10' },
      { label: 'Popover', href: '/docs/components/popover', icon: SparklesIcon, badge: '6' },
      { label: 'Hover Card', href: '/docs/components/hover-card', icon: UserIcon, badge: '4' },
      { label: 'Tooltip', href: '/docs/components/tooltip', icon: CheckIcon, badge: '8' }
    ]
  },
  {
    title: 'MENUS, PICKERS & CHAT (8)',
    items: [
      { label: 'Dropdown Menu', href: '/docs/components/dropdown-menu', icon: LayoutGridIcon, badge: '14' },
      { label: 'Context Menu', href: '/docs/components/context-menu', icon: CommandIcon, badge: '4' },
      { label: 'Command', href: '/docs/components/command', icon: SearchIcon, badge: '4' },
      { label: 'Combobox', href: '/docs/components/combobox', icon: FilterIcon, badge: '4' },
      { label: 'Calendar', href: '/docs/components/calendar', icon: BarChart2Icon, badge: '4' },
      { label: 'Date Picker', href: '/docs/components/date-picker', icon: CheckIcon, badge: '4' },
      { label: 'Chat Thread Row', href: '/docs/components/chat-thread-row', icon: UserIcon, badge: '6' },
      { label: 'Chat Bubble', href: '/docs/components/chat-bubble', icon: SparklesIcon, badge: '4' }
    ]
  },
  {
    title: 'PRO TABLES & CHARTS (10)',
    items: [
      { label: 'Data Table', href: '/docs/components/data-table', icon: LayoutGridIcon, badge: 'Pro' },
      { label: 'Progress Meters', href: '/docs/components/progress-meters', icon: ActivityIcon, badge: 'Pro' },
      { label: 'Step-Line Chart', href: '/docs/components/step-line-chart-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Vertical Bar Chart', href: '/docs/components/vertical-bar-chart-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Combo Bar + Line', href: '/docs/components/combo-bar-line-chart-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Area Chart', href: '/docs/components/area-chart-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Gauge & Rings', href: '/docs/components/gauge-rings-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Heatmap Grid', href: '/docs/components/heatmap-grid-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Sankey & Scatter', href: '/docs/components/sankey-scatter-card', icon: BarChart2Icon, badge: 'Pro' },
      { label: 'Acquisition Funnel', href: '/docs/components/acquisition-funnel-card', icon: GlobeIcon, badge: 'Pro' }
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
                      'flex h-9 items-center justify-between rounded-[8px] px-2.5 text-[14px] transition-colors no-underline',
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
            <Link href="/pricing" className="mt-1 no-underline">
              <Button variant="secondary" size="sm" density="relaxed" className="w-full">
                View @nftr-pro Pricing
              </Button>
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
