'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ActivityIcon,
  BarChart2Icon,
  CpuIcon,
  GlobeIcon,
  HomeIcon,
  PlugIcon,
  ServerIcon,
  SettingsIcon,
  SparklesIcon,
  ZapIcon
} from '@nftr/icons';
import {
  AcquisitionFunnelCard,
  Alert,
  AreaChartCard,
  Button,
  Card,
  DataTable,
  EmptyState,
  GaugeRingsCard,
  KpiCard,
  OnboardingAuthCard,
  PillBadge,
  ProgressMeters,
  SidebarNavItem,
  StepLineChartCard,
  VerticalBarChartCard
} from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DensitySwitcher } from '@/components/density-switcher';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type ScreenKey = 'overview' | 'empty' | 'matrix';

const SAMPLE_CLUSTERS = [
  { id: '1', primary: 'us-west-h100-prod', category: 'H100', status: 'Healthy' as const, date: 'Live', amount: '$48,200', numericValue: 48200 },
  { id: '2', primary: 'eu-central-l40s-batch', category: 'L40S', status: 'Warning' as const, date: '2m ago', amount: '$24,910', numericValue: 24910 },
  { id: '3', primary: 'ap-east-edge-rerank', category: 'Edge', status: 'Healthy' as const, date: '4m ago', amount: '$9,480', numericValue: 9480 },
  { id: '4', primary: 'us-east-a10g-staging', category: 'A10G', status: 'Degraded' as const, date: '9m ago', amount: '$4,120', numericValue: 4120 }
];

