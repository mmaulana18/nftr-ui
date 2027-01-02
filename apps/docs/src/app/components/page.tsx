'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  BarChart2Icon,
  BellIcon,
  CalendarIcon,
  ChevronDownIcon,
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
import { DemoStage } from '@/components/demo-stage';
import { DOCS_SIDEBAR_SECTIONS } from '@/components/docs-shell';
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
import { useNftr, type NftrDensity, type NftrSurface } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type PlatformMode = 'desktop' | 'mobile';
type TierFilter = 'all' | 'free' | 'pro';
type SectionFilter = 'all' | 'core' | 'modules' | 'charts' | 'templates';
type CatalogGroup = 'core' | 'modules' | 'charts';

interface CatalogItem {
  slug: string;
  title: string;
  meta: string;
  tier: 'free' | 'pro';
  group: CatalogGroup;
  href: string;
  mobile?: boolean;
}

function FilterDropdown<T extends string>({
  label,
  value,
  options,
  onChange
}: {
  label?: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const activeLabel = options.find(o => o.value === value)?.label ?? value;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[12.5px] font-medium text-[var(--nftr-text-secondary)] transition-colors hover:bg-[#F4F4F6] hover:text-[var(--nftr-text-strong)] dark:hover:bg-[#262630]"
      >
        {label && <span className="text-[var(--nftr-text-muted)]">{label}</span>}
        <span className="text-[var(--nftr-text-strong)]">{activeLabel}</span>
        <ChevronDownIcon size={13} className="text-[var(--nftr-text-muted)]" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 min-w-[150px] rounded-[12px] bg-[var(--nftr-surface-elevated)] p-1 shadow-[var(--nftr-effect-popover)]">
          {options.map(opt => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors',
                  active
                    ? 'bg-[#F4F4F6] text-[var(--nftr-text-strong)] dark:bg-[#262630]'
                    : 'text-[var(--nftr-text-secondary)] hover:bg-[#F4F4F6]/80 hover:text-[var(--nftr-text-strong)] dark:hover:bg-[#262630]/70'
                )}
              >
                <span>{opt.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] transition-colors',
                    active
                      ? 'bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]'
                      : 'border border-[#D4D4D8] bg-transparent dark:border-[#3F3F46]'
                  )}
                >
                  {active && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6.2L4.9 8.6L9.5 3.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DESKTOP_ICON = (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1.75" y="2.5" width="12.5" height="8.5" rx="1.75" stroke="currentColor" strokeWidth="1.35" />
    <path d="M5.5 13.5h5M8 11v2.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
);

const MOBILE_ICON = (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="4.5" y="1.75" width="7" height="12.5" rx="1.75" stroke="currentColor" strokeWidth="1.35" />
    <path d="M7.25 11.75h1.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
);

const CATALOG_ITEMS: CatalogItem[] = [
  // Core Controls, Atoms, Forms & Navigation
  { slug: 'button', title: 'Button', meta: '75 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/button', mobile: true },
  { slug: 'icon-button', title: 'Icon Button', meta: '36 variants · Centered + Badge', tier: 'free', group: 'core', href: '/docs/components/icon-button', mobile: true },
  { slug: 'toggle', title: 'Toggle', meta: '12 variants · Pressed State', tier: 'free', group: 'core', href: '/docs/components/toggle', mobile: true },
  { slug: 'toggle-group', title: 'Toggle Group', meta: '4 variants · Single & Multi', tier: 'free', group: 'core', href: '/docs/components/toggle-group', mobile: true },
  { slug: 'button-group', title: 'Button Group', meta: '4 variants · Actions & Split CTA', tier: 'free', group: 'core', href: '/docs/components/button-group' },
  { slug: 'pill-badge', title: 'Pill Badge', meta: '42 variants · Outline + Status Dot', tier: 'free', group: 'core', href: '/docs/components/pill-badge', mobile: true },
  { slug: 'input-field', title: 'Input Field', meta: '54 variants · Search & Composer', tier: 'free', group: 'core', href: '/docs/components/input-field', mobile: true },
  { slug: 'select', title: 'Select & Filter Pill', meta: '15 variants · Dropdown & Pills', tier: 'free', group: 'core', href: '/docs/components/select' },
  { slug: 'textarea', title: 'Textarea', meta: '21 variants · Counter & Validation', tier: 'free', group: 'core', href: '/docs/components/textarea' },
  { slug: 'checkbox', title: 'Checkbox', meta: '15 variants · Indeterminate Ready', tier: 'free', group: 'core', href: '/docs/components/checkbox', mobile: true },
  { slug: 'switch', title: 'Switch', meta: '18 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/switch', mobile: true },
  { slug: 'radio', title: 'Radio', meta: '36 variants · Standard & Cards', tier: 'free', group: 'core', href: '/docs/components/radio', mobile: true },
  { slug: 'field', title: 'Field', meta: '6 variants · Label + Error Wrapper', tier: 'free', group: 'core', href: '/docs/components/field' },
  { slug: 'input-group', title: 'Input Group', meta: '6 variants · Prefix, Suffix, Action', tier: 'free', group: 'core', href: '/docs/components/input-group' },
  { slug: 'input-otp', title: 'Input OTP', meta: '8 variants · 6-Digit Auto-Advance', tier: 'free', group: 'core', href: '/docs/components/input-otp', mobile: true },
  { slug: 'app-sidebar', title: 'App Sidebar', meta: 'Cloudflare-style · Search & Collapse', tier: 'free', group: 'core', href: '/docs/components/app-sidebar' },
  { slug: 'sidebar-nav-item', title: 'Sidebar Nav Item', meta: '8 variants · Quiet Active & Brand', tier: 'free', group: 'core', href: '/docs/components/sidebar-nav-item' },
  { slug: 'top-rail-switcher', title: 'Top Rail Switcher', meta: '6 variants · Workspace Rail', tier: 'free', group: 'core', href: '/docs/components/top-rail-switcher' },
  { slug: 'breadcrumb', title: 'Breadcrumb', meta: '4 variants · 2 & 3 Level Trail', tier: 'free', group: 'core', href: '/docs/components/breadcrumb' },
  { slug: 'tabs', title: 'Tabs & Segmented', meta: '8 variants · Pill & Underline', tier: 'free', group: 'core', href: '/docs/components/tabs', mobile: true },
  { slug: 'pagination', title: 'Pagination', meta: '4 variants · Smart Ellipsis', tier: 'free', group: 'core', href: '/docs/components/pagination' },
  { slug: 'avatar', title: 'Avatar', meta: '13 variants · 5 Sizes · 4 Tones', tier: 'free', group: 'core', href: '/docs/components/avatar', mobile: true },
  { slug: 'kbd', title: 'Kbd', meta: '3 variants · Subtle, Outline, Dark', tier: 'free', group: 'core', href: '/docs/components/kbd' },
  { slug: 'label', title: 'Label', meta: '4 variants · Required & Optional', tier: 'free', group: 'core', href: '/docs/components/label' },
  { slug: 'separator', title: 'Separator', meta: '3 variants · Hairline & Labeled', tier: 'free', group: 'core', href: '/docs/components/separator' },
  { slug: 'skeleton', title: 'Skeleton', meta: '4 variants · Line, Avatar, Card, Row', tier: 'free', group: 'core', href: '/docs/components/skeleton', mobile: true },
  { slug: 'slider', title: 'Slider', meta: '4 variants · macOS & iOS', tier: 'free', group: 'core', href: '/docs/components/slider', mobile: true },
  { slug: 'spinner', title: 'Spinner', meta: '6 variants · Bound to Icon Stroke', tier: 'free', group: 'core', href: '/docs/components/spinner', mobile: true },
  // Cards, Overlays, Menus & Chat Modules
  { slug: 'card', title: 'Card', meta: '12 variants · Soft, Crisp, Glass', tier: 'free', group: 'modules', href: '/docs/components/card', mobile: true },
  { slug: 'kpi-card', title: 'KPI Card', meta: '12 variants · Sparkline & Executive', tier: 'free', group: 'modules', href: '/docs/components/kpi-card', mobile: true },
  { slug: 'alert', title: 'Alert Banner & Card', meta: '12 variants · Warning & Critical', tier: 'free', group: 'modules', href: '/docs/components/alert', mobile: true },
  { slug: 'app-integration-card', title: 'App Integration Card', meta: '4 variants · Connected & Available', tier: 'free', group: 'modules', href: '/docs/components/app-integration-card' },
  { slug: 'info-member-tile', title: 'Info & Member Tile', meta: '4 variants · Roster & Key-Value', tier: 'free', group: 'modules', href: '/docs/components/info-member-tile', mobile: true },
  { slug: 'accordion', title: 'Accordion & Item', meta: '6 variants · Single & Multi', tier: 'free', group: 'modules', href: '/docs/components/accordion', mobile: true },
  { slug: 'collapsible', title: 'Collapsible', meta: '4 variants · Disclosure Tray', tier: 'free', group: 'modules', href: '/docs/components/collapsible' },
  { slug: 'empty', title: 'Empty State', meta: '4 variants · Onboarding Zero State', tier: 'free', group: 'modules', href: '/docs/components/empty', mobile: true },
  { slug: 'onboarding-auth-card', title: 'Onboarding Auth Card', meta: '8 variants · 4-Step Auth Flow', tier: 'free', group: 'modules', href: '/docs/components/onboarding-auth-card', mobile: true },
  { slug: 'dialog', title: 'Modal & Dialog', meta: '10 variants · Scrim & Glass', tier: 'free', group: 'modules', href: '/docs/components/dialog' },
  { slug: 'drawer', title: 'Drawer', meta: '4 variants · Medium & Large Detent', tier: 'free', group: 'modules', href: '/docs/components/drawer', mobile: true },
  { slug: 'sheet', title: 'Sheet', meta: '4 variants · Left & Right Panel', tier: 'free', group: 'modules', href: '/docs/components/sheet', mobile: true },
  { slug: 'toast', title: 'Toast', meta: '10 variants · 5 Tones incl. Glass', tier: 'free', group: 'modules', href: '/docs/components/toast', mobile: true },
  { slug: 'popover', title: 'Popover', meta: '6 variants · Filter & Glass', tier: 'free', group: 'modules', href: '/docs/components/popover' },
  { slug: 'hover-card', title: 'Hover Card', meta: '4 variants · Profile & Entity', tier: 'free', group: 'modules', href: '/docs/components/hover-card' },
  { slug: 'tooltip', title: 'Tooltip', meta: '8 variants · Dark/Light + Kbd', tier: 'free', group: 'modules', href: '/docs/components/tooltip' },
  { slug: 'dropdown-menu', title: 'Dropdown Menu & Item', meta: '14 variants · Shortcuts & Destructive', tier: 'free', group: 'modules', href: '/docs/components/dropdown-menu' },
  { slug: 'context-menu', title: 'Context Menu', meta: '4 variants · Right-Click Actions', tier: 'free', group: 'modules', href: '/docs/components/context-menu' },
  { slug: 'command', title: 'Command', meta: '4 variants · ⌘K Search Palette', tier: 'free', group: 'modules', href: '/docs/components/command' },
  { slug: 'combobox', title: 'Combobox', meta: '4 variants · Searchable Select', tier: 'free', group: 'modules', href: '/docs/components/combobox' },
  { slug: 'calendar', title: 'Calendar', meta: '4 variants · Single & Range Grid', tier: 'free', group: 'modules', href: '/docs/components/calendar', mobile: true },
  { slug: 'date-picker', title: 'Date Picker', meta: '4 variants · Floating Calendar', tier: 'free', group: 'modules', href: '/docs/components/date-picker', mobile: true },
  { slug: 'chat-thread-row', title: 'Chat Thread Row', meta: '6 variants · Active & Unread', tier: 'free', group: 'modules', href: '/docs/components/chat-thread-row', mobile: true },
  { slug: 'chat-bubble', title: 'Chat Bubble', meta: '4 variants · Incoming & Outgoing', tier: 'free', group: 'modules', href: '/docs/components/chat-bubble', mobile: true },
  // Pro Tables & Charts
  { slug: 'data-table', title: 'Data Table, Toolbar & Row', meta: '12 variants · Filter, Sort & Select', tier: 'pro', group: 'charts', href: '/docs/components/data-table' },
  { slug: 'progress-meters', title: 'Progress & Credit Meters', meta: '6 variants · Linear, Channel & Ticks', tier: 'pro', group: 'charts', href: '/docs/components/progress-meters', mobile: true },
  { slug: 'step-line-chart-card', title: 'Step-Line Chart Card', meta: '8 variants · 4 Horizons · Orthogonal 90°', tier: 'pro', group: 'charts', href: '/docs/components/step-line-chart-card', mobile: true },
  { slug: 'vertical-bar-chart-card', title: 'Vertical Bar Chart Card', meta: '4 variants · Non-Neon Palette', tier: 'pro', group: 'charts', href: '/docs/components/vertical-bar-chart-card', mobile: true },
  { slug: 'combo-bar-line-chart-card', title: 'Combo Bar + Line Chart', meta: '4 variants · Bars + SLA Trend', tier: 'pro', group: 'charts', href: '/docs/components/combo-bar-line-chart-card' },
  { slug: 'area-chart-card', title: 'Area Chart Card', meta: '4 variants · Single & Multi Curves', tier: 'pro', group: 'charts', href: '/docs/components/area-chart-card', mobile: true },
  { slug: 'gauge-rings-card', title: 'Gauge & Concentric Rings', meta: '6 variants · Rings & Semi-Gauge', tier: 'pro', group: 'charts', href: '/docs/components/gauge-rings-card', mobile: true },
  { slug: 'heatmap-grid-card', title: 'Heatmap & Calendar Grid', meta: '6 variants · 5-Level Intensity', tier: 'pro', group: 'charts', href: '/docs/components/heatmap-grid-card' },
  { slug: 'sankey-scatter-card', title: 'Sankey & Scatter Charts', meta: '4 variants · Flow & Clusters', tier: 'pro', group: 'charts', href: '/docs/components/sankey-scatter-card' },
  { slug: 'acquisition-funnel-card', title: 'Acquisition Funnel Card', meta: '2 variants · 4-Stage Funnel', tier: 'pro', group: 'charts', href: '/docs/components/acquisition-funnel-card', mobile: true }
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
  const { density, setDensity, surface, setSurface, theme, toggleTheme } = useNftr();
  const [platform, setPlatform] = React.useState<PlatformMode>('desktop');
  const [section, setSection] = React.useState<SectionFilter>('all');
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState<TierFilter>('all');
  const [collapsed, setCollapsed] = React.useState(true);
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
    if (platform === 'mobile' && !item.mobile) return false;
    if (section !== 'all' && section !== 'templates' && item.group !== section) return false;
    if (section === 'templates') return false;
    if (filter !== 'all' && item.tier !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
  });

  const coreItems = visibleItems.filter(i => i.group === 'core');
  const moduleItems = visibleItems.filter(i => i.group === 'modules');
  const chartItems = visibleItems.filter(i => i.group === 'charts');

  const gridColsClass =
    platform === 'mobile'
      ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid grid-cols-1 gap-5 md:grid-cols-2';

  const renderToolbarControls = (compact?: boolean) => (
    <div className="flex flex-wrap items-center gap-2">
      {/* Desktop / Mobile Segmented Toggle */}
      <div className="inline-flex items-center rounded-[9px] bg-[#F4F4F6] p-1 dark:bg-[#1A1A21]">
        {(
          [
            { id: 'desktop', label: 'Desktop', icon: DESKTOP_ICON },
            { id: 'mobile', label: 'Mobile', icon: MOBILE_ICON }
          ] as { id: PlatformMode; label: string; icon: React.ReactNode }[]
        ).map(mode => {
          const active = platform === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setPlatform(mode.id)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] px-2.5 py-1 text-[12.5px] font-medium transition-all',
                active
                  ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-xs'
                  : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
              )}
            >
              {mode.icon}
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Section Dropdown */}
      <FilterDropdown<SectionFilter>
        label="Section"
        value={section}
        onChange={setSection}
        options={[
          { value: 'all', label: 'All' },
          { value: 'core', label: 'Core' },
          { value: 'modules', label: 'Modules' },
          { value: 'charts', label: 'Data & Charts' },
          { value: 'templates', label: 'Templates' }
        ]}
      />

      {/* Style Dropdown */}
      <FilterDropdown<NftrSurface>
        label="Style"
        value={surface}
        onChange={setSurface}
        options={[
          { value: 'soft', label: 'Soft' },
          { value: 'crisp', label: 'Crisp' },
          { value: 'glass', label: 'Glass' }
        ]}
      />

      {/* Density Dropdown */}
      {!compact && (
        <FilterDropdown<NftrDensity>
          label="Density"
          value={density}
          onChange={setDensity}
          options={[
            { value: 'relaxed', label: 'Relaxed' },
            { value: 'normal', label: 'Normal' },
            { value: 'tight', label: 'Tight' }
          ]}
        />
      )}

      {/* Tier Dropdown */}
      {!compact && (
        <FilterDropdown<TierFilter>
          label="Tier"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: `All (${CATALOG_ITEMS.length})` },
            { value: 'free', label: `Free (${CATALOG_ITEMS.filter(i => i.tier === 'free').length})` },
            { value: 'pro', label: `Pro (${CATALOG_ITEMS.filter(i => i.tier === 'pro').length})` }
          ]}
        />
      )}
    </div>
  );

  const renderCard = (item: CatalogItem) => (
    <DemoStage
      key={item.slug}
      className={cn(
        'group flex flex-col justify-between rounded-[18px] p-1.5 transition-all',
        platform === 'mobile' ? 'aspect-[4/5]' : 'aspect-[4/3]',
        surface === 'soft' && '!bg-[#F4F4F6] border border-transparent hover:!bg-[#ECECF0] hover:!border-[#D4D4DC] dark:!bg-[#18181E] dark:hover:!bg-[#1F1F27] dark:hover:!border-[#343442]',
        surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#F4F4F6] hover:border-[#D4D4D8] dark:bg-[#18181E] dark:hover:border-[#3A3A46]',
        surface === 'glass' && 'rounded-[18px]'
      )}
    >
      {/* Top Preview Stage (sweet tonal separation from bottom info tray) */}
      <div
        className={cn(
          'flex flex-1 items-center justify-center overflow-hidden rounded-[13px] px-4 py-4 transition-colors',
          surface === 'glass'
            ? 'bg-white/75 backdrop-blur-md dark:bg-[#111115]/75'
            : 'bg-[#FFFFFF] dark:bg-[#111115]',
          surface === 'crisp' && 'border border-[var(--nftr-border-default)]'
        )}
      >
        <div
          className={cn(
            'flex w-full items-center justify-center',
            platform === 'mobile' && 'max-w-[240px]'
          )}
        >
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
                <Card
                  variant="elevated"
                  density={density}
                  title="Edge Cluster"
                  description="14 active regions"
                  footerMeta="99.98% uptime"
                  className="w-[235px]"
                />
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
              {item.slug === 'calendar' && (
                <div className="flex items-center justify-center scale-[0.9]">
                  <MiniCalendarDemo />
                </div>
              )}
              {item.slug === 'date-picker' && (
                <div className="flex h-[255px] items-start justify-center pt-1">
                  <div className="origin-top scale-[0.76]">
                    <DatePicker density={density} type="range" />
                  </div>
                </div>
              )}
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
      </div>

      {/* Bottom Info Tray (separated cleanly from top preview stage inside unified card) */}
      <Link
        href={item.href}
        className="flex items-center justify-between gap-3 px-3 pb-2 pt-3 no-underline"
      >
        <div className="min-w-0">
          <h3 className="truncate text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
            {item.title}
          </h3>
          <p className="truncate text-[12px] text-[var(--nftr-text-muted)]">{item.meta}</p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#FFFFFF] text-[12px] font-medium text-[var(--nftr-text-secondary)] transition-colors group-hover:bg-[var(--nftr-brand-primary)] group-hover:text-[var(--nftr-text-inverse)] dark:bg-[#24242E]">
          →
        </span>
      </Link>
    </DemoStage>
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
          {/* Left: Docked Filter & Dropdown Controls (visible after scrolling past inline bar) */}
          <div
            className={cn(
              'flex min-w-0 items-center transition-all duration-200',
              showStickyControls
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-1 opacity-0'
            )}
          >
            {renderToolbarControls(true)}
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
              className="flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-[8px] bg-[#F4F4F6] text-[var(--nftr-text-strong)] transition-colors hover:bg-[#EAEAEF] dark:bg-[#1A1A21] dark:hover:bg-[#262630]"
            >
              <GlobeIcon size={15} />
            </button>

            <Link
              href="/pricing"
              className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] bg-[#F4F4F6] px-3 text-[12.5px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[#EAEAEF] dark:bg-[#1A1A21] dark:hover:bg-[#262630] no-underline"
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
          {/* Simple Hero Headline + Dropdown Filter Bar */}
          <section className="flex flex-col gap-4">
            <h1 className="max-w-[540px] text-[26px] font-semibold leading-[32px] tracking-[-0.025em] text-[var(--nftr-text-strong)] sm:text-[30px] sm:leading-[36px]">
              Agent-ready UI for NFTR —
              <br />
              one file each, zero lock-in.
            </h1>

            {/* Inline Controls Bar (observed for sticky dock) */}
            <div ref={filterBarRef} className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {renderToolbarControls(false)}

              <label className="relative flex h-8 w-[200px] items-center rounded-[8px] bg-[#F4F4F6] px-2.5 focus-within:shadow-[var(--nftr-effect-macos-focus-ring)] dark:bg-[#1A1A21]">
                <SearchIcon size={13} className="mr-2 text-[var(--nftr-text-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search components..."
                  className="w-full border-0 bg-transparent text-[12.5px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
                />
              </label>
            </div>
          </section>

        {/* 1. Core Controls, Atoms, Forms & Navigation */}
        {coreItems.length > 0 && (
          <section id="core" className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                Core Controls &amp; Forms
              </h2>
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                {coreItems.length} components
              </span>
            </div>
            <div className={gridColsClass}>
              {coreItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 2. Cards, Overlays, Menus & Chat Modules */}
        {moduleItems.length > 0 && (
          <section id="modules" className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                Cards, Overlays &amp; Chat
              </h2>
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                {moduleItems.length} components
              </span>
            </div>
            <div className={gridColsClass}>
              {moduleItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 3. Pro Data & Charts */}
        {chartItems.length > 0 && (
          <section id="charts" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                Data &amp; Charts
              </h2>
              <span className="text-[12px] text-[var(--nftr-text-muted)]">
                {chartItems.length} interactive components
              </span>
            </div>
            <div className={gridColsClass}>
              {chartItems.map(renderCard)}
            </div>
          </section>
        )}

        {/* 4. Product Templates Showcase */}
        {!query.trim() && filter !== 'free' && (section === 'all' || section === 'templates') && (
          <section id="templates" className="flex flex-col gap-4 pb-8">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                Product Templates
              </h2>
              <Link href="/blocks" className="text-[13px] font-medium text-[var(--nftr-brand-primary)] no-underline hover:underline">
                Open live workspace →
              </Link>
            </div>

            <div className={gridColsClass}>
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
                  className={cn(
                    'group flex flex-col justify-between rounded-[18px] bg-[#F4F4F6] p-1.5 transition-colors dark:bg-[#1A1A21] no-underline',
                    platform === 'mobile' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                  )}
                >
                  <div className="flex flex-1 flex-col justify-between rounded-[13px] bg-[#FFFFFF] p-5 dark:bg-[#121216]">
                    <div className="flex items-center justify-between text-[12px] font-medium text-[var(--nftr-text-muted)]">
                      <span>{tpl.meta}</span>
                      <span className="font-mono text-[11px]">{platform === 'mobile' ? 'Mobile' : 'Desktop'}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-24 rounded-[12px] bg-[#F4F4F6] p-3.5 dark:bg-[#1A1A21]">
                        <div className="h-2 w-12 rounded bg-[var(--nftr-surface-control)]" />
                        <div className="mt-3 h-4 w-16 rounded bg-[var(--nftr-brand-primary)]/15" />
                      </div>
                      <div className="col-span-2 h-24 rounded-[12px] bg-[#F4F4F6] p-3.5 dark:bg-[#1A1A21]">
                        <div className="h-2 w-20 rounded bg-[var(--nftr-surface-control)]" />
                        <div className="mt-3 h-4 w-full rounded bg-[var(--nftr-chart-1)]/20" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
                        {tpl.title}
                      </h3>
                      <p className="truncate text-[12px] text-[var(--nftr-text-muted)]">{tpl.desc}</p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#FFFFFF] text-[12px] text-[var(--nftr-text-secondary)] group-hover:text-[var(--nftr-brand-primary)] dark:bg-[#22222B]">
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
