'use client';

import * as React from 'react';
import {
  BellIcon,
  CopyIcon,
  DownloadIcon,
  Edit2Icon,
  FilterIcon,
  GlobeIcon,
  PinIcon,
  PlusIcon,
  SettingsIcon,
  SparklesIcon,
  ZapIcon
} from '@nftr/icons';
import {
  Avatar,
  Button,
  ButtonGroup,
  IconButton,
  Kbd,
  Label,
  PillBadge,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Toggle,
  ToggleGroup
} from '@/components/nftr';
import type { NftrDensity } from '@/components/nftr-provider';

export interface ComponentDocSpec {
  slug: string;
  title: string;
  category: 'Pure Atoms' | 'Core Controls';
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
  }
];

export function getComponentDoc(slug: string) {
  return COMPONENT_DOCS.find(c => c.slug === slug);
}