export default function BlocksShowcasePage() {
  const { density, strokeLabel } = useNftr();
  const [screen, setScreen] = React.useState<ScreenKey>('overview');

  return (
    <main className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-6 py-10 lg:px-10">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
              Blocks &amp; PulseGrid Templates
            </h1>
            <PillBadge tone="purple" showDot>
              @nftr-pro · 3 Full Screens
            </PillBadge>
          </div>
          <p className="max-w-[680px] text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            Production dashboard screens built 100% from NFTR Relaxed Mode components, 541 tokens,
            and 57 stroke-only icons—switch between all 3 PulseGrid screens live below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <DensitySwitcher />
          <Link href="/pricing" className="no-underline">
            <Button variant="primary" size="md" density={density}>
              <SparklesIcon size={15} />
              Unlock @nftr-pro
            </Button>
          </Link>
        </div>
      </header>

      {/* Screen Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
        <div className="inline-flex flex-wrap items-center gap-1.5">
          {(
            [
              ['overview', '01 · Overview (Active Telemetry)'],
              ['empty', '02 · Empty Onboarding Workspace'],
              ['matrix', '03 · Timeframe Matrix (4 Horizons)']
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setScreen(id)}
              className={cn(
                'cursor-pointer rounded-[7px] px-3 py-1.5 text-[13px] font-medium transition-all',
                screen === id
                  ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                  : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <PillBadge tone="neutral" showDot>
            Density: {density} · {strokeLabel}
          </PillBadge>
          <CopyButton value="npx shadcn@latest add @nftr-pro/step-line-chart-card @nftr-pro/data-table" label="Copy CLI" />
        </div>
      </div>

      {/* Interactive App Frame */}
      <section className="overflow-hidden rounded-[16px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-canvas)] shadow-[var(--nftr-effect-card-elevated-soft)]">
        <div className="grid min-h-[760px] grid-cols-1 lg:grid-cols-[236px_1fr]">
          {/* App Sidebar */}
          <aside className="hidden flex-col justify-between border-r border-[var(--nftr-sidebar-border)] bg-[var(--nftr-sidebar-bg)] p-4 lg:flex">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]">
                    <ActivityIcon size={15} />
                  </span>
                  <span className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                    PulseGrid
                  </span>
                </div>
                <PillBadge tone="green" showDot>
                  Live
                </PillBadge>
              </div>

              <div className="flex flex-col gap-1">
                <SidebarNavItem
                  density={density}
                  label="Overview"
                  icon={<HomeIcon size={16} />}
                  state={screen === 'overview' ? 'active' : 'default'}
                  badge="14"
                  onClick={() => setScreen('overview')}
                />
                <SidebarNavItem
                  density={density}
                  label="Onboarding"
                  icon={<PlugIcon size={16} />}
                  state={screen === 'empty' ? 'active' : 'default'}
                  onClick={() => setScreen('empty')}
                />
                <SidebarNavItem
                  density={density}
                  label="Timeframe Matrix"
                  icon={<BarChart2Icon size={16} />}
                  state={screen === 'matrix' ? 'active' : 'default'}
                  badge="4"
                  onClick={() => setScreen('matrix')}
                />
                <SidebarNavItem
                  density={density}
                  label="Regions"
                  icon={<GlobeIcon size={16} />}
                  state="default"
                />
                <SidebarNavItem
                  density={density}
                  label="Settings"
                  icon={<SettingsIcon size={16} />}
                  state="default"
                />
              </div>
            </div>

            <Card variant="flat" density="tight" title="Monthly Credits">
              <ProgressMeters
                type="linear-progress"
                label="Quota used"
                value={screen === 'empty' ? 0 : 78}
                tone="brand"
              />
            </Card>
          </aside>

          {/* Main Workspace Canvas */}
          <div
            className="flex min-w-0 flex-col"
            style={{ padding: 'var(--nftr-card-padding)', gap: 'var(--nftr-card-gap)' }}
          >
            {/* Screen 1: Overview */}
            {screen === 'overview' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-semibold leading-7 text-[var(--nftr-text-strong)]">
                      Telemetry Overview
                    </h2>
                    <p className="text-[13px] text-[var(--nftr-text-secondary)]">
                      Live inference spend, throughput, and P95 latency across 14 regions.
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Button variant="secondary" size="md" density={density}>
                      Export CSV
                    </Button>
                    <Button variant="primary" size="md" density={density}>
                      <SparklesIcon size={15} />
                      Deploy Cluster
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-3">
                  <KpiCard density={density} layout="with-icon" icon={<ServerIcon size={16} />} label="Active Clusters" value="14 Regions" trend="+12.4%" />
                  <KpiCard density={density} layout="with-icon" icon={<ZapIcon size={16} />} label="Monthly Inference Spend" value="$142,890" trend="+8.4%" />
                  <KpiCard density={density} layout="sparkline" icon={<CpuIcon size={16} />} label="Global P95 Latency" value="38 ms" trend="-11.0%" />
                </div>

                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] xl:grid-cols-[1fr_360px]">
                  <StepLineChartCard density={density} defaultPeriod="weekly" className="h-full" />

                  <div className="flex flex-col gap-[var(--nftr-card-gap)]">
                    <Alert
                      density={density}
                      layout="alert-card"
                      tone="warning"
                      title="US-West H100 Quota at 84%"
                      description="Auto-scaling policy will provision 4 burst nodes when utilization passes 90%."
                      date="Live"
                    />
                    <Card
                      variant="elevated"
                      density={density}
                      title="Cluster Allocation"
                      action={<PillBadge tone="green">Healthy</PillBadge>}
                      className="flex-1"
                    >
                      <div className="flex flex-col gap-3.5">
                        <ProgressMeters type="linear-progress" label="H100 Inference Pool" value={78} tone="positive" />
                        <ProgressMeters type="linear-progress" label="L40S Batch Workers" value={54} tone="positive" />
                        <ProgressMeters type="linear-progress" label="Edge Rerankers" value={31} tone="positive" />
                      </div>
                    </Card>
                  </div>
                </div>

                <DataTable density={density} rows={SAMPLE_CLUSTERS} />
              </>
            )}

            {/* Screen 2: Empty Onboarding Workspace */}
            {screen === 'empty' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-semibold leading-7 text-[var(--nftr-text-strong)]">
                      Empty Onboarding Workspace
                    </h2>
                    <p className="text-[13px] text-[var(--nftr-text-secondary)]">
                      First-run experience before any inference stream has been connected.
                    </p>
                  </div>
                  <PillBadge tone="neutral">0% Quota Used</PillBadge>
                </div>

                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] xl:grid-cols-[1fr_400px]">
                  <div className="flex flex-col gap-[var(--nftr-card-gap)]">
                    <EmptyState
                      density={density}
                      icon={<PlugIcon size={20} />}
                      title="Connect your first telemetry stream"
                      description="Install the PulseGrid agent or paste your Cloudflare Worker endpoint to begin real-time inference monitoring."
                      actions={
                        <>
                          <Button variant="primary" density={density} onClick={() => setScreen('overview')}>
                            <SparklesIcon size={15} />
                            Load Sample Telemetry
                          </Button>
                          <Link href="/docs/installation" className="no-underline">
                            <Button variant="secondary" density={density}>
                              Read SDK Docs
                            </Button>
                          </Link>
                        </>
                      }
                    />
                    <Card variant="flat" density={density} title="Workspace Readiness Checklist">
                      <div className="flex flex-col gap-3">
                        <ProgressMeters type="linear-progress" label="Connected GPU Clusters" value={0} tone="brand" />
                        <ProgressMeters type="segmented-ticks" label="Onboarding Steps Completed" value={25} tone="brand" />
                      </div>
                    </Card>
                  </div>

                  <div className="flex justify-center">
                    <OnboardingAuthCard density={density} brandName="PulseGrid" defaultStep="workspace-setup" />
                  </div>
                </div>
              </>
            )}

            {/* Screen 3: Timeframe Matrix */}
            {screen === 'matrix' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-semibold leading-7 text-[var(--nftr-text-strong)]">
                      Timeframe Matrix (Daily · Weekly · Monthly · Yearly)
                    </h2>
                    <p className="text-[13px] text-[var(--nftr-text-secondary)]">
                      All 4 Step-Line horizons plus harmonious non-neon NFTR Pro charts side by side.
                    </p>
                  </div>
                  <PillBadge tone="purple">8 Pro Chart Cards</PillBadge>
                </div>

                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] xl:grid-cols-2">
                  <StepLineChartCard density={density} title="Daily Inference Spend" defaultPeriod="daily" showFooter={false} />
                  <StepLineChartCard density={density} title="Weekly Inference Spend" defaultPeriod="weekly" showFooter={false} />
                  <StepLineChartCard density={density} title="Monthly Inference Spend" defaultPeriod="monthly" showFooter={false} />
                  <StepLineChartCard density={density} title="Yearly Inference Spend" defaultPeriod="yearly" showFooter={false} />
                </div>

                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-2">
                  <VerticalBarChartCard density={density} />
                  <AreaChartCard density={density} />
                  <GaugeRingsCard density={density} />
                  <AcquisitionFunnelCard density={density} />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
