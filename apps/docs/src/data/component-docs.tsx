'use client';

import * as React from 'react';
import {
  BellIcon,
  CalendarIcon,
  CopyIcon,
  CpuIcon,
  DownloadIcon,
  Edit2Icon,
  FilterIcon,
  GlobeIcon,
  HomeIcon,
  MessageSquareIcon,
  PinIcon,
  PlugIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  ServerIcon,
  SettingsIcon,
  SparklesIcon,
  UsersIcon,
  WebhookIcon,
  ZapIcon
} from '@nftr/icons';
import {
  Accordion,
  AcquisitionFunnelCard,
  Alert,
  AppIntegrationCard,
  AppSidebar,
  AreaChartCard,
  Avatar,
  Breadcrumb,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  ChatBubble,
  ChatThreadRow,
  Checkbox,
  Collapsible,
  ComboBarLineChartCard,
  Combobox,
  Command,
  ContextMenu,
  DataTable,
  DatePicker,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  Field,
  GaugeRingsCard,
  HeatmapGridCard,
  HoverCard,
  IconButton,
  InfoMemberTile,
  InputField,
  InputGroup,
  InputOTP,
  Kbd,
  KpiCard,
  Label,
  OnboardingAuthCard,
  Pagination,
  PillBadge,
  Popover,
  ProgressMeters,
  RadioGroup,
  SankeyScatterCard,
  Select,
  Separator,
  Sheet,
  SidebarNavItem,
  Skeleton,
  Slider,
  Spinner,
  StepLineChartCard,
  Switch,
  Tabs,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  TopRailSwitcher,
  VerticalBarChartCard
} from '@/components/nftr';
import type { NftrDensity } from '@/components/nftr-provider';

export interface ComponentDocSpec {
  slug: string;
  title: string;
  category:
    | 'Pure Atoms'
    | 'Core Controls'
    | 'Forms'
    | 'Navigation'
    | 'Cards & Content'
    | 'Overlays & Feedback'
    | 'Menus, Pickers & Chat'
    | 'Pro Tables & Charts';
  variantsLabel: string;
  description: string;
  tier: 'free' | 'pro';
  installCmd: string;
  codeSnippet: string;
  tokensSummary: string;
  aiPrompt: string;
  props: [string, string, string, string][];
  renderPreview: (density: NftrDensity) => React.ReactNode;
}

function InteractiveButtonDemo({ density }: { density: NftrDensity }) {
  const [lastAction, setLastAction] = React.useState<string | null>(null);
  const [count, setCount] = React.useState(0);

  const fire = (label: string) => {
    setCount(c => c + 1);
    setLastAction(label);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <Button variant="primary" size="md" density={density} onClick={() => fire('Cluster deployed')}>
          <SparklesIcon size={16} />
          Deploy Cluster
        </Button>
        <Button variant="secondary" size="md" density={density} onClick={() => fire('Endpoint added')}>
          <PlusIcon size={16} />
          Add Endpoint
        </Button>
        <Button variant="subtle" size="md" density={density} onClick={() => fire('Subtle action triggered')}>
          Subtle Action
        </Button>
        <Button variant="ghost" size="md" density={density} onClick={() => fire('Ghost clicked')}>
          Ghost
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <Button variant="primary" size="sm" density={density} onClick={() => fire('Small primary clicked')}>
          Small
        </Button>
        <Button variant="primary" size="md" density={density} forceFocus onClick={() => fire('Focused button clicked')}>
          Focused
        </Button>
        <Button variant="primary" size="lg" density={density} onClick={() => fire('Large tactile clicked')}>
          Large Tactile
        </Button>
        <Button variant="primary" size="md" density={density} disabled>
          Disabled
        </Button>
      </div>
      <p className="text-[12px] text-[var(--nftr-text-muted)]">
        {lastAction ? `${lastAction} · ${count} click${count > 1 ? 's' : ''}` : 'Click any button to test tactile press feedback'}
      </p>
    </div>
  );
}

function InteractiveIconButtonDemo({ density }: { density: NftrDensity }) {
  const [hasNotif, setHasNotif] = React.useState(true);
  const [status, setStatus] = React.useState('Click any icon button to test interaction');

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <IconButton
          variant="outline"
          size="md"
          density={density}
          showBadge={hasNotif}
          aria-label="Notifications"
          onClick={() => {
            setHasNotif(v => !v);
            setStatus(hasNotif ? 'Notifications marked read' : 'Unread badge restored');
          }}
        >
          <BellIcon size={16} />
        </IconButton>
        <IconButton
          variant="primary"
          size="md"
          density={density}
          aria-label="Generate"
          onClick={() => setStatus('AI generation triggered')}
        >
          <SparklesIcon size={16} />
        </IconButton>
        <IconButton
          variant="primary"
          size="md"
          density={density}
          forceFocus
          aria-label="Focused"
          onClick={() => setStatus('Primary focus ring button clicked')}
        >
          <ZapIcon size={16} />
        </IconButton>
        <IconButton
          variant="ghost"
          size="md"
          density={density}
          aria-label="Settings"
          onClick={() => setStatus('Opened settings panel')}
        >
          <SettingsIcon size={16} />
        </IconButton>
        <IconButton
          variant="outline"
          size="sm"
          density={density}
          aria-label="Globe"
          onClick={() => setStatus('Switched edge region')}
        >
          <GlobeIcon size={15} />
        </IconButton>
        <IconButton
          variant="outline"
          size="lg"
          density={density}
          aria-label="Copy"
          onClick={() => setStatus('Copied snippet to clipboard')}
        >
          <CopyIcon size={18} />
        </IconButton>
      </div>
      <span className="text-[12px] text-[var(--nftr-text-muted)]">{status}</span>
    </div>
  );
}

function InteractiveSidebarDemo({ density }: { density: NftrDensity }) {
  const [activeId, setActiveId] = React.useState('overview');
  const [useBrand, setUseBrand] = React.useState(false);

  const items = [
    { id: 'overview', label: 'Telemetry Overview', icon: <HomeIcon size={16} />, badge: '14' },
    { id: 'clusters', label: 'Live Clusters', icon: <GlobeIcon size={16} /> },
    { id: 'keys', label: 'API Keys', icon: <SettingsIcon size={16} />, badge: '4' },
    { id: 'upgrade', label: 'Pro Registry', icon: <SparklesIcon size={16} /> }
  ];

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3">
      <div className="flex w-full flex-col gap-1.5 rounded-[12px] border border-[var(--nftr-sidebar-border)] bg-[var(--nftr-sidebar-bg)] p-3">
        {items.map(it => (
          <SidebarNavItem
            key={it.id}
            density={density}
            label={it.label}
            icon={it.icon}
            badge={it.badge}
            state={activeId === it.id ? (useBrand ? 'active-brand' : 'active') : 'default'}
            onClick={() => setActiveId(it.id)}
          />
        ))}
      </div>
      <div className="flex justify-center">
        <Switch
          density="tight"
          label="Active Brand Purple style"
          checked={useBrand}
          onCheckedChange={setUseBrand}
        />
      </div>
    </div>
  );
}

function InteractiveAlertDemo({ density }: { density: NftrDensity }) {
  const [showCritical, setShowCritical] = React.useState(true);
  const [showWarning, setShowWarning] = React.useState(true);

  return (
    <div className="flex w-full max-w-[560px] flex-col gap-3.5">
      {showCritical && (
        <div className="relative">
          <Alert
            density={density}
            layout="inline-banner"
            tone="critical"
            title="Payment failed for INV-2080"
            description="Could not charge $490.00 to card ending in 4242."
            date="2m ago"
          />
          <button
            type="button"
            onClick={() => setShowCritical(false)}
            className="absolute top-2.5 right-3 cursor-pointer text-[11px] font-medium text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]"
          >
            Dismiss
          </button>
        </div>
      )}
      {showWarning && (
        <div className="relative">
          <Alert
            density={density}
            layout="alert-card"
            tone="warning"
            title="US-West H100 Quota at 84%"
            description="Auto-scaling policy will provision 4 burst nodes when utilization passes 90%."
            date="Live"
          />
          <button
            type="button"
            onClick={() => setShowWarning(false)}
            className="absolute top-3 right-3 cursor-pointer text-[11px] font-medium text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]"
          >
            Dismiss
          </button>
        </div>
      )}
      {(!showCritical || !showWarning) && (
        <div className="flex justify-center">
          <Button
            variant="secondary"
            size="sm"
            density={density}
            onClick={() => {
              setShowCritical(true);
              setShowWarning(true);
            }}
          >
            Restore dismissed alerts
          </Button>
        </div>
      )}
    </div>
  );
}

function InteractiveChatThreadDemo({ density }: { density: NftrDensity }) {
  const [activeId, setActiveId] = React.useState('copilot');
  const [readIds, setReadIds] = React.useState<string[]>(['copilot', 'ops']);

  const threads = [
    { id: 'copilot', name: 'PulseGrid Copilot', initials: 'AI', preview: 'P95 latency stabilized at 38ms across 14 regions.', time: '2m' },
    { id: 'alerts', name: 'Infra Alerts', initials: 'IA', preview: 'US-West H100 quota crossed 84% threshold.', time: '14m' },
    { id: 'ops', name: 'Design Ops', initials: 'DO', preview: '541 tokens exported cleanly to nftr-tokens.css.', time: '1h' }
  ];

  return (
    <div className="flex w-full max-w-[340px] flex-col gap-1 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-2">
      {threads.map(t => (
        <ChatThreadRow
          key={t.id}
          density={density}
          name={t.name}
          initials={t.initials}
          preview={t.preview}
          time={t.time}
          state={activeId === t.id ? 'active' : readIds.includes(t.id) ? 'default' : 'unread'}
          onClick={() => {
            setActiveId(t.id);
            if (!readIds.includes(t.id)) setReadIds(prev => [...prev, t.id]);
          }}
        />
      ))}
    </div>
  );
}

