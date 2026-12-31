'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type ChartHorizon = 'daily' | 'weekly' | 'monthly' | 'yearly';

const HORIZON_DATA: Record<
  ChartHorizon,
  {
    headline: string;
    delta: string;
    subtitle: string;
    tooltip: string;
    labels: string[];
    currentPath: string;
    previousPath: string;
    dot: { x: number; y: number };
  }
> = {
  daily: {
    headline: '$2,340',
    delta: '+6.1%',
    subtitle: 'vs. $2,205 yesterday',
    tooltip: '$412 · 16:00',
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
    currentPath: 'M 0 132 H 95 V 118 H 190 V 88 H 285 V 62 H 380 V 44 H 475 V 74 H 570 V 102 H 640',
    previousPath: 'M 0 144 H 95 V 134 H 190 V 108 H 285 V 86 H 380 V 72 H 475 V 92 H 570 V 116 H 640',
    dot: { x: 380, y: 44 }
  },
  weekly: {
    headline: '$12,480',
    delta: '+9.4%',
    subtitle: 'vs. $11,408 last week',
    tooltip: '$2,340 · Thu',
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    currentPath: 'M 0 124 H 95 V 98 H 190 V 106 H 285 V 72 H 380 V 46 H 475 V 68 H 570 V 114 H 640',
    previousPath: 'M 0 136 H 95 V 118 H 190 V 124 H 285 V 96 H 380 V 78 H 475 V 90 H 570 V 128 H 640',
    dot: { x: 380, y: 46 }
  },
  monthly: {
    headline: '$54,920',
    delta: '+14.2%',
    subtitle: 'vs. $48,091 last month',
    tooltip: '$16,120 · W3',
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
    currentPath: 'M 0 138 H 95 V 110 H 190 V 84 H 285 V 54 H 380 V 64 H 475 V 48 H 570 V 66 H 640',
    previousPath: 'M 0 146 H 95 V 126 H 190 V 104 H 285 V 84 H 380 V 90 H 475 V 78 H 570 V 94 H 640',
    dot: { x: 475, y: 48 }
  },
  yearly: {
    headline: '$642,890',
    delta: '+28.6%',
    subtitle: 'vs. $499,914 last year',
    tooltip: '$74,200 · Sep',
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'],
    currentPath: 'M 0 142 H 95 V 122 H 190 V 96 H 285 V 76 H 380 V 48 H 475 V 38 H 570 V 52 H 640',
    previousPath: 'M 0 150 H 95 V 136 H 190 V 118 H 285 V 100 H 380 V 84 H 475 V 72 H 570 V 88 H 640',
    dot: { x: 475, y: 38 }
  }
};

export interface StepLineChartCardProps {
  title?: string;
  period?: ChartHorizon;
  defaultPeriod?: ChartHorizon;
  onPeriodChange?: (p: ChartHorizon) => void;
  showLegend?: boolean;
  showTooltip?: boolean;
  showFooter?: boolean;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function StepLineChartCard({
  title = 'API Inference Spend',
  period: controlledPeriod,
  defaultPeriod = 'weekly',
  onPeriodChange,
  showLegend = true,
  showTooltip = true,
  showFooter = true,
  density = 'relaxed',
  className
}: StepLineChartCardProps) {
  const [internal, setInternal] = React.useState<ChartHorizon>(defaultPeriod);
  const current = controlledPeriod ?? internal;
  const series = HORIZON_DATA[current];

  const select = (p: ChartHorizon) => {
    if (controlledPeriod === undefined) setInternal(p);
    onPeriodChange?.(p);
  };

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="step-line-chart-card"
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex w-full flex-col justify-between gap-5 rounded-[12px]',
        pad,
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
          <p className="mt-1 text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
            {series.headline}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--nftr-text-secondary)]">
            <span className="font-medium text-[var(--nftr-status-positive)]">{series.delta}</span>{' '}
            {series.subtitle}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
            {(['daily', 'weekly', 'monthly', 'yearly'] as const).map(h => (
              <button
                key={h}
                type="button"
                onClick={() => select(h)}
                className={cn(
                  'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium capitalize transition-all',
                  current === h
                    ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                    : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {h}
              </button>
            ))}
          </div>

          {showLegend && (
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
          )}
        </div>
      </div>

      <div className="relative pt-4">
        {showTooltip && (
          <div
            style={{ left: `${(series.dot.x / 640) * 100}%` }}
            className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-[6px] bg-[var(--nftr-text-strong)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm"
          >
            {series.tooltip}
          </div>
        )}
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
          <path d={series.previousPath} fill="none" stroke="var(--nftr-chart-4)" strokeWidth="1.5" />
          <path d={series.currentPath} fill="none" stroke="var(--nftr-chart-1)" strokeWidth="2" />
          <circle
            cx={series.dot.x}
            cy={series.dot.y}
            r="4.5"
            fill="var(--nftr-chart-1)"
            stroke="var(--nftr-surface-canvas)"
            strokeWidth="2"
          />
        </svg>
        <div className="mt-2 flex justify-between text-[11px] text-[var(--nftr-text-muted)]">
          {series.labels.map(lbl => (
            <span key={lbl}>{lbl}</span>
          ))}
        </div>
      </div>

      {showFooter && (
        <div className="flex items-center justify-between border-t border-[var(--nftr-border-subtle)] pt-3.5 text-[13px]">
          <span className="font-medium text-[var(--nftr-text-strong)]">
            View detailed breakdown →
          </span>
          <span className="text-[var(--nftr-text-secondary)]">Download CSV</span>
        </div>
      )}
    </div>
  );
}
