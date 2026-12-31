'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ComboBarLineChartCardProps {
  title?: string;
  metricValue?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const DATA = [
  { label: 'Jan', volume: 44, sla: '99.82%', cy: 104, cx: 24 },
  { label: 'Feb', volume: 62, sla: '99.89%', cy: 82, cx: 82 },
  { label: 'Mar', volume: 58, sla: '99.87%', cy: 86, cx: 140 },
  { label: 'Apr', volume: 86, sla: '99.94%', cy: 54, cx: 198 },
  { label: 'May', volume: 74, sla: '99.91%', cy: 62, cx: 256 },
  { label: 'Jun', volume: 92, sla: '99.98%', cy: 34, cx: 314 },
  { label: 'Jul', volume: 78, sla: '99.95%', cy: 46, cx: 372 }
];

const LINE_PTS = DATA.map(d => `${d.cx},${d.cy}`).join(' ');

export function ComboBarLineChartCard({
  title = 'Throughput vs. SLA Target',
  metricValue = '99.94%',
  density = 'relaxed',
  className
}: ComboBarLineChartCardProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const active = hoveredIdx !== null ? DATA[hoveredIdx] : null;

  return (
    <div
      data-nftr-component="combo-bar-line-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
            {active ? `${title} · ${active.label}` : title}
          </p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] tabular-nums text-[var(--nftr-text-strong)]">
            {active ? active.sla : metricValue}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
            {active ? `Volume: ${active.volume}k req/min` : 'Hover any month to inspect volume & SLA'}
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-[var(--nftr-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-2)]" />
            Volume
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-1)]" />
            SLA Trend
          </span>
        </div>
      </div>

      <div className="relative pt-4">
        {active && (
          <div
            style={{ left: `${Math.min(Math.max((active.cx / 400) * 100, 18), 82)}%` }}
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[var(--nftr-text-strong)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm"
          >
            {active.label}: {active.sla} · {active.volume}k
          </div>
        )}
        <svg viewBox="0 0 400 140" className="h-[155px] w-full overflow-visible">
          {[25, 60, 95, 130].map(y => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="var(--nftr-border-subtle)" strokeWidth="1" />
          ))}

          {active && (
            <line
              x1={active.cx}
              y1="12"
              x2={active.cx}
              y2="132"
              stroke="var(--nftr-brand-primary)"
              strokeWidth="1"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
            />
          )}

          {DATA.map((d, i) => {
            const h = (d.volume / 100) * 105;
            const isHovered = hoveredIdx === i;
            return (
              <rect
                key={d.label}
                x={d.cx - 12}
                y={130 - h}
                width="24"
                height={h}
                rx="5"
                fill={isHovered ? 'var(--nftr-chart-1)' : 'var(--nftr-chart-2)'}
                fillOpacity={hoveredIdx === null ? 0.45 : isHovered ? 0.85 : 0.22}
                className="transition-all duration-150"
              />
            );
          })}

          <polyline
            points={LINE_PTS}
            fill="none"
            stroke="var(--nftr-chart-1)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {DATA.map((d, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <circle
                key={d.label}
                cx={d.cx}
                cy={d.cy}
                r={isHovered ? '5.5' : '3.5'}
                fill="var(--nftr-chart-1)"
                stroke="var(--nftr-surface-elevated)"
                strokeWidth="1.75"
              />
            );
          })}

          {/* Interactive hover columns */}
          {DATA.map((d, i) => (
            <rect
              key={`hit-${d.label}`}
              x={d.cx - 28}
              y={0}
              width={56}
              height={140}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoveredIdx(i)}
            />
          ))}
        </svg>
      </div>

      <div className="flex justify-between px-3 text-[11px]">
        {DATA.map((d, i) => (
          <button
            key={d.label}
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
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
