'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircleIcon,
  CommandIcon,
  CpuIcon,
  DownloadIcon,
  GlobeIcon,
  ServerIcon,
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon
} from '@nftr/icons';
import { Button, PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DensitySwitcher } from '@/components/density-switcher';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type StageTab = 'pulsegrid' | 'controls' | 'tokens';
type Horizon = 'daily' | 'weekly' | 'monthly' | 'yearly';

const CHART_SERIES: Record<
  Horizon,
  { headline: string; delta: string; subtitle: string; tooltip: string; labels: string[]; current: string; previous: string }
> = {
  daily: {
    headline: '$2,340',
    delta: '+6.1%',
    subtitle: 'vs. $2,205 yesterday',
    tooltip: '$412 · 16:00',
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
    current: 'M 0 132 H 95 V 118 H 190 V 88 H 285 V 62 H 380 V 44 H 475 V 74 H 570 V 102 H 640',
    previous: 'M 0 144 H 95 V 134 H 190 V 108 H 285 V 86 H 380 V 72 H 475 V 92 H 570 V 116 H 640'
  },
  weekly: {
    headline: '$12,480',
    delta: '+9.4%',
    subtitle: 'vs. $11,408 last week',
    tooltip: '$2,340 · Thu',
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    current: 'M 0 124 H 95 V 98 H 190 V 106 H 285 V 72 H 380 V 46 H 475 V 68 H 570 V 114 H 640',
    previous: 'M 0 136 H 95 V 118 H 190 V 124 H 285 V 96 H 380 V 78 H 475 V 90 H 570 V 128 H 640'
  },
  monthly: {
    headline: '$54,920',
    delta: '+14.2%',
    subtitle: 'vs. $48,091 last month',
    tooltip: '$16,120 · W3',
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
    current: 'M 0 138 H 95 V 110 H 190 V 84 H 285 V 54 H 380 V 64 H 475 V 48 H 570 V 66 H 640',
    previous: 'M 0 146 H 95 V 126 H 190 V 104 H 285 V 84 H 380 V 90 H 475 V 78 H 570 V 94 H 640'
  },
  yearly: {
    headline: '$642,890',
    delta: '+28.6%',
    subtitle: 'vs. $499,914 last year',
    tooltip: '$74,200 · Q3',
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'],
    current: 'M 0 142 H 95 V 122 H 190 V 96 H 285 V 76 H 380 V 48 H 475 V 38 H 570 V 52 H 640',
    previous: 'M 0 150 H 95 V 136 H 190 V 118 H 285 V 100 H 380 V 84 H 475 V 72 H 570 V 88 H 640'
  }
};

