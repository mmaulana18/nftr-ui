'use client';

import * as React from 'react';
import {
  BellIcon,
  CalendarIcon,
  CopyIcon,
  DownloadIcon,
  Edit2Icon,
  FilterIcon,
  GlobeIcon,
  HomeIcon,
  MessageSquareIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
  UsersIcon,
  ZapIcon
} from '@nftr/icons';
import {
  Avatar,
  Breadcrumb,
  Button,
  ButtonGroup,
  Checkbox,
  Field,
  IconButton,
  InputField,
  InputGroup,
  InputOTP,
  Kbd,
  Label,
  Pagination,
  PillBadge,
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
  Toggle,
  ToggleGroup,
  TopRailSwitcher
} from '@/components/nftr';
import type { NftrDensity } from '@/components/nftr-provider';

export interface ComponentDocSpec {
  slug: string;
  title: string;
  category: 'Pure Atoms' | 'Core Controls' | 'Forms' | 'Navigation';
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
    renderPreview: density => (
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button variant="primary" size="md" density={density}>
            <SparklesIcon size={16} />
            Deploy Cluster
          </Button>
          <Button variant="secondary" size="md" density={density}>
            <PlusIcon size={16} />
            Add Endpoint
          </Button>
          <Button variant="subtle" size="md" density={density}>
            Subtle Action
          </Button>
          <Button variant="ghost" size="md" density={density}>
            Ghost
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button variant="primary" size="sm" density={density}>
            Small
          </Button>
          <Button variant="primary" size="md" density={density} forceFocus>
            Focused
          </Button>
          <Button variant="primary" size="lg" density={density}>
            Large Tactile
          </Button>
          <Button variant="primary" size="md" density={density} disabled>
            Disabled
          </Button>
        </div>
      </div>
    )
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
    renderPreview: density => (
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <IconButton variant="outline" size="md" density={density} showBadge aria-label="Notifications">
          <BellIcon size={16} />
        </IconButton>
        <IconButton variant="primary" size="md" density={density} aria-label="Generate">
          <SparklesIcon size={16} />
        </IconButton>
        <IconButton variant="primary" size="md" density={density} forceFocus aria-label="Focused">
          <ZapIcon size={16} />
        </IconButton>
        <IconButton variant="ghost" size="md" density={density} aria-label="Settings">
          <SettingsIcon size={16} />
        </IconButton>
        <IconButton variant="outline" size="sm" density={density} aria-label="Globe">
          <GlobeIcon size={15} />
        </IconButton>
        <IconButton variant="outline" size="lg" density={density} aria-label="Copy">
          <CopyIcon size={18} />
        </IconButton>
      </div>
    )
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
    renderPreview: density => (
      <div className="flex flex-col gap-3">
        <Checkbox density={density} defaultChecked label="Enable H100 burst auto-scaling" />
        <Checkbox density={density} defaultChecked="indeterminate" label="Select 3 of 5 inference clusters" />
        <Checkbox density={density} label="Send weekly CSV telemetry digest" />
        <Checkbox density={density} disabled label="Legacy TLS 1.1 (deprecated)" />
      </div>
    )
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
    renderPreview: density => (
      <div className="flex flex-col gap-4">
        <Switch density={density} defaultChecked label="Live Telemetry Stream (macOS)" platform="macos" />
        <Switch density={density} label="Strict Rate Limiter" platform="macos" />
        <Switch density={density} defaultChecked label="Mobile Push Alerts (iOS)" platform="ios" />
        <Switch density={density} disabled label="Maintenance Lock" />
      </div>
    )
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
    renderPreview: density => (
      <div className="flex w-full max-w-[260px] flex-col gap-1.5 rounded-[12px] border border-[var(--nftr-sidebar-border)] bg-[var(--nftr-sidebar-bg)] p-3">
        <SidebarNavItem density={density} label="Telemetry Overview" icon={<HomeIcon size={16} />} state="active" badge="14" />
        <SidebarNavItem density={density} label="Live Clusters" icon={<GlobeIcon size={16} />} state="default" />
        <SidebarNavItem density={density} label="API Keys" icon={<SettingsIcon size={16} />} state="default" badge="4" />
        <SidebarNavItem density={density} label="Active Brand CTA" icon={<SparklesIcon size={16} />} state="active-brand" />
      </div>
    )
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
  }
];

export function getComponentDoc(slug: string) {
  return COMPONENT_DOCS.find(c => c.slug === slug);
}
