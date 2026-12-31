import * as React from 'react';
import { cn } from '@/lib/utils';

export interface HeatmapGridCardProps {
  title?: string;
  metricValue?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const MATRIX = [
  [1, 2, 3, 2, 4, 3, 1, 2, 3, 4, 2, 1],
  [2, 3, 4, 3, 4, 4, 2, 3, 4, 3, 3, 2],
  [1, 2, 2, 4, 3, 2, 1, 2, 3, 4, 4, 3],
  [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1]
];

const LEVEL_OPACITY = [0.06, 0.22, 0.45, 0.72, 1];

export function HeatmapGridCard({
  title = 'Regional Compute Load',
  metricValue = '94.2% Peak',
  density = 'relaxed',
  className
}: HeatmapGridCardProps) {
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="heatmap-grid-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
          <p className="mt-1 text-[24px] font-semibold leading-7 text-[var(--nftr-text-strong)]">
            {metricValue}
          </p>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[var(--nftr-text-muted)]">
          <span>Low</span>
          {LEVEL_OPACITY.map((op, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: 'var(--nftr-chart-1)', opacity: op }}
            />
          ))}
          <span>High</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {MATRIX.map((row, rIdx) => (
          <div key={rIdx} className="grid grid-cols-12 gap-1.5">
            {row.map((lvl, cIdx) => (
              <div
                key={cIdx}
                title={`Slot ${rIdx + 1}-${cIdx + 1}: Level ${lvl}`}
                className="aspect-square rounded-[4px]"
                style={{ backgroundColor: 'var(--nftr-chart-1)', opacity: LEVEL_OPACITY[lvl] }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
