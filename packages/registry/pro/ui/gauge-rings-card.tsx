'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface GaugeRingsCardProps {
  title?: string;
  headlineValue?: string;
  type?: 'concentric-rings' | 'semi-gauge';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const RINGS = [
  { label: 'H100 Pool', val: '78%', pct: 0.78, detail: '624 / 800 GPUs active', r: 56, color: 'var(--nftr-chart-1)', dotClass: 'bg-[var(--nftr-chart-1)]' },
  { label: 'L40S Batch', val: '62%', pct: 0.62, detail: '372 / 600 GPUs active', r: 42, color: 'var(--nftr-chart-3)', dotClass: 'bg-[var(--nftr-chart-3)]' },
  { label: 'Edge Nodes', val: '45%', pct: 0.45, detail: '180 / 400 nodes active', r: 28, color: 'var(--nftr-chart-4)', dotClass: 'bg-[var(--nftr-chart-4)]' }
];

export function GaugeRingsCard({
  title = 'GPU Capacity Utilization',
  headlineValue = '78%',
  type = 'concentric-rings',
  density = 'relaxed',
  className
}: GaugeRingsCardProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const active = hoveredIdx !== null ? RINGS[hoveredIdx] : null;
  const displayPct = active ? active.pct : 0.78;
  const semiArcLen = Math.PI * 70;

  return (
    <div
      data-nftr-component="gauge-rings-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
          {active ? `${title} · ${active.label}` : title}
        </p>
        <p className="mt-1 text-[26px] font-semibold leading-8 tabular-nums text-[var(--nftr-text-strong)]">
          {active ? active.val : headlineValue}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
          {active ? active.detail : 'Hover rings or pools to inspect capacity'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-around gap-4 py-1">
        {type === 'semi-gauge' ? (
          <svg viewBox="0 0 180 105" className="h-[115px] w-[180px]">
            <path
              d="M 20 90 A 70 70 0 0 1 160 90"
              fill="none"
              stroke="var(--nftr-surface-control)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 20 90 A 70 70 0 0 1 160 90"
              fill="none"
              stroke={active ? active.color : 'var(--nftr-chart-1)'}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${semiArcLen * displayPct} ${semiArcLen}`}
              className="transition-all duration-200"
            />
            <text
              x="90"
              y="84"
              textAnchor="middle"
              fill="var(--nftr-text-strong)"
              fontSize="22"
              fontWeight="600"
            >
              {active ? active.val : headlineValue}
            </text>
          </svg>
        ) : (
          <div className="relative flex h-[130px] w-[130px] items-center justify-center">
            <svg viewBox="0 0 140 140" className="h-[130px] w-[130px] -rotate-90">
              {RINGS.map((ring, idx) => {
                const circ = 2 * Math.PI * ring.r;
                const isHovered = hoveredIdx === idx;
                const isDimmed = hoveredIdx !== null && !isHovered;
                return (
                  <g
                    key={ring.r}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    <circle
                      cx="70"
                      cy="70"
                      r={ring.r}
                      fill="none"
                      stroke="var(--nftr-surface-control)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={ring.r}
                      fill="none"
                      stroke={ring.color}
                      strokeWidth={isHovered ? '10' : '8'}
                      strokeLinecap="round"
                      strokeDasharray={`${circ * ring.pct} ${circ}`}
                      style={{
                        opacity: isDimmed ? 0.28 : 1,
                        transition: 'opacity 150ms ease, stroke-width 150ms ease'
                      }}
                    />
                  </g>
                );
              })}
            </svg>
            <span className="pointer-events-none absolute font-mono text-[13px] font-semibold text-[var(--nftr-text-strong)]">
              {active ? active.val : headlineValue}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-1.5 text-[12px]">
          {RINGS.map((row, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <button
                key={row.label}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                className={cn(
                  'flex cursor-pointer items-center gap-2 rounded-[7px] px-2 py-1 text-left transition-colors',
                  isHovered
                    ? 'bg-[var(--nftr-surface-subtle)]'
                    : 'hover:bg-[var(--nftr-surface-subtle)]/60'
                )}
              >
                <span className={cn('h-2 w-2 rounded-full', row.dotClass)} />
                <span
                  className={cn(
                    isHovered
                      ? 'font-medium text-[var(--nftr-text-strong)]'
                      : 'text-[var(--nftr-text-secondary)]'
                  )}
                >
                  {row.label}
                </span>
                <span className="ml-auto pl-2 font-mono font-medium text-[var(--nftr-text-strong)]">
                  {row.val}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
