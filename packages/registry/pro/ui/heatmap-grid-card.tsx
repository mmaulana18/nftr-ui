'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface HeatmapGridCardProps {
  title?: string;
  metricValue?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const REGIONS = ['US-West', 'EU-Central', 'AP-East', 'US-East'];
const HOURS = ['00h', '02h', '04h', '06h', '08h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'];

const MATRIX = [
  [1, 2, 3, 2, 4, 3, 1, 2, 3, 4, 2, 1],
  [2, 3, 4, 3, 4, 4, 2, 3, 4, 3, 3, 2],
  [1, 2, 2, 4, 3, 2, 1, 2, 3, 4, 4, 3],
  [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1]
];

const LEVEL_OPACITY = [0.08, 0.24, 0.48, 0.74, 1];
const LEVEL_LOAD = ['14.2%', '36.8%', '58.4%', '79.1%', '94.2%'];

export function HeatmapGridCard({
  title = 'Regional Compute Load',
  metricValue = '94.2% Peak',
  density = 'relaxed',
  className
}: HeatmapGridCardProps) {
  const [hovered, setHovered] = React.useState<{ r: number; c: number } | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  const activeLvl = hovered ? MATRIX[hovered.r][hovered.c] : null;
  const activeRegion = hovered ? REGIONS[hovered.r] : null;
  const activeHour = hovered ? HOURS[hovered.c] : null;

  return (
    <div
      data-nftr-component="heatmap-grid-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
            {hovered ? `${title} · ${activeRegion}` : title}
          </p>
          <p className="mt-1 text-[24px] font-semibold leading-7 tabular-nums text-[var(--nftr-text-strong)]">
            {activeLvl !== null ? `${LEVEL_LOAD[activeLvl]} Load` : metricValue}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
            {hovered && activeLvl !== null
              ? `${activeRegion} · ${activeHour} UTC · Intensity ${activeLvl}/4`
              : 'Hover any cell to inspect region & hour'}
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
          <div key={REGIONS[rIdx]} className="flex items-center gap-2">
            <span className="w-[62px] shrink-0 text-[10px] font-medium text-[var(--nftr-text-muted)]">
              {REGIONS[rIdx]}
            </span>
            <div className="grid flex-1 grid-cols-12 gap-1.5">
              {row.map((lvl, cIdx) => {
                const isHovered = hovered?.r === rIdx && hovered?.c === cIdx;
                return (
                  <button
                    key={cIdx}
                    type="button"
                    aria-label={`${REGIONS[rIdx]} ${HOURS[cIdx]}: ${LEVEL_LOAD[lvl]}`}
                    onMouseEnter={() => setHovered({ r: rIdx, c: cIdx })}
                    onFocus={() => setHovered({ r: rIdx, c: cIdx })}
                    className={cn(
                      'aspect-square cursor-pointer rounded-[4px] transition-transform duration-100',
                      isHovered && 'z-10 scale-115 ring-2 ring-[var(--nftr-text-strong)]'
                    )}
                    style={{
                      backgroundColor: 'var(--nftr-chart-1)',
                      opacity: LEVEL_OPACITY[lvl]
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-0.5">
          <span className="w-[62px] shrink-0" />
          <div className="grid flex-1 grid-cols-6 text-[10px] text-[var(--nftr-text-muted)]">
            {['00h', '04h', '08h', '12h', '16h', '20h'].map(h => (
              <span key={h}>{h}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
