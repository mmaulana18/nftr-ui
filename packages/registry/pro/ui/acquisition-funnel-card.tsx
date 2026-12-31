'use client';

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
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const active = hoveredIdx !== null ? steps[hoveredIdx] : null;

  return (
    <div
      data-nftr-component="acquisition-funnel-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-5 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
          {active ? `${title} · ${active.label}` : title}
        </p>
        <p className="mt-1 text-[26px] font-semibold leading-8 tabular-nums text-[var(--nftr-text-strong)]">
          {active ? `${active.count} (${active.pct}%)` : metricValue}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
          {active && hoveredIdx !== null && hoveredIdx > 0
            ? `${Math.round((active.pct / steps[hoveredIdx - 1].pct) * 100)}% conversion from previous stage`
            : 'Hover any funnel stage to inspect conversion'}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {steps.map((s, idx) => {
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;
          return (
            <button
              key={s.label}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              className={cn(
                'flex w-full cursor-pointer flex-col gap-1.5 rounded-[8px] px-2 py-1.5 text-left transition-colors',
                isHovered ? 'bg-[var(--nftr-surface-subtle)]' : 'hover:bg-[var(--nftr-surface-subtle)]/60'
              )}
              style={{ opacity: isDimmed ? 0.48 : 1 }}
            >
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[var(--nftr-text-strong)]">{s.label}</span>
                <span className="font-mono text-[var(--nftr-text-secondary)]">
                  {s.count} · {s.pct}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-[5px] bg-[var(--nftr-surface-control)]">
                <div
                  className="h-full rounded-[5px] transition-all duration-150"
                  style={{ width: `${s.pct}%`, backgroundColor: COLORS[idx % COLORS.length] }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