export default function LandingPage() {
  const { density, strokeLabel } = useNftr();
  const [stageTab, setStageTab] = React.useState<StageTab>('pulsegrid');
  const [horizon, setHorizon] = React.useState<Horizon>('weekly');

  const activeSeries = CHART_SERIES[horizon];

  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 pt-16 pb-12 text-center lg:px-10">
        <PillBadge tone="purple" showDot>
          Open-Code Registry · 541 Tokens · 65 Multi-Density Masters
        </PillBadge>

        <h1 className="mt-5 max-w-[780px] text-[40px] font-semibold leading-[48px] tracking-[-0.03em] text-[var(--nftr-text-strong)] sm:text-[48px] sm:leading-[56px]">
          Design-system precision,
          <br />
          owned in your codebase.
        </h1>

        <p className="mt-5 max-w-[650px] text-[16px] leading-[var(--nftr-leading-16)] text-[var(--nftr-text-secondary)]">
          65 multi-density React components, 541 Figma variables, and 57 stroke-only icons—calibrated
          for Tailwind CSS v4, shadcn CLI, and AI coding agents.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/components" className="no-underline">
            <Button variant="primary" size="lg" density={density}>
              <SparklesIcon size={16} />
              Browse Components
            </Button>
          </Link>
          <Link href="/docs/installation" className="no-underline">
            <Button variant="secondary" size="lg" density={density}>
              <CommandIcon size={16} />
              Installation Guide
            </Button>
          </Link>
        </div>

        {/* Quick CLI Install Bar */}
        <div className="mt-5 inline-flex items-center gap-4 rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] py-1.5 pr-2 pl-4">
          <code className="font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
            $ npx shadcn add @nftr/theme
          </code>
          <CopyButton value="npx shadcn add @nftr/theme" />
        </div>
      </section>

      {/* Interactive Showcase Stage */}
      <section id="showcase" className="mx-auto w-full max-w-[1280px] px-6 pb-14 lg:px-10">
        <div className="overflow-hidden rounded-[16px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]">
          {/* Stage Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-6 py-3.5">
            <div className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
              {(
                [
                  ['pulsegrid', 'PulseGrid Demo'],
                  ['controls', 'Controls'],
                  ['tokens', 'Tokens']
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStageTab(key)}
                  className={cn(
                    'cursor-pointer rounded-[6px] px-3 py-1 text-[13px] font-medium transition-all',
                    stageTab === key
                      ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                      : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DensitySwitcher />
              <PillBadge tone="neutral" showDot>
                Stroke: {strokeLabel}
              </PillBadge>
            </div>
          </div>

          {/* Stage Body */}
          <div
            className="bg-[var(--nftr-surface-canvas)]"
            style={{
              padding: 'var(--nftr-card-padding)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--nftr-card-gap)'
            }}
          >
            {stageTab === 'pulsegrid' && (
              <>
                {/* 3 KPI Cards */}
                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-3">
                  {[
                    { icon: ServerIcon, label: 'Active Clusters', value: '14 Regions', delta: '+12.4%' },
                    { icon: ZapIcon, label: 'Monthly Inference Spend', value: '$142,890', delta: '+8.4%' },
                    { icon: CpuIcon, label: 'Global P95 Latency', value: '38 ms', delta: '-11.0%' }
                  ].map(kpi => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="flex flex-col gap-3 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
                        style={{ padding: 'var(--nftr-card-padding)' }}
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] text-[var(--nftr-text-secondary)]">
                          <Icon size={16} />
                        </div>
                        <span className="text-[13px] text-[var(--nftr-text-secondary)]">{kpi.label}</span>
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-[24px] font-semibold leading-7 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
                            {kpi.value}
                          </strong>
                          <PillBadge tone="green" showDot>
                            {kpi.delta}
                          </PillBadge>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Split Row: Step-Line Chart + Right Stack */}
                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] lg:grid-cols-[1fr_390px]">
                  {/* Step-Line Chart Card */}
                  <div
                    className="flex flex-col justify-between gap-5 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
                    style={{ padding: 'var(--nftr-card-padding)' }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
                          API Inference Spend
                        </p>
                        <p className="mt-1 text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
                          {activeSeries.headline}
                        </p>
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-[var(--nftr-text-secondary)]">
                          <TrendingUpIcon size={13} className="text-[var(--nftr-status-positive)]" />
                          <span className="font-medium text-[var(--nftr-status-positive)]">
                            {activeSeries.delta}
                          </span>
                          <span>{activeSeries.subtitle}</span>
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
                          {(['daily', 'weekly', 'monthly', 'yearly'] as const).map(h => (
                            <button
                              key={h}
                              type="button"
                              onClick={() => setHorizon(h)}
                              className={cn(
                                'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium capitalize transition-all',
                                horizon === h
                                  ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                                  : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                              )}
                            >
                              {h}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-[12px] text-[var(--nftr-text-secondary)]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-1)]" />
                            Current period
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-4)]" />
                            Previous period
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Orthogonal 90° Step-Line SVG */}
                    <div className="relative pt-4">
                      <div className="pointer-events-none absolute top-1 left-[58%] -translate-x-1/2 rounded-[6px] bg-[var(--nftr-text-strong)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm">
                        {activeSeries.tooltip}
                      </div>
                      <svg viewBox="0 0 640 165" className="h-[175px] w-full overflow-visible">
                        {[32, 74, 116, 158].map(y => (
                          <line
                            key={y}
                            x1="0"
                            y1={y}
                            x2="640"
                            y2={y}
                            stroke="var(--nftr-border-subtle)"
                            strokeWidth="1"
                          />
                        ))}
                        <path
                          d={activeSeries.previous}
                          fill="none"
                          stroke="var(--nftr-chart-4)"
                          strokeWidth="1.5"
                        />
                        <path
                          d={activeSeries.current}
                          fill="none"
                          stroke="var(--nftr-chart-1)"
                          strokeWidth="2"
                        />
                        <circle
                          cx="380"
                          cy="46"
                          r="4.5"
                          fill="var(--nftr-chart-1)"
                          stroke="var(--nftr-surface-canvas)"
                          strokeWidth="2"
                        />
                      </svg>
                      <div className="mt-2 flex justify-between text-[11px] text-[var(--nftr-text-muted)]">
                        {activeSeries.labels.map(lbl => (
                          <span key={lbl}>{lbl}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--nftr-border-subtle)] pt-3.5 text-[13px]">
                      <span className="font-medium text-[var(--nftr-text-strong)]">
                        View detailed breakdown →
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--nftr-text-secondary)]">
                        <DownloadIcon size={14} />
                        Download CSV
                      </span>
                    </div>
                  </div>

                  {/* Right Stack: Alert + Cluster Allocation */}
                  <div className="flex flex-col gap-[var(--nftr-card-gap)]">
                    <div
                      className="rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
                      style={{ padding: 'var(--nftr-card-padding)' }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[var(--nftr-status-warning-subtle)] text-[var(--nftr-status-warning)]">
                          <AlertCircleIcon size={15} />
                        </span>
                        <span className="text-[12px] text-[var(--nftr-text-muted)]">Live</span>
                      </div>
                      <h3 className="mt-3 text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                        US-West H100 Quota at 84%
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
                        Auto-scaling policy will provision 4 burst nodes when utilization passes 90%.
                      </p>
                    </div>

                    <div
                      className="flex flex-1 flex-col justify-between gap-4 rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
                      style={{ padding: 'var(--nftr-card-padding)' }}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-[16px] font-medium text-[var(--nftr-text-strong)]">
                          Cluster Allocation
                        </h3>
                        <PillBadge tone="green" showDot>
                          Healthy
                        </PillBadge>
                      </div>

                      <div className="flex flex-col gap-3.5">
                        {[
                          { label: 'H100 Inference Pool', pct: 78 },
                          { label: 'L40S Batch Workers', pct: 54 },
                          { label: 'Edge Rerankers', pct: 31 }
                        ].map(item => (
                          <div key={item.label} className="flex flex-col gap-1.5">
                            <span className="text-[13px] text-[var(--nftr-text-secondary)]">
                              {item.label}
                            </span>
                            <div className="flex items-center gap-3">
                              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--nftr-surface-control)]">
                                <div
                                  className="h-full rounded-full bg-[var(--nftr-status-positive)] transition-all"
                                  style={{ width: `${item.pct}%` }}
                                />
                              </div>
                              <span className="w-9 text-right font-mono text-[12px] font-medium text-[var(--nftr-text-strong)]">
                                {item.pct}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {stageTab === 'controls' && (
              <div className="flex flex-col items-center justify-center gap-6 py-12">
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <Button variant="primary" size="md" density={density}>
                    <SparklesIcon size={16} />
                    Deploy Cluster
                  </Button>
                  <Button variant="secondary" size="md" density={density}>
                    Secondary Tactile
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
                    Focused Double-Ring
                  </Button>
                  <Button variant="primary" size="lg" density={density}>
                    Large Tactile
                  </Button>
                  <Button variant="primary" size="md" density={density} disabled>
                    Disabled
                  </Button>
                </div>
              </div>
            )}

            {stageTab === 'tokens' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="nftr-surface-flat rounded-[12px] p-5">
                  <PillBadge tone="neutral">Look 1 · flat</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Flat Hairline Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    <code>--nftr-surface-flat</code> + <code>--nftr-border-subtle</code> for calm
                    sections and sidebars.
                  </p>
                </div>
                <div className="nftr-surface-elevated rounded-[12px] p-5">
                  <PillBadge tone="purple">Look 2 · elevated</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Elevated Soft Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    <code>--nftr-effect-card-elevated-soft</code> with soft layered elevation.
                  </p>
                </div>
                <div className="nftr-surface-glass rounded-[12px] p-5">
                  <PillBadge tone="blue">Look 3 · glass</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Glass Translucent Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    <code>backdrop-filter: blur(16px)</code> with crisp inner top highlight.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Pillars Strip */}
      <section className="mx-auto w-full max-w-[1280px] px-6 pb-16 lg:px-10">
        <h2 className="text-[20px] font-semibold leading-[var(--nftr-leading-20)] tracking-[-0.01em] text-[var(--nftr-text-strong)]">
          Built for calm precision across every screen
        </h2>
        <p className="mt-1.5 text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
          Every component ships directly from NFTR Figma tokens into your repository—zero runtime
          lock-in.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-[var(--nftr-grid-gutter)] md:grid-cols-3">
          {[
            {
              icon: SparklesIcon,
              badge: '58/65 Masters',
              title: 'Multi-Density System',
              desc: 'Switch smoothly between Tight, Normal, and Relaxed spacing—including calibrated 1–1.25px icon strokes.'
            },
            {
              icon: GlobeIcon,
              badge: '3 Official Looks',
              title: 'Flat, Elevated & Glass',
              desc: 'Soft hairline borders, subtle tactile button depth, and translucent glass surfaces bound to 541 tokens.'
            },
            {
              icon: CommandIcon,
              badge: 'MCP + SKILL.md',
              title: 'AI-Agent Native Registry',
              desc: 'Install components via shadcn CLI or let Cursor, Claude Code, and Antigravity wire them directly via MCP.'
            }
          ].map(feat => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="nftr-surface-flat flex flex-col gap-3.5 rounded-[12px]"
                style={{ padding: 'var(--nftr-card-padding)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-brand-primary)]">
                    <Icon size={18} />
                  </span>
                  <PillBadge tone="neutral" showDot={false}>
                    {feat.badge}
                  </PillBadge>
                </div>
                <h3 className="text-[16px] font-medium text-[var(--nftr-text-strong)]">
                  {feat.title}
                </h3>
                <p className="text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-[13px] lg:px-10">
          <span className="text-[var(--nftr-text-muted)]">
            NFTR UI · MIT Open Source (@nftr) &amp; Pro (@nftr-pro) · Synced from Figma NFTR
            COMPONENT
          </span>
          <div className="flex items-center gap-5 text-[var(--nftr-text-secondary)]">
            <Link href="/docs/installation" className="hover:text-[var(--nftr-text-strong)] no-underline">
              Docs
            </Link>
            <Link href="/components" className="hover:text-[var(--nftr-text-strong)] no-underline">
              Components
            </Link>
            <Link href="/blocks" className="hover:text-[var(--nftr-text-strong)] no-underline">
              Blocks
            </Link>
            <Link href="/docs/mcp" className="hover:text-[var(--nftr-text-strong)] no-underline">
              MCP Guide
            </Link>
            <Link href="/pricing" className="hover:text-[var(--nftr-text-strong)] no-underline">
              Pricing
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
