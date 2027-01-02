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
  GlobeIcon,
  HomeIcon,
  KeyIcon,
  LayoutGridIcon,
  MessageSquareIcon,
  SettingsIcon,
  SparklesIcon,
  UserIcon,
  ZapIcon
} from '@nftr/icons';
import { AppSidebar, Button, PillBadge, type AppSidebarSection } from '@/components/nftr';
import { cn } from '@/lib/utils';

export const DOCS_SIDEBAR_SECTIONS: AppSidebarSection[] = [
  {
    id: 'overview',
    items: [
      { id: '/', label: 'Introduction', href: '/', icon: <HomeIcon size={16} /> },
      { id: '/docs/installation', label: 'Installation', href: '/docs/installation', icon: <CommandIcon size={16} /> },
      { id: '/docs/mcp', label: 'AI Agent & MCP', href: '/docs/mcp', icon: <SparklesIcon size={16} /> },
      { id: '/icons', label: 'Core Icons', href: '/icons', icon: <GlobeIcon size={16} />, badge: '57' },
      { id: '/components', label: 'All Components', href: '/components', icon: <LayoutGridIcon size={16} />, badge: '66' }
    ]
  },
  {
    id: 'foundation',
    title: 'Foundation',
    items: [
      {
        id: 'group-atoms',
        label: 'Pure Atoms',
        icon: <UserIcon size={16} />,
        badge: '7',
        children: [
          { id: '/docs/components/avatar', label: 'Avatar', href: '/docs/components/avatar', badge: '13' },
          { id: '/docs/components/kbd', label: 'Kbd', href: '/docs/components/kbd', badge: '3' },
          { id: '/docs/components/label', label: 'Label', href: '/docs/components/label', badge: '4' },
          { id: '/docs/components/separator', label: 'Separator', href: '/docs/components/separator', badge: '3' },
          { id: '/docs/components/skeleton', label: 'Skeleton', href: '/docs/components/skeleton', badge: '4' },
          { id: '/docs/components/slider', label: 'Slider', href: '/docs/components/slider', badge: '4' },
          { id: '/docs/components/spinner', label: 'Spinner', href: '/docs/components/spinner', badge: '6' }
        ]
      },
      {
        id: 'group-controls',
        label: 'Core Controls',
        icon: <ZapIcon size={16} />,
        badge: '6',
        children: [
          { id: '/docs/components/button', label: 'Button', href: '/docs/components/button', badge: '75' },
          { id: '/docs/components/icon-button', label: 'Icon Button', href: '/docs/components/icon-button', badge: '36' },
          { id: '/docs/components/toggle', label: 'Toggle', href: '/docs/components/toggle', badge: '12' },
          { id: '/docs/components/toggle-group', label: 'Toggle Group', href: '/docs/components/toggle-group', badge: '4' },
          { id: '/docs/components/button-group', label: 'Button Group', href: '/docs/components/button-group', badge: '4' },
          { id: '/docs/components/pill-badge', label: 'Pill Badge', href: '/docs/components/pill-badge', badge: '42' }
        ]
      },
      {
        id: 'group-forms',
        label: 'Forms & Inputs',
        icon: <Edit2Icon size={16} />,
        badge: '9',
        children: [
          { id: '/docs/components/input-field', label: 'Input Field', href: '/docs/components/input-field', badge: '54' },
          { id: '/docs/components/select', label: 'Select & Filter Pill', href: '/docs/components/select', badge: '15' },
          { id: '/docs/components/textarea', label: 'Textarea', href: '/docs/components/textarea', badge: '21' },
          { id: '/docs/components/checkbox', label: 'Checkbox', href: '/docs/components/checkbox', badge: '15' },
          { id: '/docs/components/switch', label: 'Switch', href: '/docs/components/switch', badge: '18' },
          { id: '/docs/components/radio', label: 'Radio', href: '/docs/components/radio', badge: '36' },
          { id: '/docs/components/field', label: 'Field', href: '/docs/components/field', badge: '6' },
          { id: '/docs/components/input-group', label: 'Input Group', href: '/docs/components/input-group', badge: '6' },
          { id: '/docs/components/input-otp', label: 'Input OTP', href: '/docs/components/input-otp', badge: '8' }
        ]
      },
      {
        id: 'group-navigation',
        label: 'Navigation',
        icon: <CommandIcon size={16} />,
        badge: '6',
        children: [
          { id: '/docs/components/app-sidebar', label: 'App Sidebar', href: '/docs/components/app-sidebar', badge: 'New' },
          { id: '/docs/components/sidebar-nav-item', label: 'Sidebar Nav Item', href: '/docs/components/sidebar-nav-item', badge: '8' },
          { id: '/docs/components/top-rail-switcher', label: 'Top Rail Switcher', href: '/docs/components/top-rail-switcher', badge: '6' },
          { id: '/docs/components/breadcrumb', label: 'Breadcrumb', href: '/docs/components/breadcrumb', badge: '4' },
          { id: '/docs/components/tabs', label: 'Tabs & Segmented', href: '/docs/components/tabs', badge: '8' },
          { id: '/docs/components/pagination', label: 'Pagination', href: '/docs/components/pagination', badge: '4' }
        ]
      },
      {
        id: 'group-cards',
        label: 'Cards & Content',
        icon: <LayoutGridIcon size={16} />,
        badge: '9',
        children: [
          { id: '/docs/components/card', label: 'Card', href: '/docs/components/card', badge: '12' },
          { id: '/docs/components/kpi-card', label: 'KPI Card', href: '/docs/components/kpi-card', badge: '12' },
          { id: '/docs/components/alert', label: 'Alert', href: '/docs/components/alert', badge: '12' },
          { id: '/docs/components/app-integration-card', label: 'Integration Card', href: '/docs/components/app-integration-card', badge: '4' },
          { id: '/docs/components/info-member-tile', label: 'Info & Member Tile', href: '/docs/components/info-member-tile', badge: '4' },
          { id: '/docs/components/accordion', label: 'Accordion', href: '/docs/components/accordion', badge: '6' },
          { id: '/docs/components/collapsible', label: 'Collapsible', href: '/docs/components/collapsible', badge: '4' },
          { id: '/docs/components/empty', label: 'Empty State', href: '/docs/components/empty', badge: '4' },
          { id: '/docs/components/onboarding-auth-card', label: 'Onboarding Auth', href: '/docs/components/onboarding-auth-card', badge: '8' }
        ]
      },
      {
        id: 'group-overlays',
        label: 'Overlays & Feedback',
        icon: <ActivityIcon size={16} />,
        badge: '7',
        children: [
          { id: '/docs/components/dialog', label: 'Modal & Dialog', href: '/docs/components/dialog', badge: '10' },
          { id: '/docs/components/drawer', label: 'Drawer', href: '/docs/components/drawer', badge: '4' },
          { id: '/docs/components/sheet', label: 'Sheet', href: '/docs/components/sheet', badge: '4' },
          { id: '/docs/components/toast', label: 'Toast', href: '/docs/components/toast', badge: '10' },
          { id: '/docs/components/popover', label: 'Popover', href: '/docs/components/popover', badge: '6' },
          { id: '/docs/components/hover-card', label: 'Hover Card', href: '/docs/components/hover-card', badge: '4' },
          { id: '/docs/components/tooltip', label: 'Tooltip', href: '/docs/components/tooltip', badge: '8' }
        ]
      },
      {
        id: 'group-menus',
        label: 'Menus, Pickers & Chat',
        icon: <MessageSquareIcon size={16} />,
        badge: '8',
        children: [
          { id: '/docs/components/dropdown-menu', label: 'Dropdown Menu', href: '/docs/components/dropdown-menu', badge: '14' },
          { id: '/docs/components/context-menu', label: 'Context Menu', href: '/docs/components/context-menu', badge: '4' },
          { id: '/docs/components/command', label: 'Command', href: '/docs/components/command', badge: '4' },
          { id: '/docs/components/combobox', label: 'Combobox', href: '/docs/components/combobox', badge: '4' },
          { id: '/docs/components/calendar', label: 'Calendar', href: '/docs/components/calendar', badge: '4' },
          { id: '/docs/components/date-picker', label: 'Date Picker', href: '/docs/components/date-picker', badge: '4' },
          { id: '/docs/components/chat-thread-row', label: 'Chat Thread Row', href: '/docs/components/chat-thread-row', badge: '6' },
          { id: '/docs/components/chat-bubble', label: 'Chat Bubble', href: '/docs/components/chat-bubble', badge: '4' }
        ]
      },
      {
        id: 'group-charts',
        label: 'Data & Charts',
        icon: <BarChart2Icon size={16} />,
        badge: '10',
        children: [
          { id: '/docs/components/data-table', label: 'Data Table', href: '/docs/components/data-table', badge: 'Pro' },
          { id: '/docs/components/progress-meters', label: 'Progress & Meters', href: '/docs/components/progress-meters', badge: 'Pro' },
          { id: '/docs/components/step-line-chart-card', label: 'Step-Line Chart', href: '/docs/components/step-line-chart-card', badge: 'Pro' },
          { id: '/docs/components/vertical-bar-chart-card', label: 'Vertical Bar Chart', href: '/docs/components/vertical-bar-chart-card', badge: 'Pro' },
          { id: '/docs/components/combo-bar-line-chart-card', label: 'Combo Bar + Line', href: '/docs/components/combo-bar-line-chart-card', badge: 'Pro' },
          { id: '/docs/components/area-chart-card', label: 'Area Chart', href: '/docs/components/area-chart-card', badge: 'Pro' },
          { id: '/docs/components/gauge-rings-card', label: 'Gauge & Rings', href: '/docs/components/gauge-rings-card', badge: 'Pro' },
          { id: '/docs/components/heatmap-grid-card', label: 'Heatmap Grid', href: '/docs/components/heatmap-grid-card', badge: 'Pro' },
          { id: '/docs/components/sankey-scatter-card', label: 'Sankey & Scatter', href: '/docs/components/sankey-scatter-card', badge: 'Pro' },
          { id: '/docs/components/acquisition-funnel-card', label: 'Acquisition Funnel', href: '/docs/components/acquisition-funnel-card', badge: 'Pro' }
        ]
      }
    ]
  },
  {
    id: 'product-modules',
    title: 'Product Modules',
    items: [
      {
        id: '/blocks',
        label: 'PulseGrid Telemetry',
        href: '/blocks',
        icon: <BarChart2Icon size={16} />,
        badge: 'Pro'
      },
      {
        id: 'module-settings',
        label: 'Settings & Toggles',
        href: '/docs/components/switch',
        icon: <SettingsIcon size={16} />
      },
      {
        id: 'module-rollout',
        label: 'Rollout Checklists',
        href: '/docs/components/checkbox',
        icon: <CheckIcon size={16} />
      },
      {
        id: 'module-auth',
        label: 'Auth & Onboarding',
        href: '/docs/components/onboarding-auth-card',
        icon: <KeyIcon size={16} />
      }
    ]
  }
];

export interface DocsTocEntry {
  id: string;
  label: string;
}

export function DocsShell({
  children,
  toc = []
}: {
  children: React.ReactNode;
  toc?: DocsTocEntry[];
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1440px] grid-cols-1 lg:grid-cols-[auto_1fr_232px]">
      {/* Left Cloudflare-style Collapsible Sidebar */}
      <div className="hidden lg:block">
        <AppSidebar
          sections={DOCS_SIDEBAR_SECTIONS}
          activeId={pathname}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          searchPlaceholder="Quick search..."
          className="sticky top-16 h-[calc(100vh-64px)]"
          footer={
            <span className="text-[11px] font-medium text-[var(--nftr-text-muted)]">
              NFTR v1.0 · Foundation
            </span>
          }
          renderLink={({ href, className, children: linkChildren, onClick, title }) => (
            <Link href={href} className={className} onClick={onClick} title={title}>
              {linkChildren}
            </Link>
          )}
        />
      </div>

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
