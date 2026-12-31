import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ProgressMetersProps {
  type?: 'linear-progress' | 'channel-bar' | 'segmented-ticks';
  label?: string;
  value: number; // 0-100
  valueLabel?: string;
  icon?: React.ReactNode;
  segments?: number;
  tone?: 'brand' | 'positive' | 'warning' | 'critical';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const FILL_TONES = {
  brand: 'bg-[var(--nftr-brand-primary)]',
  positive: 'bg-[var(--nftr-status-positive)]',
  warning: 'bg-[var(--nftr-status-warning)]',
  critical: 'bg-[var(--nftr-status-critical)]'
} as const;

export function ProgressMeters({
  type = 'linear-progress',
  label,
  value,
  valueLabel,
  icon,
  segments = 16,
  tone = 'positive',
  density = 'relaxed',
  className
}: ProgressMetersProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const formatted = valueLabel ?? `${clamped}%`;

  if (type === 'segmented-ticks') {
    const activeCount = Math.round((clamped / 100) * segments);
    return (
      <div data-nftr-component="progress-meters" data-density={density} className={cn('flex w-full flex-col gap-2', className)}>
        {label && (
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-medium text-[var(--nftr-text-strong)]">{label}</span>
            <span className="font-mono text-[12px] text-[var(--nftr-text-secondary)]">{formatted}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          {Array.from({ length: segments }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-3 flex-1 rounded-[3px] transition-colors',
                i < activeCount ? FILL_TONES[tone] : 'bg-[var(--nftr-surface-control)]'
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'channel-bar') {
    return (
      <div
        data-nftr-component="progress-meters"
        data-density={density}
        className={cn('flex w-full items-center gap-3', className)}
      >
        <div className="flex w-[150px] shrink-0 items-center gap-2 text-[13px] font-medium text-[var(--nftr-text-strong)]">
          {icon && <span className="text-[var(--nftr-brand-primary)]">{icon}</span>}
          <span className="truncate">{label}</span>
        </div>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--nftr-surface-control)]">
          <div
            className={cn('h-full rounded-full transition-all', FILL_TONES[tone])}
            style={{ width: `${clamped}%` }}
          />
        </div>
        <span className="w-10 text-right font-mono text-[12px] font-medium text-[var(--nftr-text-strong)]">
          {formatted}
        </span>
      </div>
    );
  }

  return (
    <div data-nftr-component="progress-meters" data-density={density} className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-[var(--nftr-text-secondary)]">{label}</span>
          <span className="font-mono text-[12px] font-medium text-[var(--nftr-text-strong)]">
            {formatted}
          </span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--nftr-surface-control)]">
        <div
          className={cn('h-full rounded-full transition-all', FILL_TONES[tone])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
