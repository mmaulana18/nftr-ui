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
  AppSidebar,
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
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { DOCS_SIDEBAR_SECTIONS } from '@/components/docs-shell';
import { FoundationBento } from '@/components/foundation-bento';
import {
  MiniAreaDemo,
  MiniBarDemo,
  MiniButtonDemo,
  MiniCalendarDemo,
  MiniComboDemo,
  MiniCommandDemo,
  MiniContextMenuDemo,
  MiniDataTableDemo,
  MiniDialogDemo,
  MiniDrawerDemo,
  MiniDropdownDemo,
  MiniFunnelDemo,
  MiniGaugeDemo,
  MiniHeatmapDemo,
  MiniHoverCardDemo,
  MiniIconButtonDemo,
  MiniOnboardingDemo,
  MiniPopoverDemo,
  MiniSankeyDemo,
  MiniSheetDemo,
  MiniStepLineDemo
} from '@/components/catalog-mini-demos';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type TierFilter = 'all' | 'free' | 'pro';
type CatalogGroup = 'core' | 'modules' | 'charts';

interface CatalogItem {
  slug: string;
  title: string;
  meta: string;
  tier: 'free' | 'pro';
  group: CatalogGroup;
  href: string;
}

const CATALOG_ITEMS: CatalogItem[] = [
  // Core Controls, Atoms, Forms & Navigation
  { slug: 'button', title: 'Button', meta: '75 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/button' },
  { slug: 'icon-button', title: 'Icon Button', meta: '36 variants · Centered + Badge', tier: 'free', group: 'core', href: '/docs/components/icon-button' },
  { slug: 'toggle', title: 'Toggle', meta: '12 variants · Pressed State', tier: 'free', group: 'core', href: '/docs/components/toggle' },
  { slug: 'toggle-group', title: 'Toggle Group', meta: '4 variants · Single & Multi', tier: 'free', group: 'core', href: '/docs/components/toggle-group' },
  { slug: 'button-group', title: 'Button Group', meta: '4 variants · Actions & Split CTA', tier: 'free', group: 'core', href: '/docs/components/button-group' },
  { slug: 'pill-badge', title: 'Pill Badge', meta: '42 variants · Outline + Status Dot', tier: 'free', group: 'core', href: '/docs/components/pill-badge' },
  { slug: 'input-field', title: 'Input Field', meta: '54 variants · Search & Composer', tier: 'free', group: 'core', href: '/docs/components/input-field' },
  { slug: 'select', title: 'Select & Filter Pill', meta: '15 variants · Dropdown & Pills', tier: 'free', group: 'core', href: '/docs/components/select' },
  { slug: 'textarea', title: 'Textarea', meta: '21 variants · Counter & Validation', tier: 'free', group: 'core', href: '/docs/components/textarea' },
  { slug: 'checkbox', title: 'Checkbox', meta: '15 variants · Indeterminate Ready', tier: 'free', group: 'core', href: '/docs/components/checkbox' },
  { slug: 'switch', title: 'Switch', meta: '18 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/switch' },
  { slug: 'radio', title: 'Radio', meta: '36 variants · Standard & Cards', tier: 'free', group: 'core', href: '/docs/components/radio' },
  { slug: 'field', title: 'Field', meta: '6 variants · Label + Error Wrapper', tier: 'free', group: 'core', href: '/docs/components/field' },
  { slug: 'input-group', title: 'Input Group', meta: '6 variants · Prefix, Suffix, Action', tier: 'free', group: 'core', href: '/docs/components/input-group' },
  { slug: 'input-otp', title: 'Input OTP', meta: '8 variants · 6-Digit Auto-Advance', tier: 'free', group: 'core', href: '/docs/components/input-otp' },
  { slug: 'app-sidebar', title: 'App Sidebar', meta: 'Cloudflare-style · Search & Collapse', tier: 'free', group: 'core', href: '/docs/components/app-sidebar' },
  { slug: 'sidebar-nav-item', title: 'Sidebar Nav Item', meta: '8 variants · Quiet Active & Brand', tier: 'free', group: 'core', href: '/docs/components/sidebar-nav-item' },
  { slug: 'top-rail-switcher', title: 'Top Rail Switcher', meta: '6 variants · Workspace Rail', tier: 'free', group: 'core', href: '/docs/components/top-rail-switcher' },
  { slug: 'breadcrumb', title: 'Breadcrumb', meta: '4 variants · 2 & 3 Level Trail', tier: 'free', group: 'core', href: '/docs/components/breadcrumb' },
  { slug: 'tabs', title: 'Tabs & Segmented', meta: '8 variants · Pill & Underline', tier: 'free', group: 'core', href: '/docs/components/tabs' },
  { slug: 'pagination', title: 'Pagination', meta: '4 variants · Smart Ellipsis', tier: 'free', group: 'core', href: '/docs/components/pagination' },
  { slug: 'avatar', title: 'Avatar', meta: '13 variants · 5 Sizes · 4 Tones', tier: 'free', group: 'core', href: '/docs/components/avatar' },
  { slug: 'kbd', title: 'Kbd', meta: '3 variants · Subtle, Outline, Dark', tier: 'free', group: 'core', href: '/docs/components/kbd' },
  { slug: 'label', title: 'Label', meta: '4 variants · Required & Optional', tier: 'free', group: 'core', href: '/docs/components/label' },
  { slug: 'separator', title: 'Separator', meta: '3 variants · Hairline & Labeled', tier: 'free', group: 'core', href: '/docs/components/separator' },
  { slug: 'skeleton', title: 'Skeleton', meta: '4 variants · Line, Avatar, Card, Row', tier: 'free', group: 'core', href: '/docs/components/skeleton' },
  { slug: 'slider', title: 'Slider', meta: '4 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/slider' },
  { slug: 'spinner', title: 'Spinner', meta: '6 variants · Bound to Icon Stroke', tier: 'free', group: 'core', href: '/docs/components/spinner' },
  // Cards, Overlays, Menus & Chat Modules
  { slug: 'card', title: 'Card', meta: '12 variants · Soft, Crisp, Glass', tier: 'free', group: 'modules', href: '/docs/components/card' },
  { slug: 'kpi-card', title: 'KPI Card', meta: '12 variants · Sparkline & Executive', tier: 'free', group: 'modules', href: '/docs/components/kpi-card' },
  { slug: 'alert', title: 'Alert Banner & Card', meta: '12 variants · Warning & Critical', tier: 'free', group: 'modules', href: '/docs/components/alert' },
  { slug: 'app-integration-card', title: 'App Integration Card', meta: '4 variants · Connected & Available', tier: 'free', group: 'modules', href: '/docs/components/app-integration-card' },
  { slug: 'info-member-tile', title: 'Info & Member Tile', meta: '4 variants · Roster & Key-Value', tier: 'free', group: 'modules', href: '/docs/components/info-member-tile' },
  { slug: 'accordion', title: 'Accordion & Item', meta: '6 variants · Single & Multi', tier: 'free', group: 'modules', href: '/docs/components/accordion' },
  { slug: 'collapsible', title: 'Collapsible', meta: '4 variants · Disclosure Tray', tier: 'free', group: 'modules', href: '/docs/components/collapsible' },
  { slug: 'empty', title: 'Empty State', meta: '4 variants · Onboarding Zero State', tier: 'free', group: 'modules', href: '/docs/components/empty' },
  { slug: 'onboarding-auth-card', title: 'Onboarding Auth Card', meta: '8 variants · 4-Step Auth Flow', tier: 'free', group: 'modules', href: '/docs/components/onboarding-auth-card' },
  { slug: 'dialog', title: 'Modal & Dialog', meta: '10 variants · Scrim & Glass', tier: 'free', group: 'modules', href: '/docs/components/dialog' },
  { slug: 'drawer', title: 'Drawer', meta: '4 variants · Medium & Large Detent', tier: 'free', group: 'modules', href: '/docs/components/drawer' },
  { slug: 'sheet', title: 'Sheet', meta: '4 variants · Left & Right Panel', tier: 'free', group: 'modules', href: '/docs/components/sheet' },
  { slug: 'toast', title: 'Toast', meta: '10 variants · 5 Tones incl. Glass', tier: 'free', group: 'modules', href: '/docs/components/toast' },
  { slug: 'popover', title: 'Popover', meta: '6 variants · Filter & Glass', tier: 'free', group: 'modules', href: '/docs/components/popover' },
  { slug: 'hover-card', title: 'Hover Card', meta: '4 variants · Profile & Entity', tier: 'free', group: 'modules', href: '/docs/components/hover-card' },
  { slug: 'tooltip', title: 'Tooltip', meta: '8 variants · Dark/Light + Kbd', tier: 'free', group: 'modules', href: '/docs/components/tooltip' },
  { slug: 'dropdown-menu', title: 'Dropdown Menu & Item', meta: '14 variants · Shortcuts & Destructive', tier: 'free', group: 'modules', href: '/docs/components/dropdown-menu' },
  { slug: 'context-menu', title: 'Context Menu', meta: '4 variants · Right-Click Actions', tier: 'free', group: 'modules', href: '/docs/components/context-menu' },
  { slug: 'command', title: 'Command', meta: '4 variants · ⌘K Search Palette', tier: 'free', group: 'modules', href: '/docs/components/command' },
  { slug: 'combobox', title: 'Combobox', meta: '4 variants · Searchable Select', tier: 'free', group: 'modules', href: '/docs/components/combobox' },
  { slug: 'calendar', title: 'Calendar', meta: '4 variants · Single & Range Grid', tier: 'free', group: 'modules', href: '/docs/components/calendar' },
  { slug: 'date-picker', title: 'Date Picker', meta: '4 variants · Floating Calendar', tier: 'free', group: 'modules', href: '/docs/components/date-picker' },
  { slug: 'chat-thread-row', title: 'Chat Thread Row', meta: '6 variants · Active & Unread', tier: 'free', group: 'modules', href: '/docs/components/chat-thread-row' },
  { slug: 'chat-bubble', title: 'Chat Bubble', meta: '4 variants · Incoming & Outgoing', tier: 'free', group: 'modules', href: '/docs/components/chat-bubble' },
  // Pro Tables & Charts
  { slug: 'data-table', title: 'Data Table, Toolbar & Row', meta: '12 variants · Filter, Sort & Select', tier: 'pro', group: 'charts', href: '/docs/components/data-table' },
  { slug: 'progress-meters', title: 'Progress & Credit Meters', meta: '6 variants · Linear, Channel & Ticks', tier: 'pro', group: 'charts', href: '/docs/components/progress-meters' },
  { slug: 'step-line-chart-card', title: 'Step-Line Chart Card', meta: '8 variants · 4 Horizons · Orthogonal 90°', tier: 'pro', group: 'charts', href: '/docs/components/step-line-chart-card' },
  { slug: 'vertical-bar-chart-card', title: 'Vertical Bar Chart Card', meta: '4 variants · Non-Neon Palette', tier: 'pro', group: 'charts', href: '/docs/components/vertical-bar-chart-card' },
  { slug: 'combo-bar-line-chart-card', title: 'Combo Bar + Line Chart', meta: '4 variants · Bars + SLA Trend', tier: 'pro', group: 'charts', href: '/docs/components/combo-bar-line-chart-card' },
  { slug: 'area-chart-card', title: 'Area Chart Card', meta: '4 variants · Single & Multi Curves', tier: 'pro', group: 'charts', href: '/docs/components/area-chart-card' },
  { slug: 'gauge-rings-card', title: 'Gauge & Concentric Rings', meta: '6 variants · Rings & Semi-Gauge', tier: 'pro', group: 'charts', href: '/docs/components/gauge-rings-card' },
  { slug: 'heatmap-grid-card', title: 'Heatmap & Calendar Grid', meta: '6 variants · 5-Level Intensity', tier: 'pro', group: 'charts', href: '/docs/components/heatmap-grid-card' },
  { slug: 'sankey-scatter-card', title: 'Sankey & Scatter Charts', meta: '4 variants · Flow & Clusters', tier: 'pro', group: 'charts', href: '/docs/components/sankey-scatter-card' },
  { slug: 'acquisition-funnel-card', title: 'Acquisition Funnel Card', meta: '2 variants · 4-Stage Funnel', tier: 'pro', group: 'charts', href: '/docs/components/acquisition-funnel-card' }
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
  const { density, surface, theme, toggleTheme } = useNftr();
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState<TierFilter>('all');
  const [collapsed, setCollapsed] = React.useState(false);
  const [showStickyControls, setShowStickyControls] = React.useState(false);
  const filterBarRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = filterBarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyControls(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleItems = CATALOG_ITEMS.filter(item => {
    if (filter !== 'all' && item.tier !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
  });

  const coreItems = visibleItems.filter(i => i.group === 'core');
  const moduleItems = visibleItems.filter(i => i.group === 'modules');
  const chartItems = visibleItems.filter(i => i.group === 'charts');

  const renderCard = (item: CatalogItem) => (
    <div key={item.slug} className="group flex flex-col gap-3">
      <DemoStage
        className={cn(
          'flex aspect-[4/3] w-full items-center justify-center rounded-[16px] p-6 transition-all',
          surface === 'soft' && '!bg-[#F4F4F6] dark:!bg-[#1A1A21]',
          surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
          surface === 'glass' && 'rounded-[16px]'
        )}
      >
        <div className="flex w-full items-center justify-center">
              {item.slug === 'button' && <MiniButtonDemo density={density} />}
              {item.slug === 'icon-button' && <MiniIconButtonDemo density={density} />}
              {item.slug === 'toggle' && (
                <div className="flex items-center gap-2.5">
                  <Toggle variant="outline" density={density} defaultPressed>
                    Pinned
                  </Toggle>
                  <Toggle variant="outline" density={density}>
                    Muted
                  </Toggle>
                </div>
              )}
              {item.slug === 'toggle-group' && (
                <ToggleGroup
                  type="single"
                  density={density}
                  defaultValue="weekly"
                  items={[
                    { value: 'daily', label: 'Daily' },
                    { value: 'weekly', label: 'Weekly' },
                    { value: 'monthly', label: 'Monthly' }
                  ]}
                />
              )}
              {item.slug === 'button-group' && (
                <ButtonGroup
                  type="split-primary"
                  density={density}
                  primaryLabel="Deploy"
                  primaryIcon={<SparklesIcon size={14} />}
                />
              )}
              {item.slug === 'pill-badge' && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <PillBadge tone="green">Healthy</PillBadge>
                  <PillBadge tone="purple">@nftr-pro</PillBadge>
                  <PillBadge tone="yellow">84%</PillBadge>
                </div>
              )}
              {item.slug === 'input-field' && (
                <div className="w-full max-w-[250px]">
                  <InputField
                    variant="search"
                    density={density}
                    placeholder="Filter clusters..."
                    leftIcon={<SearchIcon size={14} />}
                    shortcut="⌘K"
                  />
                </div>
              )}
              {item.slug === 'select' && (
                <Select
                  variant="inline-status"
                  showDot
                  density={density}
                  options={[
                    { value: 'healthy', label: 'All Healthy' },
                    { value: 'warn', label: 'Quota 84%' }
                  ]}
                />
              )}
              {item.slug === 'textarea' && (
                <div className="w-full max-w-[240px]">
                  <Textarea size="sm" density={density} placeholder="Incident notes..." />
                </div>
              )}
              {item.slug === 'checkbox' && (
                <div className="flex flex-col gap-2">
                  <Checkbox density={density} defaultChecked label="Auto-scale" />
                  <Checkbox density={density} defaultChecked="indeterminate" label="Partial" />
                </div>
              )}
              {item.slug === 'switch' && (
                <div className="flex flex-col gap-2.5">
                  <Switch density={density} defaultChecked label="Live Stream" />
                </div>
              )}
              {item.slug === 'radio' && (
                <RadioGroup
                  name={`tier-${item.slug}`}
                  density={density}
                  defaultValue="pro"
                  options={[
                    { value: 'free', label: '@nftr Free' },
                    { value: 'pro', label: '@nftr-pro' }
                  ]}
                />
              )}
              {item.slug === 'field' && (
                <div className="w-full max-w-[230px]">
                  <Field label="Endpoint" required density={density}>
                    <InputField density={density} placeholder="https://api..." />
                  </Field>
                </div>
              )}
              {item.slug === 'input-group' && (
                <div className="w-full max-w-[250px]">
                  <InputGroup density={density} prefix="https://" defaultValue="nftr.ui" />
                </div>
              )}
              {item.slug === 'input-otp' && (
                <InputOTP length={4} density={density} defaultValue="482" />
              )}
              {item.slug === 'app-sidebar' && (
                <div className="nftr-surface-elevated flex w-[225px] flex-col gap-1.5 rounded-[10px] border border-[var(--nftr-border-default)] p-2.5 text-[12px]">
                  <div className="flex items-center justify-between rounded-[6px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-2 py-1 text-[11px] text-[var(--nftr-text-muted)]">
                    <span>Quick search...</span>
                    <Kbd tone="outline">⌘K</Kbd>
                  </div>
                  <div className="rounded-[6px] bg-[var(--nftr-sidebar-item-active)] px-2 py-1 font-medium text-[var(--nftr-text-strong)]">
                    Account home
                  </div>
                  <div className="flex items-center justify-between px-2 py-1 text-[var(--nftr-text-secondary)]">
                    <span>Foundation</span>
                    <span>›</span>
                  </div>
                </div>
              )}
              {item.slug === 'sidebar-nav-item' && (
                <div className="w-[210px]">
                  <SidebarNavItem label="Telemetry" icon={<HomeIcon size={15} />} state="active" badge="14" density={density} />
                </div>
              )}
              {item.slug === 'top-rail-switcher' && (
                <TopRailSwitcher
                  density={density}
                  defaultActiveId="home"
                  items={[
                    { id: 'home', label: 'Home', icon: <HomeIcon size={14} /> },
                    { id: 'net', label: 'Edge', icon: <GlobeIcon size={14} /> },
                    { id: 'cfg', label: 'Ops', icon: <SettingsIcon size={14} /> }
                  ]}
                />
              )}
              {item.slug === 'breadcrumb' && (
                <Breadcrumb items={[{ label: 'Docs' }, { label: 'Components' }, { label: 'Tabs' }]} />
              )}
              {item.slug === 'tabs' && (
                <Tabs
                  type="segmented"
                  density={density}
                  defaultValue="weekly"
                  items={[
                    { value: 'daily', label: 'Daily' },
                    { value: 'weekly', label: 'Weekly' },
                    { value: 'monthly', label: 'Monthly' }
                  ]}
                />
              )}
              {item.slug === 'pagination' && (
                <div className="w-full max-w-[260px]">
                  <Pagination defaultPage={2} totalPages={5} density={density} />
                </div>
              )}
              {item.slug === 'card' && (
                <Card variant="elevated" density={density} title="Elevated Soft" footerMeta="Look 2" className="w-[220px]" />
              )}
              {item.slug === 'kpi-card' && (
                <KpiCard layout="compact" density={density} label="P95 Latency" value="38 ms" trend="-11%" className="w-[220px]" />
              )}
              {item.slug === 'alert' && (
                <Alert layout="compact-inline" density={density} tone="warning" title="Quota at 84%" description="4 burst nodes" className="w-[245px]" />
              )}
              {item.slug === 'app-integration-card' && (
                <div className="w-[235px]">
                  <AppIntegrationCard appName="Cloudflare" category="Edge" description="Live traces" status="connected" density={density} />
                </div>
              )}
              {item.slug === 'info-member-tile' && (
                <InfoMemberTile type="member-tile" initials="MY" title="M. Maulana" subtitle="ops@nftr.ui" value="Owner" density={density} className="w-[245px]" />
              )}
              {item.slug === 'accordion' && (
                <div className="w-[245px]">
                  <Accordion density={density} items={[{ id: 'a', question: 'Own the code?', answer: '100% open-code.' }]} />
                </div>
              )}
              {item.slug === 'collapsible' && (
                <div className="w-[235px]">
                  <Collapsible heading="Routing Headers" badge="3" defaultOpen={false} density={density}>
                    <span className="text-[12px]">us-west-2</span>
                  </Collapsible>
                </div>
              )}
              {item.slug === 'empty' && (
                <EmptyState size="compact" title="No streams yet" description="Connect a cluster." className="py-4" />
              )}
              {item.slug === 'onboarding-auth-card' && <MiniOnboardingDemo />}
              {item.slug === 'dialog' && <MiniDialogDemo density={density} />}
              {item.slug === 'drawer' && <MiniDrawerDemo density={density} />}
              {item.slug === 'sheet' && <MiniSheetDemo density={density} />}
              {item.slug === 'toast' && (
                <Toast density={density} tone="positive" title="Tokens synced" message="541 vars exported" className="w-[245px]" />
              )}
              {item.slug === 'popover' && <MiniPopoverDemo density={density} />}
              {item.slug === 'hover-card' && <MiniHoverCardDemo />}
              {item.slug === 'tooltip' && (
                <Tooltip label="Copy CLI" shortcut="⌘C" tone="dark">
                  <span className="cursor-pointer rounded-[7px] bg-[var(--nftr-text-strong)] px-2.5 py-1 text-[12px] font-medium text-[var(--nftr-surface-canvas)]">
                    Hover me ⌘C
                  </span>
                </Tooltip>
              )}
              {item.slug === 'dropdown-menu' && <MiniDropdownDemo density={density} />}
              {item.slug === 'context-menu' && <MiniContextMenuDemo />}
              {item.slug === 'command' && <MiniCommandDemo />}
              {item.slug === 'combobox' && (
                <div className="w-[225px]">
                  <Combobox density={density} defaultValue="us-west" options={[{ value: 'us-west', label: 'US-West (Oregon)' }, { value: 'eu', label: 'EU-Central' }]} />
                </div>
              )}
              {item.slug === 'calendar' && <MiniCalendarDemo />}
              {item.slug === 'date-picker' && <DatePicker density={density} type="range" />}
              {item.slug === 'chat-thread-row' && (
                <div className="w-[245px]">
                  <ChatThreadRow density={density} name="PulseGrid AI" initials="AI" preview="P95 stabilized at 38ms" time="2m" state="unread" />
                </div>
              )}
              {item.slug === 'chat-bubble' && (
                <div className="w-[235px]">
                  <ChatBubble density={density} direction="outgoing" message="Check US-West H100 quota" />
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
                <div className="w-full max-w-[240px]">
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
              {item.slug === 'data-table' && <MiniDataTableDemo />}
              {item.slug === 'progress-meters' && (
                <div className="w-[235px]">
                  <ProgressMeters density={density} type="segmented-ticks" label="API Credits" value={72} tone="brand" />
                </div>
              )}
              {item.slug === 'step-line-chart-card' && <MiniStepLineDemo />}
              {item.slug === 'vertical-bar-chart-card' && <MiniBarDemo />}
              {item.slug === 'combo-bar-line-chart-card' && <MiniComboDemo />}
              {item.slug === 'area-chart-card' && <MiniAreaDemo />}
              {item.slug === 'gauge-rings-card' && <MiniGaugeDemo />}
              {item.slug === 'heatmap-grid-card' && <MiniHeatmapDemo />}
              {item.slug === 'sankey-scatter-card' && <MiniSankeyDemo />}
              {item.slug === 'acquisition-funnel-card' && <MiniFunnelDemo />}
            </div>
      </DemoStage>

      <Link
        href={item.href}
        className="flex items-center justify-between gap-2 px-0.5 transition-colors hover:opacity-80 no-underline"
      >
        <div>
          <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
            {item.title}
          </h3>
          <p className="text-[12px] text-[var(--nftr-text-muted)]">{item.meta}</p>
        </div>
        <span className="text-[12px] font-medium text-[var(--nftr-text-muted)] group-hover:text-[var(--nftr-brand-primary)]">
          {item.tier === 'pro' ? 'Pro →' : '→'}
        </span>
      </Link>
    </div>
  );

  return (
    <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 lg:grid-cols-[auto_1fr]">
      {/* Left Full-Height Sidebar */}
      <div className="hidden lg:block">
        <AppSidebar
          sections={DOCS_SIDEBAR_SECTIONS}
          activeId="/components"
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          searchPlaceholder="Search..."
          className="sticky top-0 h-screen"
          header={
            <Link href="/" className="flex items-center gap-2 text-[var(--nftr-text-strong)] no-underline">
              <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]">
                <ZapIcon size={13} />
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.01em]">NFTR UI</span>
            </Link>
          }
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

      {/* Right Pane: Sticky Adaptive Top Bar + Main Content */}
      <div className="flex min-w-0 flex-col">
        {/* Sticky Top Bar (Right utilities at top; left filter controls dock in when scrolled) */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-[var(--nftr-surface-canvas)]/88 px-6 backdrop-blur-md lg:px-10">
          {/* Left: Docked Filter & Section Controls (visible after scrolling past inline bar) */}
          <div
            className={cn(
              'flex min-w-0 items-center gap-2.5 transition-all duration-200',
              showStickyControls
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-1 opacity-0'
            )}
          >
            <div className="hidden items-center rounded-[8px] bg-[#F4F4F6] p-1 dark:bg-[#1A1A21] sm:inline-flex">
              {(
                [
                  ['all', `All (${CATALOG_ITEMS.length})`],
                  ['free', `Free`],
                  ['pro', `Pro`]
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={cn(
                    'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-all',
                    filter === k
                      ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]'
                      : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                  )}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="hidden xl:block">
              <DemoControls />
            </div>
          </div>

          {/* Right: Always-visible Utility Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <nav aria-label="Quick links" className="hidden items-center gap-4 pr-2 text-[13px] font-medium md:flex">
              <Link href="/docs/installation" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Docs
              </Link>
              <Link href="/icons" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Icons
              </Link>
              <Link href="/blocks" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Blocks
              </Link>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              className="flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-[8px] bg-[#F4F4F6] text-[var(--nftr-text-strong)] transition-colors hover:bg-[var(--nftr-surface-control)] dark:bg-[#1A1A21]"
            >
              <GlobeIcon size={15} />
            </button>

            <Link
              href="/pricing"
              className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] bg-[#F4F4F6] px-3 text-[12.5px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[var(--nftr-surface-control)] dark:bg-[#1A1A21] no-underline"
            >
              <SparklesIcon size={13} className="text-[var(--nftr-brand-primary)]" />
              <span>Get Pro</span>
            </Link>

            <Link href="/docs/installation" className="no-underline">
              <Button variant="primary" size="sm" density="normal">
                Get Started
              </Button>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex min-w-0 flex-col gap-10 px-6 pb-12 pt-4 lg:px-10">
          {/* Hero Headline + Inline Filter Bar */}
          <section className="flex flex-col gap-5">
            <div>
              <h1 className="text-[28px] font-semibold leading-9 tracking-[-0.025em] text-[var(--nftr-text-strong)] sm:text-[32px] sm:leading-10">
                Components
              </h1>
              <p className="mt-1.5 max-w-[640px] text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
                Explore NFTR&apos;s 2-layer architecture: 66 interactive Foundation &amp; Product
                components, 541 tokens, and 57 stroke icons—switch density and surface looks live.
              </p>
            </div>

            {/* Inline Filter + Density/Surface Controls + Section Jump Links (observed for sticky dock) */}
            <div ref={filterBarRef} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <label className="relative flex h-8.5 w-[220px] items-center rounded-[8px] bg-[#F4F4F6] px-2.5 focus-within:shadow-[var(--nftr-effect-macos-focus-ring)] dark:bg-[#1A1A21]">
                  <SearchIcon size={14} className="mr-2 text-[var(--nftr-text-muted)]" />
                  <input
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Filter 62 components..."
                    className="w-full border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
                  />
                </label>

                <div className="inline-flex rounded-[8px] bg-[#F4F4F6] p-1 dark:bg-[#1A1A21]">
                  {(
                    [
                      ['all', `All (${CATALOG_ITEMS.length})`],
                      ['free', `Free (${CATALOG_ITEMS.filter(i => i.tier === 'free').length})`],
                      ['pro', `Pro (${CATALOG_ITEMS.filter(i => i.tier === 'pro').length})`]
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setFilter(k)}
                      className={cn(
                        'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-all',
                        filter === k
                          ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]'
                          : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <DemoControls />

                <nav aria-label="Catalog sections" className="hidden items-center gap-1 text-[12px] xl:flex">
                  {[
                    ['#foundation', 'Foundation'],
                    ['#core', 'Core'],
                    ['#modules', 'Modules'],
                    ['#charts', 'Charts'],
                    ['#templates', 'Templates']
                  ].map(([href, lbl]) => (
                    <a
                      key={href}
                      href={href}
                      className="rounded-[6px] px-2 py-1 font-medium text-[var(--nftr-text-secondary)] transition-colors hover:bg-[#F4F4F6] hover:text-[var(--nftr-text-strong)] dark:hover:bg-[#1A1A21] no-underline"
                    >
                      {lbl}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </section>

        {/* 1. Foundation Bento Box (Blends directly on main canvas) */}
        {!query.trim() && filter !== 'pro' && (
          <section id="foundation" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Foundation
              </h2>
              <span className="text-[12px] text-[var(--nftr-text-muted)]">
                541 Variables · 34 Text Styles · 57 Stroke Icons · 3 Looks
              </span>
            </div>

            <FoundationBento />
          </section>
        )}

        {/* 2. Core Controls, Atoms, Forms & Navigation (2 Columns, 4:3) */}
        {coreItems.length > 0 && (
          <section id="core" className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Core Controls &amp; Forms
              </h2>
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                {coreItems.length} components
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {coreItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 3. Cards, Overlays, Menus & Chat Modules (2 Columns, 4:3) */}
        {moduleItems.length > 0 && (
          <section id="modules" className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Cards, Overlays &amp; Chat
              </h2>
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                {moduleItems.length} components
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {moduleItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 4. Pro Data & Charts (2 Columns, 4:3) */}
        {chartItems.length > 0 && (
          <section id="charts" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Data &amp; Charts
              </h2>
              <span className="text-[12px] text-[var(--nftr-text-muted)]">
                @nftr-pro · {chartItems.length} interactive components
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {chartItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 5. Product Templates Showcase (2 Columns, 4:3) */}
        {!query.trim() && filter !== 'free' && (
          <section id="templates" className="flex flex-col gap-4 pb-8">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Product Templates
              </h2>
              <Link href="/blocks" className="text-[13px] font-medium text-[var(--nftr-brand-primary)] no-underline hover:underline">
                Open live workspace →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {[
                {
                  title: 'PulseGrid · Active Telemetry Overview',
                  desc: '3 KPI cards, 4-horizon Step-Line Chart, Cluster Allocation & live Data Table.',
                  meta: 'Screen 01'
                },
                {
                  title: 'PulseGrid · Timeframe Matrix & Onboarding',
                  desc: 'Multi-horizon comparison grid + zero-state onboarding workspace.',
                  meta: 'Screens 02–03'
                }
              ].map(tpl => (
                <Link
                  key={tpl.title}
                  href="/blocks"
                  className="group flex flex-col gap-3 no-underline"
                >
                  <div className="flex aspect-[4/3] flex-col justify-between rounded-[16px] bg-[#F4F4F6] p-6 transition-colors dark:bg-[#1A1A21]">
                    <div className="flex items-center justify-between text-[12px] font-medium text-[var(--nftr-text-muted)]">
                      <span>{tpl.meta}</span>
                      <span className="font-mono text-[11px]">Relaxed Mode</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-24 rounded-[12px] bg-[var(--nftr-surface-elevated)] p-3.5">
                        <div className="h-2 w-12 rounded bg-[var(--nftr-surface-control)]" />
                        <div className="mt-3 h-4 w-16 rounded bg-[var(--nftr-brand-primary)]/20" />
                      </div>
                      <div className="col-span-2 h-24 rounded-[12px] bg-[var(--nftr-surface-elevated)] p-3.5">
                        <div className="h-2 w-20 rounded bg-[var(--nftr-surface-control)]" />
                        <div className="mt-3 h-4 w-full rounded bg-[var(--nftr-chart-1)]/15" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
                        {tpl.title}
                      </h3>
                      <p className="text-[12px] text-[var(--nftr-text-muted)]">{tpl.desc}</p>
                    </div>
                    <span className="text-[12px] text-[var(--nftr-text-muted)] group-hover:text-[var(--nftr-brand-primary)]">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
        </main>
      </div>
    </div>
  );
}
