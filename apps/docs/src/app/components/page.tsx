'use client';

import * as React from 'react';
import Link from 'next/link';
import {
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
import {
  Accordion,
  Alert,
  AppIntegrationCard,
  Avatar,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  ChatBubble,
  ChatThreadRow,
  Checkbox,
  Collapsible,
  Combobox,
  DatePicker,
  EmptyState,
  Field,
  IconButton,
  InfoMemberTile,
  InputField,
  InputGroup,
  InputOTP,
  Kbd,
  KpiCard,
  Label,
  Pagination,
  PillBadge,
  ProgressMeters,
  RadioGroup,
  Select,
  Separator,
  SidebarNavItem,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Tabs,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  TopRailSwitcher
} from '@/components/nftr';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type TierFilter = 'all' | 'free' | 'pro';

const CATALOG_ITEMS = [
  { slug: 'button', title: 'Button', meta: '75 variants · macOS & iOS', tier: 'free' as const, href: '/docs/components/button' },
  { slug: 'icon-button', title: 'Icon Button', meta: '36 variants · Centered + Badge', tier: 'free' as const, href: '/docs/components/icon-button' },
  { slug: 'toggle', title: 'Toggle', meta: '12 variants · Pressed State', tier: 'free' as const, href: '/docs/components/toggle' },
  { slug: 'toggle-group', title: 'Toggle Group', meta: '4 variants · Single & Multi', tier: 'free' as const, href: '/docs/components/toggle-group' },
  { slug: 'button-group', title: 'Button Group', meta: '4 variants · Actions & Split CTA', tier: 'free' as const, href: '/docs/components/button-group' },
  { slug: 'pill-badge', title: 'Pill Badge', meta: '42 variants · Outline + Status Dot', tier: 'free' as const, href: '/docs/components/pill-badge' },
  { slug: 'input-field', title: 'Input Field', meta: '54 variants · Search & Composer', tier: 'free' as const, href: '/docs/components/input-field' },
  { slug: 'select', title: 'Select & Filter Pill', meta: '15 variants · Dropdown & Pills', tier: 'free' as const, href: '/docs/components/select' },
  { slug: 'textarea', title: 'Textarea', meta: '21 variants · Counter & Validation', tier: 'free' as const, href: '/docs/components/textarea' },
  { slug: 'checkbox', title: 'Checkbox', meta: '15 variants · Indeterminate Ready', tier: 'free' as const, href: '/docs/components/checkbox' },
  { slug: 'switch', title: 'Switch', meta: '18 variants · macOS & iOS', tier: 'free' as const, href: '/docs/components/switch' },
  { slug: 'radio', title: 'Radio', meta: '36 variants · Standard & Cards', tier: 'free' as const, href: '/docs/components/radio' },
  { slug: 'field', title: 'Field', meta: '6 variants · Label + Error Wrapper', tier: 'free' as const, href: '/docs/components/field' },
  { slug: 'input-group', title: 'Input Group', meta: '6 variants · Prefix, Suffix, Action', tier: 'free' as const, href: '/docs/components/input-group' },
  { slug: 'input-otp', title: 'Input OTP', meta: '8 variants · 6-Digit Auto-Advance', tier: 'free' as const, href: '/docs/components/input-otp' },
  { slug: 'sidebar-nav-item', title: 'Sidebar Nav Item', meta: '8 variants · Quiet Active & Brand', tier: 'free' as const, href: '/docs/components/sidebar-nav-item' },
  { slug: 'top-rail-switcher', title: 'Top Rail Switcher', meta: '6 variants · Workspace Rail', tier: 'free' as const, href: '/docs/components/top-rail-switcher' },
  { slug: 'breadcrumb', title: 'Breadcrumb', meta: '4 variants · 2 & 3 Level Trail', tier: 'free' as const, href: '/docs/components/breadcrumb' },
  { slug: 'tabs', title: 'Tabs & Segmented', meta: '8 variants · Pill & Underline', tier: 'free' as const, href: '/docs/components/tabs' },
  { slug: 'pagination', title: 'Pagination', meta: '4 variants · Smart Ellipsis', tier: 'free' as const, href: '/docs/components/pagination' },
  { slug: 'card', title: 'Card', meta: '12 variants · Flat, Elevated, Glass', tier: 'free' as const, href: '/docs/components/card' },
  { slug: 'kpi-card', title: 'KPI Card', meta: '12 variants · Sparkline & Executive', tier: 'free' as const, href: '/docs/components/kpi-card' },
  { slug: 'alert', title: 'Alert Banner & Card', meta: '12 variants · Warning & Critical', tier: 'free' as const, href: '/docs/components/alert' },
  { slug: 'app-integration-card', title: 'App Integration Card', meta: '4 variants · Connected & Available', tier: 'free' as const, href: '/docs/components/app-integration-card' },
  { slug: 'info-member-tile', title: 'Info & Member Tile', meta: '4 variants · Roster & Key-Value', tier: 'free' as const, href: '/docs/components/info-member-tile' },
  { slug: 'accordion', title: 'Accordion & Item', meta: '6 variants · Single & Multi', tier: 'free' as const, href: '/docs/components/accordion' },
  { slug: 'collapsible', title: 'Collapsible', meta: '4 variants · Disclosure Tray', tier: 'free' as const, href: '/docs/components/collapsible' },
  { slug: 'empty', title: 'Empty State', meta: '4 variants · Onboarding Zero State', tier: 'free' as const, href: '/docs/components/empty' },
  { slug: 'onboarding-auth-card', title: 'Onboarding Auth Card', meta: '8 variants · 4-Step Auth Flow', tier: 'free' as const, href: '/docs/components/onboarding-auth-card' },
  { slug: 'dialog', title: 'Modal & Dialog', meta: '10 variants · Scrim & Glass', tier: 'free' as const, href: '/docs/components/dialog' },
  { slug: 'drawer', title: 'Drawer', meta: '4 variants · Medium & Large Detent', tier: 'free' as const, href: '/docs/components/drawer' },
  { slug: 'sheet', title: 'Sheet', meta: '4 variants · Left & Right Panel', tier: 'free' as const, href: '/docs/components/sheet' },
  { slug: 'toast', title: 'Toast', meta: '10 variants · 5 Tones incl. Glass', tier: 'free' as const, href: '/docs/components/toast' },
  { slug: 'popover', title: 'Popover', meta: '6 variants · Filter & Glass', tier: 'free' as const, href: '/docs/components/popover' },
  { slug: 'hover-card', title: 'Hover Card', meta: '4 variants · Profile & Entity', tier: 'free' as const, href: '/docs/components/hover-card' },
  { slug: 'tooltip', title: 'Tooltip', meta: '8 variants · Dark/Light + Kbd', tier: 'free' as const, href: '/docs/components/tooltip' },
  { slug: 'dropdown-menu', title: 'Dropdown Menu & Item', meta: '14 variants · Shortcuts & Destructive', tier: 'free' as const, href: '/docs/components/dropdown-menu' },
  { slug: 'context-menu', title: 'Context Menu', meta: '4 variants · Right-Click Actions', tier: 'free' as const, href: '/docs/components/context-menu' },
  { slug: 'command', title: 'Command', meta: '4 variants · ⌘K Search Palette', tier: 'free' as const, href: '/docs/components/command' },
  { slug: 'combobox', title: 'Combobox', meta: '4 variants · Searchable Select', tier: 'free' as const, href: '/docs/components/combobox' },
  { slug: 'calendar', title: 'Calendar', meta: '4 variants · Single & Range Grid', tier: 'free' as const, href: '/docs/components/calendar' },
  { slug: 'date-picker', title: 'Date Picker', meta: '4 variants · Floating Calendar', tier: 'free' as const, href: '/docs/components/date-picker' },
  { slug: 'chat-thread-row', title: 'Chat Thread Row', meta: '6 variants · Active & Unread', tier: 'free' as const, href: '/docs/components/chat-thread-row' },
  { slug: 'chat-bubble', title: 'Chat Bubble', meta: '4 variants · Incoming & Outgoing', tier: 'free' as const, href: '/docs/components/chat-bubble' },
  { slug: 'avatar', title: 'Avatar', meta: '13 variants · 5 Sizes · 4 Tones', tier: 'free' as const, href: '/docs/components/avatar' },
  { slug: 'kbd', title: 'Kbd', meta: '3 variants · Subtle, Outline, Dark', tier: 'free' as const, href: '/docs/components/kbd' },
  { slug: 'label', title: 'Label', meta: '4 variants · Required & Optional', tier: 'free' as const, href: '/docs/components/label' },
  { slug: 'separator', title: 'Separator', meta: '3 variants · Hairline & Labeled', tier: 'free' as const, href: '/docs/components/separator' },
  { slug: 'skeleton', title: 'Skeleton', meta: '4 variants · Line, Avatar, Card, Row', tier: 'free' as const, href: '/docs/components/skeleton' },
  { slug: 'slider', title: 'Slider', meta: '4 variants · macOS & iOS', tier: 'free' as const, href: '/docs/components/slider' },
  { slug: 'spinner', title: 'Spinner', meta: '6 variants · Bound to Icon Stroke', tier: 'free' as const, href: '/docs/components/spinner' },
  { slug: 'data-table', title: 'Data Table, Toolbar & Row', meta: '12 variants · Filter, Sort & Select', tier: 'pro' as const, href: '/docs/components/data-table' },
  { slug: 'progress-meters', title: 'Progress & Credit Meters', meta: '6 variants · Linear, Channel & Ticks', tier: 'pro' as const, href: '/docs/components/progress-meters' },
  { slug: 'step-line-chart-card', title: 'Step-Line Chart Card', meta: '8 variants · 4 Horizons · Orthogonal 90°', tier: 'pro' as const, href: '/docs/components/step-line-chart-card' },
  { slug: 'vertical-bar-chart-card', title: 'Vertical Bar Chart Card', meta: '4 variants · Non-Neon Palette', tier: 'pro' as const, href: '/docs/components/vertical-bar-chart-card' },
  { slug: 'combo-bar-line-chart-card', title: 'Combo Bar + Line Chart', meta: '4 variants · Bars + SLA Trend', tier: 'pro' as const, href: '/docs/components/combo-bar-line-chart-card' },
  { slug: 'area-chart-card', title: 'Area Chart Card', meta: '4 variants · Single & Multi Curves', tier: 'pro' as const, href: '/docs/components/area-chart-card' },
  { slug: 'gauge-rings-card', title: 'Gauge & Concentric Rings', meta: '6 variants · Rings & Semi-Gauge', tier: 'pro' as const, href: '/docs/components/gauge-rings-card' },
  { slug: 'heatmap-grid-card', title: 'Heatmap & Calendar Grid', meta: '6 variants · 5-Level Intensity', tier: 'pro' as const, href: '/docs/components/heatmap-grid-card' },
  { slug: 'sankey-scatter-card', title: 'Sankey & Scatter Charts', meta: '4 variants · Flow & Clusters', tier: 'pro' as const, href: '/docs/components/sankey-scatter-card' },
  { slug: 'acquisition-funnel-card', title: 'Acquisition Funnel Card', meta: '2 variants · 4-Stage Funnel', tier: 'pro' as const, href: '/docs/components/acquisition-funnel-card' }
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
      <header className="flex flex-col gap-5">
        <div>
          <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
            Components &amp; Core Icons
          </h1>
          <p className="mt-2 text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            100% Figma parity — all 65/65 NFTR Master Components (51 @nftr Free + 10 @nftr-pro
            packages) and 57 stroke-only icons live!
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
                  ['all', `All (${CATALOG_ITEMS.length})`],
                  ['free', 'Free @nftr (51)'],
                  ['pro', 'Pro @nftr-pro (10)']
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

      {/* Components Grid */}
      <section className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map(item => (
          <Link
            key={item.slug}
            href={item.href}
            className="group flex flex-col gap-4 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-5 shadow-[var(--nftr-effect-card-elevated-soft)] transition-all hover:border-[var(--nftr-border-focus)] no-underline"
          >
            <div className="flex h-[160px] items-center justify-center rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] p-4">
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
              {item.slug === 'icon-button' && (
                <div className="flex items-center gap-2.5">
                  <IconButton variant="outline" showBadge aria-label="Bell">
                    <BellIcon size={16} />
                  </IconButton>
                  <IconButton variant="primary" aria-label="Sparkles">
                    <SparklesIcon size={16} />
                  </IconButton>
                  <IconButton variant="primary" forceFocus aria-label="Focused">
                    <ZapIcon size={16} />
                  </IconButton>
                </div>
              )}
              {item.slug === 'toggle' && (
                <div className="flex items-center gap-2.5" onClick={e => e.preventDefault()}>
                  <Toggle variant="outline" density={density} defaultPressed>
                    Pinned
                  </Toggle>
                  <Toggle variant="outline" density={density}>
                    Muted
                  </Toggle>
                </div>
              )}
              {item.slug === 'toggle-group' && (
                <div onClick={e => e.preventDefault()}>
                  <ToggleGroup
                    type="single"
                    density="normal"
                    defaultValue="weekly"
                    items={[
                      { value: 'daily', label: 'Daily' },
                      { value: 'weekly', label: 'Weekly' },
                      { value: 'monthly', label: 'Monthly' }
                    ]}
                  />
                </div>
              )}
              {item.slug === 'button-group' && (
                <div className="flex flex-wrap items-center justify-center gap-2" onClick={e => e.preventDefault()}>
                  <ButtonGroup
                    type="split-primary"
                    density="normal"
                    primaryLabel="Deploy"
                    primaryIcon={<SparklesIcon size={14} />}
                  />
                </div>
              )}
              {item.slug === 'pill-badge' && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <PillBadge tone="green">Healthy</PillBadge>
                  <PillBadge tone="purple">@nftr-pro</PillBadge>
                  <PillBadge tone="yellow">84%</PillBadge>
                </div>
              )}
              {item.slug === 'input-field' && (
                <div className="w-full max-w-[250px]" onClick={e => e.preventDefault()}>
                  <InputField
                    variant="search"
                    density="normal"
                    placeholder="Filter clusters..."
                    leftIcon={<SearchIcon size={14} />}
                    shortcut="⌘K"
                  />
                </div>
              )}
              {item.slug === 'select' && (
                <div onClick={e => e.preventDefault()}>
                  <Select
                    variant="inline-status"
                    showDot
                    density="normal"
                    options={[
                      { value: 'healthy', label: 'All Healthy' },
                      { value: 'warn', label: 'Quota 84%' }
                    ]}
                  />
                </div>
              )}
              {item.slug === 'textarea' && (
                <div className="w-full max-w-[240px]" onClick={e => e.preventDefault()}>
                  <Textarea size="sm" density="tight" placeholder="Incident notes..." />
                </div>
              )}
              {item.slug === 'checkbox' && (
                <div className="flex flex-col gap-2" onClick={e => e.preventDefault()}>
                  <Checkbox defaultChecked label="Auto-scale" />
                  <Checkbox defaultChecked="indeterminate" label="Partial" />
                </div>
              )}
              {item.slug === 'switch' && (
                <div className="flex flex-col gap-2.5" onClick={e => e.preventDefault()}>
                  <Switch defaultChecked label="Live Stream" />
                </div>
              )}
              {item.slug === 'radio' && (
                <div onClick={e => e.preventDefault()}>
                  <RadioGroup
                    name="Tier"
                    density="tight"
                    defaultValue="pro"
                    options={[
                      { value: 'free', label: '@nftr Free' },
                      { value: 'pro', label: '@nftr-pro' }
                    ]}
                  />
                </div>
              )}
              {item.slug === 'field' && (
                <div className="w-full max-w-[230px]" onClick={e => e.preventDefault()}>
                  <Field label="Endpoint" required density="tight">
                    <InputField density="tight" placeholder="https://api..." />
                  </Field>
                </div>
              )}
              {item.slug === 'input-group' && (
                <div className="w-full max-w-[250px]" onClick={e => e.preventDefault()}>
                  <InputGroup density="tight" prefix="https://" defaultValue="nftr.ui" />
                </div>
              )}
              {item.slug === 'input-otp' && (
                <div onClick={e => e.preventDefault()}>
                  <InputOTP length={4} density="tight" defaultValue="482" />
                </div>
              )}
              {item.slug === 'sidebar-nav-item' && (
                <div className="w-[210px]" onClick={e => e.preventDefault()}>
                  <SidebarNavItem label="Telemetry" icon={<HomeIcon size={15} />} state="active" badge="14" density="normal" />
                </div>
              )}
              {item.slug === 'top-rail-switcher' && (
                <div onClick={e => e.preventDefault()}>
                  <TopRailSwitcher
                    density="normal"
                    defaultActiveId="home"
                    items={[
                      { id: 'home', label: 'Home', icon: <HomeIcon size={14} /> },
                      { id: 'net', label: 'Edge', icon: <GlobeIcon size={14} /> },
                      { id: 'cfg', label: 'Ops', icon: <SettingsIcon size={14} /> }
                    ]}
                  />
                </div>
              )}
              {item.slug === 'breadcrumb' && (
                <Breadcrumb items={[{ label: 'Docs' }, { label: 'Components' }, { label: 'Tabs' }]} />
              )}
              {item.slug === 'tabs' && (
                <div onClick={e => e.preventDefault()}>
                  <Tabs
                    type="segmented"
                    density="tight"
                    defaultValue="weekly"
                    items={[
                      { value: 'daily', label: 'Daily' },
                      { value: 'weekly', label: 'Weekly' },
                      { value: 'monthly', label: 'Monthly' }
                    ]}
                  />
                </div>
              )}
              {item.slug === 'pagination' && (
                <div className="w-full max-w-[260px]" onClick={e => e.preventDefault()}>
                  <Pagination defaultPage={2} totalPages={5} density="tight" />
                </div>
              )}
              {item.slug === 'card' && (
                <Card variant="elevated" density="tight" title="Elevated Soft" footerMeta="Look 2" className="w-[220px]" />
              )}
              {item.slug === 'kpi-card' && (
                <KpiCard layout="compact" density="tight" label="P95 Latency" value="38 ms" trend="-11%" className="w-[220px]" />
              )}
              {item.slug === 'alert' && (
                <Alert layout="compact-inline" tone="warning" title="Quota at 84%" description="4 burst nodes" className="w-[245px]" />
              )}
              {item.slug === 'app-integration-card' && (
                <div className="w-[235px]" onClick={e => e.preventDefault()}>
                  <AppIntegrationCard appName="Cloudflare" category="Edge" description="Live traces" status="connected" density="tight" />
                </div>
              )}
              {item.slug === 'info-member-tile' && (
                <InfoMemberTile type="member-tile" initials="MY" title="M. Maulana" subtitle="ops@nftr.ui" value="Owner" density="tight" className="w-[245px]" />
              )}
              {item.slug === 'accordion' && (
                <div className="w-[245px]" onClick={e => e.preventDefault()}>
                  <Accordion density="tight" items={[{ id: 'a', question: 'Own the code?', answer: '100% open-code.' }]} />
                </div>
              )}
              {item.slug === 'collapsible' && (
                <div className="w-[235px]" onClick={e => e.preventDefault()}>
                  <Collapsible heading="Routing Headers" badge="3" defaultOpen={false} density="tight">
                    <span className="text-[12px]">us-west-2</span>
                  </Collapsible>
                </div>
              )}
              {item.slug === 'empty' && (
                <EmptyState size="compact" title="No streams yet" description="Connect a cluster." className="py-4" />
              )}
              {item.slug === 'onboarding-auth-card' && (
                <div className="flex flex-col items-center gap-2 text-center">
                  <PillBadge tone="purple">4 Interactive Steps</PillBadge>
                  <span className="text-[12px] text-[var(--nftr-text-secondary)]">Login · Register · OTP · Setup</span>
                </div>
              )}
              {item.slug === 'dialog' && (
                <div className="w-[230px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3.5 shadow-[var(--nftr-effect-shadow-md)]">
                  <div className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">Rotate API Key</div>
                  <div className="mt-1 text-[11px] text-[var(--nftr-text-muted)]">15m grace window active</div>
                </div>
              )}
              {item.slug === 'drawer' && (
                <div className="flex w-[220px] flex-col items-center rounded-t-[12px] border border-b-0 border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3">
                  <span className="mb-2 h-1 w-8 rounded-full bg-[var(--nftr-border-default)]" />
                  <span className="text-[12px] font-medium text-[var(--nftr-text-strong)]">Bottom Drawer</span>
                </div>
              )}
              {item.slug === 'sheet' && (
                <div className="flex h-[100px] w-[220px] overflow-hidden rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
                  <div className="flex-1" />
                  <div className="w-[105px] border-l border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-2.5 text-[11px] font-medium text-[var(--nftr-text-strong)]">
                    Inspector
                  </div>
                </div>
              )}
              {item.slug === 'toast' && (
                <Toast density="tight" tone="positive" title="Tokens synced" message="541 vars exported" className="w-[245px]" />
              )}
              {item.slug === 'popover' && (
                <div className="rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-4 py-2.5 text-[12px] font-medium text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-shadow-md)]">
                  Floating Filter Panel
                </div>
              )}
              {item.slug === 'hover-card' && (
                <div className="flex items-center gap-2.5 rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3 shadow-[var(--nftr-effect-shadow-md)]">
                  <Avatar size="sm" tone="purple" initials="PG" />
                  <div className="text-[12px] font-medium text-[var(--nftr-text-strong)]">PulseGrid</div>
                </div>
              )}
              {item.slug === 'tooltip' && (
                <Tooltip label="Copy CLI" shortcut="⌘C" tone="dark">
                  <span className="rounded-[7px] bg-[var(--nftr-text-strong)] px-2.5 py-1 text-[12px] font-medium text-[var(--nftr-surface-canvas)]">
                    Copy CLI ⌘C
                  </span>
                </Tooltip>
              )}
              {item.slug === 'dropdown-menu' && (
                <div className="w-[210px] rounded-[9px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-1.5 text-[12px] shadow-[var(--nftr-effect-shadow-sm)]">
                  <div className="rounded-[6px] bg-[var(--nftr-sidebar-item-active)] px-2.5 py-1.5 font-medium text-[var(--nftr-text-strong)]">Copy Endpoint</div>
                  <div className="px-2.5 py-1.5 text-[var(--nftr-status-critical)]">Drain Cluster</div>
                </div>
              )}
              {item.slug === 'context-menu' && (
                <div className="rounded-[8px] border border-dashed border-[var(--nftr-border-default)] px-4 py-3 text-[12px] text-[var(--nftr-text-secondary)]">
                  Right-click actions ⌘I
                </div>
              )}
              {item.slug === 'command' && (
                <div className="flex w-[225px] items-center justify-between rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 py-2 text-[12px] text-[var(--nftr-text-muted)]">
                  <span>Type a command...</span>
                  <Kbd tone="outline">⌘K</Kbd>
                </div>
              )}
              {item.slug === 'combobox' && (
                <div className="w-[225px]" onClick={e => e.preventDefault()}>
                  <Combobox density="tight" defaultValue="us-west" options={[{ value: 'us-west', label: 'US-West (Oregon)' }, { value: 'eu', label: 'EU-Central' }]} />
                </div>
              )}
              {item.slug === 'calendar' && (
                <div className="flex items-center gap-1.5 font-mono text-[12px]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]">12</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--nftr-primitives-color-purple-light-2)] text-[var(--nftr-brand-primary)]">13</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--nftr-primitives-color-purple-light-2)] text-[var(--nftr-brand-primary)]">14</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]">15</span>
                </div>
              )}
              {item.slug === 'date-picker' && (
                <div onClick={e => e.preventDefault()}>
                  <DatePicker density="tight" type="range" />
                </div>
              )}
              {item.slug === 'chat-thread-row' && (
                <div className="w-[245px]" onClick={e => e.preventDefault()}>
                  <ChatThreadRow density="tight" name="PulseGrid AI" initials="AI" preview="P95 stabilized at 38ms" time="2m" state="unread" />
                </div>
              )}
              {item.slug === 'chat-bubble' && (
                <div className="w-[235px]">
                  <ChatBubble density="tight" direction="outgoing" message="Check US-West H100 quota" />
                </div>
              )}
              {item.slug === 'avatar' && (
                <div className="flex items-center gap-3">
                  <Avatar size="sm" tone="green" initials="JD" />
                  <Avatar size="md" tone="purple" initials="NF" showOnlineDot />
                  <Avatar size="lg" tone="blue" initials="PG" showAddBadge />
                </div>
              )}
              {item.slug === 'kbd' && (
                <div className="flex items-center gap-2">
                  <Kbd tone="outline">⌘</Kbd>
                  <Kbd tone="outline">K</Kbd>
                  <Kbd tone="subtle">⇧P</Kbd>
                  <Kbd tone="dark">ESC</Kbd>
                </div>
              )}
              {item.slug === 'label' && (
                <div className="flex flex-col gap-2">
                  <Label state="required">Cluster Name</Label>
                  <Label state="optional">Webhook URL</Label>
                </div>
              )}
              {item.slug === 'separator' && (
                <div className="flex w-full max-w-[240px] flex-col gap-3">
                  <Separator orientation="horizontal" />
                  <Separator orientation="with-label" label="OR" />
                </div>
              )}
              {item.slug === 'skeleton' && (
                <div className="flex items-center gap-3">
                  <Skeleton shape="avatar" />
                  <div className="flex flex-col gap-2">
                    <Skeleton shape="line" className="w-36" />
                    <Skeleton shape="line" className="h-3 w-24" />
                  </div>
                </div>
              )}
              {item.slug === 'slider' && (
                <div className="w-full max-w-[240px]" onClick={e => e.preventDefault()}>
                  <Slider label="Quota Limit" defaultValue={72} />
                </div>
              )}
              {item.slug === 'spinner' && (
                <div className="flex items-center gap-5">
                  <Spinner size="sm" tone="primary" />
                  <Spinner size="md" tone="primary" />
                  <Spinner size="lg" tone="muted" />
                </div>
              )}
              {item.slug === 'data-table' && (
                <div className="w-[245px] overflow-hidden rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[11px]">
                  <div className="flex justify-between border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-3 py-1.5 font-medium text-[var(--nftr-text-muted)]">
                    <span>CLUSTER</span><span>SPEND</span>
                  </div>
                  <div className="flex justify-between border-b border-[var(--nftr-border-subtle)] px-3 py-2 text-[var(--nftr-text-strong)]">
                    <span>us-west-h100</span><span className="font-mono">$48,200</span>
                  </div>
                  <div className="flex justify-between px-3 py-2 text-[var(--nftr-text-strong)]">
                    <span>eu-l40s</span><span className="font-mono">$24,910</span>
                  </div>
                </div>
              )}
              {item.slug === 'progress-meters' && (
                <div className="w-[235px]">
                  <ProgressMeters type="segmented-ticks" label="API Credits" value={72} tone="brand" />
                </div>
              )}
              {item.slug === 'step-line-chart-card' && (
                <div className="w-[240px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-3.5">
                  <div className="flex items-center justify-between text-[12px] text-[var(--nftr-text-secondary)]">
                    <span>Inference Spend</span>
                    <PillBadge tone="purple">+9.4%</PillBadge>
                  </div>
                  <div className="mt-1 text-[20px] font-semibold text-[var(--nftr-text-strong)]">$12,480</div>
                </div>
              )}
              {item.slug === 'vertical-bar-chart-card' && (
                <div className="flex h-20 items-end gap-2">
                  {[42, 68, 54, 96, 78, 60].map((h, i) => (
                    <span
                      key={i}
                      className="w-4 rounded-t-[4px]"
                      style={{ height: `${h}%`, backgroundColor: i === 3 ? 'var(--nftr-chart-1)' : 'var(--nftr-chart-2)' }}
                    />
                  ))}
                </div>
              )}
              {item.slug === 'combo-bar-line-chart-card' && (
                <div className="flex flex-col items-center gap-1.5">
                  <PillBadge tone="purple">99.94% SLA</PillBadge>
                  <span className="text-[11px] text-[var(--nftr-text-muted)]">Bars + Trend Overlay</span>
                </div>
              )}
              {item.slug === 'area-chart-card' && (
                <svg viewBox="0 0 180 60" className="h-14 w-44">
                  <path d="M 0 48 C 40 36, 80 18, 120 26 C 150 32, 165 12, 180 14" fill="none" stroke="var(--nftr-chart-1)" strokeWidth="2.2" />
                  <path d="M 0 54 C 40 46, 80 34, 120 38 C 150 42, 165 26, 180 28" fill="none" stroke="var(--nftr-chart-4)" strokeWidth="1.6" />
                </svg>
              )}
              {item.slug === 'gauge-rings-card' && (
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--nftr-chart-1)] font-mono text-[12px] font-semibold text-[var(--nftr-text-strong)]">
                    78%
                  </span>
                  <span className="text-[12px] text-[var(--nftr-text-secondary)]">Concentric Rings</span>
                </div>
              )}
              {item.slug === 'heatmap-grid-card' && (
                <div className="grid grid-cols-6 gap-1.5">
                  {[0.15, 0.4, 0.85, 0.6, 1, 0.3, 0.35, 0.7, 1, 0.8, 0.5, 0.2].map((op, i) => (
                    <span key={i} className="h-4 w-4 rounded-[3px]" style={{ backgroundColor: 'var(--nftr-chart-1)', opacity: op }} />
                  ))}
                </div>
              )}
              {item.slug === 'sankey-scatter-card' && (
                <svg viewBox="0 0 160 56" className="h-14 w-40">
                  <path d="M 8 14 C 60 14, 100 12, 152 12" fill="none" stroke="var(--nftr-chart-1)" strokeWidth="10" strokeOpacity="0.28" />
                  <path d="M 8 36 C 60 36, 100 42, 152 42" fill="none" stroke="var(--nftr-chart-4)" strokeWidth="8" strokeOpacity="0.32" />
                </svg>
              )}
              {item.slug === 'acquisition-funnel-card' && (
                <div className="flex w-[200px] flex-col gap-1.5">
                  {[100, 72, 46, 24].map((w, i) => (
                    <div key={i} className="h-2.5 rounded-[4px]" style={{ width: `${w}%`, backgroundColor: `var(--nftr-chart-${i + 1})` }} />
                  ))}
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

      {/* 57 Core Icons Strip */}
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
