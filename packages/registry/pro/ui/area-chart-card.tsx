import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AreaChartCardProps {
  title?: string;
  metricValue?: string;
  series?: 'single' | 'multi';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function AreaChartCard({
  title = 'Active Token Throughput',
  metricValue = '18.6M / hr',
  series = 'multi',
  density = 'relaxed',
  className
}: AreaChartCardProps) {
  const gradId = React.useId();
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="area-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
        <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
          {metricValue}
        </p>
      </div>

      <svg viewBox="0 0 420 140" className="h-[150px] w-full overflow-visible">
        <defs>
          <linearGradient id={`${gradId}-1`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--nftr-chart-1)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--nftr-chart-1)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${gradId}-2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--nftr-chart-4)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--nftr-chart-4)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[30, 70, 110].map(y => (
          <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="var(--nftr-border-subtle)" strokeWidth="1" />
        ))}

        {series === 'multi' && (
          <>
            <path
              d="M 0 116 C 70 108, 120 92, 190 96 C 260 100, 320 68, 420 74 L 420 135 L 0 135 Z"
              fill={`url(#${gradId}-2)`}
            />
            <path
              d="M 0 116 C 70 108, 120 92, 190 96 C 260 100, 320 68, 420 74"
              fill="none"
              stroke="var(--nftr-chart-4)"
              strokeWidth="1.75"
            />
          </>
        )}

        <path
          d="M 0 104 C 65 88, 125 60, 200 68 C 275 76, 330 28, 420 34 L 420 135 L 0 135 Z"
          fill={`url(#${gradId}-1)`}
        />
        <path
          d="M 0 104 C 65 88, 125 60, 200 68 C 275 76, 330 28, 420 34"
          fill="none"
          stroke="var(--nftr-chart-1)"
          strokeWidth="2.2"
        />
      </svg>

      <div className="flex justify-between text-[11px] text-[var(--nftr-text-muted)]">
        {['00:00', '06:00', '12:00', '18:00', '24:00'].map(t => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
