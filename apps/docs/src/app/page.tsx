'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircleIcon,
  CheckIcon,
  CommandIcon,
  CpuIcon,
  GlobeIcon,
  ServerIcon,
  SparklesIcon,
  ZapIcon
} from '@nftr/icons';
import {
  Button,
  Checkbox,
  PillBadge,
  ProgressMeters,
  Slider,
  StepLineChartCard,
  Switch
} from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

type StageTab = 'pulsegrid' | 'controls' | 'tokens';

export default function LandingPage() {
  const { density, surface, setSurface, strokeLabel } = useNftr();
  const [stageTab, setStageTab] = React.useState<StageTab>('pulsegrid');
  const [deployCount, setDeployCount] = React.useState(0);
  const [autoScale, setAutoScale] = React.useState(true);
  const [strictTokens, setStrictTokens] = React.useState(true);
  const [quotaLimit, setQuotaLimit] = React.useState(84);
  const [alertDismissed, setAlertDismissed] = React.useState(false);

  return (
    <main className="flex flex-col">
      {/* Hero Section (Full Screen Viewport, Centered) */}
      <section className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-[1280px] flex-col items-center justify-center px-6 py-12 text-center lg:px-10">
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
            <Button variant="primary" size="lg" density="relaxed">
              <SparklesIcon size={16} />
              Browse Components
            </Button>
          </Link>
          <Link href="/docs/installation" className="no-underline">
            <Button variant="secondary" size="lg" density="relaxed">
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
                  ['controls', 'Interactive Controls'],
                  ['tokens', 'Surface Looks']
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
              <DemoControls />
              <PillBadge tone="neutral" showDot>
                Icon: {strokeLabel}
              </PillBadge>
            </div>
          </div>

          {/* Isolated Demo Stage Body */}
          <DemoStage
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
                    { icon: ServerIcon, label: 'Active Clusters', value: `${14 + deployCount} Regions`, delta: '+12.4%' },
                    { icon: ZapIcon, label: 'Monthly Inference Spend', value: '$142,890', delta: '+8.4%' },
                    { icon: CpuIcon, label: 'Global P95 Latency', value: `${Math.max(24, 38 - deployCount * 2)} ms`, delta: '-11.0%' }
                  ].map(kpi => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="nftr-surface-elevated flex flex-col gap-3 rounded-[12px] border border-[var(--nftr-border-default)]"
                        style={{ padding: 'var(--nftr-card-padding)' }}
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] text-[var(--nftr-text-secondary)]">
                          <Icon size={16} />
                        </div>
                        <span className="text-[13px] text-[var(--nftr-text-secondary)]">{kpi.label}</span>
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-[24px] font-semibold leading-7 tracking-[-0.02em] tabular-nums text-[var(--nftr-text-strong)]">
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

                {/* Split Row: Hover-Interactive Step-Line Chart + Right Stack */}
                <div className="grid grid-cols-1 gap-[var(--nftr-grid-gutter)] lg:grid-cols-[1fr_390px]">
                  <StepLineChartCard density={density} />

                  {/* Right Stack: Interactive Alert + Cluster Allocation */}
                  <div className="flex flex-col gap-[var(--nftr-card-gap)]">
                    <div
                      className="nftr-surface-elevated rounded-[12px] border border-[var(--nftr-border-default)]"
                      style={{ padding: 'var(--nftr-card-padding)' }}
                    >
                      {alertDismissed ? (
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[13px] text-[var(--nftr-text-secondary)]">
                            Quota alert acknowledged.
                          </span>
                          <Button
                            variant="subtle"
                            size="sm"
                            density={density}
                            onClick={() => setAlertDismissed(false)}
                          >
                            Restore
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[var(--nftr-status-warning-subtle)] text-[var(--nftr-status-warning)]">
                              <AlertCircleIcon size={15} />
                            </span>
                            <button
                              type="button"
                              onClick={() => setAlertDismissed(true)}
                              className="cursor-pointer text-[12px] text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]"
                            >
                              Dismiss
                            </button>
                          </div>
                          <h3 className="mt-3 text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                            US-West H100 Quota at {quotaLimit}%
                          </h3>
                          <p className="mt-1.5 text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
                            Auto-scaling policy {autoScale ? 'will provision' : 'is paused for'} 4 burst nodes when utilization passes 90%.
                          </p>
                        </>
                      )}
                    </div>

                    <div
                      className="nftr-surface-elevated flex flex-1 flex-col justify-between gap-4 rounded-[12px] border border-[var(--nftr-border-default)]"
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
                        <ProgressMeters
                          density={density}
                          type="linear-progress"
                          label="H100 Inference Pool"
                          value={Math.min(100, quotaLimit)}
                          tone={quotaLimit >= 85 ? 'warning' : 'positive'}
                        />
                        <ProgressMeters
                          density={density}
                          type="linear-progress"
                          label="L40S Batch Workers"
                          value={54}
                          tone="brand"
                        />
                        <ProgressMeters
                          density={density}
                          type="linear-progress"
                          label="Edge Rerankers"
                          value={31}
                          tone="positive"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {stageTab === 'controls' && (
              <div className="nftr-surface-elevated mx-auto flex w-full max-w-[780px] flex-col gap-6 rounded-[14px] border border-[var(--nftr-border-default)] p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      density={density}
                      onClick={() => setDeployCount(c => c + 1)}
                    >
                      {deployCount > 0 ? <CheckIcon size={16} /> : <SparklesIcon size={16} />}
                      {deployCount > 0 ? `Deployed (${deployCount})` : 'Deploy Cluster'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      density={density}
                      onClick={() => setDeployCount(0)}
                    >
                      Reset
                    </Button>
                    <Button variant="subtle" size="md" density={density} forceFocus>
                      Focused Ring
                    </Button>
                  </div>

                  <PillBadge tone="purple" showDot>
                    {density} · {surface} look
                  </PillBadge>
                </div>

                <div className="grid grid-cols-1 gap-5 border-t border-[var(--nftr-border-subtle)] pt-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <Switch
                      density={density}
                      label="Auto-scale burst nodes"
                      checked={autoScale}
                      onCheckedChange={setAutoScale}
                    />
                    <Checkbox
                      density={density}
                      label="Enforce 0 raw hex tokens"
                      checked={strictTokens}
                      onCheckedChange={setStrictTokens}
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-2">
                    <Slider
                      label="Quota alert threshold"
                      value={quotaLimit}
                      min={40}
                      max={100}
                      onValueChange={setQuotaLimit}
                    />
                  </div>
                </div>
              </div>
            )}

            {stageTab === 'tokens' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setSurface('soft')}
                  className={cn(
                    'nftr-surface-flat cursor-pointer rounded-[12px] p-5 text-left transition-all',
                    surface === 'soft' && 'ring-2 ring-[var(--nftr-brand-primary)]'
                  )}
                >
                  <PillBadge tone="neutral">Look 1 · Soft</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Soft Fill-Driven Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    Zero component strokes—inputs and controls step cleanly in tonal fill contrast.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setSurface('crisp')}
                  className={cn(
                    'nftr-surface-elevated cursor-pointer rounded-[12px] p-5 text-left transition-all',
                    surface === 'crisp' && 'ring-2 ring-[var(--nftr-brand-primary)]'
                  )}
                >
                  <PillBadge tone="purple">Look 2 · Crisp</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Crisp Stroke Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    1px hairline borders paired with soft layered elevation and tactile buttons.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setSurface('glass')}
                  className={cn(
                    'nftr-surface-glass cursor-pointer rounded-[12px] p-5 text-left transition-all',
                    surface === 'glass' && 'ring-2 ring-[var(--nftr-brand-primary)]'
                  )}
                >
                  <PillBadge tone="blue">Look 3 · Glass</PillBadge>
                  <h3 className="mt-3 text-[15px] font-medium text-[var(--nftr-text-strong)]">
                    Glass Frosted Surface
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--nftr-text-secondary)]">
                    <code>blur(24px) saturate(1.6)</code> with 92% lit top rim over gradient stages.
                  </p>
                </button>
              </div>
            )}
          </DemoStage>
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
              title: 'Soft, Crisp & Glass',
              desc: 'Switch seamlessly between fill-driven Soft, hairline Crisp, and 24px frosted Glass looks.'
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
