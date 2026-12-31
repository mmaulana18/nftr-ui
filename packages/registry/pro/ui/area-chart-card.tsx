'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AreaChartCardProps {
  title?: string;
  metricValue?: string;
  series?: 'single' | 'multi';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const POINTS = [
  { time: '00:00', primary: '11.2M / hr', secondary: '8.4M / hr', x: 0, y1: 104, y2: 116 },
  { time: '04:00', primary: '14.1M / hr', secondary: '9.8M / hr', x: 70, y1: 86, y2: 106 },
  { time: '08:00', primary: '17.8M / hr', secondary: '12.1M / hr', x: 140, y1: 64, y2: 94 },
  { time: '12:00', primary: '16.9M / hr', secondary: '11.8M / hr', x: 210, y1: 69, y2: 96 },
  { time: '16:00', primary: '22.4M / hr', secondary: '14.9M / hr', x: 280, y1: 48, y2: 80 },
  { time: '20:00', primary: '25.1M / hr', secondary: '16.2M / hr', x: 350, y1: 31, y2: 71 },
  { time: '24:00', primary: '24.2M / hr', secondary: '15.8M / hr', x: 420, y1: 34, y2: 74 }
];

export function AreaChartCard({
  title = 'Active Token Throughput',
  metricValue = '18.6M / hr',
  series = 'multi',
  density = 'relaxed',
  className
}: AreaChartCardProps) {
  const gradId = React.useId();
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const active = hoveredIdx !== null ? POINTS[hoveredIdx] : null;

  return (
    <div
      data-nftr-component="area-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
            {active ? `${title} · ${active.time}` : title}
          </p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] tabular-nums text-[var(--nftr-text-strong)]">
            {active ? active.primary : metricValue}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
            {active
              ? series === 'multi'
                ? `Baseline: ${active.secondary}`
                : 'Live primary stream'
              : 'Hover timeline to inspect throughput'}
          </p>
        </div>
        {series === 'multi' && (
          <div className="flex items-center gap-3 text-[11px] text-[var(--nftr-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-1)]" />
              Live
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-4)]" />
              Baseline
            </span>
          </div>
        )}
      </div>

      <div className="relative pt-4">
        {active && (
          <div
            style={{ left: `${Math.min(Math.max((active.x / 420) * 100, 18), 82)}%` }}
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[var(--nftr-text-strong)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm"
          >
            {active.time} · {active.primary}
          </div>
        )}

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

          {active && (
            <>
              <line
                x1={active.x}
                y1="10"
                x2={active.x}
                y2="135"
                stroke="var(--nftr-brand-primary)"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.65"
              />
              {series === 'multi' && (
                <circle
                  cx={active.x}
                  cy={active.y2}
                  r="4"
                  fill="var(--nftr-chart-4)"
                  stroke="var(--nftr-surface-elevated)"
                  strokeWidth="1.75"
                />
              )}
              <circle
                cx={active.x}
                cy={active.y1}
                r="5.5"
                fill="var(--nftr-chart-1)"
                stroke="var(--nftr-surface-elevated)"
                strokeWidth="2"
              />
            </>
          )}

          {POINTS.map((pt, i) => (
            <rect
              key={pt.time}
              x={Math.max(pt.x - 35, 0)}
              y={0}
              width={i === 0 || i === POINTS.length - 1 ? 35 : 70}
              height={140}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoveredIdx(i)}
            />
          ))}
        </svg>
      </div>

      <div className="flex justify-between text-[11px]">
        {POINTS.map((pt, i) => (
          <button
            key={pt.time}
            type="button"
            onMouseEnter={() => setHoveredIdx(i)}
            onFocus={() => setHoveredIdx(i)}
            className={cn(
              'cursor-pointer transition-colors',
              hoveredIdx === i
                ? 'font-semibold text-[var(--nftr-brand-primary)]'
                : 'text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]'
            )}
          >
            {pt.time}
          </button>
        ))}
      </div>
    </div>
  );
}