function InteractiveChatBubbleDemo({ density }: { density: NftrDensity }) {
  const [draft, setDraft] = React.useState('');
  const [messages, setMessages] = React.useState<
    { id: number; direction: 'incoming' | 'outgoing'; sender: string; time: string; message: string }[]
  >([
    {
      id: 1,
      direction: 'outgoing',
      sender: 'You',
      time: '14:02',
      message: 'Summarize inference spend for this week and flag any cluster over 80% quota.'
    },
    {
      id: 2,
      direction: 'incoming',
      sender: 'PulseGrid Copilot',
      time: '14:02',
      message: 'Weekly spend is $12,480 (+9.4%). Only US-West H100 is above threshold at 84%; 4 burst nodes are queued.'
    }
  ]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setMessages(prev => [
      ...prev,
      { id: Date.now(), direction: 'outgoing', sender: 'You', time, message: text },
      {
        id: Date.now() + 1,
        direction: 'incoming',
        sender: 'PulseGrid Copilot',
        time,
        message: `Got it — checked live telemetry for "${text}". All 14 regions remain within SLA.`
      }
    ]);
    setDraft('');
  };

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3">
      <div className="flex max-h-[260px] flex-col gap-3 overflow-y-auto pr-1">
        {messages.map(m => (
          <ChatBubble
            key={m.id}
            density={density}
            direction={m.direction}
            sender={m.sender}
            time={m.time}
            message={m.message}
          />
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-[var(--nftr-border-subtle)] pt-3">
        <InputField
          density={density}
          placeholder="Send a test message..."
          value={draft}
          onChange={e => setDraft(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary" size="md" density={density}>
          <SendIcon size={14} />
          Send
        </Button>
      </form>
    </div>
  );
}

function InteractiveProgressDemo({ density }: { density: NftrDensity }) {
  const [val, setVal] = React.useState(74);

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-5">
      <Slider label="Adjust live meter value" value={val} min={0} max={100} onValueChange={setVal} />
      <ProgressMeters
        density={density}
        type="linear-progress"
        label="H100 Inference Pool"
        value={val}
        tone={val >= 85 ? 'warning' : 'positive'}
      />
      <ProgressMeters
        density={density}
        type="channel-bar"
        label="Cloudflare Edge"
        icon={<GlobeIcon size={15} />}
        value={Math.max(0, val - 18)}
        tone="brand"
      />
      <ProgressMeters
        density={density}
        type="segmented-ticks"
        label="Monthly Token Credits"
        value={val}
        tone="brand"
      />
    </div>
  );
}

function InteractiveSwitchPanel({ density }: { density: NftrDensity }) {
  const [liveStream, setLiveStream] = React.useState(true);
  const [rateLimiter, setRateLimiter] = React.useState(false);
  const [pushAlerts, setPushAlerts] = React.useState(true);
  const [digest, setDigest] = React.useState(false);

  const rows = [
    {
      title: 'Live Telemetry Stream',
      desc: 'Stream P95 latency & token spend in real time.',
      checked: liveStream,
      onChange: setLiveStream,
      platform: 'macos' as const
    },
    {
      title: 'Strict Rate Limiter',
      desc: 'Automatically throttle bursts above 90% quota.',
      checked: rateLimiter,
      onChange: setRateLimiter,
      platform: 'macos' as const
    },
    {
      title: 'Mobile Push Alerts (iOS)',
      desc: 'Notify on-call engineers when a region degrades.',
      checked: pushAlerts,
      onChange: setPushAlerts,
      platform: 'ios' as const
    },
    {
      title: 'Weekly Usage Digest',
      desc: 'Send Monday summary to workspace owners.',
      checked: digest,
      onChange: setDigest,
      platform: 'macos' as const
    }
  ];

  return (
    <div className="nftr-demo-surface-target flex w-full max-w-[440px] flex-col gap-4 rounded-[16px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-5 shadow-[var(--nftr-effect-card-elevated-soft)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
            Telemetry &amp; Alert Preferences
          </h3>
          <p className="text-[12px] text-[var(--nftr-text-muted)]">
            Changes apply immediately across 14 active regions.
          </p>
        </div>
        <PillBadge tone={liveStream ? 'green' : 'neutral'} showDot>
          {liveStream ? 'Live' : 'Paused'}
        </PillBadge>
      </div>

      <div className="flex flex-col divide-y divide-[rgba(15,15,20,0.06)] dark:divide-[rgba(255,255,255,0.07)]">
        {rows.map(r => (
          <div key={r.title} className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
            <div className="flex flex-col gap-0.5">
              <span className="text-[13px] font-medium text-[var(--nftr-text-strong)]">
                {r.title}
              </span>
              <span className="text-[12px] text-[var(--nftr-text-secondary)]">{r.desc}</span>
            </div>
            <Switch
              density={density}
              platform={r.platform}
              checked={r.checked}
              onCheckedChange={r.onChange}
              aria-label={r.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function InteractiveCheckboxPanel({ density }: { density: NftrDensity }) {
  const [checks, setChecks] = React.useState({
    usWest: true,
    euCentral: true,
    apEast: false,
    attachCsv: true
  });

  const selectedCount = [checks.usWest, checks.euCentral, checks.apEast].filter(Boolean).length;
  const parentState: boolean | 'indeterminate' =
    selectedCount === 3 ? true : selectedCount === 0 ? false : 'indeterminate';

  const toggleAll = (next: boolean) => {
    setChecks(prev => ({ ...prev, usWest: next, euCentral: next, apEast: next }));
  };

  return (
    <div className="nftr-demo-surface-target flex w-full max-w-[420px] flex-col gap-4 rounded-[16px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-5 shadow-[var(--nftr-effect-card-elevated-soft)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
            Rollout Target Clusters
          </h3>
          <p className="text-[12px] text-[var(--nftr-text-muted)]">
            {selectedCount} of 3 regions selected for v1.0.2
          </p>
        </div>
        <PillBadge tone="purple" showDot>
          {selectedCount}/3 Active
        </PillBadge>
      </div>

      <div className="flex flex-col gap-2.5">
        <Checkbox
          density={density}
          checked={parentState}
          onCheckedChange={toggleAll}
          label="All production GPU clusters"
        />
        <div className="ml-6 flex flex-col gap-2 border-l border-[rgba(15,15,20,0.08)] pl-3 dark:border-[rgba(255,255,255,0.1)]">
          <Checkbox
            density={density}
            checked={checks.usWest}
            onCheckedChange={v => setChecks(p => ({ ...p, usWest: v }))}
            label="us-west-h100-prod"
          />
          <Checkbox
            density={density}
            checked={checks.euCentral}
            onCheckedChange={v => setChecks(p => ({ ...p, euCentral: v }))}
            label="eu-central-l40s-batch"
          />
          <Checkbox
            density={density}
            checked={checks.apEast}
            onCheckedChange={v => setChecks(p => ({ ...p, apEast: v }))}
            label="ap-east-edge-rerank"
          />
        </div>
        <div className="mt-1 border-t border-[rgba(15,15,20,0.06)] pt-2.5 dark:border-[rgba(255,255,255,0.07)]">
          <Checkbox
            density={density}
            checked={checks.attachCsv}
            onCheckedChange={v => setChecks(p => ({ ...p, attachCsv: v }))}
            label="Attach pre-flight latency CSV"
          />
        </div>
      </div>
    </div>
  );
}

export const COMPONENT_DOCS: ComponentDocSpec[] = [
  {
    slug: 'button',
    title: 'Button',
    category: 'Core Controls',
    variantsLabel: '75 variants · macOS & iOS',
    description:
      'Tactile action triggers calibrated for Tight, Normal, and Relaxed densities with double-ring WCAG focus and 1.25px stroke icons.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/button',
    codeSnippet: `import { Button } from '@/components/nftr/button';
import { SparklesIcon } from '@nftr/icons';

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" density="relaxed">
        <SparklesIcon size={16} />
        Deploy Cluster
      </Button>
      <Button variant="secondary" density="relaxed">
        Add Endpoint
      </Button>
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-effect-button-primary-tactile: inset 0 1px 1px white/22, ...
--nftr-effect-button-primary-focus: 0 0 0 2px #FFFFFF, 0 0 0 4px #7C39ED
--nftr-control-padding-x (relaxed): 20px
--nftr-icon-stroke (relaxed): 1.25`,
    aiPrompt:
      'Install and use the NFTR UI Button (@nftr/button) with density="relaxed", tactile shadows, WCAG double-ring focus, and 1.25px stroke icons from @nftr/icons.',
    props: [
      ['variant', '"primary" | "secondary" | "subtle" | "ghost" | "destructive"', '"primary"', 'Visual style with calibrated tactile depth tokens'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Controls horizontal padding & icon stroke thickness'],
      ['size', '"sm" | "md" | "lg"', '"md"', 'Height scale aligned to Apple HIG 4px grid'],
      ['disabled', 'boolean', 'false', 'Disables interaction and softens visual contrast']
    ],
    renderPreview: density => <InteractiveButtonDemo density={density} />
  },
  {
    slug: 'pill-badge',
    title: 'Pill Badge',
    category: 'Core Controls',
    variantsLabel: '42 variants · Outline + Status Dot',
    description:
      'Default outline status badge with semantic indicator dots across 6 tones and multi-density horizontal padding.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/pill-badge',
    codeSnippet: `import { PillBadge } from '@/components/nftr/pill-badge';

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <PillBadge tone="green" showDot>Healthy</PillBadge>
      <PillBadge tone="purple" showDot>@nftr-pro</PillBadge>
      <PillBadge tone="yellow" showDot>84% Quota</PillBadge>
    </div>
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-surface-elevated: #FFFFFF
--nftr-status-positive: #20C933
--nftr-brand-primary: #7C39ED`,
    aiPrompt:
      'Use @nftr/pill-badge with shape="outline" and showDot={true} by default to match NFTR v3.3 visual calibration.',
    props: [
      ['tone', '"neutral" | "purple" | "green" | "blue" | "yellow" | "red"', '"neutral"', 'Semantic status dot color'],
      ['shape', '"outline" | "pill" | "rounded"', '"outline"', 'Default NFTR v3.3 badge surface style'],
      ['density', '"normal" | "relaxed"', '"relaxed"', 'Horizontal padding rhythm'],
      ['showDot', 'boolean', 'true', 'Toggles the 6px status indicator dot']
    ],
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <PillBadge tone="green" density={density === 'tight' ? 'normal' : density}>Healthy</PillBadge>
        <PillBadge tone="purple" density={density === 'tight' ? 'normal' : density}>v0.1 Beta</PillBadge>
        <PillBadge tone="blue" density={density === 'tight' ? 'normal' : density}>Syncing</PillBadge>
        <PillBadge tone="yellow" density={density === 'tight' ? 'normal' : density}>Quota 84%</PillBadge>
        <PillBadge tone="red" density={density === 'tight' ? 'normal' : density}>Degraded</PillBadge>
        <PillBadge tone="neutral" showDot={false} density={density === 'tight' ? 'normal' : density}>58/65 Masters</PillBadge>
      </div>
    )
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    category: 'Pure Atoms',
    variantsLabel: '13 variants · 5 Sizes · 4 Tones',
    description:
      'Circular identity badge supporting initials or imagery, 5 calibrated sizes (xs–xl), semantic pastel tones, online presence dot, and add badge.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/avatar',
    codeSnippet: `import { Avatar } from '@/components/nftr/avatar';

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm" tone="neutral" initials="MY" />
      <Avatar size="md" tone="purple" initials="NF" showOnlineDot />
      <Avatar size="lg" tone="blue" initials="PG" showAddBadge />
    </div>
  );
}`,
    tokensSummary: `--nftr-border-avatar: #EEEEEE
--nftr-status-positive: #20C933
--nftr-primitives-color-purple-light-2: #EDE3FE`,
    aiPrompt: 'Use @nftr/avatar for user identity circles with NFTR pastel tones and semantic online dot.',
    props: [
      ['size', '"xs" | "sm" | "md" | "lg" | "xl"', '"md"', 'Diameter scale: 24, 32, 40, 48, or 64px'],
      ['tone', '"neutral" | "purple" | "blue" | "green"', '"neutral"', 'Token-bound background & ink tone for initials'],
      ['initials', 'string', '"NF"', 'Fallback 2-letter text when src is omitted'],
      ['showOnlineDot', 'boolean', 'false', 'Displays bottom-right green presence indicator'],
      ['showAddBadge', 'boolean', 'false', 'Displays bottom-right purple add trigger']
    ],
    renderPreview: () => (
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Avatar size="xs" tone="neutral" initials="A" />
        <Avatar size="sm" tone="green" initials="JD" />
        <Avatar size="md" tone="purple" initials="NF" showOnlineDot />
        <Avatar size="lg" tone="blue" initials="PG" showAddBadge />
        <Avatar size="xl" tone="neutral" initials="MY" showOnlineDot />
      </div>
    )
  },
  {
    slug: 'kbd',
    title: 'Kbd',
    category: 'Pure Atoms',
    variantsLabel: '3 variants · Subtle, Outline, Dark',
    description:
      'Crisp monospace keyboard shortcut cap aligned to 20px height with 4px corner radius for command menus and search bars.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/kbd',
    codeSnippet: `import { Kbd } from '@/components/nftr/kbd';

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Kbd tone="outline">⌘</Kbd>
      <Kbd tone="outline">K</Kbd>
      <Kbd tone="subtle">⇧P</Kbd>
      <Kbd tone="dark">ESC</Kbd>
    </div>
  );
}`,
    tokensSummary: `--nftr-font-mono: "JetBrains Mono", "SF Mono"
--nftr-border-default: #E5E5E5
--nftr-effect-shadow-xs: 0 1px 2px rgba(15,23,42,0.04)`,
    aiPrompt: 'Use @nftr/kbd for keyboard shortcut hints inside inputs, tooltips, and command palettes.',
    props: [
      ['tone', '"subtle" | "outline" | "dark"', '"outline"', 'Surface contrast level for light or inverted bars']
    ],
    renderPreview: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-1.5">
          <Kbd tone="outline">⌘</Kbd>
          <Kbd tone="outline">K</Kbd>
        </div>
        <div className="flex items-center gap-1.5">
          <Kbd tone="subtle">⇧</Kbd>
          <Kbd tone="subtle">⌘</Kbd>
          <Kbd tone="subtle">P</Kbd>
        </div>
        <Kbd tone="dark">ESC</Kbd>
      </div>
    )
  },
  {
    slug: 'label',
    title: 'Label',
    category: 'Pure Atoms',
    variantsLabel: '4 variants · Default, Required, Optional, Disabled',
    description:
      'Accessible form label supporting required indicator, muted optional suffix, and disabled contrast states.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/label',
    codeSnippet: `import { Label } from '@/components/nftr/label';

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Label state="default">Workspace Name</Label>
      <Label state="required">API Key</Label>
      <Label state="optional">Webhook URL</Label>
      <Label state="disabled">Region Lock</Label>
    </div>
  );
}`,
    tokensSummary: `--nftr-text-strong: #0F0F0F
--nftr-text-muted: #898989
--nftr-status-critical: #EF3061`,
    aiPrompt: 'Use @nftr/label with state="required" or state="optional" above NFTR form inputs.',
    props: [
      ['state', '"default" | "required" | "optional" | "disabled"', '"default"', 'Visual indicator and disabled accessibility state'],
      ['htmlFor', 'string', '—', 'Links the label to its corresponding form control ID']
    ],
    renderPreview: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Label state="default">Workspace Name</Label>
        <Label state="required">API Key</Label>
        <Label state="optional">Webhook URL</Label>
        <Label state="disabled">Region Lock</Label>
      </div>
    )
  },
  {
    slug: 'separator',
    title: 'Separator',
    category: 'Pure Atoms',
    variantsLabel: '3 variants · Horizontal, Vertical, With Label',
    description:
      'Soft 1px hairline divider bound to --nftr-border-default for separating sections, toolbars, and OAuth blocks.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/separator',
    codeSnippet: `import { Separator } from '@/components/nftr/separator';

export function Example() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <Separator orientation="horizontal" />
      <Separator orientation="with-label" label="OR CONTINUE WITH" />
    </div>
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-text-muted: #898989`,
    aiPrompt: 'Use @nftr/separator with orientation="horizontal", "vertical", or "with-label".',
    props: [
      ['orientation', '"horizontal" | "vertical" | "with-label"', '"horizontal"', 'Divider axis or labeled split'],
      ['label', 'string', '"OR"', 'Centered caption shown when orientation="with-label"']
    ],
    renderPreview: () => (
      <div className="flex w-full max-w-[360px] flex-col gap-5">
        <Separator orientation="horizontal" />
        <Separator orientation="with-label" label="OR CONTINUE WITH" />
        <div className="flex items-center justify-center gap-4 text-[13px] text-[var(--nftr-text-secondary)]">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Components</span>
          <Separator orientation="vertical" />
          <span>Icons</span>
        </div>
      </div>
    )
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    category: 'Pure Atoms',
    variantsLabel: '4 variants · Line, Avatar, Card, Table Row',
    description:
      'Calm pulse loading placeholders honoring prefers-reduced-motion across line, avatar, card, and table-row presets.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/skeleton',
    codeSnippet: `import { Skeleton } from '@/components/nftr/skeleton';

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton shape="card" />
      <Skeleton shape="table-row" />
    </div>
  );
}`,
    tokensSummary: `--nftr-surface-control: #F2F2F2
--nftr-border-subtle: #F0F0F0`,
    aiPrompt: 'Use @nftr/skeleton with shape="line" | "avatar" | "card" | "table-row" for async loading states.',
    props: [
      ['shape', '"line" | "avatar" | "card" | "table-row"', '"line"', 'Pre-calibrated NFTR placeholder geometry']
    ],
    renderPreview: () => (
      <div className="flex w-full max-w-[420px] flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <Skeleton shape="avatar" />
          <div className="flex flex-col gap-2">
            <Skeleton shape="line" className="w-44" />
            <Skeleton shape="line" className="h-3 w-28" />
          </div>
        </div>
        <Skeleton shape="card" />
      </div>
    )
  },
  {
    slug: 'slider',
    title: 'Slider',
    category: 'Pure Atoms',
    variantsLabel: '4 variants · macOS & iOS',
    description:
      'Interactive range slider calibrated to Apple HIG macOS (16px thumb) and iOS (24px thumb) ergonomics with live readout.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/slider',
    codeSnippet: `import { Slider } from '@/components/nftr/slider';

export function Example() {
  return (
    <Slider
      label="Burst GPU Threshold"
      defaultValue={78}
      unit="%"
      platform="macos"
    />
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-surface-control: #F2F2F2
--nftr-effect-button-secondary-tactile`,
    aiPrompt: 'Use @nftr/slider with label, unit, and platform="macos" or "ios" for numeric thresholds.',
    props: [
      ['label', 'string', '—', 'Optional header label displayed opposite the live value'],
      ['defaultValue', 'number', '64', 'Initial uncontrolled numeric value'],
      ['min / max', 'number', '0 / 100', 'Lower and upper range bounds'],
      ['platform', '"macos" | "ios"', '"macos"', 'Adjusts thumb diameter (16px macOS vs 24px iOS)'],
      ['unit', 'string', '"%"', 'Suffix appended to the readout value']
    ],
    renderPreview: () => (
      <div className="flex w-full max-w-[340px] flex-col gap-6">
        <Slider label="Burst GPU Threshold (macOS)" defaultValue={78} platform="macos" />
        <Slider label="Temperature Scale (iOS)" defaultValue={42} platform="ios" />
      </div>
    )
  },
  {
    slug: 'spinner',
    title: 'Spinner',
    category: 'Pure Atoms',
    variantsLabel: '6 variants · sm/md/lg · Primary & Muted',
    description:
      'Minimal stroke-only loading indicator bound directly to --nftr-icon-stroke so it matches NFTR Relaxed Mode icon weight.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/spinner',
    codeSnippet: `import { Spinner } from '@/components/nftr/spinner';

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Spinner size="sm" tone="primary" />
      <Spinner size="md" tone="primary" />
      <Spinner size="lg" tone="muted" />
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-text-muted: #898989
--nftr-icon-stroke (relaxed): 1.25`,
    aiPrompt: 'Use @nftr/spinner for inline and button loading indicators bound to --nftr-icon-stroke.',
    props: [
      ['size', '"sm" | "md" | "lg"', '"md"', 'Icon size: 16, 20, or 24px'],
      ['tone', '"primary" | "muted"', '"primary"', 'Brand purple or subtle neutral tint'],
      ['label', 'string', '"Loading"', 'Accessible aria-label for screen readers']
    ],
    renderPreview: () => (
      <div className="flex items-center justify-center gap-6">
        <Spinner size="sm" tone="primary" />
        <Spinner size="md" tone="primary" />
        <Spinner size="lg" tone="primary" />
        <Separator orientation="vertical" />
        <Spinner size="sm" tone="muted" />
        <Spinner size="md" tone="muted" />
        <Spinner size="lg" tone="muted" />
      </div>
    )
  },
  {
    slug: 'icon-button',
    title: 'Icon Button',
    category: 'Core Controls',
    variantsLabel: '36 variants · Outline, Primary, Ghost + Badge',
    description:
      'Centered square icon trigger with zero badge offset drift, tactile depth, and WCAG double-ring primary focus.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/icon-button',
    codeSnippet: `import { IconButton } from '@/components/nftr/icon-button';
import { BellIcon, SparklesIcon } from '@nftr/icons';

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <IconButton variant="outline" showBadge aria-label="Notifications">
        <BellIcon size={16} />
      </IconButton>
      <IconButton variant="primary" aria-label="Run AI">
        <SparklesIcon size={16} />
      </IconButton>
    </div>
  );
}`,
    tokensSummary: `--nftr-effect-button-primary-tactile
--nftr-effect-button-primary-focus: 0 0 0 2px #FFFFFF, 0 0 0 4px #7C39ED
--nftr-icon-stroke (relaxed): 1.25`,
    aiPrompt: 'Use @nftr/icon-button with centered @nftr/icons and always include an accessible aria-label.',
    props: [
      ['variant', '"outline" | "primary" | "ghost"', '"outline"', 'Surface and contrast level'],
      ['size', '"sm" | "md" | "lg"', '"md"', 'Square dimensions: 32, 36, or 40px'],
      ['showBadge', 'boolean', 'false', 'Displays an absolute top-right notification dot'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Sets active icon stroke density']
    ],
    renderPreview: density => <InteractiveIconButtonDemo density={density} />
  },
  {
    slug: 'toggle',
    title: 'Toggle',
    category: 'Core Controls',
    variantsLabel: '12 variants · Default & Outline · Pressed State',
    description:
      'Interactive two-state button for toolbar filters, pinning, or view switches across tight, normal, and relaxed densities.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/toggle',
    codeSnippet: `import { Toggle } from '@/components/nftr/toggle';
import { PinIcon } from '@nftr/icons';

export function Example() {
  return (
    <Toggle variant="outline" defaultPressed>
      <PinIcon size={15} />
      Pinned
    </Toggle>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-primitives-color-purple-light-2: #EDE3FE
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/toggle for pressable toolbar flags with variant="outline" or "default".',
    props: [
      ['variant', '"default" | "outline"', '"outline"', 'Subtle flat or bordered tactile container'],
      ['pressed / defaultPressed', 'boolean', 'false', 'Controlled or uncontrolled active state'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Height and horizontal padding rhythm'],
      ['disabled', 'boolean', 'false', 'Prevents toggle state changes']
    ],
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Toggle variant="outline" density={density} defaultPressed>
          <PinIcon size={15} />
          Pinned
        </Toggle>
        <Toggle variant="outline" density={density}>
          <FilterIcon size={15} />
          Active Only
        </Toggle>
        <Toggle variant="default" density={density} defaultPressed>
          <SparklesIcon size={15} />
          Auto-Scale
        </Toggle>
        <Toggle variant="outline" density={density} disabled>
          Disabled
        </Toggle>
      </div>
    )
  },
  {
    slug: 'toggle-group',
    title: 'Toggle Group',
    category: 'Core Controls',
    variantsLabel: '4 variants · Single & Multiple Selection',
    description:
      'Grouped toggle bar for mutually exclusive view selectors or multi-flag filters housed in a soft flat tray.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/toggle-group',
    codeSnippet: `import { ToggleGroup } from '@/components/nftr/toggle-group';

export function Example() {
  return (
    <ToggleGroup
      type="single"
      defaultValue="weekly"
      items={[
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-surface-flat: #FAFAFA
--nftr-surface-elevated: #FFFFFF
--nftr-effect-button-secondary-tactile`,
    aiPrompt: 'Use @nftr/toggle-group with type="single" or "multiple" for segmented filters and view switchers.',
    props: [
      ['type', '"single" | "multiple"', '"single"', 'Single exclusive choice or multi-toggle selection'],
      ['items', 'ToggleGroupItemSpec[]', '[]', 'Array of { value, label, icon?, disabled? }'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Item height & horizontal padding']
    ],
    renderPreview: density => (
      <div className="flex flex-col items-center gap-4">
        <ToggleGroup
          type="single"
          density={density}
          defaultValue="weekly"
          items={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'yearly', label: 'Yearly' }
          ]}
        />
        <ToggleGroup
          type="multiple"
          density={density}
          defaultValue={['h100', 'edge']}
          items={[
            { value: 'h100', label: 'H100', icon: <ZapIcon size={14} /> },
            { value: 'l40s', label: 'L40S', icon: <GlobeIcon size={14} /> },
            { value: 'edge', label: 'Edge', icon: <SparklesIcon size={14} /> }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'button-group',
    title: 'Button Group',
    category: 'Core Controls',
    variantsLabel: '4 variants · Actions Toolbar & Split Primary',
    description:
      'Joined action controls and split-primary deploy CTA with crisp hairline dividers and NFTR tactile elevation.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/button-group',
    codeSnippet: `import { ButtonGroup } from '@/components/nftr/button-group';
import { CopyIcon, DownloadIcon, Edit2Icon, SparklesIcon } from '@nftr/icons';

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ButtonGroup
        type="actions"
        actions={[
          { label: 'Edit', icon: <Edit2Icon size={14} /> },
          { label: 'Copy', icon: <CopyIcon size={14} /> },
          { label: 'Export', icon: <DownloadIcon size={14} /> }
        ]}
      />
      <ButtonGroup
        type="split-primary"
        primaryLabel="Deploy"
        primaryIcon={<SparklesIcon size={15} />}
      />
    </div>
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-brand-primary: #7C39ED
--nftr-effect-button-primary-tactile`,
    aiPrompt: 'Use @nftr/button-group with type="actions" for joined toolbars or type="split-primary" for split CTAs.',
    props: [
      ['type', '"actions" | "split-primary"', '"actions"', 'Joined secondary action strip or primary split CTA'],
      ['actions', 'ButtonGroupAction[]', '[]', 'Items rendered in type="actions" mode'],
      ['primaryLabel / primaryIcon', 'string / ReactNode', '"Deploy"', 'Main trigger content in split-primary mode'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Button height and horizontal padding']
    ],
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ButtonGroup
          type="actions"
          density={density}
          actions={[
            { label: 'Edit', icon: <Edit2Icon size={14} /> },
            { label: 'Copy', icon: <CopyIcon size={14} /> },
            { label: 'Export', icon: <DownloadIcon size={14} /> }
          ]}
        />
        <ButtonGroup
          type="split-primary"
          density={density}
          primaryLabel="Deploy Cluster"
          primaryIcon={<SparklesIcon size={15} />}
        />
      </div>
    )
  },
  {
    slug: 'input-field',
    title: 'Input Field',
    category: 'Forms',
    variantsLabel: '54 variants · Default, Search & Composer',
    description:
      'Calibrated single-line input, search bar with keyboard shortcut cap, and AI prompt composer supporting error and disabled states.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/input-field',
    codeSnippet: `import { InputField } from '@/components/nftr/input-field';
import { SearchIcon } from '@nftr/icons';

export function Example() {
  return (
    <InputField
      variant="search"
      placeholder="Search clusters..."
      leftIcon={<SearchIcon size={15} />}
      shortcut="⌘K"
    />
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-border-focus: #7C39ED
--nftr-effect-macos-focus-ring`,
    aiPrompt: 'Use @nftr/input-field with variant="default" | "search" | "composer" and optional shortcut badge.',
    props: [
      ['variant', '"default" | "search" | "composer"', '"default"', 'Corner radius and container elevation style'],
      ['size', '"md" | "lg"', '"md"', 'Height scale: 36px or 40px'],
      ['shortcut', 'string', '—', 'Optional trailing keyboard hint (e.g. "⌘K")'],
      ['error', 'boolean', 'false', 'Applies critical border and destructive focus ring']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[360px] flex-col gap-3">
        <InputField density={density} placeholder="Workspace name..." />
        <InputField
          density={density}
          variant="search"
          placeholder="Search clusters..."
          leftIcon={<SearchIcon size={15} />}
          shortcut="⌘K"
        />
        <InputField
          density={density}
          variant="composer"
          size="lg"
          placeholder="Ask PulseGrid AI about P95 spikes..."
          rightIcon={<SendIcon size={15} />}
        />
      </div>
    )
  },
  {
    slug: 'select',
    title: 'Select & Filter Pill',
    category: 'Forms',
    variantsLabel: '15 variants · Form Select & Inline Filter Pills',
    description:
      'Accessible dropdown select and compact inline filter pills with optional status dot or leading icon.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/select',
    codeSnippet: `import { Select } from '@/components/nftr/select';

export function Example() {
  return (
    <Select
      variant="inline-status"
      showDot
      options={[
        { value: 'all', label: 'All Clusters' },
        { value: 'us-west', label: 'US-West H100' },
        { value: 'eu-central', label: 'EU-Central L40S' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-surface-elevated: #FFFFFF
--nftr-border-default: #E5E5E5
--nftr-effect-button-secondary-tactile`,
    aiPrompt: 'Use @nftr/select with variant="form-select" or inline filter pill variants with showDot/leadingIcon.',
    props: [
      ['variant', '"form-select" | "dropdown" | "inline-icon" | "inline-status" | "date-nav"', '"form-select"', 'Height and pill geometry'],
      ['options', 'SelectOption[]', '[]', 'List of { value, label } items'],
      ['showDot / leadingIcon', 'boolean / ReactNode', 'false', 'Optional status dot or icon prefix']
    ],
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Select
          density={density}
          variant="form-select"
          options={[
            { value: 'us-west', label: 'US-West (Oregon)' },
            { value: 'eu-central', label: 'EU-Central (Frankfurt)' },
            { value: 'ap-east', label: 'AP-East (Singapore)' }
          ]}
        />
        <Select
          density={density}
          variant="inline-status"
          showDot
          options={[
            { value: 'healthy', label: 'Healthy' },
            { value: 'degraded', label: 'Degraded' }
          ]}
        />
        <Select
          density={density}
          variant="inline-icon"
          leadingIcon={<CalendarIcon size={14} />}
          options={[
            { value: '7d', label: 'Last 7 days' },
            { value: '30d', label: 'Last 30 days' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    category: 'Forms',
    variantsLabel: '21 variants · sm/md/lg · Live Counter & Error',
    description:
      'Multi-line input field with optional label, helper or critical error text, and live character counter.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/textarea',
    codeSnippet: `import { Textarea } from '@/components/nftr/textarea';

export function Example() {
  return (
    <Textarea
      label="Incident Summary"
      placeholder="Describe latency anomaly..."
      helperText="Shared automatically with on-call responders."
      showCounter
      maxLength={240}
    />
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-leading-13 (relaxed): 22px`,
    aiPrompt: 'Use @nftr/textarea with label, helperText, and showCounter for multi-line inputs.',
    props: [
      ['size', '"sm" | "md" | "lg"', '"md"', 'Minimum vertical height'],
      ['showCounter / maxLength', 'boolean / number', 'false', 'Displays live character count'],
      ['helperText / errorText', 'string', '—', 'Subtle guidance or critical validation text']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[380px]">
        <Textarea
          density={density}
          label="Incident Summary"
          placeholder="Describe inference latency anomaly across regions..."
          helperText="Shared automatically with on-call responders."
          showCounter
          maxLength={240}
        />
      </div>
    )
  },
  {
    slug: 'checkbox',
    title: 'Checkbox',
    category: 'Forms',
    variantsLabel: '15 variants · Unchecked, Checked & Indeterminate',
    description:
      'Crisp 16px checkbox supporting checked, unchecked, indeterminate, and disabled states with brand purple fill.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/checkbox',
    codeSnippet: `import { Checkbox } from '@/components/nftr/checkbox';

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox defaultChecked label="Enable auto-scaling" />
      <Checkbox defaultChecked="indeterminate" label="Select partial clusters" />
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/checkbox with boolean or "indeterminate" state.',
    props: [
      ['checked / defaultChecked', 'boolean | "indeterminate"', 'false', 'Current selection state'],
      ['label', 'string', '—', 'Optional clickable text label'],
      ['disabled', 'boolean', 'false', 'Disables interaction']
    ],
    renderPreview: density => <InteractiveCheckboxPanel density={density} />
  },
  {
    slug: 'switch',
    title: 'Switch',
    category: 'Forms',
    variantsLabel: '18 variants · macOS & iOS Ergonomics',
    description:
      'Tactile binary toggle switch calibrated for macOS desktop (40x24) and iOS touch (48x28) scales.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/switch',
    codeSnippet: `import { Switch } from '@/components/nftr/switch';

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Switch defaultChecked label="Live Telemetry Stream" platform="macos" />
      <Switch defaultChecked label="Push Alerts (iOS)" platform="ios" />
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/switch for instant on/off preferences with platform="macos" or "ios".',
    props: [
      ['checked / defaultChecked', 'boolean', 'false', 'On/off boolean state'],
      ['platform', '"macos" | "ios"', '"macos"', 'Desktop compact or iOS touch track size'],
      ['label', 'string', '—', 'Adjacent setting label']
    ],
    renderPreview: density => <InteractiveSwitchPanel density={density} />
  },
  {
    slug: 'radio',
    title: 'Radio',
    category: 'Forms',
    variantsLabel: '36 variants · Standard & Selectable Cards',
    description:
      'Accessible radio group supporting compact inline options and elevated selectable description cards.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/radio',
    codeSnippet: `import { RadioGroup } from '@/components/nftr/radio';

export function Example() {
  return (
    <RadioGroup
      name="Tier"
      type="card"
      defaultValue="pro"
      options={[
        { value: 'free', label: '@nftr Free (MIT)', description: '53 core components + 57 icons' },
        { value: 'pro', label: '@nftr-pro', description: '8 chart cards + PulseGrid templates' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/radio (RadioGroup) with type="standard" or type="card" for exclusive choices.',
    props: [
      ['type', '"standard" | "card"', '"standard"', 'Inline list or bordered selectable cards'],
      ['options', 'RadioOption[]', '[]', 'Array of { value, label, description?, disabled? }'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Card padding and vertical gap']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[360px]">
        <RadioGroup
          name="Plan"
          type="card"
          density={density}
          defaultValue="pro"
          options={[
            { value: 'free', label: '@nftr · Free MIT', description: '53 core components, 541 tokens & 57 icons.' },
            { value: 'pro', label: '@nftr-pro · Lifetime', description: '8 chart cards, Data Table & 3 PulseGrid screens.' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'field',
    title: 'Field',
    category: 'Forms',
    variantsLabel: '6 variants · Default, Error & Disabled',
    description:
      'Composable form field wrapper pairing Label, any NFTR input control, and helper or error feedback.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/field',
    codeSnippet: `import { Field } from '@/components/nftr/field';
import { InputField } from '@/components/nftr/input-field';

export function Example() {
  return (
    <Field label="API Endpoint" required helperText="Must use HTTPS.">
      <InputField placeholder="https://api.pulsegrid.dev/v1" />
    </Field>
  );
}`,
    tokensSummary: `--nftr-text-strong: #0F0F0F
--nftr-status-critical: #EF3061`,
    aiPrompt: 'Wrap NFTR form inputs with @nftr/field to keep consistent label spacing and validation errors.',
    props: [
      ['label', 'string', '—', 'Field heading text'],
      ['required / optional', 'boolean', 'false', 'Appends red asterisk or (Optional) tag'],
      ['helperText / errorText', 'string', '—', 'Bottom caption or validation error message']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[360px] flex-col gap-4">
        <Field density={density} label="Inference Endpoint" required helperText="Used by Edge workers for telemetry ingestion.">
          <InputField density={density} placeholder="https://api.pulsegrid.dev/v1" />
        </Field>
        <Field density={density} label="License Key" state="error" errorText="Invalid key format. Expected nftr_pro_...">
          <InputField density={density} error defaultValue="nftr_invalid_key" />
        </Field>
      </div>
    )
  },
  {
    slug: 'input-group',
    title: 'Input Group',
    category: 'Forms',
    variantsLabel: '6 variants · Prefix, Suffix & Inline Action',
    description:
      'Joins static prefix/suffix labels or an inline action button directly onto an input inside one unified hairline border.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/input-group',
    codeSnippet: `import { InputGroup } from '@/components/nftr/input-group';

export function Example() {
  return (
    <InputGroup
      prefix="https://"
      suffix=".nftr.ui"
      defaultValue="pulsegrid"
    />
  );
}`,
    tokensSummary: `--nftr-surface-flat: #FAFAFA
--nftr-border-default: #E5E5E5
--nftr-effect-macos-focus-ring`,
    aiPrompt: 'Use @nftr/input-group for URLs, domains, currency inputs, or copyable token fields.',
    props: [
      ['prefix / suffix', 'ReactNode', '—', 'Joined monospace addon text before or after input'],
      ['actionLabel / onActionClick', 'string / fn', '—', 'Joined trailing button (e.g. "Copy" or "Apply")'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Horizontal padding of addons and input']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[380px] flex-col gap-3">
        <InputGroup density={density} prefix="https://" suffix=".nftr.ui" defaultValue="pulsegrid" />
        <InputGroup density={density} prefix="@nftr/" defaultValue="button" actionLabel="Copy CLI" />
      </div>
    )
  },
  {
    slug: 'input-otp',
    title: 'Input OTP',
    category: 'Forms',
    variantsLabel: '8 variants · 6-Digit Auto-Advance & Error State',
    description:
      'Multi-slot verification passcode input with automatic focus advance, backspace support, and clipboard paste handling.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/input-otp',
    codeSnippet: `import { InputOTP } from '@/components/nftr/input-otp';

export function Example() {
  return (
    <InputOTP
      length={6}
      defaultValue="4829"
      helperText="Enter the 6-digit code sent to your email."
    />
  );
}`,
    tokensSummary: `--nftr-font-mono: "JetBrains Mono"
--nftr-border-focus: #7C39ED`,
    aiPrompt: 'Use @nftr/input-otp for 2FA and email verification flows inside Onboarding Auth Card.',
    props: [
      ['length', 'number', '6', 'Number of character slots'],
      ['value / defaultValue', 'string', '""', 'Controlled or initial OTP string'],
      ['helperText / errorText', 'string', '—', 'Guidance or invalid code message']
    ],
    renderPreview: density => (
      <InputOTP
        density={density}
        length={6}
        defaultValue="4829"
        helperText="Enter the 6-digit verification code sent to ops@pulsegrid.dev."
      />
    )
  },
  {
    slug: 'app-sidebar',
    title: 'App Sidebar',
    category: 'Navigation',
    variantsLabel: 'Cloudflare-Style · Search, Collapsible Groups & Rail Collapse',
    description:
      'Scalable application sidebar with Quick Search (⌘K), grouped expandable sections, quiet active highlights, and bottom icon-rail collapse toggle.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/app-sidebar',
    codeSnippet: `import { AppSidebar } from '@/components/nftr/app-sidebar';
import { GlobeIcon, HomeIcon, ServerIcon, SettingsIcon } from '@nftr/icons';

export function Example() {
  return (
    <AppSidebar
      defaultActiveId="home"
      sections={[
        {
          id: 'core',
          items: [
            { id: 'home', label: 'Account home', icon: <HomeIcon size={16} /> },
            { id: 'domains', label: 'Domains', icon: <GlobeIcon size={16} />, badge: '2' }
          ]
        },
        {
          id: 'build',
          title: 'Build',
          items: [
            {
              id: 'compute',
              label: 'Compute',
              icon: <ServerIcon size={16} />,
              children: [
                { id: 'workers', label: 'Workers & Pages', badge: '14' },
                { id: 'observability', label: 'Observability' }
              ]
            },
            { id: 'settings', label: 'Manage account', icon: <SettingsIcon size={16} /> }
          ]
        }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-sidebar-bg: #FAFAFA
--nftr-sidebar-border: #EBEBEB
--nftr-sidebar-item-active: #F2F2F2`,
    aiPrompt: 'Use @nftr/app-sidebar for multi-section SaaS/cloud dashboards that combine Foundation nav items, Quick Search (⌘K), and collapsible Product Modules.',
    props: [
      ['sections', 'AppSidebarSection[]', '[]', 'Grouped navigation sections with optional nested children'],
      ['showSearch', 'boolean', 'true', 'Renders Quick search input with ⌘K shortcut'],
      ['collapsed / defaultCollapsed', 'boolean', 'false', 'Collapses sidebar into a 64px icon-only rail'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Row height across sidebar navigation items'],
      ['renderLink', '(props) => ReactNode', '—', 'Optional router link wrapper (e.g. Next.js Link)']
    ],
    renderPreview: density => (
      <div className="nftr-demo-surface-target flex h-[410px] w-full max-w-[660px] overflow-hidden rounded-[14px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]">
        <AppSidebar
          density={density}
          defaultActiveId="home"
          className="h-full"
          footer={<span className="text-[11px] text-[var(--nftr-text-muted)]">NFTR Cloud</span>}
          sections={[
            {
              id: 'top',
              items: [
                { id: 'home', label: 'Account home', icon: <HomeIcon size={16} /> },
                { id: 'domains', label: 'Domains', icon: <GlobeIcon size={16} />, badge: '2' }
              ]
            },
            {
              id: 'build',
              title: 'Build',
              items: [
                {
                  id: 'compute',
                  label: 'Compute',
                  icon: <ServerIcon size={16} />,
                  badge: '4',
                  children: [
                    { id: 'workers', label: 'Workers & Pages', badge: '14' },
                    { id: 'observability', label: 'Observability' }
                  ]
                },
                {
                  id: 'ai',
                  label: 'AI & Agents',
                  icon: <SparklesIcon size={16} />,
                  children: [
                    { id: 'mcp', label: 'MCP Endpoints' },
                    { id: 'gateways', label: 'AI Gateway' }
                  ]
                },
                { id: 'settings', label: 'Manage account', icon: <SettingsIcon size={16} /> }
              ]
            }
          ]}
        />
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <PillBadge tone="purple" showDot>
              Interactive Preview
            </PillBadge>
            <h4 className="mt-3 text-[16px] font-semibold text-[var(--nftr-text-strong)]">
              Cloudflare-Style Sidebar
            </h4>
            <p className="mt-1.5 text-[13px] leading-[20px] text-[var(--nftr-text-secondary)]">
              Try typing in <strong>Quick search</strong>, expanding <strong>Compute</strong>, or
              clicking the bottom-left <strong>◧</strong> icon to collapse into a 64px rail.
            </p>
          </div>
          <div className="rounded-[10px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] p-3 text-[12px] text-[var(--nftr-text-muted)]">
            Built on NFTR Foundation tokens · 0 raw hex values
          </div>
        </div>
      </div>
    )
  },
  {
    slug: 'sidebar-nav-item',
    title: 'Sidebar Nav Item',
    category: 'Navigation',
    variantsLabel: '8 variants · Quiet Active & Active Brand',
    description:
      'Calibrated NFTR sidebar link using quiet subtle active state (#F2F2F2 + #0F0F0F + brand icon) plus optional active-brand filled pill.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/sidebar-nav-item',
    codeSnippet: `import { SidebarNavItem } from '@/components/nftr/sidebar-nav-item';
import { HomeIcon, SparklesIcon, ZapIcon } from '@nftr/icons';

export function Example() {
  return (
    <div className="flex w-60 flex-col gap-1">
      <SidebarNavItem label="Overview" icon={<HomeIcon size={16} />} state="active" badge="14" />
      <SidebarNavItem label="Deployments" icon={<ZapIcon size={16} />} state="default" />
      <SidebarNavItem label="Upgrade Pro" icon={<SparklesIcon size={16} />} state="active-brand" />
    </div>
  );
}`,
    tokensSummary: `--nftr-sidebar-item-active: #F2F2F2
--nftr-sidebar-item-active-text: #0F0F0F
--nftr-brand-primary: #7C39ED`,
    aiPrompt: 'Use @nftr/sidebar-nav-item with state="active" (quiet subtle) by default inside app sidebars.',
    props: [
      ['state', '"default" | "active" | "active-brand"', '"default"', 'Quiet subtle active or filled purple brand highlight'],
      ['label', 'string', '—', 'Navigation item title'],
      ['icon / badge', 'ReactNode / string | number', '—', 'Leading 16px icon and trailing count pill'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Row height: 32, 36, or 40px']
    ],
    renderPreview: density => <InteractiveSidebarDemo density={density} />
  },
  {
    slug: 'top-rail-switcher',
    title: 'Top Rail Switcher',
    category: 'Navigation',
    variantsLabel: '6 variants · Home, Team & Chat Modes',
    description:
      'Compact top-rail workspace switcher that expands the active section label inside a soft tactile pill.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/top-rail-switcher',
    codeSnippet: `import { TopRailSwitcher } from '@/components/nftr/top-rail-switcher';
import { HomeIcon, MessageSquareIcon, UsersIcon } from '@nftr/icons';

export function Example() {
  return (
    <TopRailSwitcher
      defaultActiveId="home"
      items={[
        { id: 'home', label: 'Workspace', icon: <HomeIcon size={15} /> },
        { id: 'team', label: 'Team', icon: <UsersIcon size={15} /> },
        { id: 'chat', label: 'AI Chat', icon: <MessageSquareIcon size={15} /> }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-surface-control: #F2F2F2
--nftr-surface-elevated: #FFFFFF
--nftr-brand-primary: #7C39ED`,
    aiPrompt: 'Use @nftr/top-rail-switcher at the top of sidebars to switch between Home, Team, and Chat workspaces.',
    props: [
      ['items', 'RailItem[]', '[]', 'Array of { id, label, icon } rail targets'],
      ['activeId / defaultActiveId', 'string', 'items[0].id', 'Active workspace tab ID'],
      ['onActiveChange', '(id: string) => void', '—', 'Callback fired on rail selection']
    ],
    renderPreview: density => (
      <TopRailSwitcher
        density={density}
        defaultActiveId="home"
        items={[
          { id: 'home', label: 'Workspace', icon: <HomeIcon size={15} /> },
          { id: 'team', label: 'Team', icon: <UsersIcon size={15} /> },
          { id: 'chat', label: 'AI Chat', icon: <MessageSquareIcon size={15} /> }
        ]}
      />
    )
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    category: 'Navigation',
    variantsLabel: '4 variants · 2-Level & 3-Level Trails',
    description:
      'Clean hierarchical path indicator with 1.25px chevron separators and strong active leaf text.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/breadcrumb',
    codeSnippet: `import { Breadcrumb } from '@/components/nftr/breadcrumb';

export function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'PulseGrid', href: '/' },
        { label: 'Clusters', href: '/components' },
        { label: 'US-West H100' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-text-secondary: #757575
--nftr-text-strong: #0F0F0F`,
    aiPrompt: 'Use @nftr/breadcrumb at the top of nested docs and detail pages.',
    props: [
      ['items', 'BreadcrumbItem[]', '[]', 'Array of { label, href? }; final item renders as current page'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Gap between trail segments']
    ],
    renderPreview: density => (
      <div className="flex flex-col items-center gap-4">
        <Breadcrumb
          density={density}
          items={[
            { label: 'PulseGrid', href: '#preview' },
            { label: 'Telemetry', href: '#preview' },
            { label: 'US-West H100' }
          ]}
        />
        <Breadcrumb
          density={density}
          items={[
            { label: 'Docs', href: '#preview' },
            { label: 'Breadcrumb' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'tabs',
    title: 'Tabs & Segmented',
    category: 'Navigation',
    variantsLabel: '8 variants · Segmented Pill & Underline',
    description:
      'Interactive segmented control and clean underline tabs supporting optional badges and disabled items.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/tabs',
    codeSnippet: `import { Tabs } from '@/components/nftr/tabs';

export function Example() {
  return (
    <Tabs
      type="segmented"
      defaultValue="weekly"
      items={[
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' },
        { value: 'yearly', label: 'Yearly' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-surface-control: #F2F2F2
--nftr-effect-button-secondary-tactile`,
    aiPrompt: 'Use @nftr/tabs with type="segmented" for compact switchers or type="underline" for page sections.',
    props: [
      ['type', '"segmented" | "underline"', '"segmented"', 'Elevated pill tray or hairline bottom-bar tabs'],
      ['items', 'TabItem[]', '[]', 'Array of { value, label, badge?, disabled? }'],
      ['value / defaultValue', 'string', 'items[0].value', 'Controlled or uncontrolled active tab']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[440px] flex-col items-center gap-6">
        <Tabs
          type="segmented"
          density={density}
          defaultValue="weekly"
          items={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'yearly', label: 'Yearly' }
          ]}
        />
        <Tabs
          type="underline"
          density={density}
          defaultValue="overview"
          className="w-full"
          items={[
            { value: 'overview', label: 'Overview' },
            { value: 'endpoints', label: 'Endpoints', badge: 14 },
            { value: 'logs', label: 'Live Traces' },
            { value: 'billing', label: 'Quotas' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    category: 'Navigation',
    variantsLabel: '4 variants · Smart Ellipsis & Tactile Controls',
    description:
      'Interactive page navigation bar with tactile Previous/Next buttons, active purple indicator, and smart ellipsis.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/pagination',
    codeSnippet: `import { Pagination } from '@/components/nftr/pagination';

export function Example() {
  return <Pagination defaultPage={2} totalPages={12} />;
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-border-subtle: #F0F0F0`,
    aiPrompt: 'Use @nftr/pagination below Data Tables and list feeds.',
    props: [
      ['totalPages', 'number', '—', 'Total available page count'],
      ['page / defaultPage', 'number', '1', 'Controlled or uncontrolled current page'],
      ['onPageChange', '(page: number) => void', '—', 'Callback fired when user switches pages']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[540px]">
        <Pagination density={density} defaultPage={2} totalPages={12} />
      </div>
    )
  },
  {
    slug: 'card',
    title: 'Card',
    category: 'Cards & Content',
    variantsLabel: '12 variants · Flat, Elevated, Glass & Header-Divider',
    description:
      'Signature NFTR container supporting all 3 official surface looks (flat, elevated, glass), header dividers, and optional footer metadata.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/card',
    codeSnippet: `import { Card } from '@/components/nftr/card';
import { PillBadge } from '@/components/nftr/pill-badge';

export function Example() {
  return (
    <Card
      variant="elevated"
      title="Cluster Allocation"
      description="Live GPU utilization across active regions."
      action={<PillBadge tone="green">Healthy</PillBadge>}
      footerMeta="Updated just now"
    >
      <p className="text-sm">14 regions streaming telemetry.</p>
    </Card>
  );
}`,
    tokensSummary: `--nftr-effect-card-elevated-soft
--nftr-effect-glass-surface
--nftr-card-padding (relaxed): 24px`,
    aiPrompt: 'Use @nftr/card with variant="flat" | "elevated" | "glass" | "header-divider".',
    props: [
      ['variant', '"default" | "header-divider" | "flush-table" | "flat" | "elevated" | "glass"', '"elevated"', 'NFTR surface look & header divider treatment'],
      ['title / description', 'string', '—', 'Optional card heading and supporting caption'],
      ['action / footerMeta', 'ReactNode / string', '—', 'Top-right action slot and bottom metadata bar']
    ],
    renderPreview: density => (
      <div className="grid w-full max-w-[680px] grid-cols-1 gap-4 sm:grid-cols-2">
        <Card
          variant="flat"
          density={density}
          title="Flat Surface"
          description="Quiet subtle container with hairline border."
          footerMeta="Look 1 · flat"
        >
          <span className="text-[13px] text-[var(--nftr-text-secondary)]">Ideal for sidebars and secondary groups.</span>
        </Card>
        <Card
          variant="header-divider"
          density={density}
          title="Elevated Soft"
          description="Primary card with soft shadow depth."
          action={<PillBadge tone="green">Live</PillBadge>}
          footerMeta="Look 2 · elevated"
        >
          <span className="text-[13px] text-[var(--nftr-text-secondary)]">14 inference clusters operating normally.</span>
        </Card>
      </div>
    )
  },
  {
    slug: 'kpi-card',
    title: 'KPI Card',
    category: 'Cards & Content',
    variantsLabel: '12 variants · With-Icon, Compact, Sparkline & Glass',
    description:
      'High-clarity executive KPI tile with metric typography, trend pill, icon badge, and optional inline sparkline.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/kpi-card',
    codeSnippet: `import { KpiCard } from '@/components/nftr/kpi-card';
import { CpuIcon } from '@nftr/icons';

export function Example() {
  return (
    <KpiCard
      layout="sparkline"
      icon={<CpuIcon size={16} />}
      label="Global P95 Latency"
      value="38 ms"
      trend="-11.0%"
    />
  );
}`,
    tokensSummary: `--nftr-effect-card-elevated-soft
--nftr-chart-1: #7C39ED
--nftr-status-positive: #20C933`,
    aiPrompt: 'Use @nftr/kpi-card in dashboard top rows with layout="with-icon" | "compact" | "sparkline".',
    props: [
      ['layout', '"with-icon" | "compact" | "executive" | "sparkline" | "executive-flat" | "executive-glass"', '"with-icon"', 'Card layout and surface look'],
      ['label / value', 'string', '—', 'Metric heading and primary formatted readout'],
      ['trend / trendTone', 'string / "positive" | "negative" | "neutral"', '—', 'Outline trend pill indicator']
    ],
    renderPreview: density => (
      <div className="grid w-full max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-2">
        <KpiCard density={density} layout="with-icon" icon={<ServerIcon size={16} />} label="Active Clusters" value="14 Regions" trend="+12.4%" />
        <KpiCard density={density} layout="sparkline" icon={<CpuIcon size={16} />} label="Global P95 Latency" value="38 ms" trend="-11.0%" />
      </div>
    )
  },
  {
    slug: 'alert',
    title: 'Alert Banner & Card',
    category: 'Cards & Content',
    variantsLabel: '12 variants · Warning & Critical · Card & Inline',
    description:
      'Calm operational alerts in card, inline-banner, and compact-inline layouts across warning and critical tones.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/alert',
    codeSnippet: `import { Alert } from '@/components/nftr/alert';

export function Example() {
  return (
    <Alert
      layout="alert-card"
      tone="warning"
      title="US-West H100 Quota at 84%"
      description="Auto-scaling will provision 4 burst nodes past 90%."
      date="Live"
    />
  );
}`,
    tokensSummary: `--nftr-status-warning: #FCB400
--nftr-status-critical: #EF3061`,
    aiPrompt: 'Use @nftr/alert with tone="warning" or "critical" and layout="alert-card" or "inline-banner".',
    props: [
      ['tone', '"warning" | "critical"', '"warning"', 'Semantic alert color accent'],
      ['layout', '"alert-card" | "inline-banner" | "compact-inline"', '"alert-card"', 'Vertical card or horizontal banner layout'],
      ['title / description / date', 'string', '—', 'Alert heading, supporting detail, and timestamp']
    ],
    renderPreview: density => <InteractiveAlertDemo density={density} />
  },
  {
    slug: 'app-integration-card',
    title: 'App Integration Card',
    category: 'Cards & Content',
    variantsLabel: '4 variants · Connected & Available States',
    description:
      'Interactive integration marketplace tile with live Connected/Available status indicator and tactile toggle button.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/app-integration-card',
    codeSnippet: `import { AppIntegrationCard } from '@/components/nftr/app-integration-card';
import { WebhookIcon } from '@nftr/icons';

export function Example() {
  return (
    <AppIntegrationCard
      appName="Cloudflare Workers"
      category="Edge Compute"
      description="Stream edge telemetry logs directly into PulseGrid."
      logo={<WebhookIcon size={18} />}
      status="connected"
    />
  );
}`,
    tokensSummary: `--nftr-effect-card-elevated-soft
--nftr-status-positive: #20C933`,
    aiPrompt: 'Use @nftr/app-integration-card inside integration directories and settings grids.',
    props: [
      ['appName / category / description', 'string', '—', 'Integration identity and summary'],
      ['status', '"connected" | "available"', '"available"', 'Current connection state (click button to toggle)'],
      ['logo', 'ReactNode', '—', 'Brand mark or NFTR Core Icon']
    ],
    renderPreview: density => (
      <div className="grid w-full max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-2">
        <AppIntegrationCard
          density={density}
          appName="Cloudflare Edge"
          category="Compute"
          description="Stream global worker latency traces in real time."
          logo={<GlobeIcon size={18} />}
          status="connected"
        />
        <AppIntegrationCard
          density={density}
          appName="Webhook Sink"
          category="Alerts"
          description="Dispatch P95 threshold alerts to Slack or PagerDuty."
          logo={<WebhookIcon size={18} />}
          status="available"
        />
      </div>
    )
  },
  {
    slug: 'info-member-tile',
    title: 'Info & Member Tile',
    category: 'Cards & Content',
    variantsLabel: '4 variants · Member Tile & Key-Value Row',
    description:
      'Clean identity row for team rosters plus structured key-value rows for billing and cluster specs.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/info-member-tile',
    codeSnippet: `import { InfoMemberTile } from '@/components/nftr/info-member-tile';

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <InfoMemberTile type="member-tile" initials="MY" title="M. Maulana" subtitle="ops@nftr.ui" value="Owner" />
      <InfoMemberTile type="key-value-row" title="Active Region" value="us-west-2" />
    </div>
  );
}`,
    tokensSummary: `--nftr-border-subtle: #F0F0F0
--nftr-border-avatar: #EEEEEE`,
    aiPrompt: 'Use @nftr/info-member-tile with type="member-tile" for team lists or "key-value-row" for metadata panels.',
    props: [
      ['type', '"member-tile" | "key-value-row"', '"member-tile"', 'Avatar member card or flat metadata row'],
      ['title / subtitle / value', 'string', '—', 'Primary text, optional caption, and trailing role/metric']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[420px] flex-col gap-3">
        <InfoMemberTile density={density} type="member-tile" initials="MY" title="M. Maulana" subtitle="ops@nftr.ui" value="Owner" />
        <div className="overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]">
          <InfoMemberTile density={density} type="key-value-row" title="Primary Region" value="us-west-2" />
          <InfoMemberTile density={density} type="key-value-row" title="Icon Stroke Token" value="1.25px" />
        </div>
      </div>
    )
  },
  {
    slug: 'accordion',
    title: 'Accordion & Item',
    category: 'Cards & Content',
    variantsLabel: '6 variants · Single & Multiple Expandable',
    description:
      'Accessible collapsible Q&A stack built from composable AccordionItem primitives with smooth chevron rotation.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/accordion',
    codeSnippet: `import { Accordion } from '@/components/nftr/accordion';

export function Example() {
  return (
    <Accordion
      items={[
        { id: '1', question: 'Do I own the installed code?', answer: 'Yes. Every component is copied directly into your repo.' },
        { id: '2', question: 'Does it support Relaxed Mode?', answer: 'Yes, via data-density="relaxed" and density props.' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-border-default: #E5E5E5
--nftr-brand-primary: #7C39ED`,
    aiPrompt: 'Use @nftr/accordion for FAQ blocks, pricing questions, and grouped settings.',
    props: [
      ['items', 'AccordionEntry[]', '[]', 'Array of { id, question, answer }'],
      ['type', '"single" | "multiple"', '"single"', 'Allow one or multiple panels open simultaneously'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Row vertical padding']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[520px]">
        <Accordion
          density={density}
          items={[
            {
              id: 'own',
              question: 'Do I own the component source code after installing?',
              answer: 'Yes. Just like shadcn/ui, every NFTR component is copied straight into your project with zero opaque runtime lock-in.'
            },
            {
              id: 'density',
              question: 'How does Multi-Density Relaxed Mode work?',
              answer: 'Set data-density="relaxed" on your root element to automatically scale padding, leading, and icon strokes to 1–1.25px.'
            },
            {
              id: 'pro',
              question: 'What is included in @nftr-pro?',
              answer: '8 data-rich chart cards (including Step-Line Chart Card), advanced Data Table, 3 full PulseGrid screens, and the Figma Master file.'
            }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'collapsible',
    title: 'Collapsible',
    category: 'Cards & Content',
    variantsLabel: '4 variants · Open & Closed Disclosure',
    description:
      'Single expandable disclosure container for optional advanced settings, telemetry filters, or code previews.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/collapsible',
    codeSnippet: `import { Collapsible } from '@/components/nftr/collapsible';

export function Example() {
  return (
    <Collapsible heading="Advanced Routing Headers" badge="3 rules">
      <p className="text-sm">x-nftr-region: us-west-2</p>
    </Collapsible>
  );
}`,
    tokensSummary: `--nftr-surface-flat: #FAFAFA
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/collapsible for progressive disclosure of secondary configuration panels.',
    props: [
      ['heading', 'string', '—', 'Clickable header label'],
      ['badge', 'string', '—', 'Optional monospace count pill'],
      ['defaultOpen', 'boolean', 'true', 'Initial expanded state']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[440px]">
        <Collapsible density={density} heading="Cluster Routing Headers" badge="3 active" defaultOpen>
          <div className="flex flex-col gap-1.5 font-mono text-[12px] text-[var(--nftr-text-secondary)]">
            <span>x-pulsegrid-region: us-west-2</span>
            <span>x-pulsegrid-tier: h100-burst</span>
            <span>x-nftr-density: relaxed</span>
          </div>
        </Collapsible>
      </div>
    )
  },
  {
    slug: 'empty',
    title: 'Empty State',
    category: 'Cards & Content',
    variantsLabel: '4 variants · Default & Compact Onboarding',
    description:
      'Calm dashed empty placeholder for fresh workspaces, zero search results, and first-run onboarding flows.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/empty',
    codeSnippet: `import { EmptyState } from '@/components/nftr/empty';
import { Button } from '@/components/nftr/button';
import { PlugIcon } from '@nftr/icons';

export function Example() {
  return (
    <EmptyState
      icon={<PlugIcon size={20} />}
      title="No telemetry streams connected"
      description="Connect your first inference cluster to start tracking spend and P95 latency."
      actions={<Button variant="primary">Connect Cluster</Button>}
    />
  );
}`,
    tokensSummary: `--nftr-surface-flat: #FAFAFA
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/empty for zero-data screens with a clear primary CTA.',
    props: [
      ['title / description', 'string', '—', 'Zero-state heading and next-step guidance'],
      ['icon / actions', 'ReactNode', '—', 'Framed 20px Core Icon and CTA button row'],
      ['size', '"default" | "compact"', '"default"', 'Vertical breathing room']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[500px]">
        <EmptyState
          density={density}
          size="compact"
          icon={<PlugIcon size={20} />}
          title="No telemetry streams connected"
          description="Connect your first inference cluster to monitor spend, throughput, and P95 latency."
          actions={
            <>
              <Button variant="primary" size="md" density={density}>
                <SparklesIcon size={15} />
                Connect Cluster
              </Button>
              <Button variant="secondary" size="md" density={density}>
                Read Quickstart
              </Button>
            </>
          }
        />
      </div>
    )
  },
  {
    slug: 'onboarding-auth-card',
    title: 'Onboarding Auth Card',
    category: 'Cards & Content',
    variantsLabel: '8 variants · 4 Interactive Auth Steps',
    description:
      'Complete 4-step authentication and workspace onboarding flow (Login, Register, Verify OTP, Workspace Setup) with clickable progress indicator.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/onboarding-auth-card',
    codeSnippet: `import { OnboardingAuthCard } from '@/components/nftr/onboarding-auth-card';

export function Example() {
  return <OnboardingAuthCard brandName="PulseGrid" defaultStep="login" />;
}`,
    tokensSummary: `--nftr-effect-card-elevated-soft
--nftr-effect-button-primary-tactile`,
    aiPrompt: 'Use @nftr/onboarding-auth-card for login, signup, OTP verification, and first-run setup screens.',
    props: [
      ['brandName', 'string', '"PulseGrid"', 'Displayed product brand name and monogram'],
      ['step / defaultStep', '"login" | "register" | "verify-otp" | "workspace-setup"', '"login"', 'Active authentication step'],
      ['showOAuth / showStepProgress / showSecurityBadges', 'boolean', 'true', 'Toggle OAuth buttons, step pills, and compliance footer']
    ],
    renderPreview: density => <OnboardingAuthCard density={density} brandName="PulseGrid" defaultStep="login" />
  },
  {
    slug: 'dialog',
    title: 'Modal & Dialog',
    category: 'Overlays & Feedback',
    variantsLabel: '10 variants · Default, Destructive, Form & Glass',
    description:
      'Accessible modal dialog with backdrop scrim, Escape dismissal, and optional translucent glass surface look.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/dialog',
    codeSnippet: `import { Dialog } from '@/components/nftr/dialog';
import { Button } from '@/components/nftr/button';

export function Example({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      title="Rotate API Key"
      subtitle="Active workers will continue using the previous key for 15 minutes."
      footer={<Button variant="primary" onClick={() => setOpen(false)}>Rotate Key</Button>}
    />
  );
}`,
    tokensSummary: `--nftr-surface-scrim: rgba(15,23,42,0.4)
--nftr-effect-shadow-xl
--nftr-effect-glass-surface`,
    aiPrompt: 'Use @nftr/dialog for confirmations and focused modal forms with Escape close support.',
    props: [
      ['open / onOpenChange', 'boolean / fn', 'false', 'Controlled visibility state'],
      ['type', '"default" | "destructive" | "with-form" | "loading" | "glass"', '"default"', 'Surface look and heading tone'],
      ['title / subtitle / footer', 'string / ReactNode', '—', 'Modal header and bottom action bar']
    ],
    renderPreview: density => {
      function DialogDemo() {
        const [open, setOpen] = React.useState(false);
        return (
          <>
            <Button variant="primary" density={density} onClick={() => setOpen(true)}>
              Open Modal Dialog
            </Button>
            <Dialog
              open={open}
              onOpenChange={setOpen}
              density={density}
              title="Rotate Inference API Key"
              subtitle="Existing clusters retain a 15-minute grace window before the previous key expires."
              footer={
                <>
                  <Button variant="secondary" size="sm" density={density} onClick={() => setOpen(false)}>Cancel</Button>
                  <Button variant="primary" size="sm" density={density} onClick={() => setOpen(false)}>Confirm Rotation</Button>
                </>
              }
            >
              <InputField density={density} defaultValue="pg_live_84c2...99a1" readOnly />
            </Dialog>
          </>
        );
      }
      return <DialogDemo />;
    }
  },
  {
    slug: 'drawer',
    title: 'Drawer',
    category: 'Overlays & Feedback',
    variantsLabel: '4 variants · Medium & Large Detents',
    description:
      'Bottom-anchored sheet drawer with Apple-style grabber pill for mobile and compact task flows.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/drawer',
    codeSnippet: `import { Drawer } from '@/components/nftr/drawer';

export function Example({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return <Drawer open={open} onOpenChange={setOpen} title="Filter Clusters" detent="medium">Content</Drawer>;
}`,
    tokensSummary: `--nftr-surface-scrim
--nftr-effect-shadow-xl`,
    aiPrompt: 'Use @nftr/drawer for bottom sheet filters and mobile-first secondary flows.',
    props: [
      ['open / onOpenChange', 'boolean / fn', 'false', 'Controlled open state'],
      ['detent', '"medium" | "large"', '"medium"', 'Minimum sheet height preset'],
      ['title / subtitle', 'string', '—', 'Drawer header content']
    ],
    renderPreview: density => {
      function DrawerDemo() {
        const [open, setOpen] = React.useState(false);
        return (
          <>
            <Button variant="secondary" density={density} onClick={() => setOpen(true)}>
              Open Bottom Drawer
            </Button>
            <Drawer
              open={open}
              onOpenChange={setOpen}
              density={density}
              title="Cluster Filter Drawer"
              subtitle="Toggle active GPU tiers shown in PulseGrid Overview."
              footer={<Button variant="primary" size="sm" onClick={() => setOpen(false)}>Apply Filters</Button>}
            >
              <div className="flex flex-col gap-3">
                <Checkbox defaultChecked label="H100 Inference Pool" />
                <Checkbox defaultChecked label="L40S Batch Workers" />
                <Checkbox label="Edge Rerankers" />
              </div>
            </Drawer>
          </>
        );
      }
      return <DrawerDemo />;
    }
  },
  {
    slug: 'sheet',
    title: 'Sheet',
    category: 'Overlays & Feedback',
    variantsLabel: '4 variants · Left & Right Slide-Over Panels',
    description:
      'Full-height left or right slide-over inspector panel for endpoint details, logs, and settings.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/sheet',
    codeSnippet: `import { Sheet } from '@/components/nftr/sheet';

export function Example({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return <Sheet open={open} onOpenChange={setOpen} side="right" title="Endpoint Inspector">Details</Sheet>;
}`,
    tokensSummary: `--nftr-surface-elevated
--nftr-effect-shadow-xl`,
    aiPrompt: 'Use @nftr/sheet with side="right" for detail inspectors and side="left" for mobile drawers.',
    props: [
      ['side', '"right" | "left"', '"right"', 'Edge from which the sheet enters'],
      ['open / onOpenChange', 'boolean / fn', 'false', 'Controlled visibility'],
      ['title / subtitle / footer', 'string / ReactNode', '—', 'Sticky header and bottom actions']
    ],
    renderPreview: density => {
      function SheetDemo() {
        const [open, setOpen] = React.useState(false);
        return (
          <>
            <Button variant="secondary" density={density} onClick={() => setOpen(true)}>
              Open Side Sheet
            </Button>
            <Sheet
              open={open}
              onOpenChange={setOpen}
              density={density}
              side="right"
              title="Endpoint Inspector"
              subtitle="us-west-2 · H100 cluster telemetry"
              footer={<Button variant="primary" size="sm" onClick={() => setOpen(false)}>Save Changes</Button>}
            >
              <div className="flex flex-col gap-3">
                <InfoMemberTile type="key-value-row" title="Status" value="Healthy" />
                <InfoMemberTile type="key-value-row" title="P95 Latency" value="38 ms" />
                <InfoMemberTile type="key-value-row" title="Throughput" value="14.2k req/s" />
              </div>
            </Sheet>
          </>
        );
      }
      return <SheetDemo />;
    }
  },
  {
    slug: 'toast',
    title: 'Toast',
    category: 'Overlays & Feedback',
    variantsLabel: '10 variants · Neutral, Positive, Warning, Critical & Glass',
    description:
      'Calm feedback toast notifications with semantic status dot, optional inline action, and glass surface option.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/toast',
    codeSnippet: `import { Toast } from '@/components/nftr/toast';

export function Example() {
  return <Toast tone="positive" title="Tokens synced" message="541 variables exported to nftr-tokens.css." actionLabel="Undo" />;
}`,
    tokensSummary: `--nftr-status-positive: #20C933
--nftr-effect-card-elevated-soft
--nftr-effect-glass-surface`,
    aiPrompt: 'Use @nftr/toast for ephemeral confirmation and error feedback.',
    props: [
      ['tone', '"neutral" | "positive" | "warning" | "critical" | "glass"', '"neutral"', 'Status dot and surface style'],
      ['title / message', 'string', '—', 'Toast heading and brief detail'],
      ['actionLabel / onDismiss', 'string / fn', '—', 'Optional action button and close trigger']
    ],
    renderPreview: density => (
      <div className="flex w-full max-w-[400px] flex-col gap-3">
        <Toast density={density} tone="positive" title="Cluster deployed" message="us-west-2 burst pool is now accepting traffic." actionLabel="View" />
        <Toast density={density} tone="warning" title="Quota approaching limit" message="84% of monthly H100 allowance consumed." />
        <Toast density={density} tone="glass" title="Glass surface toast" message="Translucent backdrop blur with crisp edge highlight." />
      </div>
    )
  },
  {
    slug: 'popover',
    title: 'Popover',
    category: 'Overlays & Feedback',
    variantsLabel: '6 variants · Content, Filter Form & Glass',
    description:
      'Click-triggered floating surface anchored to any trigger with click-outside and Escape dismissal.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/popover',
    codeSnippet: `import { Popover } from '@/components/nftr/popover';
import { Button } from '@/components/nftr/button';

export function Example() {
  return (
    <Popover trigger={<Button variant="secondary">Quick Filter</Button>} title="Filter Regions">
      <p className="text-sm">Select active regions.</p>
    </Popover>
  );
}`,
    tokensSummary: `--nftr-effect-shadow-lg
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Use @nftr/popover for inline filters, date selectors, and quick settings.',
    props: [
      ['trigger', 'ReactNode', '—', 'Element that toggles the floating panel'],
      ['type', '"content" | "filter-form" | "glass"', '"content"', 'Surface style'],
      ['align', '"start" | "center" | "end"', '"center"', 'Horizontal alignment relative to trigger']
    ],
    renderPreview: density => (
      <Popover
        density={density}
        title="Density & Region Filter"
        description="Refine live telemetry streams."
        trigger={<Button variant="secondary" density={density}>Open Filter Popover</Button>}
      >
        <div className="flex flex-col gap-2.5">
          <Checkbox defaultChecked label="US-West (Oregon)" />
          <Checkbox defaultChecked label="EU-Central (Frankfurt)" />
          <Checkbox label="AP-East (Singapore)" />
        </div>
      </Popover>
    )
  },
  {
    slug: 'hover-card',
    title: 'Hover Card',
    category: 'Overlays & Feedback',
    variantsLabel: '4 variants · User Profile & Workspace Entity',
    description:
      'Hover-triggered preview card displaying contextual profile or workspace metadata without leaving the page.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/hover-card',
    codeSnippet: `import { HoverCard } from '@/components/nftr/hover-card';

export function Example() {
  return (
    <HoverCard
      trigger={<span className="underline">@pulsegrid</span>}
      title="PulseGrid Telemetry"
      subtitle="14 Regions · Active"
      description="Real-time AI compute observability platform built on NFTR UI."
    />
  );
}`,
    tokensSummary: `--nftr-effect-shadow-lg
--nftr-border-avatar: #EEEEEE`,
    aiPrompt: 'Use @nftr/hover-card for @mentions, cluster names, and entity previews.',
    props: [
      ['trigger', 'ReactNode', '—', 'Hoverable inline link or badge'],
      ['type', '"user-profile" | "workspace-entity"', '"user-profile"', 'Circular avatar vs rounded workspace badge'],
      ['title / subtitle / description', 'string', '—', 'Entity metadata displayed inside the floating card']
    ],
    renderPreview: density => (
      <HoverCard
        density={density}
        type="workspace-entity"
        initials="PG"
        badge="v3.3"
        title="PulseGrid Telemetry"
        subtitle="14 Global Regions · Active"
        description="Live inference spend, throughput, and P95 latency powered 100% by NFTR Relaxed Mode."
        trigger={
          <span className="cursor-pointer font-medium text-[var(--nftr-brand-primary)] underline underline-offset-4">
            Hover @pulsegrid-cluster
          </span>
        }
      />
    )
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    category: 'Overlays & Feedback',
    variantsLabel: '8 variants · Dark & Light · Top & Bottom + Shortcut',
    description:
      'Compact hover tooltip in dark or light tone with optional monospace keyboard shortcut cap.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/tooltip',
    codeSnippet: `import { Tooltip } from '@/components/nftr/tooltip';
import { IconButton } from '@/components/nftr/icon-button';
import { CopyIcon } from '@nftr/icons';

export function Example() {
  return (
    <Tooltip label="Copy CLI command" shortcut="⌘C" tone="dark">
      <IconButton variant="outline" aria-label="Copy"><CopyIcon size={16} /></IconButton>
    </Tooltip>
  );
}`,
    tokensSummary: `--nftr-text-strong: #0F0F0F
--nftr-effect-shadow-md`,
    aiPrompt: 'Wrap IconButton triggers with @nftr/tooltip to clarify icon-only actions and shortcuts.',
    props: [
      ['label', 'string', '—', 'Short tooltip text'],
      ['shortcut', 'string', '—', 'Optional keyboard shortcut cap'],
      ['tone', '"dark" | "light"', '"dark"', 'Inverted dark pill or elevated light surface'],
      ['side', '"top" | "bottom"', '"top"', 'Placement relative to trigger']
    ],
    renderPreview: density => (
      <div className="flex items-center gap-4">
        <Tooltip density={density} label="Copy command" shortcut="⌘C" tone="dark" side="top">
          <Button variant="secondary" density={density}>Hover Dark Tooltip</Button>
        </Tooltip>
        <Tooltip density={density} label="Toggle density" shortcut="⇧D" tone="light" side="bottom">
          <Button variant="subtle" density={density}>Hover Light Tooltip</Button>
        </Tooltip>
      </div>
    )
  },
  {
    slug: 'dropdown-menu',
    title: 'Dropdown Menu & Item',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '14 variants · Actions, Selection & Destructive Items',
    description:
      'Click-triggered floating action menu composed from DropdownMenuItem primitives with icons, shortcuts, separators, and destructive states.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/dropdown-menu',
    codeSnippet: `import { DropdownMenu } from '@/components/nftr/dropdown-menu';
import { Button } from '@/components/nftr/button';

export function Example() {
  return (
    <DropdownMenu
      heading="CLUSTER ACTIONS"
      trigger={<Button variant="secondary">Actions ▾</Button>}
      items={[
        { id: 'edit', label: 'Edit Scaling Policy', shortcut: '⌘E' },
        { id: 'copy', label: 'Copy Endpoint URL', shortcut: '⌘C' },
        { id: 'del', label: 'Drain Cluster', destructive: true, separatorBefore: true }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-effect-shadow-lg
--nftr-status-critical: #EF3061`,
    aiPrompt: 'Use @nftr/dropdown-menu for action menus with shortcuts and destructive confirmation items.',
    props: [
      ['trigger', 'ReactNode', '—', 'Element that opens/closes the menu'],
      ['items', 'DropdownMenuItemSpec[]', '[]', 'Menu entries supporting icon, shortcut, selected, and destructive'],
      ['heading / align', 'string / "start" | "end"', '—', 'Optional top section label and alignment']
    ],
    renderPreview: density => (
      <DropdownMenu
        density={density}
        heading="CLUSTER ACTIONS"
        trigger={<Button variant="secondary" density={density}>Cluster Actions ▾</Button>}
        items={[
          { id: 'edit', label: 'Edit Scaling Policy', icon: <Edit2Icon size={14} />, shortcut: '⌘E' },
          { id: 'copy', label: 'Copy Endpoint URL', icon: <CopyIcon size={14} />, shortcut: '⌘C', selected: true },
          { id: 'export', label: 'Export Telemetry CSV', icon: <DownloadIcon size={14} /> },
          { id: 'drain', label: 'Drain Cluster', destructive: true, separatorBefore: true, shortcut: '⌘⌫' }
        ]}
      />
    )
  },
  {
    slug: 'context-menu',
    title: 'Context Menu',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Table Row & Submenu Actions',
    description:
      'Right-click triggered contextual menu for data tables, cards, and interactive canvases.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/context-menu',
    codeSnippet: `import { ContextMenu } from '@/components/nftr/context-menu';

export function Example() {
  return (
    <ContextMenu items={[{ id: 'copy', label: 'Copy ID', shortcut: '⌘C' }]}>
      <div className="rounded-lg border p-6">Right-click this area</div>
    </ContextMenu>
  );
}`,
    tokensSummary: `--nftr-effect-shadow-lg
--nftr-border-default: #E5E5E5`,
    aiPrompt: 'Wrap table rows or canvas tiles with @nftr/context-menu for right-click power actions.',
    props: [
      ['items', 'ContextMenuItem[]', '[]', 'Menu actions shown at cursor coordinates on right-click'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Menu row height']
    ],
    renderPreview: density => (
      <ContextMenu
        density={density}
        items={[
          { id: 'inspect', label: 'Inspect Cluster', shortcut: '⌘I' },
          { id: 'copy', label: 'Copy Cluster ID', shortcut: '⌘C' },
          { id: 'restart', label: 'Restart Workers', separatorBefore: true },
          { id: 'remove', label: 'Terminate Node', destructive: true }
        ]}
      >
        <div className="flex h-28 w-[320px] items-center justify-center rounded-[12px] border border-dashed border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] text-[13px] text-[var(--nftr-text-secondary)]">
          Right-click anywhere inside this box
        </div>
      </ContextMenu>
    )
  },
  {
    slug: 'command',
    title: 'Command',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Searchable Palette & Empty State',
    description:
      'Fast keyboard-friendly command palette with live filtering, grouped sections, shortcuts, and empty state.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/command',
    codeSnippet: `import { Command } from '@/components/nftr/command';

export function Example() {
  return (
    <Command
      items={[
        { id: 'deploy', group: 'ACTIONS', label: 'Deploy Cluster', shortcut: '⌘D' },
        { id: 'tokens', group: 'DOCS', label: 'Copy NFTR Theme CLI', shortcut: '⌘T' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-effect-shadow-lg
--nftr-border-subtle: #F0F0F0`,
    aiPrompt: 'Use @nftr/command inside a ⌘K modal dialog for global quick navigation.',
    props: [
      ['items', 'CommandEntry[]', '[]', 'Grouped command items with optional icon & shortcut'],
      ['placeholder / emptyText', 'string', '—', 'Search input placeholder and zero-match message']
    ],
    renderPreview: density => (
      <Command
        density={density}
        items={[
          { id: 'deploy', group: 'QUICK ACTIONS', label: 'Deploy H100 Burst Pool', icon: <ZapIcon size={14} />, shortcut: '⌘D' },
          { id: 'install', group: 'QUICK ACTIONS', label: 'Copy @nftr/theme CLI', icon: <CopyIcon size={14} />, shortcut: '⌘T' },
          { id: 'regions', group: 'NAVIGATION', label: 'Open Global Regions', icon: <GlobeIcon size={14} />, shortcut: 'G R' },
          { id: 'settings', group: 'NAVIGATION', label: 'Workspace Density Settings', icon: <SettingsIcon size={14} />, shortcut: 'G S' }
        ]}
      />
    )
  },
  {
    slug: 'combobox',
    title: 'Combobox',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Closed & Open Searchable Selector',
    description:
      'Searchable dropdown selector ideal for long lists like cloud regions, model names, and team members.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/combobox',
    codeSnippet: `import { Combobox } from '@/components/nftr/combobox';

export function Example() {
  return (
    <Combobox
      defaultValue="us-west"
      options={[
        { value: 'us-west', label: 'US-West (Oregon)' },
        { value: 'eu-central', label: 'EU-Central (Frankfurt)' },
        { value: 'ap-east', label: 'AP-East (Singapore)' }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-border-focus: #7C39ED
--nftr-effect-shadow-lg`,
    aiPrompt: 'Use @nftr/combobox instead of Select whenever option lists exceed 6 items and benefit from search.',
    props: [
      ['options', 'ComboboxOption[]', '[]', 'Array of { value, label, hint? }'],
      ['value / defaultValue', 'string', '""', 'Controlled or initial selected value'],
      ['placeholder / searchPlaceholder', 'string', '—', 'Trigger label and inline filter placeholder']
    ],
    renderPreview: density => (
      <Combobox
        density={density}
        defaultValue="us-west"
        options={[
          { value: 'us-west', label: 'US-West (Oregon · H100)' },
          { value: 'us-east', label: 'US-East (Virginia · H100)' },
          { value: 'eu-central', label: 'EU-Central (Frankfurt · L40S)' },
          { value: 'ap-east', label: 'AP-East (Singapore · Edge)' },
          { value: 'ap-south', label: 'AP-South (Jakarta · Edge)' }
        ]}
      />
    )
  },
  {
    slug: 'calendar',
    title: 'Calendar',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Single & Range Selection',
    description:
      'Interactive monthly date grid with tactile month navigation, brand purple active days, and soft purple range fill.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/calendar',
    codeSnippet: `import { Calendar } from '@/components/nftr/calendar';

export function Example() {
  return <Calendar mode="range" selectedDay={12} rangeEndDay={18} />;
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-primitives-color-purple-light-2: #EDE3FE`,
    aiPrompt: 'Use @nftr/calendar standalone or composed inside @nftr/date-picker.',
    props: [
      ['mode', '"single" | "range"', '"single"', 'Single day or multi-day span highlighting'],
      ['selectedDay / rangeEndDay', 'number', '12 / 18', 'Active day number(s) within displayed month'],
      ['onSelectDay', '(day, month, year) => void', '—', 'Selection callback']
    ],
    renderPreview: density => <Calendar density={density} mode="range" selectedDay={12} rangeEndDay={18} />
  },
  {
    slug: 'date-picker',
    title: 'Date Picker',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Single & Range Popover',
    description:
      'Tactile date button paired with a floating NFTR Calendar for telemetry windows and billing periods.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/date-picker',
    codeSnippet: `import { DatePicker } from '@/components/nftr/date-picker';

export function Example() {
  return (
    <div className="flex gap-3">
      <DatePicker type="single" />
      <DatePicker type="range" />
    </div>
  );
}`,
    tokensSummary: `--nftr-effect-button-secondary-tactile
--nftr-brand-primary: #7C39ED`,
    aiPrompt: 'Use @nftr/date-picker in dashboard toolbars to filter analytics time ranges.',
    props: [
      ['type', '"single" | "range"', '"single"', 'Single date or 7-day range selection'],
      ['density', '"tight" | "normal" | "relaxed"', '"relaxed"', 'Trigger and popover padding']
    ],
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <DatePicker density={density} type="single" />
        <DatePicker density={density} type="range" />
      </div>
    )
  },
  {
    slug: 'chat-thread-row',
    title: 'Chat Thread Row',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '6 variants · Default, Active & Unread',
    description:
      'Sidebar conversation list item for team messaging and AI agent sessions with unread brand indicator.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/chat-thread-row',
    codeSnippet: `import { ChatThreadRow } from '@/components/nftr/chat-thread-row';

export function Example() {
  return (
    <div className="flex w-72 flex-col gap-1">
      <ChatThreadRow name="PulseGrid Copilot" preview="P95 latency stabilized at 38ms" time="2m" state="active" />
      <ChatThreadRow name="Infra Alerts" preview="US-West quota crossed 84%" time="14m" state="unread" />
    </div>
  );
}`,
    tokensSummary: `--nftr-sidebar-item-active: #F2F2F2
--nftr-brand-primary: #7C39ED`,
    aiPrompt: 'Use @nftr/chat-thread-row in AI chat and support inbox sidebars.',
    props: [
      ['state', '"default" | "active" | "unread"', '"default"', 'Visual emphasis and purple unread dot'],
      ['name / preview / time', 'string', '—', 'Thread title, message snippet, and timestamp']
    ],
    renderPreview: density => <InteractiveChatThreadDemo density={density} />
  },
  {
    slug: 'chat-bubble',
    title: 'Chat Bubble',
    category: 'Menus, Pickers & Chat',
    variantsLabel: '4 variants · Incoming & Outgoing Messages',
    description:
      'Calibrated incoming elevated and outgoing brand-primary bubbles for human support and AI agent streams.',
    tier: 'free',
    installCmd: 'npx shadcn@latest add @nftr/chat-bubble',
    codeSnippet: `import { ChatBubble } from '@/components/nftr/chat-bubble';

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <ChatBubble direction="outgoing" sender="You" time="14:02" message="Why did us-west P95 spike?" />
      <ChatBubble direction="incoming" sender="PulseGrid AI" time="14:02" message="Batch traffic surged 34%. Auto-scaling added 4 H100 nodes." />
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-surface-elevated: #FFFFFF`,
    aiPrompt: 'Use @nftr/chat-bubble with direction="incoming" for AI responses and "outgoing" for user prompts.',
    props: [
      ['direction', '"incoming" | "outgoing"', '"incoming"', 'Left-aligned elevated or right-aligned brand purple bubble'],
      ['message / sender / time', 'string', '—', 'Message copy, optional author label, and timestamp']
    ],
    renderPreview: density => <InteractiveChatBubbleDemo density={density} />
  },
  {
    slug: 'data-table',
    title: 'Data Table, Toolbar & Row',
    category: 'Pro Tables & Charts',
    variantsLabel: '12 variants · Search, Category Filter, Sort & Selection',
    description:
      'Complete operational Data Table composed from TableToolbar and TableRow primitives with live filtering, column sort, and multi-select.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/data-table',
    codeSnippet: `import { DataTable } from '@/components/nftr-pro/data-table';

export function Example() {
  return (
    <DataTable
      rows={[
        { id: '1', primary: 'us-west-h100', category: 'H100', status: 'Healthy', date: '2m ago', amount: '$48,200', numericValue: 48200 },
        { id: '2', primary: 'eu-central-l40s', category: 'L40S', status: 'Warning', date: '5m ago', amount: '$24,910', numericValue: 24910 }
      ]}
    />
  );
}`,
    tokensSummary: `--nftr-effect-card-elevated-soft
--nftr-sidebar-item-active: #F2F2F2`,
    aiPrompt: 'Use @nftr-pro/data-table for cluster, billing, and telemetry lists with live search and sorting.',
    props: [
      ['rows', 'DataTableRecord[]', '[]', 'Structured data rows with status, date, and sortable numericValue'],
      ['showToolbar / showFooter', 'boolean', 'true', 'Toggles TableToolbar and selection summary bar']
    ],
    renderPreview: density => (
      <DataTable
        density={density}
        rows={[
          { id: '1', primary: 'us-west-h100-prod', category: 'H100', status: 'Healthy', date: 'Live', amount: '$48,200', numericValue: 48200 },
          { id: '2', primary: 'eu-central-l40s-batch', category: 'L40S', status: 'Warning', date: '2m ago', amount: '$24,910', numericValue: 24910 },
          { id: '3', primary: 'ap-east-edge-rerank', category: 'Edge', status: 'Healthy', date: '4m ago', amount: '$9,480', numericValue: 9480 },
          { id: '4', primary: 'us-east-a10g-staging', category: 'A10G', status: 'Degraded', date: '9m ago', amount: '$4,120', numericValue: 4120 }
        ]}
      />
    )
  },
  {
    slug: 'progress-meters',
    title: 'Progress & Credit Meters',
    category: 'Pro Tables & Charts',
    variantsLabel: '6 variants · Linear, Channel Bar & Segmented Ticks',
    description:
      'Quota and allocation meters in linear-progress, channel-bar, and segmented-ticks layouts (including 0% empty state).',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/progress-meters',
    codeSnippet: `import { ProgressMeters } from '@/components/nftr-pro/progress-meters';

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <ProgressMeters type="linear-progress" label="H100 Pool" value={78} tone="positive" />
      <ProgressMeters type="segmented-ticks" label="API Credits" value={62} tone="brand" />
    </div>
  );
}`,
    tokensSummary: `--nftr-brand-primary: #7C39ED
--nftr-status-positive: #20C933`,
    aiPrompt: 'Use @nftr-pro/progress-meters for quota bars, credit ticks, and channel utilization rows.',
    props: [
      ['type', '"linear-progress" | "channel-bar" | "segmented-ticks"', '"linear-progress"', 'Visual meter style'],
      ['value', 'number', '0', 'Percentage fill from 0 to 100'],
      ['tone', '"brand" | "positive" | "warning" | "critical"', '"positive"', 'Semantic fill color']
    ],
    renderPreview: density => <InteractiveProgressDemo density={density} />
  },
  {
    slug: 'step-line-chart-card',
    title: 'Step-Line Chart Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '8 variants · 4 Horizons · Orthogonal 90°',
    description:
      'Signature PulseGrid chart featuring Daily/Weekly/Monthly/Yearly switcher, 90-degree step lines, dark floating tooltip, and harmonious palette.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/step-line-chart-card',
    codeSnippet: `import { StepLineChartCard } from '@/components/nftr-pro/step-line-chart-card';

export function Example() {
  return <StepLineChartCard defaultPeriod="weekly" showLegend showTooltip showFooter />;
}`,
    tokensSummary: `--nftr-chart-1: #7C39ED
--nftr-chart-4: #60A5FA`,
    aiPrompt: 'Use @nftr-pro/step-line-chart-card as the primary telemetry chart with 4 horizon tabs.',
    props: [
      ['period / defaultPeriod', '"daily" | "weekly" | "monthly" | "yearly"', '"weekly"', 'Active timeframe horizon'],
      ['showLegend / showTooltip / showFooter', 'boolean', 'true', 'Matches Figma Component Properties']
    ],
    renderPreview: density => <StepLineChartCard density={density} defaultPeriod="weekly" />
  },
  {
    slug: 'vertical-bar-chart-card',
    title: 'Vertical Bar Chart Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '4 variants · Brand & Multi-Series Palette',
    description:
      'Crisp vertical bar chart using NFTR non-neon semantic chart colors with peak emphasis.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/vertical-bar-chart-card',
    codeSnippet: `import { VerticalBarChartCard } from '@/components/nftr-pro/vertical-bar-chart-card';

export function Example() {
  return <VerticalBarChartCard title="Daily Requests" metricValue="482.4k" tone="brand" />;
}`,
    tokensSummary: `--nftr-chart-1..5`,
    aiPrompt: 'Use @nftr-pro/vertical-bar-chart-card for categorical volume comparisons.',
    props: [
      ['tone', '"brand" | "multi"', '"brand"', 'Single purple highlight or 5-color harmonious palette'],
      ['title / metricValue', 'string', '—', 'Card heading and headline readout']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[460px]">
        <VerticalBarChartCard density={density} tone="brand" />
      </div>
    )
  },
  {
    slug: 'combo-bar-line-chart-card',
    title: 'Combo Bar + Line Chart Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '4 variants · Volume Bars + Trend Line',
    description:
      'Combines soft volume columns with an overlaid purple SLA trend line in one cohesive card.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/combo-bar-line-chart-card',
    codeSnippet: `import { ComboBarLineChartCard } from '@/components/nftr-pro/combo-bar-line-chart-card';

export function Example() {
  return <ComboBarLineChartCard title="Throughput vs. SLA" metricValue="99.94%" />;
}`,
    tokensSummary: `--nftr-chart-1: #7C39ED
--nftr-chart-2: #A78BFA`,
    aiPrompt: 'Use @nftr-pro/combo-bar-line-chart-card to correlate volume against rate or SLA trends.',
    props: [
      ['title / metricValue', 'string', '—', 'Chart header and primary KPI figure']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[480px]">
        <ComboBarLineChartCard density={density} />
      </div>
    )
  },
  {
    slug: 'area-chart-card',
    title: 'Area Chart Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '4 variants · Single & Multi-Series Area',
    description:
      'Smooth multi-series area chart with translucent violet and blue gradient fills.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/area-chart-card',
    codeSnippet: `import { AreaChartCard } from '@/components/nftr-pro/area-chart-card';

export function Example() {
  return <AreaChartCard series="multi" />;
}`,
    tokensSummary: `--nftr-chart-1: #7C39ED
--nftr-chart-4: #60A5FA`,
    aiPrompt: 'Use @nftr-pro/area-chart-card for continuous throughput and traffic curves.',
    props: [
      ['series', '"single" | "multi"', '"multi"', 'Single violet curve or dual violet/blue comparison']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[480px]">
        <AreaChartCard density={density} series="multi" />
      </div>
    )
  },
  {
    slug: 'gauge-rings-card',
    title: 'Gauge & Concentric Rings Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '6 variants · Semi-Gauge & Concentric Rings',
    description:
      'Circular utilization rings and semi-gauge dial bound cleanly to NFTR chart tokens.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/gauge-rings-card',
    codeSnippet: `import { GaugeRingsCard } from '@/components/nftr-pro/gauge-rings-card';

export function Example() {
  return <GaugeRingsCard type="concentric-rings" headlineValue="78%" />;
}`,
    tokensSummary: `--nftr-chart-1: #7C39ED
--nftr-chart-3: #6366F1
--nftr-chart-4: #60A5FA`,
    aiPrompt: 'Use @nftr-pro/gauge-rings-card for capacity, quota, and multi-tier health dials.',
    props: [
      ['type', '"concentric-rings" | "semi-gauge"', '"concentric-rings"', 'Multi-ring or half-circle gauge']
    ],
    renderPreview: density => (
      <div className="grid w-full max-w-[660px] grid-cols-1 gap-4 sm:grid-cols-2">
        <GaugeRingsCard density={density} type="concentric-rings" />
        <GaugeRingsCard density={density} type="semi-gauge" title="SLO Budget" headlineValue="92%" />
      </div>
    )
  },
  {
    slug: 'heatmap-grid-card',
    title: 'Heatmap & Calendar Grid Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '6 variants · Load Matrix & Activity Grid',
    description:
      '5-level intensity heatmap using brand violet opacity stops for regional load and commit grids.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/heatmap-grid-card',
    codeSnippet: `import { HeatmapGridCard } from '@/components/nftr-pro/heatmap-grid-card';

export function Example() {
  return <HeatmapGridCard title="Regional Compute Load" metricValue="94.2% Peak" />;
}`,
    tokensSummary: `--nftr-chart-1: #7C39ED`,
    aiPrompt: 'Use @nftr-pro/heatmap-grid-card for time-of-day load matrices and contribution calendars.',
    props: [
      ['title / metricValue', 'string', '—', 'Card heading and peak summary']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[480px]">
        <HeatmapGridCard density={density} />
      </div>
    )
  },
  {
    slug: 'sankey-scatter-card',
    title: 'Sankey & Scatter Chart Cards',
    category: 'Pro Tables & Charts',
    variantsLabel: '4 variants · Flow Ribbons & Scatter Plot',
    description:
      'Visualizes multi-region traffic routing flows (Sankey) or latency-vs-throughput clusters (Scatter).',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/sankey-scatter-card',
    codeSnippet: `import { SankeyScatterCard } from '@/components/nftr-pro/sankey-scatter-card';

export function Example() {
  return <SankeyScatterCard type="sankey" />;
}`,
    tokensSummary: `--nftr-chart-1..5`,
    aiPrompt: 'Use @nftr-pro/sankey-scatter-card with type="sankey" or type="scatter".',
    props: [
      ['type', '"sankey" | "scatter"', '"sankey"', 'Flow ribbon diagram or bubble scatter distribution']
    ],
    renderPreview: density => (
      <div className="grid w-full max-w-[660px] grid-cols-1 gap-4 sm:grid-cols-2">
        <SankeyScatterCard density={density} type="sankey" title="Ingress Flow" metricValue="14.2k req/s" />
        <SankeyScatterCard density={density} type="scatter" title="Latency Clusters" metricValue="38 ms P95" />
      </div>
    )
  },
  {
    slug: 'acquisition-funnel-card',
    title: 'Acquisition Funnel Card',
    category: 'Pro Tables & Charts',
    variantsLabel: '2 variants · Multi-Stage Conversion Funnel',
    description:
      'Stepped conversion funnel showing stage counts and retention percentages across 4 harmonious chart stops.',
    tier: 'pro',
    installCmd: 'npx shadcn@latest add @nftr-pro/acquisition-funnel-card',
    codeSnippet: `import { AcquisitionFunnelCard } from '@/components/nftr-pro/acquisition-funnel-card';

export function Example() {
  return <AcquisitionFunnelCard title="Developer Adoption Funnel" metricValue="19.2% Activation" />;
}`,
    tokensSummary: `--nftr-chart-1..4`,
    aiPrompt: 'Use @nftr-pro/acquisition-funnel-card for signup, onboarding, and revenue conversion pipelines.',
    props: [
      ['steps', 'FunnelStep[]', 'DEFAULT_STEPS', 'Array of { label, count, pct } conversion stages']
    ],
    renderPreview: density => (
      <div className="w-full max-w-[460px]">
        <AcquisitionFunnelCard density={density} />
      </div>
    )
  }
];

export function getComponentDoc(slug: string) {
  return COMPONENT_DOCS.find(c => c.slug === slug);
}
