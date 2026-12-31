import * as React from 'react';
import { cn } from '@/lib/utils';

export interface KpiCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  trend?: string;
  trendTone?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  layout?: 'with-icon' | 'compact' | 'executive' | 'sparkline' | 'executive-flat' | 'executive-glass';
  density?: 'tight' | 'normal' | 'relaxed';
}

export function KpiCard({
  label,
  value,
  trend,
  trendTone = 'positive',
  icon,
  layout = 'with-icon',
  density = 'relaxed',
  className,
  ...props
}: KpiCardProps) {
  const surfaceClass =
    layout === 'executive-flat'
      ? 'nftr-surface-flat'
      : layout === 'executive-glass'
        ? 'nftr-surface-glass'
        : 'nftr-surface-elevated';

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const dotClass =
    trendTone === 'negative'
      ? 'bg-[var(--nftr-status-critical)]'
      : trendTone === 'neutral'
        ? 'bg-[var(--nftr-text-muted)]'
        : 'bg-[var(--nftr-status-positive)]';

  return (
    <div
      data-nftr-component="kpi-card"
      data-layout={layout}
      data-density={density}
      className={cn('flex flex-col justify-between gap-3 rounded-[12px]', surfaceClass, pad, className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        {icon && layout !== 'compact' ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-subtle)] text-[var(--nftr-text-secondary)]">
            {icon}
          </span>
        ) : (
          <span className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{label}</span>
        )}
        {layout === 'sparkline' && (
          <svg width="64" height="22" viewBox="0 0 64 22" fill="none" aria-hidden="true">
            <path
              d="M2 18 L14 14 L26 16 L38 8 L50 10 L62 3"
              stroke="var(--nftr-chart-1)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {icon && layout !== 'compact' && (
        <span className="text-[13px] text-[var(--nftr-text-secondary)]">{label}</span>
      )}

      <div className="flex items-center justify-between gap-2">
        <strong className="text-[24px] font-semibold leading-7 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
          {value}
        </strong>
        {trend && (
          <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-2.5 text-[12px] font-medium text-[var(--nftr-text-strong)]">
            <span className={cn('h-1.5 w-1.5 rounded-full', dotClass)} />
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
