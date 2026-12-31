import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BarDatum {
  label: string;
  value: number;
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
  { label: 'Mon', value: 48 },
  { label: 'Tue', value: 72 },
  { label: 'Wed', value: 64 },
  { label: 'Thu', value: 94 },
  { label: 'Fri', value: 82 },
  { label: 'Sat', value: 56 },
  { label: 'Sun', value: 68 }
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
  const max = Math.max(...data.map(d => d.value), 1);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="vertical-bar-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-5 rounded-[12px]', pad, className)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
        <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
          {metricValue}
        </p>
      </div>

      <div className="flex h-[156px] items-end justify-between gap-3 pt-2">
        {data.map((d, idx) => {
          const pct = Math.round((d.value / max) * 100);
          const fill = tone === 'multi' ? PALETTE[idx % PALETTE.length] : idx === 3 ? 'var(--nftr-chart-1)' : 'var(--nftr-chart-2)';
          return (
            <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="flex w-full flex-1 items-end justify-center">
                <div
                  title={`${d.label}: ${d.value}`}
                  className="w-full max-w-[34px] rounded-t-[6px] transition-opacity hover:opacity-85"
                  style={{ height: `${pct}%`, backgroundColor: fill }}
                />
              </div>
              <span className="text-[11px] text-[var(--nftr-text-muted)]">{d.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
