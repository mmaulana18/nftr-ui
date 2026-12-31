'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BarDatum {
  label: string;
  value: number;
  unit?: string;
}

export interface VerticalBarChartCardProps {
  title?: string;
  metricValue?: string;
  data?: BarDatum[];
  tone?: 'brand' | 'multi';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const DEFAULT_DATA: BarDatum[] = [
  { label: 'Mon', value: 48, unit: 'k req' },
  { label: 'Tue', value: 72, unit: 'k req' },
  { label: 'Wed', value: 64, unit: 'k req' },
  { label: 'Thu', value: 94, unit: 'k req' },
  { label: 'Fri', value: 82, unit: 'k req' },
  { label: 'Sat', value: 56, unit: 'k req' },
  { label: 'Sun', value: 68, unit: 'k req' }
];

const PALETTE = [
  'var(--nftr-chart-1)',
  'var(--nftr-chart-2)',
  'var(--nftr-chart-3)',
  'var(--nftr-chart-4)',
  'var(--nftr-chart-5)'
];

export function VerticalBarChartCard({
  title = 'Daily Inference Requests',
  metricValue = '482.4k',
  data = DEFAULT_DATA,
  tone = 'brand',
  density = 'relaxed',
  className
}: VerticalBarChartCardProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const max = Math.max(...data.map(d => d.value), 1);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const active = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div
      data-nftr-component="vertical-bar-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-5 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
            {active ? `${title} · ${active.label}` : title}
          </p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] tabular-nums text-[var(--nftr-text-strong)]">
            {active ? `${active.value}${active.unit ?? ''}` : metricValue}
          </p>
        </div>
        <span className="rounded-[6px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--nftr-text-secondary)]">
          {active ? `${Math.round((active.value / max) * 100)}% of peak` : 'Hover bars'}
        </span>
      </div>

      <div className="flex h-[168px] items-end justify-between gap-3 pt-6">
        {data.map((d, idx) => {
          const pct = Math.round((d.value / max) * 100);
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;
          const fill =
            tone === 'multi'
              ? PALETTE[idx % PALETTE.length]
              : isHovered || (hoveredIdx === null && idx === 3)
                ? 'var(--nftr-chart-1)'
                : 'var(--nftr-chart-2)';

          return (
            <button
              key={d.label}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              className="group relative flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2 bg-transparent p-0"
            >
              {isHovered && (
                <span className="pointer-events-none absolute -top-5 z-10 whitespace-nowrap rounded-[5px] bg-[var(--nftr-text-strong)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm">
                  {d.value}
                  {d.unit ?? ''}
                </span>
              )}
              <div className="flex w-full flex-1 items-end justify-center">
                <div
                  className="w-full max-w-[34px] rounded-t-[6px] transition-all duration-150"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: fill,
                    opacity: isDimmed ? 0.35 : 1,
                    transform: isHovered ? 'scaleY(1.03)' : 'scaleY(1)',
                    transformOrigin: 'bottom'
                  }}
                />
              </div>
              <span
                className={cn(
                  'text-[11px] transition-colors',
                  isHovered
                    ? 'font-semibold text-[var(--nftr-brand-primary)]'
                    : 'text-[var(--nftr-text-muted)]'
                )}
              >
                {d.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
