import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SankeyScatterCardProps {
  title?: string;
  metricValue?: string;
  type?: 'sankey' | 'scatter';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const SCATTER_PTS = [
  { x: 42, y: 108, r: 5, c: 'var(--nftr-chart-4)' },
  { x: 78, y: 92, r: 6, c: 'var(--nftr-chart-3)' },
  { x: 118, y: 74, r: 7, c: 'var(--nftr-chart-1)' },
  { x: 162, y: 84, r: 5, c: 'var(--nftr-chart-2)' },
  { x: 210, y: 48, r: 8, c: 'var(--nftr-chart-1)' },
  { x: 265, y: 58, r: 6, c: 'var(--nftr-chart-3)' },
  { x: 318, y: 32, r: 7, c: 'var(--nftr-chart-1)' },
  { x: 355, y: 42, r: 5, c: 'var(--nftr-chart-4)' }
];

export function SankeyScatterCard({
  title = 'Traffic Flow & Latency Distribution',
  metricValue = '14.2k req/s',
  type = 'sankey',
  density = 'relaxed',
  className
}: SankeyScatterCardProps) {
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="sankey-scatter-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
        <p className="mt-1 text-[24px] font-semibold leading-7 text-[var(--nftr-text-strong)]">
          {metricValue}
        </p>
      </div>

      {type === 'scatter' ? (
        <svg viewBox="0 0 390 130" className="h-[140px] w-full">
          {[25, 60, 95, 125].map(y => (
            <line key={y} x1="0" y1={y} x2="390" y2={y} stroke="var(--nftr-border-subtle)" strokeWidth="1" />
          ))}
          {SCATTER_PTS.map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r={pt.r} fill={pt.c} fillOpacity="0.82" />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 390 130" className="h-[140px] w-full">
          <rect x="8" y="14" width="12" height="58" rx="4" fill="var(--nftr-chart-1)" />
          <rect x="8" y="80" width="12" height="36" rx="4" fill="var(--nftr-chart-4)" />
          <rect x="370" y="10" width="12" height="44" rx="4" fill="var(--nftr-chart-1)" />
          <rect x="370" y="60" width="12" height="32" rx="4" fill="var(--nftr-chart-3)" />
          <rect x="370" y="98" width="12" height="22" rx="4" fill="var(--nftr-chart-5)" />
          <path d="M 20 34 C 150 34, 240 30, 370 30" fill="none" stroke="var(--nftr-chart-1)" strokeWidth="26" strokeOpacity="0.22" />
          <path d="M 20 58 C 150 58, 240 74, 370 74" fill="none" stroke="var(--nftr-chart-3)" strokeWidth="18" strokeOpacity="0.24" />
          <path d="M 20 98 C 150 98, 240 108, 370 108" fill="none" stroke="var(--nftr-chart-4)" strokeWidth="16" strokeOpacity="0.24" />
        </svg>
      )}
    </div>
  );
}
