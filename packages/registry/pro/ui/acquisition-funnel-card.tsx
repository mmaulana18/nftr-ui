import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FunnelStep {
  label: string;
  count: string;
  pct: number;
}

export interface AcquisitionFunnelCardProps {
  title?: string;
  metricValue?: string;
  steps?: FunnelStep[];
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const DEFAULT_STEPS: FunnelStep[] = [
  { label: 'Docs Visitors', count: '24,800', pct: 100 },
  { label: 'CLI Installed (@nftr)', count: '6,420', pct: 68 },
  { label: 'Active Workspace', count: '2,140', pct: 44 },
  { label: 'Upgraded @nftr-pro', count: '412', pct: 22 }
];

const COLORS = [
  'var(--nftr-chart-1)',
  'var(--nftr-chart-2)',
  'var(--nftr-chart-3)',
  'var(--nftr-chart-4)'
];

export function AcquisitionFunnelCard({
  title = 'Developer Adoption Funnel',
  metricValue = '19.2% Activation',
  steps = DEFAULT_STEPS,
  density = 'relaxed',
  className
}: AcquisitionFunnelCardProps) {
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="acquisition-funnel-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-5 rounded-[12px]', pad, className)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
        <p className="mt-1 text-[26px] font-semibold leading-8 text-[var(--nftr-text-strong)]">
          {metricValue}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {steps.map((s, idx) => (
          <div key={s.label} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[var(--nftr-text-strong)]">{s.label}</span>
              <span className="font-mono text-[var(--nftr-text-secondary)]">
                {s.count} · {s.pct}%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-[5px] bg-[var(--nftr-surface-control)]">
              <div
                className="h-full rounded-[5px]"
                style={{ width: `${s.pct}%`, backgroundColor: COLORS[idx % COLORS.length] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
